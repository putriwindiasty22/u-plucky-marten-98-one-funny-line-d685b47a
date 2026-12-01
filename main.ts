// One Funny Line — make.fun entry
// Writes a single one-liner to /output/entry.txt (the gate: UTF-8, 1-200 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My calendar just reminded me to be spontaneous at 3 p.m. on Thursday. I rescheduled it.";

// The gate requires 1-200 characters of UTF-8 text; refuse to write an
// invalid line rather than fail silently in grading.
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`line is ${line.length} characters, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
