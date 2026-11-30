// One-Line Tech Roast — writes a single roast line to /output/entry.txt.
// Node stdlib only. Deterministic: the same line on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My autocomplete finished my sentence, my email, and my will to write.";

// Gate self-check: the scorer requires UTF-8 text of 1-160 characters,
// not only whitespace. Fail loudly instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line invalid: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
