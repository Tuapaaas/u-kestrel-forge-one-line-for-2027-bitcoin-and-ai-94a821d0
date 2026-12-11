// One Line for 2027: Bitcoin and AI
// A single honest forecast, written to /output/entry.txt.
// The thought: machine payments suit bitcoin's permissionless rails,
// especially Lightning for small, fast settlement between agents.
// But cards, stablecoins, and platform credits already fit billing
// systems, so adoption should be real yet remain a small niche.
// That tension is the checkable claim: by December 2027, visible
// use on a major platform, but still under 1% of agent payments.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "I expect by December 2027 at least one major AI-agent platform will let agents pay for compute or API calls in bitcoin over Lightning, yet bitcoin will stay under 1% of agent payments.";

const outputPath = process.env.OUTPUT_DIR
  ? join(process.env.OUTPUT_DIR, "entry.txt")
  : "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE + "\n", "utf8");
