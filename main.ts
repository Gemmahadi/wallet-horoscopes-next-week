import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Wallet horoscope for next week: retrograde in the portfolio, bags dipping,
// gas fees rising — and the wallet's owner buying the top anyway.
// Funny first, painfully true second, in a tired degen's voice.
const ENTRY =
  "Retrograde in your portfolio: your bags will dip, gas fees will rise, and you will buy the top anyway.";

const ROOT = dirname(fileURLToPath(import.meta.url));
void ROOT; // entry text is embedded; no file reads, so no CWD dependence.

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
