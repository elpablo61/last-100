// What You'd Do With Your Last $100 — make.fun entry.
// Writes the one-line entry to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At 2:47 a.m., Maya has $100 left: $40 on rent, $30 on groceries, $20 on the bus, and $10 on a lottery ticket — and if it were your last $100, you'd do the same, because the first $90 keeps you alive and the last $10 is the only part that still believes in you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The sealed scorer only accepts 1–280 characters; fail loudly instead of
// writing an entry the gate would score 0.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-280`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
