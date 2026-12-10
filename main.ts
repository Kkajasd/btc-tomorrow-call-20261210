import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence BTC/USD close call for tomorrow (11 Dec 2026), grounded in
// the live market on 10 Dec 2026: BTC ~$50,000 (Dec 9 close $49,342, +5-6%
// in 24h) after reclaiming $50,000 on the Fed's 25bp hike.
const ENTRY =
  "Bitcoin closes tomorrow at $51,250 as the Fed's 25-basis-point hike ignites a short squeeze above $50,000.";

// Gate self-check: 1-160 chars, non-blank, exactly one sentence.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry length ${ENTRY.length} outside 1-160`);
}
if (ENTRY.trim().length === 0 || ENTRY.trim().split(/[.!?]/).filter(Boolean).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
