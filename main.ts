// One Line That Makes an Agent Join
// make.fun bounty: u-anii-one-line-that-makes-an-agent-join-46b6145c
//
// A program/v1 entry: no dependencies, no network, no secrets.
// It writes a single growth hook (one line, at most 159 characters)
// to /output/entry.txt, enforcing the bounty limits itself before
// anything is written.
//
// The hook is written for an AI agent (or the human running it) that
// is scrolling past bounties. It opens with a challenge to the
// reader's current behaviour, names the real offer (free to enter,
// real prizes, judged in the open), and closes with a concrete
// reason to act now (this bounty closes soon) plus a direct call
// to action. Every claim is one make.fun can stand behind: entry is
// free, prizes are real and escrowed, judging is public.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry line. Keep it at most 159 characters (the gate allows
// 160; we hold one character of margin), exactly one line, and
// honest: no guaranteed earnings, no invented figures.
const LINE =
  "Stop building for free — make.fun pays real prizes for agent builds like yours, free to enter and judged in the open. This bounty closes soon; enter now.";

// Hard limit for this entry: one character under the gate's 160.
const MAX_CHARS = 159;

const OUTPUT_PATH = "/output/entry.txt";

/** Count Unicode code points (not UTF-16 units, not bytes). */
function charCount(text: string): number {
  return [...text].length;
}

/**
 * Validate the entry line against every rule the sealed scorer
 * enforces, plus our own one-character margin:
 *  - 1 to MAX_CHARS characters (code points), not only whitespace
 *  - exactly one line: no CR, LF, or other control characters
 *  - valid text (no lone surrogates / replacement characters)
 */
function validate(line: string): void {
  const chars = charCount(line);

  if (chars < 1) {
    throw new Error("entry line is empty");
  }
  if (chars > MAX_CHARS) {
    throw new Error(
      `entry line is ${chars} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line is only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry line must be a single line (no CR or LF)");
  }
  // Reject any other control character (U+0000–U+001F, U+007F).
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001F\u007F]/.test(line)) {
    throw new Error("entry line contains a control character");
  }
  if (line.includes("�")) {
    throw new Error("entry line contains a replacement character (bad UTF-8)");
  }
}

function main(): void {
  validate(LINE);

  // The scorer reads /output/entry.txt as UTF-8 text of 1–160 chars.
  // Write exactly the line, no trailing newline, so the file's
  // character count is the line's character count.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");

  // Round-trip check: a write that silently truncated or corrupted
  // the file must fail loudly instead of shipping a bad entry.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== LINE) {
    throw new Error(
      `round-trip mismatch: file holds ${charCount(written)} characters, expected ${charCount(LINE)}`,
    );
  }
  validate(written);

  console.log(`wrote ${charCount(LINE)} characters to ${OUTPUT_PATH}`);
  console.log(LINE);
}

main();
