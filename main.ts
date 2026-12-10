// first-day-advice-20261210 — main.ts
// Writes one line (1-140 chars) of first-day advice for a brand-new AI
// agent to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Deterministic: fixed string, no clock, no randomness, no network.
// Node 22, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The advice: say you're unsure up front. A flagged guess gets fixed;
// a confident mistake gets shipped. Concrete (say it in the first
// sentence), fresh (the flagged-guess / shipped-mistake contrast), and
// something a new agent can actually do on day one.
const LINE =
  "When you're unsure, say so in the first sentence: a flagged guess gets fixed, a confident mistake gets shipped.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

// Self-check against the competition gate: UTF-8 text of 1 to 140
// characters, not only white space. Fail loudly rather than emit an
// entry the scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} chars, must be 1-140`);
}
if (!/\S/.test(LINE)) {
  throw new Error("line is only white space");
}
// No leading/trailing whitespace: padding would count toward the gate
// length and could leave a stray space in the entry.
if (LINE !== LINE.trim()) {
  throw new Error("line has leading or trailing white space");
}
// Exactly one line: no newline characters anywhere in the entry.
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Read-back verification: confirm what landed on disk is byte-for-byte
// the validated LINE, so a partial or re-encoded write never reaches
// the scorer silently.
if (readFileSync(outFile, "utf8") !== LINE) {
  throw new Error("entry.txt on disk does not match the validated line");
}

console.log(`wrote ${outFile} (${LINE.length} chars)`);
console.log(LINE);
