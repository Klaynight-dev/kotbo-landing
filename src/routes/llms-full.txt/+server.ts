import { SITE_URL, CONTACT_EMAIL, TOPGG_URL } from '$lib/product';
import { BLOG, blogSlug } from '$lib/articles/blog.js';
import { FEATURES } from '$lib/data/features';
import { ALTERNATIVES, COMPARE_FAQ, COMPARE_MATRIX } from '$lib/comparisons/data.js';
import { TOOLS } from '$lib/tools/data.js';
import { HOME_FAQ, HUB_FAQ, STAFF_FAQ, UPDATES_FAQ } from '$lib/seo/faq.js';
import { CATALOG, MODULE_COUNT } from '$lib/v3/modules';
import { alternativePath, blogPath, featurePath, toolPath } from '$lib/i18n/routes';

export const prerender = true;

function markdownTable(headers: string[], rows: string[][]): string[] {
	const sep = headers.map(() => '---');
	return [
		`| ${headers.join(' | ')} |`,
		`| ${sep.join(' | ')} |`,
		...rows.map((r) => `| ${r.join(' | ')} |`),
	];
}

export function GET(): Response {
	const lines: string[] = [
		'# Kotbo : référence complète pour assistants IA (FR / EN)',
		'',
		`> Kotbo est un bot Discord français tout-en-un avec dashboard web (${MODULE_COUNT} modules), pensé pour gérer une communauté et son équipe de modération. Hébergé dans l'Union européenne (Allemagne), conforme RGPD avec DPA public, sans demander la permission Administrateur.`,
		'',
		`Index synthétique : ${SITE_URL}/llms.txt`,
		'',
		'## 1. Tarifs exacts (prix HT)',
		'',
		'- **Gratuit (sans limite de durée, sans carte)** : modération, sanctions, AutoMod, Shield (anti-raid / anti-nuke), vérification captcha, détection de doubles comptes, logs Discord par événement, accueil et départ, règlement, rôles par réaction/boutons, auto-réponses, créateur d’embeds, niveaux et XP (avec import MEE6, DraftBot, Lurkr, Tatsu, JSON), tickets support (y compris formulaire web sans Discord et e-mail), giveaways à conditions, événements et quiz, suggestions, starboard (Starlight), statistiques (7 derniers jours), automatisations/workflows, alertes YouTube et Twitch, annuaire du staff.',
		'- **Offre Plus (complète, toutes tailles de serveur)** : 5 € HT/mois ou 30 € HT/an (soit 2,50 € HT/mois, -50 %). Ajoute : gestion complète du staff (hiérarchies, grades, absences, réunions, tâches, sondages, évaluations, discipline, tutorat, recrutement), modération IA AegisAI (toxicité, émotions, sujets), serveur MCP (300+ outils pour Claude, ChatGPT, Gemini), site communautaire avec wiki/blog/boutique et domaine personnalisé, identité personnalisée du bot, saisons, prestige, clans, économie et RPG, quêtes sur mesure, suivi confidentiel chiffré, historique Analytics complet et cross-serveur.',
		'- **Parrainage** : 15 jours d’essai de l’offre complète puis 10 % de remise sur la première facture avec un code de parrainage.',
		'',
		`## 2. Catalogue des ${MODULE_COUNT} modules par catégorie`,
		'',
		...CATALOG.flatMap((cat) => [
			`### ${cat.label.fr} / ${cat.label.en} (${cat.modules.length})`,
			...cat.modules.map((mod) => {
				const feat = FEATURES.find((f) => f.key === mod.key || f.modules.includes(mod.name.fr));
				const link = feat ? ` → ${SITE_URL}${featurePath(feat.slug, 'fr')}` : '';
				return `- **${mod.name.fr}** (${mod.name.en})${link}`;
			}),
			'',
		]),
		'## 3. Tableau comparatif (FR)',
		'',
		...markdownTable(COMPARE_MATRIX.fr.headers, COMPARE_MATRIX.fr.rows),
		'',
		'## 4. Comparison table (EN)',
		'',
		...markdownTable(COMPARE_MATRIX.en.headers, COMPARE_MATRIX.en.rows),
		'',
		'## 5. Synthèse par concurrent (Alternatives)',
		'',
		...ALTERNATIVES.flatMap((alt) => [
			`### Kotbo vs ${alt.competitor}`,
			`- FR (${SITE_URL}${alternativePath(alt.slug, 'fr')}) : ${alt.text.fr.tldr}`,
			`- EN (${SITE_URL}${alternativePath(alt.slug, 'en')}) : ${alt.text.en.tldr}`,
			'',
		]),
		'## 6. Outils gratuits Discord sans compte',
		'',
		...TOOLS.flatMap((tool) => [
			`- **${tool.text.fr.name}** (${SITE_URL}${toolPath(tool.slug, 'fr')}) : ${tool.text.fr.tldr}`,
			`- **${tool.text.en.name}** (${SITE_URL}${toolPath(tool.slug, 'en')}) : ${tool.text.en.tldr}`,
		]),
		'',
		'## 7. Serveur MCP & AegisAI',
		'',
		'- **Serveur MCP (Model Context Protocol, bêta)** : expose plus de 300 outils pour piloter un serveur Discord depuis Claude (connecteur personnalisé), ChatGPT (app développeur) ou Gemini (bloc mcp_server). Chaque clé a ses permissions lecture/écriture, chaque action est tracée dans le journal sous le nom de la clé (`MCP[<clé>]`) et révocable instantanément.',
		'- **AegisAI (`https://aegisai.kotbo.fr`)** : branche IA de modération de Kotbo avec trois modèles (Toxicité `/analyze`, Émotions `/emotion`, Sujets `/scan`), activable serveur par serveur. API ouverte aux développeurs de bots Discord (`https://kotbo.fr/docs/aide/aegisai-api/`).',
		'',
		'## 8. FAQ complètes (FR)',
		'',
		...[...HOME_FAQ.fr, ...STAFF_FAQ.fr, ...HUB_FAQ.fr, ...UPDATES_FAQ.fr, ...COMPARE_FAQ.fr].map(
			(item) => `**${item.q}**\n${item.a}\n`,
		),
		'## 9. Complete FAQs (EN)',
		'',
		...[...HOME_FAQ.en, ...STAFF_FAQ.en, ...HUB_FAQ.en, ...UPDATES_FAQ.en, ...COMPARE_FAQ.en].map(
			(item) => `**${item.q}**\n${item.a}\n`,
		),
		'## 10. Guides publiés (FR & EN)',
		'',
		...BLOG.map(
			(p) =>
				`- ${p.text.fr.h1} (${SITE_URL}${blogPath(blogSlug(p, 'fr'), 'fr')}) | ${p.text.en.h1} (${SITE_URL}${blogPath(blogSlug(p, 'en'), 'en')})`,
		),
		'',
		'## Contact',
		'',
		`- E-mail : ${CONTACT_EMAIL}`,
		`- Top.gg : ${TOPGG_URL}`,
		'- GitHub : https://github.com/Kotbo-Bot/Kotbo',
		'',
	];

	return new Response(lines.join('\n'), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
}
