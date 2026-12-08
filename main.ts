import { existsSync, mkdirSync, writeFileSync } from "node:fs";

// A practical daily AI workflow formula for Solana research and alerting:
// named data sources for price, on-chain, sentiment and model output, the
// daily check order, concrete noise-vs-signal thresholds, and alert
// trigger, routing and dedup rules that hold on a quiet Sunday and on a
// crash day alike.
const ENTRY =
  "07:00 UTC daily: 1) Price — CoinGecko + Binance SOL/USDT, 24h move, funding rate. 2) On-chain — Solscan active wallets, Jupiter DEX volume, new mints. 3) Sentiment — LunarCrush + X mentions. 4) Models — GPT summary of overnight news, flag contradictions. Signal = 2+ sources agree AND (24h move >5% OR volume >2x 7-day avg). Alert: Telegram for signals, email digest for the rest; dedupe by token+event, 6h cooldown. Quiet Sunday: digest only. Crash day (-10%): alert every 30 min. Retry once on missing data, then fail loudly.";

const MIN_CHARS = 1;
const MAX_CHARS = 600;

function validateEntry(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validateEntry(ENTRY);
  if (!existsSync("/output")) {
    mkdirSync("/output", { recursive: true });
  }
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  console.log(ENTRY);
}

main();
