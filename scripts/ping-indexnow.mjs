/**
 * Post-déploiement : envoie la liste des URLs du sitemap à IndexNow (Bing, Yandex,
 * et par ricochet ChatGPT Search qui s'appuie sur Bing).
 *
 * Sans `INDEXNOW_KEY`, le script n'échoue jamais et laisse le déploiement vert.
 * En CI, la clé est d'abord écrite dans `build/<clé>.txt` avant l'upload Pages.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const HOST = 'kotbo.fr';
const SITEMAP_PATH = fileURLToPath(new URL('../build/sitemap.xml', import.meta.url));
const BUILD_DIR = fileURLToPath(new URL('../build', import.meta.url));

async function main() {
  const key = process.env.INDEXNOW_KEY?.trim();
  if (!key) {
    console.log('[indexnow] INDEXNOW_KEY non définie : envoi ignoré.');
    return;
  }

  if (!existsSync(SITEMAP_PATH)) {
    console.warn('[indexnow] build/sitemap.xml introuvable : envoi ignoré.');
    return;
  }

  // Assure la présence du fichier de vérification si le script est exécuté localement avant upload.
  writeFileSync(`${BUILD_DIR}/${key}.txt`, `${key}\n`);

  const xml = readFileSync(SITEMAP_PATH, 'utf8');
  const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).filter(Boolean);
  if (urlList.length === 0) {
    console.warn('[indexnow] Aucune URL trouvée dans sitemap.xml.');
    return;
  }

  try {
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      signal: AbortSignal.timeout(15_000),
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: HOST,
        key,
        keyLocation: `https://${HOST}/${key}.txt`,
        urlList,
      }),
    });
    console.log(`[indexnow] ${urlList.length} URLs soumises (HTTP ${response.status}).`);
  } catch (err) {
    console.warn(`[indexnow] échec de soumission (${err instanceof Error ? err.message : err}).`);
  }
}

await main();
