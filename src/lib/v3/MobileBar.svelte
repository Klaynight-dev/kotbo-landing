<script lang="ts">
  /**
   * Sur téléphone, le bouton d'invitation reste à portée de pouce une fois le
   * héros passé. Il se cache sur le dernier appel, qui a déjà le sien.
   */
  import { onMount } from 'svelte';
  import AddButton from './AddButton.svelte';
  import { getLocale } from '$lib/i18n/state.svelte';

  const TEXT = { fr: { label: 'Actions rapides', top: 'Haut de page' }, en: { label: 'Quick actions', top: 'Back to top' } };
  const t = $derived(TEXT[getLocale()]);

  let show = $state(false);

  onMount(() => {
    const final = document.getElementById('final-title');
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 0.65;
      const atEnd = final ? final.getBoundingClientRect().top < window.innerHeight : false;
      show = past && !atEnd;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  });

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
</script>

<aside
  aria-label={t.label}
  class="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 transition-all duration-300 sm:hidden {show
    ? 'translate-y-0 opacity-100'
    : 'pointer-events-none translate-y-6 opacity-0'}"
  aria-hidden={!show}
  inert={!show}
>
  <div class="flex items-center gap-2 rounded-full border border-line-2 bg-night-2/95 p-1.5 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.85)] backdrop-blur-md">
    <button
      type="button"
      onclick={scrollTop}
      aria-label={t.top}
      class="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-night-3 text-mist transition-colors active:scale-95 hover:text-ink"
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10 15V5M5 10l5-5 5 5" />
      </svg>
    </button>
    <AddButton content="sticky-mobile" class="min-h-12 flex-1" />
  </div>
</aside>
