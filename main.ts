// dog-yelp-review-line
//
// Design: the dog writes a one-star Yelp review of living with its owner.
// The owner hid the leash behind the rice cooker to skip the rain, so the
// dog reviewed his left shoe instead: one star, chewed, and now both of
// them are going out in wet socks. The concrete victim is the owner in
// wet socks; the closing reversal is that skipping the walk made things
// worse, and the ending is a new event (both going out in wet socks),
// not a summary or a sentiment. Deliberately avoids the obvious kibble
// and walk puns that fill this kind of contest.
//
// MAKEFUN_OUTPUT_DIR, when set, overrides the default /output directory.
// The program is deterministic: it always writes the same single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Beats {
  stars: string;
  setup: string;
  retaliation: string;
  verdict: string;
}

const BEATS: Beats = {
  stars: "★☆☆☆☆",
  setup: "He hid my leash behind the rice cooker to skip the rain,",
  retaliation: "so I reviewed his left shoe instead:",
  verdict: "one star, chewed, and now we're both going out in wet socks.",
};

const LINE = `${BEATS.stars} ${BEATS.setup} ${BEATS.retaliation} ${BEATS.verdict}`;

interface LineReport {
  ok: boolean;
  length: number;
  problems: string[];
}

function checkLine(line: string): LineReport {
  const problems: string[] = [];
  if (line.length < 1 || line.length > 199) {
    problems.push(`entry length ${line.length} outside 1-199 chars`);
  }
  if (line !== line.trim()) {
    problems.push("entry has leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("entry contains a newline");
  }
  return { ok: problems.length === 0, length: line.length, problems };
}

const report = checkLine(LINE);
if (!report.ok) {
  throw new Error(report.problems.join("; "));
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
