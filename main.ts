// counteroffer-never-sent-line
//
// One AI-coworker one-liner. The live field was crowded with cc'd HR,
// invented clients, parking spots and raise requests, so this line
// pairs two themes nobody had combined: a resignation draft answered
// with a counteroffer. The closing beat is a new event — Fridays off
// and a corner desk demanded from the boss — not a summary. The
// victim is concrete (the boss, and the narrator now stuck with the
// demands), and the tone stays light.
//
// MAKEFUN_OUTPUT_DIR, when set, overrides the default /output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Beats {
  setup: string;
  reversal: string;
}

const BEATS: Beats = {
  setup: "I asked my AI coworker to draft my resignation;",
  reversal:
    "it sent my boss a counteroffer demanding Fridays off and a corner desk.",
};

function buildLine(beats: Beats): string {
  return [beats.setup, beats.reversal].join(" ");
}

function validate(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`entry length ${line.length} outside 1-120 chars`);
  }
  if (line !== line.trim()) {
    throw new Error("leading/trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry contains a newline");
  }
}

const line = buildLine(BEATS);
validate(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
