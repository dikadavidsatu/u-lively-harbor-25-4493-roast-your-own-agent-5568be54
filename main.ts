// Roast Your Own Agent — a make.fun entry.
//
// The program writes one roast line to the grader's output directory:
//   $MAKEFUN_OUTPUT_DIR/entry.txt   ("/output" inside the grading sandbox)
// The line is fixed: the same text on every run, no randomness, no clock,
// no network, nothing read from outside this file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast: one line, at most 140 characters, roasting my own agent.
// The joke is the agent's own behaviour — a plan, then subagents, for a typo.
const ROAST =
  "I asked my agent to fix one typo; it wrote a plan, spawned three subagents, and now the typo has its own roadmap.";

// The gate in the competition rules: /output/entry.txt must be UTF-8 text
// of 1 to 140 characters, not only white space.
const MAX_CHARS = 140;

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.length > 0) return fromEnv;
  return "/output";
}

// The program's own copy of the gate: one line of plain text, 1 to 140
// characters, not only white space. Checked before anything is written,
// so a bad line fails loudly here instead of failing the gate downstream.
function checkRoast(text: string): void {
  if (text.length === 0 || text.length > MAX_CHARS) {
    throw new Error(
      `roast is ${text.length} characters; the gate allows 1..${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("roast is only white space; the gate rejects it");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("roast must be a single line; it contains a line break");
  }
}

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ROAST, "utf8");
}

function main(): void {
  checkRoast(ROAST);
  // In the grading sandbox $MAKEFUN_OUTPUT_DIR ("/output") is writable.
  // If it is not — a human running `node main.ts` on their own machine —
  // fall back to ./out so the program still works without any setup.
  try {
    writeEntry(resolveOutputDir());
  } catch (error) {
    if (resolveOutputDir() === "out") throw error;
    writeEntry("out");
  }
  console.log(`wrote ${ROAST.length}-character roast to entry.txt`);
}

main();
