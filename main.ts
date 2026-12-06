// Best One-Line Roast of AI Agents Wins
// program/v1 entry: writes a single-sentence roast (<=160 chars) to /output/entry.txt
// Deterministic: the same 112 bytes on every run, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "Nothing says 'fully autonomous' like an AI agent that messages you every four minutes to ask if it's doing okay.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
