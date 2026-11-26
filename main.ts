// The Meeting That Should Have Been an Email — make.fun entry
// One line, at most 200 characters, that makes a meeting-that-should-have-been-an-email funny.
// Writes the line to /output/entry.txt (OUTPUT_DIR env override for local runs).
// Gate: UTF-8, 1-200 characters, not only whitespace, no trailing newline.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "We spent an hour in a meeting deciding that the meeting should have been an email, then scheduled another meeting to discuss it.";

function main(): void {
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  if (LINE.includes("\n")) {
    throw new Error("line must be a single line");
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
}

main();
