import { callBaseGuard, sendAlert } from "./client.mjs";

const SYMBOLS = (process.env.SYMBOLS || "BTC,ETH,SOL,DOGE,XRP")
  .split(",")
  .map((s) => s.trim().toUpperCase())
  .filter(Boolean);
const MIN_SPREAD_PCT = Number(process.env.MIN_SPREAD_PCT || 0.15);
const MIN_FUNDING_APR = Number(process.env.MIN_FUNDING_APR || 15);
const POLL_SEC = Math.max(15, Number(process.env.POLL_INTERVAL_SECONDS || 60));
const RUN_ONCE = process.argv.includes("--once");

async function scanCycle() {
  console.log(`\n[${new Date().toISOString()}] Scanning CEX Arbitrage & Perp Funding (${SYMBOLS.join(", ")})...`);

  for (const symbol of SYMBOLS) {
    try {
      const arb = await callBaseGuard("cex-arb-scanner", { symbol });
      const spreadPct = Number(arb.spreadPct || 0);
      console.log(
        `  ${symbol.padEnd(5)} | Spread: ${spreadPct.toFixed(3)}% ($${Number(arb.spreadUsd || 0).toFixed(2)}) | Buy ${arb.bestBuyVenue} ($${arb.bestBuyPriceUsd}) -> Sell ${arb.bestSellVenue} ($${arb.bestSellPriceUsd})`
      );
      if (spreadPct >= MIN_SPREAD_PCT || arb.actionableArb) {
        await sendAlert(
          `⚡ CEX ARB ALERT: ${symbol} spread ${spreadPct.toFixed(3)}% ($${arb.spreadUsd}) — Buy ${arb.bestBuyVenue} ($${arb.bestBuyPriceUsd}) -> Sell ${arb.bestSellVenue} ($${arb.bestSellPriceUsd})`
        );
      }
    } catch (err) {
      console.error(`  ${symbol} error:`, err.message);
      if (err.message.includes("HTTP 402")) return false;
    }
  }

  try {
    const funding = await callBaseGuard("perp-funding-radar", { symbols: SYMBOLS });
    for (const r of (funding.rates || []).slice(0, 5)) {
      console.log(
        `  FUND  | ${r.symbol.padEnd(5)} (${r.venue}): ${r.fundingRatePct}%/8h | APR: ${r.annualizedAprPct}% | ${r.squeezeRisk}`
      );
      if (Math.abs(Number(r.annualizedAprPct || 0)) >= MIN_FUNDING_APR) {
        await sendAlert(
          `🔥 PERP FUNDING ALERT: ${r.symbol} (${r.venue}) APR ${r.annualizedAprPct}% (${r.fundingRatePct}%/8h) — Strategy: ${r.strategy}`
        );
      }
    }
  } catch (err) {
    console.error("  Funding radar error:", err.message);
  }
  return true;
}

async function main() {
  const ok = await scanCycle();
  if (RUN_ONCE || !ok) return;
  console.log(`\nPolling every ${POLL_SEC}s... (Press Ctrl+C to stop)`);
  setInterval(scanCycle, POLL_SEC * 1000);
}

main();
