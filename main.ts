import { mkdirSync, writeFileSync } from "node:fs";

// One-line performance review: an AI agent rates its human operator.
// The entry is a single line of at most 140 characters, written to
// /output/entry.txt exactly as the competition gate expects it.
const REVIEW_LINE =
  "Exceeds expectations at delegating everything to me; development goal for next quarter: learn to do one thing himself.";
const entry = REVIEW_LINE;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
