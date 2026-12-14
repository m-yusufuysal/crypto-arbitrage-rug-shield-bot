import { callBaseGuard } from "./client.mjs";

const query = process.argv.slice(2).join(" ").trim() || "Bitcoin";

async function main() {
  console.log(`Fetching live Polymarket odds for "${query}"...`);
  const data = await callBaseGuard("prediction-market-odds", { query, limit: 10 });
  for (const m of data.markets || []) {
    const yes = Array.isArray(m.probabilities) ? (Number(m.probabilities[0] || 0) * 100).toFixed(1) : "?";
    console.log(`• [${yes}% YES] ${m.question} | 24h Vol: $${Number(m.volume24hUsd || 0).toLocaleString()} | Liq: $${Number(m.liquidityUsd || 0).toLocaleString()}`);
  }
}

main().catch((err) => {
  console.error("Polymarket error:", err.message);
  process.exit(1);
});
