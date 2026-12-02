<script lang="ts">
  import { getLocale } from '$lib/i18n/state.svelte';
  import { Embed as DiscordEmbed, type EmbedView } from '@arcscord/discord-ui-svelte';
  import Surface from '$lib/playground/discord/Surface.svelte';
  import Message from '$lib/playground/discord/Message.svelte';
  import { KOTBO_AVATAR } from '$lib/playground/discord/theme';

  type FieldDraft = { id: number; name: string; value: string; inline: boolean };

  const SWATCHES = ['#4f46e5', '#2dd4bf', '#4ade80', '#fbbf24', '#fb923c', '#f87171'];

  const TEXT = {
    fr: {
      authorLabel: 'Auteur (facultatif)',
      titleLabel: 'Titre',
      urlLabel: 'Lien du titre (URL)',
      colorLabel: 'Couleur',
      descLabel: 'Description (Markdown Discord accepté)',
      fieldsLabel: 'Champs (fields)',
      addField: '+ Ajouter un champ',
      fieldName: 'Nom du champ',
      fieldValue: 'Valeur',
      inline: 'En ligne',
      remove: 'Supprimer',
      footerLabel: 'Pied de page (footer)',
      previewTab: 'Aperçu Discord',
      jsonTab: 'JSON brut',
      copyJson: 'Copier le JSON',
      copied: 'Copié',
      sampleAuthor: 'Annonce du serveur',
      sampleTitle: 'Soirée tournois et récompenses vendredi 21 h',
      sampleDesc: 'Rendez-vous dans le salon vocal **#tournoi**. Les inscriptions ferment à 20 h 45.',
      sampleFields: [
        { id: 1, name: 'Jeu', value: 'Valorant (5v5)', inline: true },
        { id: 2, name: 'Récompense', value: 'Rôle @Champion + XP bonus', inline: true },
      ],
      sampleFooter: 'Organisé par le staff',
    },
    en: {
      authorLabel: 'Author (optional)',
      titleLabel: 'Title',
      urlLabel: 'Title link (URL)',
      colorLabel: 'Color',
      descLabel: 'Description (Discord Markdown supported)',
      fieldsLabel: 'Fields',
      addField: '+ Add field',
      fieldName: 'Field name',
      fieldValue: 'Value',
      inline: 'Inline',
      remove: 'Remove',
      footerLabel: 'Footer text',
      previewTab: 'Discord preview',
      jsonTab: 'Raw JSON',
      copyJson: 'Copy JSON',
      copied: 'Copied',
      sampleAuthor: 'Server announcement',
      sampleTitle: 'Friday 9 PM tournament and rewards',
      sampleDesc: 'Join us in **#tournament-voice**. Check-in closes at 8:45 PM.',
      sampleFields: [
        { id: 1, name: 'Game', value: 'Valorant (5v5)', inline: true },
        { id: 2, name: 'Prize', value: '@Champion role + bonus XP', inline: true },
      ],
      sampleFooter: 'Hosted by staff',
    },
  };

  const locale = $derived(getLocale());
  const t = $derived(TEXT[locale]);

  let initializedLocale = '';
  let author = $state('');
  let title = $state('');
  let url = $state('');
  let color = $state('#4f46e5');
  let description = $state('');
  let footer = $state('');
  let fields = $state<FieldDraft[]>([]);
  let nextId = 10;
  let tab = $state<'preview' | 'json'>('preview');
  let copied = $state(false);
  let timer: ReturnType<typeof setTimeout> | undefined;

  $effect(() => {
    if (initializedLocale === locale) return;
    initializedLocale = locale;
    const sample = TEXT[locale];
    author = sample.sampleAuthor;
    title = sample.sampleTitle;
    description = sample.sampleDesc;
    fields = sample.sampleFields.map((f) => ({ ...f }));
    footer = sample.sampleFooter;
  });

  function addField() {
    if (fields.length >= 25) return;
    nextId += 1;
    fields = [...fields, { id: nextId, name: locale === 'fr' ? 'Titre' : 'Field', value: '…', inline: true }];
  }

  function removeField(id: number) {
    fields = fields.filter((f) => f.id !== id);
  }

  const embedView: EmbedView = $derived({
    id: 'builder-embed',
    color,
    author: author.trim() ? { name: author.trim() } : undefined,
    title: title.trim() || undefined,
    url: url.trim() || undefined,
    description: description.trim() || undefined,
    fields: fields
      .filter((f) => f.name.trim() || f.value.trim())
      .map((f) => ({ id: String(f.id), name: f.name || '\u200b', value: f.value || '\u200b', inline: f.inline })),
    footer: footer.trim() ? { text: footer.trim() } : undefined,
  });

  const jsonPayload = $derived.by(() => {
    const obj: Record<string, unknown> = {};
    if (author.trim()) obj.author = { name: author.trim() };
    if (title.trim()) obj.title = title.trim();
    if (url.trim()) obj.url = url.trim();
    if (description.trim()) obj.description = description.trim();
    const hex = color.replace('#', '');
    if (/^[0-9a-fA-F]{6}$/.test(hex)) obj.color = Number.parseInt(hex, 16);
    const cleanFields = fields
      .filter((f) => f.name.trim() || f.value.trim())
      .map((f) => ({ name: f.name || '\u200b', value: f.value || '\u200b', inline: f.inline }));
    if (cleanFields.length) obj.fields = cleanFields;
    if (footer.trim()) obj.footer = { text: footer.trim() };
    return JSON.stringify({ embeds: [obj] }, null, 2);
  });

  async function copyJson() {
    try {
      await navigator.clipboard.writeText(jsonPayload);
      copied = true;
      clearTimeout(timer);
      timer = setTimeout(() => (copied = false), 1800);
    } catch {
      /* Presse-papiers bloqué */
    }
  }
