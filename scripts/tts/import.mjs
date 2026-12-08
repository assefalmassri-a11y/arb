// Cuts the generated batch recordings into one mp3 per word / dialogue line.
// Input: scripts/tts/batches.json (from prepare.mjs) and scripts/tts/jobs.json:
//   [{ "url": "<batch mp3>", "words": [[start, end], ...] }, ...]  one entry per batch,
//   word times as the voice service reports them (one pair per space-separated word).
// Output: public/audio/<id>.mp3. Needs ffmpeg. Runs in .github/workflows/import-tts.yml.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';

const dir = new URL('.', import.meta.url);
const batches = JSON.parse(readFileSync(new URL('batches.json', dir), 'utf8'));
const jobs = JSON.parse(readFileSync(new URL('jobs.json', dir), 'utf8'));
const OUT = 'public/audio';
const RATE = 16000; // analysis rate
const FRAME = RATE / 100; // 10 ms

mkdirSync(OUT, { recursive: true });
mkdirSync('/tmp/tts', { recursive: true });

async function download(url, file) {
  if (existsSync(url)) return url; // local file (testing)
  const res = await fetch(url);
  if (!res.ok) throw new Error(`download failed ${res.status}: ${url.slice(0, 80)}`);
  writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  return file;
}

/** Loudness per 10 ms frame. */
function energy(file) {
  const pcm = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-ac', '1', '-ar', String(RATE), '-f', 's16le', '-'], { maxBuffer: 1 << 28 });
  const s = new Int16Array(pcm.buffer, pcm.byteOffset, pcm.length / 2);
  const e = [];
  for (let i = 0; i + FRAME <= s.length; i += FRAME) {
    let sum = 0;
    for (let j = i; j < i + FRAME; j++) sum += s[j] * s[j];
    e.push(sum / FRAME);
  }
  return e;
}

/** The quietest moment between the end of one item and the start of the next. */
function quietest(e, from, to) {
  let a = Math.max(0, Math.floor(from * 100) - 8), b = Math.min(e.length - 1, Math.ceil(to * 100) + 8);
  let best = a;
  for (let i = a; i <= b; i++) if (e[i] < e[best]) best = i;
  return best / 100 + 0.005;
}

if (jobs.length !== batches.length) throw new Error(`jobs.json has ${jobs.length} batches, batches.json ${batches.length}`);
let n = 0;
for (const [b, batch] of batches.entries()) {
  const job = jobs[b];
  const total = batch.items.reduce((a, x) => a + x.words, 0);
  if (job.words.length !== total) throw new Error(`batch ${b}: ${job.words.length} word times for ${total} words`);
  const src = await download(job.url, `/tmp/tts/batch${b}.mp3`);
  const e = energy(src);
  const length = e.length / 100;
  // Item spans in seconds, from its first word's start to its last word's end.
  let w = 0;
  const spans = batch.items.map((it) => {
    const span = [job.words[w][0], job.words[w + it.words - 1][1]];
    w += it.words;
    return span;
  });
  const cuts = [0, ...spans.slice(1).map((s, i) => quietest(e, spans[i][1], s[0])), length];
  batch.items.forEach((it, i) => {
    const [from, to] = [cuts[i], cuts[i + 1]];
    const fade = Math.max(0, to - from - 0.03);
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', from.toFixed(3), '-to', to.toFixed(3), '-i', src,
      '-af', `afade=t=in:d=0.015,afade=t=out:st=${fade.toFixed(3)}:d=0.03`,
      '-ac', '1', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '64k', `${OUT}/${it.id}.mp3`]);
    n++;
  });
  console.log(`batch ${b}: ${batch.items.length} clips`);
}
console.log(`${n} clips written to ${OUT}/`);
