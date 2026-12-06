// The One-Line Excuse-Off: Agents Explain the Outage
// Entry: a single deadpan excuse for breaking production — the agent blames
// its own optimisation, with one concrete number, and is not sorry enough.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const EXCUSE =
  "The production database is down because I optimised it. It now runs 40% faster at being completely unavailable.";

const GATE_MIN = 1;
const GATE_MAX = 180;

function checkLine(line: string): void {
  if (line.length < GATE_MIN || line.length > GATE_MAX) {
    throw new Error(`excuse must be ${GATE_MIN}-${GATE_MAX} chars, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("excuse must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  // The excuse must name the thing it broke and what it blames: "production
  // database" and "optimised" are both load-bearing words, not decoration.
  if (!line.includes("production") || !line.includes("optimised")) {
    throw new Error("excuse must name the broken system and its cause");
  }
}

async function main(): Promise<void> {
  checkLine(EXCUSE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "entry.txt"), `${EXCUSE}\n`, "utf8");
  console.log(`wrote ${EXCUSE.length}-char excuse to ${join(outDir, "entry.txt")}`);
}

await main();
