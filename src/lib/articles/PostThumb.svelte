<script lang="ts">
  /**
   * Vignette d'article : affiche la couverture PNG quand elle existe, et retombe
   * proprement sur l'icône du module (`ktb`) si l'image est absente ou échoue.
   * L'écoute passe par `addEventListener` (pas `onerror={...}` en attribut SSR)
   * pour respecter la CSP stricte du site.
   */
  import { base } from '$app/paths';
  import type { Locale } from '$lib/i18n/state.svelte';
  import { ktb } from '$lib/playground/discord/theme';
  import type { Post } from './posts';

  interface Props {
    post: Post;
    locale: Locale;
    class?: string;
    iconClass?: string;
    eager?: boolean;
  }

  const {
    post,
    locale,
    class: boxClass = 'aspect-[1200/630] w-24 shrink-0 overflow-hidden rounded-xl border border-line bg-night-3 sm:w-32',
    iconClass = 'h-10 w-10 shrink-0 rounded-[11px] bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] p-1.5 ring-1 ring-[color-mix(in_srgb,var(--accent)_28%,transparent)]',
    eager = false,
  }: Props = $props();

  let broken = $state(false);
  let img = $state<HTMLImageElement>();
  const src = $derived(post.cover ? `${base}/blog/covers/${post.cover}-${locale}.png` : undefined);

  $effect(() => {
    src;
    broken = false;
  });

  $effect(() => {
    const el = img;
    if (!el) return;
    if (el.complete && el.naturalWidth === 0) {
      broken = true;
      return;
    }
    const onError = () => (broken = true);
    el.addEventListener('error', onError);
    return () => el.removeEventListener('error', onError);
  });
</script>

{#if src && !broken}
  <span class="block {boxClass}">
    <img
      bind:this={img}
      {src}
      alt=""
      width="1200"
      height="630"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      class="block h-full w-full object-cover"
    />
  </span>
{:else}
  <img src={ktb(post.icon)} alt="" width="40" height="40" class={iconClass} />
{/if}
