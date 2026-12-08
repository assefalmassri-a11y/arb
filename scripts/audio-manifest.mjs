// Lists the recordings in public/audio/ as lib/audio-manifest.json ({ "<id>": "<file>" }).
// Runs before every build (npm "prebuild"), so adding a file to public/audio/ is enough.
import { readdirSync, writeFileSync } from 'node:fs';

const AUDIO = /\.(mp3|m4a|mp4|webm|ogg|wav)$/i;
const files = readdirSync('public/audio').filter((f) => AUDIO.test(f)).sort();
const manifest = Object.fromEntries(files.map((f) => [f.replace(AUDIO, ''), f]));
writeFileSync('lib/audio-manifest.json', JSON.stringify(manifest, null, 1) + '\n');
console.log(`audio manifest: ${files.length} recording(s)`);
