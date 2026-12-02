<script lang="ts">
  import ToolPage from '$lib/pages/ToolPage.svelte';
  import type { PageProps } from './$types';

  const { data }: PageProps = $props();
</script>

<ToolPage toolKey={data.toolKey} />
