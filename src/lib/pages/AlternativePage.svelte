<script lang="ts">
  import { base } from '$app/paths';
  import { getLocale } from '$lib/i18n/state.svelte';
  import { COMPARE_ROUTE, alternativePath, homeOf } from '$lib/i18n/routes';
  import { ALTERNATIVES, findAlternative } from '$lib/comparisons/data.js';
  import { alternativeJsonLd } from '$lib/seo/jsonld.js';
  import Seo from '$lib/seo/Seo.svelte';
  import Shell from '$lib/v3/Shell.svelte';
  import AddButton from '$lib/v3/AddButton.svelte';
  import FaqList from '$lib/v3/FaqList.svelte';
  import ForumBar from '$lib/articles/ForumBar.svelte';

  const { slug }: { slug: string } = $props();

  const TEXT = {
    fr: {
      forum: 'comparatif',
      topic: 'Kotbo face aux autres bots Discord',
      demo: 'Fouiller la démo du dashboard',
      all: 'Tout le comparatif',
      tldr: 'En bref',
      tableTitle: (other: string) => `Kotbo vs ${other} : face-à-face`,
      criteria: 'Critère',
      whyTitle: (other: string) => `Pourquoi passer de ${other} à Kotbo`,
      keepTitle: (other: string) => `Quand garder ${other}`,
      stepsTitle: (other: string) => `Migrer depuis ${other} sans coupure`,
      faq: 'Questions fréquentes',
      others: 'Autres comparatifs',
      finalTitle: 'Essaie Kotbo sur ton serveur',
      finalBody: 'Gratuit pour démarrer, sans carte bancaire et sans limite de durée.',
      pricing: 'Voir les tarifs',
    },
    en: {
      forum: 'compare',
      topic: 'Kotbo compared with other Discord bots',
      demo: 'Dig through the dashboard demo',
      all: 'Full comparison',
      tldr: 'In short',
      tableTitle: (other: string) => `Kotbo vs ${other}: side-by-side`,
      criteria: 'Feature',
      whyTitle: (other: string) => `Why switch from ${other} to Kotbo`,
      keepTitle: (other: string) => `When to keep ${other}`,
      stepsTitle: (other: string) => `How to migrate from ${other}`,
      faq: 'Frequently asked questions',
      others: 'Other comparisons',
      finalTitle: 'Try Kotbo on your server',
      finalBody: 'Free to start, no credit card and no time limit.',
      pricing: 'See pricing',
    },
  };

  const locale = $derived(getLocale());
  const t = $derived(TEXT[locale]);
  const alt = $derived(findAlternative(slug)!);
  const text = $derived(alt.text[locale]);
  const others = $derived(ALTERNATIVES.filter((a) => a.slug !== slug));
</script>

<Seo
  title={text.title}
  description={text.description}
  path={alternativePath(slug, locale)}
  ogType="article"
  jsonLd={alternativeJsonLd(slug, locale)}
/>

