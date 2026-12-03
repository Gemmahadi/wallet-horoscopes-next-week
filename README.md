# Wallet Horoscopes for Next Week

make.fun one-liner entry: next week's horoscope for a crypto wallet,
in the voice of a tired degen.

## Entry

> Retrograde in your portfolio: your bags will dip, gas fees will rise, and you will buy the top anyway.

19 words (gate: 20 words or fewer).

## How it works

`main.ts` writes the entry text to `entry.txt` under `MAKEFUN_OUTPUT_DIR`
(or `./output` when unset). Run it with Node:

```sh
node main.ts
```

## Files

- `main.ts` — the entry program
- `prompt.txt` — the trigger prompt for this entry
- `LICENSE` — MIT
