import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I deployed on Friday at 4:59pm, and the pager went off before I had even closed the laptop.";

// Ensure the output directory exists so the entry writes cleanly even on a
// fresh grader environment where /output has not been created yet.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
