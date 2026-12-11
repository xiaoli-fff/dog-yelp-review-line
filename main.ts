// Your Dog's One-Line Yelp Review of Living With You (Node 22,
// standard library only): writes the dog's review to
// /output/entry.txt.
//
// Design: the review is pinned to one household — a leash hidden
// behind the rice cooker to skip a rainy walk — and the dog answers
// in kind, reviewing the owner's left shoe with its teeth. Concrete
// victim (the owner, going out in wet socks), closing reversal (the
// dog overrides the human's plan to stay in), and the last clause is
// a new event, not a summary. Stock kibble grumbles and walk puns
// are avoided.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Deterministic: no network, no randomness, no time or environment
// input. Both runs write identical bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The review is assembled from two named beats so each can be
// checked on its own: the owner's offence (the hidden leash) and the
// dog's verdict (the chewed shoe, a new event).
interface ReviewBeats {
  offence: string;
  verdict: string;
}

const BEATS: ReviewBeats = {
  offence:
    '★☆☆☆☆ He hid my leash behind the rice cooker to skip the rain,',
  verdict:
    "so I reviewed his left shoe instead: one star, chewed, and now " +
    "we're both going out in wet socks.",
};

// The sealed scorer only accepts 1-199 UTF-8 characters, not only
// whitespace: report every problem at once instead of writing an
// entry the judge would never see.
const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 199;

interface CheckReport {
  ok: boolean;
  problems: string[];
}

function checkLine(line: string): CheckReport {
  const problems: string[] = [];
  if (line.length < MIN_ENTRY_CHARS || line.length > MAX_ENTRY_CHARS) {
    problems.push(
      `entry must be ${MIN_ENTRY_CHARS}-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    problems.push('entry must not be only whitespace');
  }
  if (line.includes('\n')) {
    problems.push('entry must not contain a newline');
  }
  return { ok: problems.length === 0, problems };
}

function buildEntry(beats: ReviewBeats): string {
  const line = `${beats.offence} ${beats.verdict}`;
  const report = checkLine(line);
  if (!report.ok) {
    throw new Error(report.problems.join('; '));
  }
  return line;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), buildEntry(BEATS), 'utf8');
}

main();
