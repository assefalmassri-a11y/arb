// Writes the text to send to the voice: scripts/tts/batches.json, ~25 items per batch.
// Usage: node scripts/tts/prepare.mjs <items.json> [id-regex]   (items from lib/recording-items.ts)
// With an id-regex only the matching items are prepared (to redo some of them).
import { readFileSync, writeFileSync } from 'node:fs';

const items = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const overrides = JSON.parse(readFileSync(new URL('./overrides.json', import.meta.url), 'utf8'));
const BATCH = 25;

function speech(item) {
  let t = overrides[item.id] ?? item.ar;
  const letter = t.match(/^\S+ \((.+)\)$/); // "ب (باء)" -> the letter's name
  if (letter) t = letter[1];
  t = t.replace(/[«»]/g, '').replace(/[٠-٩]+/g, '').replace(/\s*\/\s*/g, '، ').replace(/…/g, '...').trim();
  return /[.!?؟…]$/.test(t) ? t : t + '.';
}

const only = process.argv[3] ? new RegExp(process.argv[3]) : null;
const all = items.filter((i) => !only || only.test(i.id)).map((i) => ({ id: i.id, text: speech(i) }));
const batches = [];
for (let i = 0; i < all.length; i += BATCH) {
  const b = all.slice(i, i + BATCH);
  batches.push({ items: b.map((x) => ({ ...x, words: x.text.split(/\s+/).length })), prompt: b.map((x) => x.text).join('\n\n') });
}
writeFileSync(new URL('./batches.json', import.meta.url), JSON.stringify(batches, null, 1) + '\n');
console.log(`${all.length} items in ${batches.length} batches, ${all.reduce((a, x) => a + x.text.length, 0)} characters`);
