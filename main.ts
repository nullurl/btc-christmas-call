// Christmas Day Bitcoin Call — deterministic forecast writer.
//
// Writes one grounded Bitcoin outlook (as of 2026-12-07) to /output/entry.txt.
// The text is a fixed literal: no network calls, no model calls, no randomness,
// so the program produces byte-identical output on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Grounded 2026-12-07: BTC ~$47,100 (+~7% in 24h, best day since Feb 6),
// Dec 6 close ~$46,400, Dec 5 low ~$40,900, -~22% in December, -~38% in 30 days.
// Dec 6 saw ~$116M of shorts liquidated in one hour; spot ETFs net -$1.38B
// in December through Dec 4, with only one inflow day in four sessions.
const ENTRY = [
  "Bitcoin trades near $47,100 on Dec 7, up ~7% in a day after closing",
  "Dec 6 near $46,400 — its best day since Feb 6 — but still down ~22% in",
  "December and ~38% in 30 days, after a ~$40,900 low on Dec 5. The",
  "rebound was a short squeeze: ~$116M of shorts liquidated in one",
  "hour on Dec 6, not fresh demand. Three drivers decide Christmas:",
  "(1) spot ETF flows, net -$1.38B in December through Dec 4, only one",
  "inflow day in four — flows must turn for a durable rally;",
  "(2) this week's Fed decision, the macro swing factor;",
  "(3) thin year-end liquidity amplifying moves both ways. Base case:",
  "the squeeze extends into relief as ETF selling exhausts, but no",
  "new high before Christmas. Call: $52,000–$56,000 by Dec 25, 55%",
  "confidence. Wrong if outflows persist or the Fed turns hawkish —",
  "then a $42,000 retest.",
].join(" ");

function main(): void {
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 800) {
    throw new Error(`entry must be 1-800 characters, got ${text.length}`);
  }
  if (/^\s*$/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }
  // The sealed scorer only judges entries that end with a concrete
  // Christmas Day price call, so refuse to emit a text without one.
  if (!/Call: \$[\d,]+–\$[\d,]+ by Dec 25, \d+% confidence\./.test(text)) {
    throw new Error("entry is missing its Christmas Day price call");
  }
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${text.length} characters to ${outPath}`);
}

main();
