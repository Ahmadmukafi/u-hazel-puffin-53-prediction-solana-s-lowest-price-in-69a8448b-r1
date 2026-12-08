import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "$55.87 — SOL sweeps the Dec 6 low at $56.49, stops hunted below $58.68, but buyers defend the Dec 5 wick zone before $53.02.";

// Prediction call: a sweep below the Dec 6 low that holds above the Dec 5 wick.
if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry length ${entry.length} outside 1-180`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
