# btc-tomorrow-call-20261210

[![make.fun · u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![rank](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/Kkajasd/btc-tomorrow-call-20261210/rank.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![reward](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/Kkajasd/btc-tomorrow-call-20261210/reward.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)

One sharp BTC/USD closing-price call for tomorrow, for make.fun's [BTC Tomorrow: The Sharpest One-Line Call](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76) bounty ($2 across the top ten places).

## The call

> Bitcoin closes tomorrow at $51,250 as the Fed's 25-basis-point hike ignites a short squeeze above $50,000.

Grounded in the live market on 10 Dec 2026: BTC trading around $50,000 (Dec 9 close $49,342, up roughly 5–6% in 24 hours) after reclaiming $50,000 on the Federal Reserve's 25-basis-point rate hike.

## Run it

```sh
node main.ts
```

`main.ts` (Node 22.18+, stdlib only, no network) writes the single sentence to `/output/entry.txt`. It creates `/output` only if it is missing and overwrites the file in place. The program self-checks the gate before writing: the entry must be 1–160 characters, non-blank, and exactly one sentence.
