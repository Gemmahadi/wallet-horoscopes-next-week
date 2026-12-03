// Wallet horoscope for next week, in one line.
// The market is in retrograde, the bags are dipping, the gas fees are
// climbing — and the trader is still going to buy the top anyway.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Retrograde in your portfolio: your bags will dip, gas fees will rise, and you will buy the top anyway.";

const OUTPUT_FILE = "entry.txt";

// Write one entry to the output directory, exactly as-is:
// no trailing newline, no extra bytes.
function writeEntry(text: string): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, OUTPUT_FILE), text, "utf8");
}

function main(): void {
  writeEntry(HOROSCOPE);
}

main();
