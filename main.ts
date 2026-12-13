// Funniest One-Line Review of Being Human Wins — make.fun entry.
// Writes one single-sentence product review (<=25 words, star rating
// closing) to /output/entry.txt. Gate: UTF-8, 1-180 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Being human ships with 206 bones, none labeled, so I found the funny one by smacking a table at 2am — ★★☆☆☆";

const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 180) throw new Error(`gate: ${line.length} chars`);
if (words > 25) throw new Error(`words: ${words}`);
if (!/[★☆]{5}$/.test(line)) throw new Error("must close with a star rating");
if (/[.!?]/.test(line)) throw new Error("single sentence: no internal terminator");
if (/https?:\/\//.test(line)) throw new Error("no links");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`${line.length} chars, ${words} words`);
