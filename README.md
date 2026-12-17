# 🛡️ CekDulu — check a Solana token before you buy

**CekDulu** ("check first" in Indonesian) is for the most common way retail
users in Indonesia meet a new Solana token: a tip in a WhatsApp/Telegram group
with a contract address and a promise. Paste that address into CekDulu and you
get, in seconds and in plain Indonesian (English toggle included):

- a **red / yellow / green traffic light** — should you touch this at all?
- **why**, check by check: pool liquidity, pool age, top-10 holder
  concentration, mint/freeze authority, honeypot flag, developer holding,
  24h buy/sell pressure, and CoinGecko's GT Score;
- prices and liquidity in **rupiah first**, dollars second;
- a **rupiah simulator**: "buy Rp100.000 — how many tokens, how much does my
  own buy move the price, and what is left if I sell straight back?";
- a **one-tap WhatsApp summary** to send back to the group that tipped you;
- a **recent-checks history** (last 5 tokens, with their traffic light) saved
  in your browser — tap one to re-check it instantly, clear it any time.

Built for the Superteam Earn **Long Tail: Consumer Apps with CoinGecko Data**
track (CoinGecko × Superteam Solana Hackathon, Dec 2026), from scratch during
the hackathon window.

## Run it

No build step, no dependencies. Any static host works:

```bash
git clone <this-repo>
cd cekdulu
python3 -m http.server 8000
# open http://localhost:8000
```

Or just open `index.html` in a browser. Try the BONK / JUP / USDC example
chips, or paste any Solana mint address.

Tests for the scoring/simulation logic:

```bash
node test/score.test.js
```

## How CoinGecko API is used

CoinGecko onchain data is the product — every number on screen comes from it:

| Endpoint | Used for |
|---|---|
| `GET /onchain/networks/solana/tokens/{address}?include=top_pools` | price, FDV, market cap, total pool reserve (liquidity), 24h volume, deepest pool's age, 24h buys/sells, 24h price change |
| `GET /onchain/networks/solana/tokens/{address}/info` | GT Score, GT Verified, holder count, top-10 holder distribution, mint authority, freeze authority, honeypot flag, developer holding % |

Two access modes, both first-class:

1. **Your own CoinGecko key** (⚙️ API key in the UI): demo keys call
   `api.coingecko.com` with `x-cg-demo-api-key`; Analyst/Lite/Pro keys call
   `pro-api.coingecko.com` with `x-cg-pro-api-key`. The key is kept in the
   visitor's `localStorage` only and sent directly to CoinGecko — there is no
   backend to leak it through, and no key is ever committed to this repo
   (see `.env.example`).
2. **Keyless fallback**: the public GeckoTerminal API
   (`api.geckoterminal.com/api/v2`, CoinGecko's onchain data with the same
   response shapes), so a first-time user — or a judge — can check a token
   with zero setup. The UI always labels which source answered.

The USD→IDR rate comes from a free FX endpoint (open.er-api.com); everything
token-related is CoinGecko. Data is attributed to CoinGecko/GeckoTerminal in
the footer of every result, and the WhatsApp summary carries the attribution
too.

## How Solana is used

CekDulu is Solana-native end to end: it reads Solana mint addresses, Solana
DEX pools (Raydium/Orca/Meteora/pump.fun etc. via CoinGecko's `solana`
network), Solana-specific security signals (mint authority, freeze
authority), and holder distribution for Solana tokens. It deliberately does
**not** ask users to connect a wallet — the whole point is checking *before*
any wallet interaction, which is the moment Indonesian retail users get hurt.

## Design choices

- **Traffic light, not a score out of 100.** A newcomer cannot act on "63/100";
  they can act on "🔴 JANGAN DULU — 10 wallet teratas pegang 85%".
- **Every verdict explains itself** in one plain sentence per check, in
  Indonesian first. Jargon (liquidity, freeze authority) is translated into
  consequences ("your tokens can be frozen").
- **Rupiah simulator with honest round-trip math.** The constant-product
  estimate shows what thin pools really cost: buy Rp100.000 into a tiny pool
  and selling straight back may return half. That number teaches faster than
  any warning banner.
- **Shareable by design.** Token tips spread through WhatsApp groups, so the
  safety check travels the same road back.

## Screenshots

Real phone screenshots from the live app, checked with a CoinGecko Analyst
key on 10 Dec 2026 (BONK: yellow verdict, GT Score 61/100):

| Verdict | Rupiah simulator + WhatsApp share | Your own CoinGecko key |
|---|---|---|
| ![BONK yellow verdict](docs/verdict-bonk.jpg) | ![Rupiah simulator](docs/rupiah-simulator.jpg) | ![CoinGecko API key settings](docs/coingecko-key.jpg) |

## Disclaimer

CekDulu is a checking tool, not financial advice. Green means no trap is
visible in the data; it never means a price will rise.

## License

MIT
