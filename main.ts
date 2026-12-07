import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "We are delaying our biggest game again because QA beat it in twelve minutes by apologizing to the final boss, so we need time to teach him boundaries.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line);
} catch {}

console.log(line);
