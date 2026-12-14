# 🦅 Crypto Arbitrage, Perp Funding, Polymarket & Rug-Shield Starter Bot

Zero-dependency Node.js 20+ starter bot for **crypto arbitrage**, **perpetual funding-rate farming**, **Polymarket prediction market monitoring**, **Solana/Base new-pair scanning**, and **pre-trade honeypot/rug-pull gating**.

Powered by **[BaseGuard](https://baseguard.xyz)** (**58 live real-time crypto trading, security, institutional signed oracle & AI endpoints** + **41 Remote MCP tools** — accessible via **RapidAPI**, **x402 USDC**, **Prepaid API Keys (+5%/+10%/+15%)**, **Apify Store**, or **Remote MCP**).

---

## ✨ What's Included

| Command | Strategy / Tool | What It Does |
|---|---|---|
| `npm run arb` | **CEX Arbitrage & Funding Bot** | Continuously scans OKX, Coinbase & Kraken spreads (`BTC`, `ETH`, `SOL`, `DOGE`, `XRP`) + Perp Funding APRs and fires Discord/Telegram alerts |
| `npm run shield -- <CA>` | **Base & Solana Rug-Pull Gate** | Deterministic pre-trade honeypot/proxy/mint-authority audit; exits non-zero on `HIGH_RISK`/`CRITICAL` to block bad sniper trades |
| `npm run polymarket -- Bitcoin` | **Polymarket Live Odds Monitor** | Tracks real-time YES/NO probabilities, 24h volume & liquidity for any keyword |
| `npm run launches` | **DEX New Launches Radar** | Finds high-volume PumpSwap/Raydium (Solana) & Uniswap/Aerodrome (Base) pairs with accumulation signals |

---

## 🚀 Quick Start (30 Seconds)

```bash
git clone https://github.com/m-yusufuysal/crypto-arbitrage-rug-shield-bot.git
cd crypto-arbitrage-rug-shield-bot
cp .env.example .env
```

Add **either** your **RapidAPI key** (free tier available) **or** a **BaseGuard Prepaid USDC API key** in `.env`, then run:

```bash
# 1. Run continuous CEX Arbitrage + Perp Funding scanner
npm run arb

# 2. Gate a Base or Solana token before swapping
npm run shield -- 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913

# 3. Monitor live Polymarket odds
npm run polymarket -- Bitcoin

# 4. Scan trending Solana & Base new DEX pairs
npm run launches
```

---

## 🤖 No-Code / AI Agent Integrations (Zero Setup)

Prefer using these tools inside **Claude Desktop, Cursor, n8n, Apify, or Telegram** without running code?

### 1. Telegram Live Scanner & Pro Alerts Bot
Try it immediately in Telegram: **[@BaseGuardRadarBot](https://t.me/BaseGuardRadarBot)** *(paste any Base `0x...` or Solana CA for instant audit — free & unlimited in Telegram groups!)*

### 2. Claude Desktop / Cursor Remote MCP Config
```json
{
  "mcpServers": {
    "baseguard": {
      "url": "https://baseguard.xyz/mcp"
    }
  }
}
```

### 3. Ready-to-Run Apify Store Actors (Pay-Per-Result, No Code)
- [Polymarket Live Odds & Prediction Market Scraper](https://apify.com/baseguardxx/polymarket-odds-scraper)
- [Crypto CEX Arbitrage, Funding Rate & Technical Signals](https://apify.com/baseguardxx/crypto-cex-arbitrage-funding-scanner)
- [Solana & Base Token Honeypot, Rug & Risk Auditor](https://apify.com/baseguardxx/crypto-token-honeypot-rug-checker)
- [DEX New Token Launches & Whale Radar (Base & Solana)](https://apify.com/baseguardxx/dex-new-token-launches-whale-radar)
- [BaseGuard 50 Crypto Trading, Security & AI APIs](https://apify.com/baseguardxx/baseguard-crypto-trading-security-ai)

### 4. Autonomous x402 Micro-Payments, Webhooks & 10% Referral Credits
All **58 endpoints** (including `pre-trade-bundle`, `polymarket-arb-detector`, `perp-liquidation-radar`, `mev-slippage-simulator`, `smart-money-pnl`, `crypto-catalyst-signal`, and Ed25519 `signed-compliance-certificate` / `signed-price-attestation`) support native **x402 v2** pay-per-request USDC on Base & Solana (`$0.001–$0.05/call`) and **Prepaid Webhooks** (`$0.002/event`).
- Set `BASEGUARD_REFERRER_WALLET=0xYourWallet` in `.env` to earn **10% referral credits** claimable via `POST /api/v1/credits/claim-referral`.
- Full machine-readable catalog: `https://baseguard.xyz/.well-known/x402.json`

---

## License
MIT
