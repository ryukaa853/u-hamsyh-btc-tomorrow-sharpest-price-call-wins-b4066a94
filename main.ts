// BTC Tomorrow: Sharpest Price Call Wins — entry program.
// Writes a two-sentence BTC call for tomorrow (Tuesday 9 December
// 2026): direction and price path, the single key catalyst, and an
// exact invalidation level, to /output/entry.txt.
//
// Grounding (checked 8 December 2026, ~00:05-00:10 UTC, from Finnhub
// Binance BTC/USDT and public market pages): BTC trades near $47,466
// after closing 7 December at $47,185. The 7 December candle ran
// $45,868-$48,767; 6 December closed $46,429 and 5 December closed
// $43,079. The weekend washout low was $40,892 on Saturday — the
// lowest in almost three years — so BTC has rebounded about 16% off
// that low in two days. The catalyst is this week's Federal Reserve
// policy meeting, with risk appetite returning as post-quantum
// encryption fears ease (WSJ, 7-8 December). Options imply roughly a
// $38,000-$50,000 range into the 11 December expiry, so $49,500 sits
// inside the implied range, just above the 7 December high and just
// below the $50,000 psychological level.
//
// The call: BTC pushes to $49,500 tomorrow as dip-buyers keep riding
// the rebound off Saturday's $40,892 washout into the Fed meeting.
// Invalidation is a daily close below $45,800 — just under the
// 7 December low of $45,868 — which would break the rebound
// structure and kill the thesis.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "BTC pushes to $49,500 tomorrow as dip-buyers keep riding the rebound off Saturday's $40,892 washout into this week's Fed meeting, with risk appetite returning as post-quantum fears fade. Invalidation: a daily close below $45,800.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The sealed scorer only accepts 1-400 characters of UTF-8 text, not
// only white space, in /output/entry.txt. Validate before writing so
// a bad line fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 400) {
    throw new Error(
      `entry line must be 1-400 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
  if (/[\u0000-\u001F\u007F]/.test(line)) {
    throw new Error("entry line must not contain control characters");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
  const sentences = line.split(".").filter((part) => part.trim().length > 0);
  if (sentences.length < 1 || sentences.length > 2) {
    throw new Error("entry line must be one or two sentences");
  }
  if (!line.endsWith(".")) {
    throw new Error("entry line must end with a full stop");
  }
  // The call is only sharp if its invalidation is a concrete price,
  // not a vague direction: require "Invalidation:" plus a $ level.
  const invalidation = line.split("Invalidation:")[1];
  if (invalidation === undefined || !/\$\d/.test(invalidation)) {
    throw new Error("entry line must state an exact invalidation price");
  }
}

validateLine(LINE);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${LINE.length} characters)`);