</script>

<div class="tf-card p-5 sm:p-8">
  <div class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
    <div class="space-y-4">
      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <label for="emb-author" class="block text-xs font-semibold uppercase tracking-wider text-fog">{t.authorLabel}</label>
          <input id="emb-author" type="text" maxlength="256" bind:value={author} class="mt-1.5 h-11 w-full rounded-xl border border-line-2 bg-night-3 px-3.5 text-sm text-ink focus:border-glow focus:outline-none" />
        </div>
        <div>
          <span class="block text-xs font-semibold uppercase tracking-wider text-fog">{t.colorLabel}</span>
          <div class="mt-1.5 flex h-11 items-center gap-2 rounded-xl border border-line-2 bg-night-3 px-3">
            <input type="color" aria-label={t.colorLabel} bind:value={color} class="h-7 w-7 cursor-pointer rounded border-0 bg-transparent p-0" />
            {#each SWATCHES as sw (sw)}
              <button type="button" aria-label={sw} onclick={() => (color = sw)} style="background:{sw}" class="h-5 w-5 rounded-full border border-white/20 {color === sw ? 'ring-2 ring-ink' : ''}"></button>
            {/each}
          </div>
        </div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <label for="emb-title" class="block text-xs font-semibold uppercase tracking-wider text-fog">{t.titleLabel}</label>
          <input id="emb-title" type="text" maxlength="256" bind:value={title} class="mt-1.5 h-11 w-full rounded-xl border border-line-2 bg-night-3 px-3.5 text-sm text-ink focus:border-glow focus:outline-none" />
        </div>
        <div>
          <label for="emb-url" class="block text-xs font-semibold uppercase tracking-wider text-fog">{t.urlLabel}</label>
          <input id="emb-url" type="url" placeholder="https://kotbo.fr" bind:value={url} class="mt-1.5 h-11 w-full rounded-xl border border-line-2 bg-night-3 px-3.5 text-sm text-ink placeholder:text-fog/50 focus:border-glow focus:outline-none" />
        </div>
      </div>

      <div>
        <label for="emb-desc" class="block text-xs font-semibold uppercase tracking-wider text-fog">{t.descLabel}</label>
        <textarea id="emb-desc" rows="4" maxlength="4096" bind:value={description} class="mt-1.5 w-full rounded-xl border border-line-2 bg-night-3 p-3.5 text-sm leading-relaxed text-ink focus:border-glow focus:outline-none"></textarea>
      </div>

      <div>
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-fog">{t.fieldsLabel} ({fields.length}/25)</span>
          <button type="button" onclick={addField} disabled={fields.length >= 25} class="min-h-9 rounded-lg border border-line-2 bg-night-3 px-3 text-xs font-semibold text-glow hover:border-glow disabled:opacity-40">{t.addField}</button>
        </div>
        {#if fields.length}
          <ul class="mt-2 space-y-2">
            {#each fields as field (field.id)}
              <li class="rounded-xl border border-line bg-night-3 p-3">
                <div class="flex flex-wrap items-center gap-2">
                  <input type="text" aria-label={t.fieldName} placeholder={t.fieldName} bind:value={field.name} class="h-9 min-w-0 flex-1 rounded-lg border border-line-2 bg-night-2 px-2.5 text-xs font-semibold text-ink focus:border-glow focus:outline-none" />
                  <label class="inline-flex min-h-9 cursor-pointer items-center gap-1.5 px-2 text-xs text-mist">
                    <input type="checkbox" bind:checked={field.inline} class="accent-[#4f46e5]" />
                    <span>{t.inline}</span>
                  </label>
                  <button type="button" onclick={() => removeField(field.id)} class="min-h-9 rounded-lg px-2 text-xs font-semibold text-alarm hover:bg-alarm/10">{t.remove}</button>
                </div>
                <input type="text" aria-label={t.fieldValue} placeholder={t.fieldValue} bind:value={field.value} class="mt-2 h-9 w-full rounded-lg border border-line-2 bg-night-2 px-2.5 text-xs text-mist focus:border-glow focus:outline-none" />
              </li>
            {/each}
          </ul>
        {/if}
      </div>

      <div>
        <label for="emb-footer" class="block text-xs font-semibold uppercase tracking-wider text-fog">{t.footerLabel}</label>
        <input id="emb-footer" type="text" maxlength="2048" bind:value={footer} class="mt-1.5 h-11 w-full rounded-xl border border-line-2 bg-night-3 px-3.5 text-sm text-ink focus:border-glow focus:outline-none" />
      </div>
    </div>

    <div class="min-w-0">
      <div class="flex items-center justify-between gap-2">
        <div role="tablist" class="tab-group">
          <button type="button" role="tab" aria-selected={tab === 'preview'} onclick={() => (tab = 'preview')} class="tab-button {tab === 'preview' ? 'active' : ''}">{t.previewTab}</button>
          <button type="button" role="tab" aria-selected={tab === 'json'} onclick={() => (tab = 'json')} class="tab-button {tab === 'json' ? 'active' : ''}">{t.jsonTab}</button>
        </div>
        <button type="button" onclick={copyJson} class="min-h-10 rounded-xl border border-line-2 bg-night-3 px-4 text-xs font-semibold text-ink hover:border-glow">
          {copied ? t.copied : t.copyJson}
        </button>
      </div>

      {#if tab === 'preview'}
        <div class="mt-4">
          <Surface class="overflow-hidden rounded-2xl">
            <Message author="Kotbo" bot avatar={KOTBO_AVATAR} time="21:00">
              <div class="mt-1.5 max-w-128">
                <DiscordEmbed embed={embedView} />
              </div>
            </Message>
          </Surface>
        </div>
      {:else}
        <pre class="mt-4 max-h-[32rem] overflow-auto rounded-2xl border border-line-2 bg-night-3 p-4 font-mono text-xs leading-relaxed text-mist"><code>{jsonPayload}</code></pre>
      {/if}
    </div>
  </div>
</div>
