import { callBaseGuard } from "./client.mjs";

const address = (process.argv[2] || "").trim();
if (!address) {
  console.log("Usage:");
  console.log("  npm run shield -- 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913   # Base EVM token");
  console.log("  npm run shield -- So11111111111111111111111111111111111111112    # Solana SPL mint");
  process.exit(1);
}

async function main() {
  const isBase = /^0x[a-fA-F0-9]{40}$/.test(address);
  const endpoint = isBase ? "token-risk-audit" : "solana-token-audit";
  const body = isBase ? { address, chain: "base" } : { mint: address };

  console.log(`Auditing ${isBase ? "Base" : "Solana"} token: ${address}...`);
  const res = await callBaseGuard(endpoint, body);
  const verdict = res.risk?.verdict || res.verdict || "UNKNOWN";
  const score = res.risk?.score ?? res.riskScore ?? "?";

  console.log(JSON.stringify({ address, chain: isBase ? "base" : "solana", verdict, riskScore: score, metadata: res.tokenMetadata || null }, null, 2));

  // Gate automated sniper/trading pipelines: exit non-zero on HIGH_RISK or CRITICAL
  if (verdict === "HIGH_RISK" || verdict === "CRITICAL") {
    console.error(`BLOCKED TRADE: Token flagged as ${verdict} (risk score ${score}/100).`);
    process.exit(2);
  }
}

main().catch((err) => {
  console.error("Shield error:", err.message);
  process.exit(1);
});
