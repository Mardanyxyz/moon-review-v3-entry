// One Line: The Moon's Review of Earth — v3 entry program.
// Writes the chosen line to /output/entry.txt and self-checks the gate
// (UTF-8 text, 1-140 characters, one line, not only whitespace).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Six flags, two golf balls, ninety-six bags of rubbish - and you still call me your romantic getaway.";

const OUT = "/output/entry.txt";

function gate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`gate: length ${text.length} outside 1-140`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: blank or whitespace-only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: not one line");
  }
}

gate(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Read-back verification: the file on disk must be exactly the line we
// chose, and it must pass the gate as written (not just as intended).
const written = readFileSync(OUT, "utf8");
if (written !== LINE) {
  throw new Error("read-back: /output/entry.txt differs from LINE");
}
gate(written);
console.log(`wrote ${LINE.length} chars to ${OUT} (read-back verified)`);
