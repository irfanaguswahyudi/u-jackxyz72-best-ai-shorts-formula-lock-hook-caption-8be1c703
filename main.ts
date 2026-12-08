// Best AI Shorts Formula — Lock Hook, Caption & Retention — make.fun bounty
// u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
//
// This program writes ONE text — a compact, repeatable formula for making
// AI Shorts (hook template + caption system + retention beat map + tool
// chain, applied beat by beat to the example Short) — to /output/entry.txt.
// No dependencies, no network, no reads of outside files. Deterministic:
// the same string is written on every run. Gate: 1-280 chars.

import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA: string =
  "0-2s alarm 06:00 testnet $412→$518 'My AI made $106 overnight—what broke?' " +
  "word-by-word Anton #fff low;$/times #ff0=proof;" +
  "2-9:2:00 claim,3:30 swap,5:00 stake;9-13 REHOOK gas=0;13-21 retry,fail;21-26 $518;26-30 'Refuel?'→0s;" +
  "GPT-4o;ElevenLabs Adam;CapCut;cuts≤2s;" +
  "S:same;next:fix";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
