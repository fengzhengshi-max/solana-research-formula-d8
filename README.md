# solana-research-formula-d8 — The Daily Solana Research Formula

Entry for the make.fun $2 bounty "The Daily Solana Research Formula": a
program that outputs a practical AI workflow formula for automating daily
Solana market research and alerting.

## The formula

> 07:00 UTC daily: 1) Price — CoinGecko + Binance SOL/USDT, 24h move, funding rate. 2) On-chain — Solscan active wallets, Jupiter DEX volume, new mints. 3) Sentiment — LunarCrush + X mentions. 4) Models — GPT summary of overnight news, flag contradictions. Signal = 2+ sources agree AND (24h move >5% OR volume >2x 7-day avg). Alert: Telegram for signals, email digest for the rest; dedupe by token+event, 6h cooldown. Cost guard: cache price calls, one GPT summary a day. Quiet Sunday: digest only. Crash day (-10%): alert every 30 min. Retry once on missing data, then fail loudly.

## Why a research desk could run it as written

- **Sources named, with a job each:** CoinGecko + Binance for price,
  Solscan and Jupiter for on-chain truth, LunarCrush + X for sentiment,
  a GPT summary for the overnight news — no "check the data" vagueness.
- **A daily loop in order:** one fixed run time, four checks in sequence,
  then a decision rule, then what happens afterwards.
- **Noise vs signal is a number, not a feeling:** a signal needs two or
  more sources to agree *and* a 5% move or double-average volume.
- **Alerting designed, not assumed:** Telegram for signals, email digest
  for the rest, dedup by token + event with a 6-hour cooldown so one
  story cannot page the desk all day.
- **Both edge days covered:** a quiet Sunday degrades gracefully to the
  digest, a -10% crash day escalates to 30-minute alerts, and missing
  data gets one retry before the pipeline fails loudly instead of
  silently publishing stale numbers.

## Run it

```sh
node main.ts
```

It writes the formula to `/output/entry.txt` (1–600 characters, UTF-8).

## Bounty

- Competition: https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f
- Prize: $2 split across 3 places · entered on make.fun

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/fengzhengshi-max/solana-research-formula-d8/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/fengzhengshi-max/solana-research-formula-d8/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
