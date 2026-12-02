import type { Action } from 'svelte/action';

export interface SwipeOptions {
  /** Called when swiping left (next tab). */
  onNext?: () => void;
  /** Called when swiping right (previous tab). */
  onPrev?: () => void;
  /** Minimum horizontal distance in px to trigger a swipe (default: 44). */
  threshold?: number;
  disabled?: boolean;
}

const INTERACTIVE_SELECTOR = 'input, textarea, select, [role="slider"], [contenteditable="true"], [data-no-swipe]';
const handledEvents = new WeakSet<TouchEvent>();

function hasHorizontalScroll(target: EventTarget | null, boundary: HTMLElement): boolean {
  let el = target instanceof HTMLElement ? target : null;
  while (el && el !== boundary) {
    if (el.scrollWidth > el.clientWidth + 1) {
      const overflowX = getComputedStyle(el).overflowX;
      if (overflowX === 'auto' || overflowX === 'scroll') return true;
    }
    el = el.parentElement;
  }
  return false;
}

/**
 * Horizontal touch-swipe gesture for switching tabs or views.
 * Ignores vertical scrolls, multi-touch, form controls, and horizontally scrollable children.
 */
export const swipe: Action<HTMLElement, SwipeOptions> = (node, initial) => {
  let opts = initial;
  let startX = 0;
  let startY = 0;
  let dx = 0;
  let dy = 0;
  let tracking = false;
  let locked: 'x' | 'y' | null = null;

  function onTouchStart(e: TouchEvent) {
    if (opts.disabled || e.touches.length !== 1) {
      tracking = false;
      return;
    }
    const target = e.target instanceof HTMLElement ? e.target : null;
    if (target?.closest(INTERACTIVE_SELECTOR) || hasHorizontalScroll(target, node)) {
      tracking = false;
      return;
    }
    const t = e.touches[0];
    startX = t.clientX;
    startY = t.clientY;
    dx = 0;
    dy = 0;
    locked = null;
    tracking = true;
  }

  function onTouchMove(e: TouchEvent) {
    if (!tracking || e.touches.length !== 1) return;
    const t = e.touches[0];
    dx = t.clientX - startX;
    dy = t.clientY - startY;
    if (locked === null && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
      locked = Math.abs(dy) >= Math.abs(dx) * 0.9 ? 'y' : 'x';
      if (locked === 'y') tracking = false;
    }
  }

  function onTouchEnd(e: TouchEvent) {
    if (!tracking) return;
    tracking = false;
    if (locked !== 'x' || handledEvents.has(e)) return;
    const threshold = opts.threshold ?? 44;
    if (Math.abs(dx) >= threshold && Math.abs(dx) > Math.abs(dy) * 1.2) {
      handledEvents.add(e);
      if (dx < 0) opts.onNext?.();
      else opts.onPrev?.();
    }
  }

  function reset() {
    tracking = false;
    locked = null;
  }

  node.addEventListener('touchstart', onTouchStart, { passive: true });
  node.addEventListener('touchmove', onTouchMove, { passive: true });
  node.addEventListener('touchend', onTouchEnd, { passive: true });
  node.addEventListener('touchcancel', reset, { passive: true });

  return {
    update(next) {
      opts = next;
    },
    destroy() {
      node.removeEventListener('touchstart', onTouchStart);
      node.removeEventListener('touchmove', onTouchMove);
      node.removeEventListener('touchend', onTouchEnd);
      node.removeEventListener('touchcancel', reset);
    },
  };
};
