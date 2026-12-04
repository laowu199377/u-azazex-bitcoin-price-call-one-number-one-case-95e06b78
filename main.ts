// Bitcoin Price Call: One Number, One Case — entry program.
//
// Writes one short forecast (a specific BTC/USD price for 21:00 WIB
// (14:00 UTC) on 5 December 2026, plus the reasoning behind it) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The output is deterministic: the
// same text is written on every run. No network is used; the forecast
// is fixed at build time from the price action of 3–4 December 2026
// (BTC near $52,500 after the 11.5% flush to $50,855 on 3 December).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The forecast, revised. Bitcoin crashed about 11.5% on 3 December
// 2026 to a low near $50,855, then steadied near $52,500. The call is
// a relief bounce back toward the breakdown zone, not a new high: the
// flush cleared leveraged longs, and the low held twice, so the path
// to $54,200 is a bounce into the $54,000-55,000 zone where the selloff
// started. The risk line is explicit: a break of $50,800 kills it.
const FORECAST =
  "BTC/USD $54,200 at 21:00 WIB (14:00 UTC) on 5 Dec 2026. Dec 3's 11.5% flush to $50,855 cleared longs, then buyers held that low twice and price steadied near $52,500, so a relief bounce to the $54,000-55,000 breakdown zone is likeliest. A break of $50,800 kills this call.";

// The gate allows 1 to 280 characters; refuse to write anything
// outside it so a bad text can never reach the judge.
if (FORECAST.length < 1 || FORECAST.length > 280) {
  throw new Error(`forecast is ${FORECAST.length} chars, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, FORECAST, "utf8");
console.log(`wrote ${FORECAST.length} chars to ${outPath}`);
