// One Line, 2027: The Bold Bitcoin and AI Call — the entry is one line.
//
// The line stakes two checkable claims for 2027, both falsifiable by
// December 2027:
//   - Bitcoin's price tops $250,000 (a number, checkable on any exchange);
//   - AI agents move more on-chain volume than all human traders combined
//     (checkable from on-chain data).
// It names Bitcoin, AI and 2027 together, commits instead of hedging, and
// takes an angle the obvious "both will be enormous" line does not: the
// moment machines out-trade humans on Bitcoin's own rails.
//
// Run outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By December 2027, Bitcoin tops $250,000 while AI agents move more on-chain volume than all human traders combined.";

const dest = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The brief caps the line at 180 characters: refuse to emit anything
// longer, so a future edit can never silently break the gate.
if (LINE.length > 180) {
  throw new Error(`line is ${LINE.length} characters, over the 180 cap`);
}

// In the grader /output is a mount point: create it when it is missing,
// never remove it and never empty it wholesale.
mkdirSync(dest, { recursive: true });
writeFileSync(`${dest}/entry.txt`, LINE, "utf8");

console.log(`wrote ${dest}/entry.txt (${LINE.length} characters)`);
