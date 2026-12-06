import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I dropped it like it's prod: it hit the floor, paged the on-call, and took down checkout.";

// Self-check: the competition caps an entry at 280 characters, so fail
// loudly here rather than let an over-long line be rejected downstream.
if (LINE.length > 280) {
  throw new Error(`entry is ${LINE.length} characters; the limit is 280`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
