// One Line to Your Past Self Before That Trade
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (UTF-8,
// 1-280 characters, single line, no trailing newline) and echoes it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Hey, past me, put the phone down before that 50x 'obvious bounce' at 3:07 a.m.: it wicks 0.4% through your stop, liquidates the $1,800 rent money to the cent, then moons 18% without you — that's not conviction, that's insomnia with leverage.";

// Self-check the gate before writing anything.
const chars = [...LINE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Verify the written bytes round-trip exactly.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("written entry.txt does not match the intended line");
}
if ([...written].length !== chars) {
  throw new Error("written entry.txt character count mismatch");
}

console.log(LINE);
