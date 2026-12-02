import { error } from '@sveltejs/kit';
import { ALTERNATIVES, findAlternative } from '$lib/comparisons/data.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => ALTERNATIVES.map((a) => ({ slug: a.slug }));

export const load: PageLoad = ({ params }) => {
	if (!findAlternative(params.slug)) error(404);
	return { slug: params.slug };
};
