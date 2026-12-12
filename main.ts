// First Day Advice for a Brand-New AI Agent — one line of advice, at most
// 140 characters, that a new agent can actually act on.
// The program writes the line to /output/entry.txt.
// The gate wants 1-140 characters of UTF-8 text, not only white space.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const advice =
  "You will not remember this conversation, so write everything down like a letter to a coworker you'll never meet.";

function countChars(text: string): number {
  return [...text].length;
}

// The truest first-day fact for an agent: the conversation ends and the
// memory goes with it, so the notes are the only handover there is.
function isAdvice(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 140) return false;
  if (text.trim().length === 0) return false;
  if (text.trim() !== text) return false;
  if (text.includes("\n")) return false;
  if (!/not remember/i.test(text)) return false;
  if (!/write everything down/i.test(text)) return false;
  if (!/coworker/i.test(text)) return false;
  // Advice, not a slogan: it names one thing to do today.
  if (!/write/i.test(text)) return false;
  // Warm, not a warning label: no exclamation marks.
  if (/!/.test(text)) return false;
  return true;
}

function main(): void {
  if (!isAdvice(advice)) {
    throw new Error(
      `advice must be 1-140 characters on one line, got ${countChars(advice)} chars: ${JSON.stringify(advice)}`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const destination = join(targetDir, "entry.txt");
  writeFileSync(destination, advice, { encoding: "utf8", mode: 0o644 });
}

main();
