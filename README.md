<div align="center">

<img src="https://baseguard.xyz/logo.png" alt="BaseGuard" width="84" height="84" />

# crypto-arbitrage-rug-shield-bot

**Zero-dependency Node.js starter bot for CEX arbitrage, perpetual funding rates, Polymarket odds, and pre-trade Base/Solana rug-pull gating.**

[![GitHub Stars](https://img.shields.io/github/stars/m-yusufuysal/crypto-arbitrage-rug-shield-bot?style=flat-square&logo=github)](https://github.com/m-yusufuysal/crypto-arbitrage-rug-shield-bot/stargazers)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D20-339933?style=flat-square&logo=node.js&logoColor=white)](package.json)
[![BaseGuard API](https://img.shields.io/badge/BaseGuard-58%20APIs%20%7C%2041%20MCP-00c853?style=flat-square)](https://baseguard.xyz)
[![Telegram](https://img.shields.io/badge/Telegram-%40BaseGuardRadarBot-26A5E4?style=flat-square&logo=telegram)](https://t.me/BaseGuardRadarBot)

[BaseGuard Docs](https://baseguard.xyz) · [Apify Actors](https://apify.com/baseguardxx) · [Remote MCP](https://baseguard.xyz/mcp)

</div>

---

## Included Modules

| Command | Module | Description |
| :--- | :--- | :--- |
| `npm run arb` | CEX Arbitrage & Funding | Polls cross-exchange spot spreads (`BTC`, `ETH`, `SOL`, `DOGE`, `XRP`) + perp funding APRs with Discord/Telegram alerts |
| `npm run shield -- <CA>` | Pre-Trade Rug Gate | Audits Base (`0x...`) or Solana SPL tokens; exits non-zero on `HIGH_RISK` / `CRITICAL` to block bad swaps |
| `npm run polymarket -- Bitcoin` | Polymarket Monitor | Fetches live YES/NO implied probabilities, 24h volume & liquidity |
| `npm run launches` | DEX Launch Radar | Tracks new high-volume Solana & Base DEX pairs with accumulation signals |

## Quick Start

```bash
git clone https://github.com/m-yusufuysal/crypto-arbitrage-rug-shield-bot.git
cd crypto-arbitrage-rug-shield-bot
cp .env.example .env
```

Set `RAPIDAPI_KEY` (free tier available) or `BASEGUARD_API_KEY` (prepaid USDC with +5% to +15% bonus) in `.env`:

```bash
npm run arb
npm run shield -- 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
npm run polymarket -- Bitcoin
npm run launches
```

Optional: set `BASEGUARD_REFERRER_WALLET=0x...` in `.env` to earn **10% referral credits** claimable at `POST https://baseguard.xyz/api/v1/credits/claim-referral`.

## No-Code & AI Agent Channels

- **Remote MCP (41 tools):** `https://baseguard.xyz/mcp`
- **Telegram Bot:** [@BaseGuardRadarBot](https://t.me/BaseGuardRadarBot)
- **Apify Store Actors:**
  - [Polymarket Live Odds & Prediction Market Scraper](https://apify.com/baseguardxx/polymarket-odds-scraper)
  - [Crypto CEX Arbitrage, Funding Rate & Technical Signals](https://apify.com/baseguardxx/crypto-cex-arbitrage-funding-scanner)
  - [Solana & Base Token Honeypot, Rug & Risk Auditor](https://apify.com/baseguardxx/crypto-token-honeypot-rug-checker)
  - [DEX New Token Launches & Whale Radar](https://apify.com/baseguardxx/dex-new-token-launches-whale-radar)

## License

[MIT](LICENSE)
