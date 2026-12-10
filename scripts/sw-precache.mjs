// Writes the offline file list into out/sw.js after `next build`.
// Every built file gets a short content hash, so the service worker downloads
// only what changed and picks up new pages and audio on its own.
// Groups: core (app code, icons, start page) is cached on install; each
// language's pages and the audio are cached once the learner opens the site.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const OUT = 'out';
const LOCALES = ['en', 'sv', 'ar', 'de', 'fr', 'ru', 'uk'];
const AUDIO = /\.(mp3|m4a|mp4|webm|ogg|wav)$/i;
const SKIP = new Set(['sw.js', '.nojekyll']);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

// SHA-256, so the worker can check each download against it (crypto.subtle has no MD5).
const rev = (file) => createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 16);
/** URL relative to the site base: folder pages are served as "path/". */
const urlOf = (rel) => (rel === 'index.html' ? '' : rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel);

const manifest = { version: '', core: [], locales: Object.fromEntries(LOCALES.map((l) => [l, []])), audio: [] };
for (const file of walk(OUT).sort()) {
  const rel = relative(OUT, file).split(sep).join('/');
  if (SKIP.has(rel)) continue;
  const top = rel.split('/')[0];
  const entry = [urlOf(rel), rev(file)];
  if (top === 'audio') {
    if (AUDIO.test(rel)) manifest.audio.push(entry);
  } else if (LOCALES.includes(top)) manifest.locales[top].push(entry);
  else manifest.core.push(entry);
}
manifest.version = createHash('md5').update(JSON.stringify(manifest)).digest('hex').slice(0, 10);

const swPath = join(OUT, 'sw.js');
const sw = readFileSync(swPath, 'utf8');
const MARK = /const PRECACHE = .*; \/\/ filled in by scripts\/sw-precache\.mjs/;
if (!MARK.test(sw)) throw new Error('sw.js: precache marker not found');
writeFileSync(swPath, sw.replace(MARK, () => `const PRECACHE = ${JSON.stringify(manifest)};`));

const count = manifest.core.length + manifest.audio.length + Object.values(manifest.locales).reduce((a, l) => a + l.length, 0);
console.log(`service worker: ${count} files listed for offline use (version ${manifest.version})`);
