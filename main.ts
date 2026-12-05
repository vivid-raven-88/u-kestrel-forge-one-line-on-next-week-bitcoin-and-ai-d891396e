// One Line on Next Week: Bitcoin and AI Agents
// Writes the prediction sentence to entry.txt in MAKEFUN_OUTPUT_DIR
// (default /output), per the kit's program/v1 harness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bitcoin rips 12% next week when ten thousand AI agents, all trained on the same dip-buying posts, buy the same dip in the same second.";

// Gate self-checks, one assertion per cap in the brief:
// UTF-8 text, 1 to 280 characters (counted as code points, as the
// gate counts), not only white space.
const chars = [...LINE].length;
if (chars < 1) {
  throw new Error("entry is empty, below the 1-character gate floor");
}
if (chars > 280) {
  throw new Error(`entry is ${chars} characters, above the 280 gate cap`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only white space");
}
// Guards for the judged beats: both subjects, the week ahead, and the
// specific commitment that makes the prediction bold.
for (const beat of ["Bitcoin", "AI agents", "next week", "12%"]) {
  if (!LINE.includes(beat)) {
    throw new Error(`entry lost a judged beat: ${beat}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
