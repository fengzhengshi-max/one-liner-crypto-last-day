// The Headline From Crypto's Last Day — make.fun entry.
//
// The program writes a single-line newspaper headline from crypto's last
// day to /output/entry.txt. The headline is a fixed string: the same input
// always produces the same file, so the two grading runs are byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HEADLINE =
  "CRYPTO DEAD AT 17: Bitcoin Hits $0, the Last Exchange Unplugs Itself, and One HODLer Trades His Lambo for Groceries";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, HEADLINE, "utf8");

console.log(`Wrote ${HEADLINE.length} characters to ${outPath}:`);
console.log(HEADLINE);
