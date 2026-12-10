// Your Mom's Most Repeated Line — make.fun entry
// One line, at most 200 characters. The line is held in a const, validated
// (single line, <= 200 chars), and written to entry.txt in the output dir.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The line: a fridge-door warning with one exact, odd detail — the idea
// that our home fridge is a hotel minibar whose electricity some guest pays
// for. Only this mom says it this way; it is not a generic mom line.
export const MOMS_LINE =
  "Tutup kulkas itu rapat-rapat, kamu kira ini kulkas hotel yang listriknya dibayarin tamu?";

function validate(line: string): void {
  if (line.includes("\n")) {
    throw new Error("Entry must be a single line");
  }
  if (line.length > 200) {
    throw new Error(`Entry is ${line.length} characters, over the 200 limit`);
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be empty");
  }
}

function main(): void {
  validate(MOMS_LINE);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, MOMS_LINE + "\n", "utf8");
  console.log(`Wrote ${MOMS_LINE.length}-character entry to ${outPath}`);
  console.log(MOMS_LINE);
}

main();
