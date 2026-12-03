// Entry for make.fun's "Apakah semua air sama?" bounty
// (u-coral-stork-91-apakah-semua-air-sama-09b3382a), Node 22, stdlib only.
//
// The task: answer in ONE line, in Indonesian, whether all water is the
// same and why. An AI comedy judge compares answers two at a time and
// picks the wittier, sharper, clearer, more original one, weighing first
// whether the line really answers the question with a reason, then wit,
// sharpness, clarity and originality.
//
// The line below is built for that brief. It answers "no" with one crisp
// reason: rain water, sea water and your tears are all H2O, but each meets
// a different fate — one is drunk, one is swallowed by the waves, one only
// comes out when you lose. Same molecule, three destinies; the joke lands
// because the third fate is the one every reader recognises. The finished
// line runs 137 characters, inside the 140-character gate with room to
// spare, and stays one line as the brief demands.
//
// The program writes the line to /output/entry.txt and, before it does,
// checks it against the gate so a bad line fails loudly here instead of
// silently at the gate: UTF-8 text, 1 to 140 characters, not only
// whitespace, a single line. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The answer itself. Kept as one plain string so the file the judge reads
// is exactly these words, byte for byte — the trailing newline the program
// adds is the file's line ending, not part of the joke.
const LINE =
  "Tidak — air hujan, air laut, dan air matamu semua H2O, tapi yang satu diminum, yang satu ditelan ombak, yang satu keluar saat kamu kalah.";

const MAX_CHARS = 140;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const problems = checkLine(LINE, MAX_CHARS);
if (problems.length > 0) {
  for (const p of problems) console.error(p);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);

/** Every gate limit the line breaks, one message each. */
function checkLine(line: string, maxChars: number): string[] {
  const found: string[] = [];
  if (line.trim().length === 0) {
    found.push('empty: the line is only whitespace');
  }
  if (line.length > maxChars) {
    found.push(`too long: the line is ${line.length} chars (max ${maxChars})`);
  }
  if (line.includes('\n')) {
    found.push('not one line: the line contains a newline');
  }
  return found;
}
