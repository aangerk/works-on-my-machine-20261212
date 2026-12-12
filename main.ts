// It Works on My Machine: One Line Excuse.
// Writes one excuse (141 characters) to /output/entry.txt: the deploy only
// works locally because the laptop's uncommitted files, ancient .env, and a
// "never reboot" sticky note are, in effect, the whole deployment pipeline.
// Deterministic: Node standard library only, no network, no randomness, no clock.
// Local check: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "It works on my machine, where 47 uncommitted files, a 2019 .env, and a sticky note saying 'never reboot' form our entire deployment pipeline.";

// Self-check: one line, inside the 1-200 character gate, no links.
// Count code points (not UTF-16 units) so the gate matches a character count.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 200 || LINE !== LINE.trim()) {
  throw new Error(`entry length ${charCount} outside 1-200 characters`);
}
if (LINE.includes("\n") || LINE.includes("http")) {
  throw new Error("entry must be one line with no links");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
