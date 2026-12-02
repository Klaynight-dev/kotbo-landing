/**
 * Avant chaque build : récupère un instantané des statistiques publiques
 * (`api.kotbo.fr/api/public/stats`) et l'écrit dans `src/lib/data/stats-snapshot.json`.
 *
 * Ainsi, les robots des moteurs et assistants IA (qui n'exécutent pas toujours
 * JavaScript) lisent les vrais serveurs et chiffres directement dans le HTML
 * prérendu, sans attendre l'hydratation client.
 *
 * Comme `fetch-features.mjs`, le build ne dépend jamais de l'API : en cas
 * d'échec ou de mode hors-ligne (`FEATURE_PAGES_OFFLINE=1` ou `STATS_OFFLINE=1`),
 * le fichier du dépôt reste intact.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const URL_DEFAULT = 'https://api.kotbo.fr/api/public/stats';
const TARGET = fileURLToPath(new URL('../src/lib/data/stats-snapshot.json', import.meta.url));
const LOCAL_ICONS = new Set(['506029988680695818', '913791560615854120', '1477350874740424986']);

function sanitizeIcon(url) {
  if (typeof url !== 'string') return '';
  if (url.startsWith('/api/')) return `https://api.kotbo.fr${url}`;
  const id = url.match(/^https:\/\/cdn\.discordapp\.com\/icons\/(\d+)\//)?.[1];
  return id && LOCAL_ICONS.has(id) ? `/communities/${id}.webp` : '';
}

function keep(reason) {
  const current = JSON.parse(readFileSync(TARGET, 'utf8'));
  console.warn(`[fetch-stats] ${reason} : instantané conservé (${current.totalGuilds ?? 0} serveurs).`);
}

async function main() {
  if (process.env.FEATURE_PAGES_OFFLINE === '1' || process.env.STATS_OFFLINE === '1') {
    return keep('appel désactivé');
  }

  const url = process.env.STATS_ENDPOINT || URL_DEFAULT;
  let body;
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(10_000), headers: { Accept: 'application/json' } });
    if (!response.ok) return keep(`l'API répond ${response.status}`);
    body = await response.json();
  } catch (err) {
    return keep(`API injoignable (${err instanceof Error ? err.message : err})`);
  }

  const totalGuilds = Number(body?.totalGuilds) || 0;
  const totalUsers = Number(body?.totalUsers) || 0;
  if (totalGuilds <= 0) return keep('aucune donnée valide');

  const snapshot = {
    totalGuilds,
    totalUsers,
    bots: Array.isArray(body.bots) ? body.bots : [],
    servers: Array.isArray(body.servers)
      ? body.servers.map((s) => ({
          name: String(s?.name ?? ''),
          iconUrl: sanitizeIcon(s?.iconUrl),
          memberCount: Number(s?.memberCount) || 0,
          description: String(s?.description ?? ''),
        }))
      : [],
  };

  writeFileSync(TARGET, `${JSON.stringify(snapshot, null, 2)}\n`);
  console.log(`[fetch-stats] instantané écrit (${totalGuilds} serveurs, ${snapshot.servers.length} vitrines).`);
}

await main();
