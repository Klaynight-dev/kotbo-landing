<script lang="ts">
  import { base } from '$app/paths';
  import { getLocale } from '$lib/i18n/state.svelte';
  import { TOOLS_ROUTE, homeOf, toolPath } from '$lib/i18n/routes';
  import { TOOLS, type ToolKey } from '$lib/tools/data.js';
  import { toolJsonLd } from '$lib/seo/jsonld.js';
  import Seo from '$lib/seo/Seo.svelte';
  import Shell from '$lib/v3/Shell.svelte';
  import AddButton from '$lib/v3/AddButton.svelte';
  import FaqList from '$lib/v3/FaqList.svelte';
  import ForumBar from '$lib/articles/ForumBar.svelte';
  import TimestampTool from '$lib/tools/TimestampTool.svelte';
  import PermissionsTool from '$lib/tools/PermissionsTool.svelte';
  import EmbedTool from '$lib/tools/EmbedTool.svelte';
  import XpCurveTool from '$lib/tools/XpCurveTool.svelte';

  const { toolKey }: { toolKey: ToolKey } = $props();

  const TEXT = {
    fr: {
      forum: 'outils',
      topic: 'utilitaires Discord gratuits',
      allTools: 'Tous les outils',
      tldr: 'En bref',
      howTo: 'Comment l’utiliser',
      faq: 'Questions fréquentes',
      others: 'Autres outils gratuits',
      finalTitle: 'Retrouve tout ça intégré dans Kotbo',
      finalBody: 'Gratuit pour démarrer, sans carte bancaire et sans limite de durée.',
      pricing: 'Voir les tarifs',
    },
    en: {
      forum: 'tools',
      topic: 'free Discord utilities',
      allTools: 'All tools',
      tldr: 'In short',
      howTo: 'How to use it',
      faq: 'Frequently asked questions',
      others: 'Other free tools',
      finalTitle: 'Get this built right into Kotbo',
      finalBody: 'Free to start, no credit card and no time limit.',
      pricing: 'See pricing',
    },
  };

  const locale = $derived(getLocale());
  const t = $derived(TEXT[locale]);
  const tool = $derived(TOOLS.find((item) => item.key === toolKey)!);
  const text = $derived(tool.text[locale]);
  const slug = $derived(tool.slug[locale]);
  const others = $derived(TOOLS.filter((item) => item.key !== toolKey));
</script>

<Seo
  title={text.title}
  description={text.description}
  path={toolPath(tool.slug, locale)}
  jsonLd={toolJsonLd(slug, locale)}
/>

<Shell>
  <div class="tafac-ui" style="--accent: {tool.accent}">
    <div class="bg-[linear-gradient(180deg,color-mix(in_srgb,var(--accent)_13%,transparent),transparent_28rem)]">
      <div class="mx-auto max-w-7xl px-4 sm:px-6">
        <ForumBar post={text.name} forum={{ name: t.forum, href: `${base}${TOOLS_ROUTE[locale]}`, topic: t.topic }} />
      </div>

      <header class="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:pt-16">
        <div class="max-w-4xl">
          <h1 class="text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl">{text.h1}</h1>
          <p class="mt-6 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">{text.lead}</p>
        </div>
      </header>

      <section aria-label={text.name} class="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:pt-12">
        {#if toolKey === 'timestamp'}
          <TimestampTool />
        {:else if toolKey === 'permissions'}
          <PermissionsTool />
        {:else if toolKey === 'embed'}
          <EmbedTool />
        {:else}
          <XpCurveTool />
        {/if}
      </section>

      <div class="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:pb-28">
        <div class="max-w-3xl space-y-14">
          <aside aria-label={t.tldr} class="rounded-2xl border border-line-2 bg-night-2 p-5 sm:p-6">
            <p class="text-xs font-semibold uppercase tracking-wider text-glow">{t.tldr}</p>
            <p class="mt-2 leading-relaxed text-ink">{text.tldr}</p>
          </aside>

          <section aria-labelledby="howto-title">
            <span aria-hidden="true" class="mb-4 block h-1 w-12 rounded-full bg-[var(--accent)]"></span>
            <h2 id="howto-title" class="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t.howTo}</h2>
            <ol class="mt-6 space-y-3">
              {#each text.howTo as step, n (step.title)}
                <li class="tf-card grid grid-cols-[2.5rem_1fr] gap-x-4 p-5">
                  <span aria-hidden="true" class="grid h-10 w-10 place-items-center rounded-full border-2 border-[var(--accent)] font-display text-lg font-black text-[var(--accent)]">{n + 1}</span>
                  <div>
                    <h3 class="font-display text-lg font-bold text-ink">{step.title}</h3>
                    <p class="mt-1 leading-relaxed text-fog">{step.body}</p>
                  </div>
                </li>
              {/each}
            </ol>
          </section>
        </div>
      </div>
    </div>

    {#if text.faq?.length}
      <section id="faq" aria-labelledby="faq-title" class="scroll-mt-20 bg-night-2 py-16 sm:py-24">
        <div class="mx-auto max-w-7xl px-4 sm:px-6">
          <div class="max-w-3xl">
            <h2 id="faq-title" class="text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl">{t.faq}</h2>
            <div class="mt-10"><FaqList items={text.faq} trackAs="tool-{toolKey}-q" level="h3" /></div>
          </div>
        </div>
      </section>
    {/if}

    <nav aria-labelledby="others-title" class="py-16 sm:py-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 id="others-title" class="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{t.others}</h2>
          <a href="{base}{TOOLS_ROUTE[locale]}" class="font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{t.allTools}</a>
        </div>
        <ul class="mt-6 flex flex-wrap gap-3">
          {#each others as other (other.key)}
            <li>
              <a
                href="{base}{toolPath(other.slug, locale)}"
                class="inline-flex min-h-11 items-center rounded-xl border border-line-2 bg-night-2 px-4 text-sm font-semibold text-ink transition-colors hover:border-glow hover:text-glow"
              >
                {other.text[locale].name}
              </a>
            </li>
          {/each}
        </ul>
      </div>
    </nav>

    <section aria-labelledby="final-title" class="border-t border-line bg-night-2 py-20 sm:py-28">
      <div class="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="final-title" class="max-w-3xl text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl">{t.finalTitle}</h2>
        <p class="mt-5 max-w-xl text-lg leading-relaxed text-mist">{t.finalBody}</p>
        <div class="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <AddButton content="tool-{toolKey}-final" size="lg" />
          <a href="{base}{homeOf(locale)}#prix" class="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{t.pricing}</a>
        </div>
      </div>
    </section>
  </div>
</Shell>
