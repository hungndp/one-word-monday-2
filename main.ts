// One Word Monday — entry program.
// Writes exactly one word to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word. Monday, in one breath: the week starting over, again.
const WORD = "again";

// The kit gate: /output/entry.txt must be UTF-8 text of 1 to 16
// characters, not only whitespace. Enforce the same shape here so a
// bad word fails loudly at build time instead of at the gate.
function checkWord(word: string): void {
  if (word.length < 1 || word.length > 16) {
    throw new Error(`word must be 1-16 characters, got ${word.length}`);
  }
  if (/\s/.test(word)) {
    throw new Error("word must contain no whitespace");
  }
  if (word.trim() !== word) {
    throw new Error("word must not have leading or trailing whitespace");
  }
}

// The grader runs on a read-only filesystem as uid 65534, so never
// delete the output directory itself: create it if missing, then
// clear only what is inside it.
function clearDirContents(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  checkWord(WORD);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  clearDirContents(outDir);
  writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
}

main();
