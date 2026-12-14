import fs from "node:fs";
import path from "node:path";

// Lightweight .env loader (zero external dependencies)
export function loadEnv() {
  const envPath = path.resolve(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (key && !(key in process.env)) process.env[key] = val;
  }
}

loadEnv();

/**
 * Unified BaseGuard API caller supporting:
 * 1. RapidAPI Key (`RAPIDAPI_KEY`)
 * 2. BaseGuard Prepaid USDC API Key (`BASEGUARD_API_KEY`)
 * 3. Direct x402 endpoint inspection (returns 402 payment quote if no key is set)
 */
export async function callBaseGuard(endpoint, payload = {}) {
  const cleanEp = String(endpoint).replace(/^\/?(api\/v1\/)?/, "");
  const rapidKey = (process.env.RAPIDAPI_KEY || "").trim();
  const rapidHost = (process.env.RAPIDAPI_HOST || "baseguard-crypto-trading-security-ai.p.rapidapi.com").trim();
  const prepaidKey = (process.env.BASEGUARD_API_KEY || "").trim();
  const baseUrl = (process.env.BASEGUARD_BASE_URL || "https://baseguard.xyz").replace(/\/+$/, "");
  const referrerWallet = (process.env.BASEGUARD_REFERRER_WALLET || "").trim();

  const url = rapidKey ? `https://${rapidHost}/api/v1/${cleanEp}` : `${baseUrl}/api/v1/${cleanEp}`;
  const headers = { "Content-Type": "application/json" };

  if (rapidKey) {
    headers["x-rapidapi-key"] = rapidKey;
    headers["x-rapidapi-host"] = rapidHost;
  } else if (prepaidKey) {
    headers["X-API-Key"] = prepaidKey;
  }

  const bodyObj =
    payload && typeof payload === "object" && !Array.isArray(payload) && referrerWallet && !payload.referrerWallet
      ? { ...payload, referrerWallet }
      : payload;

  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify(bodyObj),
    signal: AbortSignal.timeout(25_000),
  });

  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = { raw: text };
  }

  if (res.status === 402) {
    const accept = data?.accepts?.[0];
    const price = accept?.maxAmountRequired ? `$${(Number(accept.maxAmountRequired) / 1e6).toFixed(4)} USDC` : "pay-per-call";
    throw new Error(
      `HTTP 402 Payment Required (${price} on Base/Solana). Set RAPIDAPI_KEY or BASEGUARD_API_KEY in .env — or call via x402-fetch / MCP (https://baseguard.xyz).`
    );
  }
  if (!res.ok) {
    throw new Error(`BaseGuard HTTP ${res.status}: ${JSON.stringify(data).slice(0, 240)}`);
  }
  return data;
}

export async function sendAlert(message) {
  console.log(`\n[ALERT] ${message}\n`);
  const discordUrl = (process.env.DISCORD_WEBHOOK_URL || "").trim();
  if (discordUrl) {
    await fetch(discordUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: message }),
    }).catch(() => {});
  }
  const tgToken = (process.env.TELEGRAM_BOT_TOKEN || "").trim();
  const tgChat = (process.env.TELEGRAM_CHAT_ID || "").trim();
  if (tgToken && tgChat) {
    await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: tgChat, text: message }),
    }).catch(() => {});
  }
}
