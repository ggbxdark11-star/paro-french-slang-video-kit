import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';

const cues = JSON.parse(readFileSync('src/french-slang-timing.json', 'utf8'));
assert.equal(cues[0].frame, 0);
for (let i = 0; i < cues.length - 1; i++) {
  assert.equal(cues[i].frame + cues[i].frames, cues[i + 1].frame);
}
assert.equal(cues.at(-1).frame + cues.at(-1).frames, 20400);

const required = [
  'public/bg/background-clean.jpg',
  'public/brand/af-flag.png',
  'public/brand/fr-flag.png',
  'public/fonts/inter-latin-800-normal.woff2',
  'public/fonts/noto-sans-arabic-arabic-700-normal.woff2',
  'public/vo/french-slang-nico-continuous.wav',
];
for (const file of required) assert.ok(existsSync(file), `Missing ${file}`);
console.log(`Checked ${cues.length} continuous cues and core assets.`);
