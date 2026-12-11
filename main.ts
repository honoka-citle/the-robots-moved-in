// Entry for the make.fun bounty "The Robots Moved In: One-Line Joke Contest".
//
// The joke is a constant; the program writes it to entry.txt in the
// output directory (MAKEFUN_OUTPUT_DIR, falling back to /output),
// creating that directory first if it does not exist. Node standard
// library only, no inputs and no state, so the output bytes never vary
// between runs — the robots would approve of the reliability.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "The robots moved in and fixed the wifi, labeled the leftovers, and started a group chat - the best roommates we've ever had, and they pay rent in perfect silence after 10 p.m.";

function main(): void {
  // || rather than ??: a set-but-empty MAKEFUN_OUTPUT_DIR is treated as
  // unset, so the /output fallback wins over an empty path.
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), JOKE + "\n", "utf8");
}

main();
