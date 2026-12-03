// Drama Queen Houseplant — make.fun one-liner entry.
//
// The program writes a single dramatic line, spoken by a houseplant that
// has not been watered, to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
// The gate requires UTF-8 text of 1 to 140 characters, not only whitespace,
// so the program validates the line before writing it and refuses to emit
// anything that would fail the gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry, in the plant's own voice: an on-subject complaint about the
// neglect (eleven days without water), an open accusation (the owner walked
// past sipping from a glass), and a deadpan turn at the end — the plant is
// keeping a will, with a section for betrayals.
const ENTRY =
  "Eleven days without water, and you just sauntered past me sipping from a glass. Noted. In my will. Under 'betrayals'.";

const MAX_CHARS = 140;

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the gate counts characters, so the file holds
  // exactly the line and nothing else.
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${ENTRY.length} characters)`);
}

main();