<Shell>
  <div class="tafac-ui" style="--accent: {alt.accent}">
    <article aria-labelledby="alt-title" class="bg-[linear-gradient(180deg,color-mix(in_srgb,var(--accent)_13%,transparent),transparent_28rem)]">
      <div class="mx-auto max-w-7xl px-4 sm:px-6">
        <ForumBar post="Kotbo vs {alt.competitor}" forum={{ name: t.forum, href: `${base}${COMPARE_ROUTE[locale]}`, topic: t.topic }} />
      </div>

      <header class="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:pt-16">
        <div class="max-w-4xl">
          <h1 id="alt-title" class="text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl">{text.h1}</h1>
          <p class="mt-6 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">{text.lead}</p>
          <div class="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <AddButton content="alt-{slug}" size="lg" />
            <a href="/demo/" class="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{t.demo}</a>
            <a href="{base}{COMPARE_ROUTE[locale]}" class="inline-flex min-h-11 items-center font-semibold text-fog underline decoration-fog/30 underline-offset-4 hover:text-ink hover:decoration-ink">{t.all}</a>
          </div>
        </div>
      </header>

      <div class="mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 lg:pb-28 lg:pt-20">
        <div class="max-w-3xl space-y-16">
          <aside aria-label={t.tldr} class="rounded-2xl border border-line-2 bg-night-2 p-5 sm:p-6">
            <p class="text-xs font-semibold uppercase tracking-wider text-glow">{t.tldr}</p>
            <p class="mt-2 leading-relaxed text-ink">{text.tldr}</p>
          </aside>

          <section aria-labelledby="table-title">
            <span aria-hidden="true" class="mb-4 block h-1 w-12 rounded-full bg-[var(--accent)]"></span>
            <h2 id="table-title" class="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t.tableTitle(alt.competitor)}</h2>
            <div class="mt-6 overflow-x-auto rounded-2xl border border-line-2 bg-night-2">
              <table class="w-full min-w-[30rem] border-collapse text-left text-sm">
                <thead>
                  <tr class="border-b border-line-2 text-xs font-semibold uppercase tracking-wider text-fog">
                    <th scope="col" class="px-4 py-3.5">{t.criteria}</th>
                    <th scope="col" class="bg-[#4f46e5]/15 px-4 py-3.5 text-glow">Kotbo</th>
                    <th scope="col" class="px-4 py-3.5">{alt.competitor}</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-line">
                  {#each text.rows as row (row.label)}
                    <tr>
                      <th scope="row" class="px-4 py-3 font-semibold text-ink">{row.label}</th>
                      <td class="bg-[#4f46e5]/10 px-4 py-3 font-medium text-ink">{row.kotbo}</td>
                      <td class="px-4 py-3 text-mist">{row.other}</td>
                    </tr>
                  {/each}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="why-title">
            <span aria-hidden="true" class="mb-4 block h-1 w-12 rounded-full bg-[var(--accent)]"></span>
            <h2 id="why-title" class="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t.whyTitle(alt.competitor)}</h2>
            <ul class="mt-6 grid gap-4 sm:grid-cols-2">
              {#each text.whySwitch as item (item.title)}
                <li class="tf-card p-5">
                  <h3 class="font-display text-lg font-bold text-ink">{item.title}</h3>
                  <p class="mt-1.5 leading-relaxed text-fog">{item.body}</p>
                </li>
              {/each}
            </ul>
          </section>

          <section aria-labelledby="steps-title">
            <span aria-hidden="true" class="mb-4 block h-1 w-12 rounded-full bg-[var(--accent)]"></span>
            <h2 id="steps-title" class="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t.stepsTitle(alt.competitor)}</h2>
            <ol class="mt-6 space-y-3">
              {#each text.steps as step, n (step.title)}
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

          <section aria-labelledby="keep-title">
            <span aria-hidden="true" class="mb-4 block h-1 w-12 rounded-full bg-line-2"></span>
            <h2 id="keep-title" class="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{t.keepTitle(alt.competitor)}</h2>
            <ul class="mt-4 list-disc space-y-2.5 pl-5 leading-relaxed text-mist marker:text-fog">
              {#each text.whenKeep as line (line)}
                <li>{line}</li>
              {/each}
            </ul>
          </section>
        </div>
      </div>
    </article>

    {#if text.faq?.length}
      <section id="faq" aria-labelledby="faq-title" class="scroll-mt-20 bg-night-2 py-16 sm:py-24">
        <div class="mx-auto max-w-7xl px-4 sm:px-6">
          <div class="max-w-3xl">
            <h2 id="faq-title" class="text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl">{t.faq}</h2>
            <div class="mt-10"><FaqList items={text.faq} trackAs="alt-{slug}-q" level="h3" /></div>
          </div>
        </div>
      </section>
    {/if}

    <nav aria-labelledby="others-title" class="py-16 sm:py-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="others-title" class="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{t.others}</h2>
        <ul class="mt-6 flex flex-wrap gap-3">
          {#each others as other (other.slug)}
            <li>
              <a
                href="{base}{alternativePath(other.slug, locale)}"
                class="inline-flex min-h-11 items-center rounded-xl border border-line-2 bg-night-2 px-4 text-sm font-semibold text-ink transition-colors hover:border-glow hover:text-glow"
              >
                Kotbo vs {other.competitor}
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
          <AddButton content="alt-{slug}-final" size="lg" />
          <a href="{base}{homeOf(locale)}#prix" class="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{t.pricing}</a>
        </div>
      </div>
    </section>
  </div>
</Shell>
