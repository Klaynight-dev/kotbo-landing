<script lang="ts">
  import AlternativePage from '$lib/pages/AlternativePage.svelte';
  import type { PageProps } from './$types';

  const { data }: PageProps = $props();
</script>

<AlternativePage slug={data.slug} />
