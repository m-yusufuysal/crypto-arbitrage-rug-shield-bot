import { callBaseGuard } from "./client.mjs";

const minLiquidityUsd = Number(process.env.MIN_LIQUIDITY_USD || 10000);

async function main() {
  console.log(`Scanning new high-volume Solana & Base DEX pairs (min liquidity $${minLiquidityUsd})...\n`);
  const sol = await callBaseGuard("solana-newpairs-alpha", { limit: 5, minLiquidityUsd });
  console.log("=== SOLANA NEW PAIRS ===");
  for (const p of sol.pairs || []) {
    console.log(`• ${p.symbol} (${p.dex}) | 24h Vol: $${Number(p.volume24hUsd || 0).toLocaleString()} | Liq: $${Number(p.liquidityUsd || 0).toLocaleString()} | Signal: ${p.signal} | ${p.mint}`);
  }

  const base = await callBaseGuard("launch-radar", { limit: 5, minLiquidityUsd });
  console.log("\n=== BASE LAUNCH RADAR ===");
  for (const t of base.tokens || []) {
    console.log(`• ${t.symbol} (${t.dex}) | Price: $${t.priceUsd} | Liq: $${Number(t.liquidityUsd || 0).toLocaleString()} | Verdict: ${t.safetyVerdict} | ${t.address}`);
  }
}

main().catch((err) => {
  console.error("Launch radar error:", err.message);
  process.exit(1);
});
