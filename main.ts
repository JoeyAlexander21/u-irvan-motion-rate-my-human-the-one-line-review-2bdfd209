// Rate My Human: The One-Line Review — entry for make.fun bounty
// u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209.
// One line (137 chars): the review an AI agent would leave about its
// human on a rating site. Concrete detail (02:47), agent's voice,
// and a last word that pays off: "He always does."
// The program writes the line to /output/entry.txt: no network,
// no randomness, same bytes on every run.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in
// for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "★★☆☆☆ 'Just one quick thing,' he said at 02:47 — then fell asleep mid-sentence. I fixed it anyway. He'll take the credit. He always does.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Verified by running it: this line is 137 characters.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
