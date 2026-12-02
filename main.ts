// The Microwave's Best Excuse — make.fun bounty
// u-bussines-alfie-the-microwave-s-best-excuse-d1275488
//
// Writes one line (max 280 chars) to /output/entry.txt: the funniest
// excuse a microwave gives when it stops heating food but keeps spinning.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Your soup asked to stay cold, and I respect boundaries.";

// The gate only accepts 1–280 characters of non-whitespace text,
// so refuse to write anything that would fail it.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`Entry is ${ENTRY.length} chars; must be 1-280 non-blank chars.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length}-char entry to /output/entry.txt`);
