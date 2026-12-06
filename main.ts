// Entry for "Your Cat's Name and Why It's Called That: One Line".
// Writes a single line of plain text: the cat's name and the real
// reason behind it, to /output/entry.txt. Deterministic: the same
// line is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Biscuit, because he sits on the toaster every morning until it pops, then steals the warm slice.";

// Gate check (mirrors the competition gate): one line, 1-280 chars,
// not only whitespace. Fail loudly instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 280 || !LINE.trim() || LINE.includes("\n")) {
  throw new Error(`entry line fails gate: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
