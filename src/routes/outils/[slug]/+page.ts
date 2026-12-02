import { error } from '@sveltejs/kit';
import { TOOLS, findToolBySlug } from '$lib/tools/data.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => TOOLS.map((t) => ({ slug: t.slug.fr }));

export const load: PageLoad = ({ params }) => {
	const tool = findToolBySlug(params.slug, 'fr');
	if (!tool) error(404);
	return { toolKey: tool.key };
};
