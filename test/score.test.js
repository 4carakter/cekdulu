"use strict";
const assert = require("node:assert");
const { isSolanaAddress, normalize, evaluate, verdictOf, simulate, pushHistory } = require("../app.js");

assert.equal(isSolanaAddress("DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"), true);
assert.equal(isSolanaAddress("0x1234"), false);
assert.equal(isSolanaAddress(""), false);

const now = Date.parse("2026-12-10T12:00:00Z");
const healthy = {
  liquidityUsd: 5_000_000, poolCreatedAt: "2024-01-01T00:00:00Z",
  top10Pct: 20, mintAuthority: "no", freezeAuthority: "no", isHoneypot: "no",
  buys24h: 500, sells24h: 480, gtScore: 85, devHoldingPct: 1,
};
assert.equal(verdictOf(evaluate(healthy, now)), "green");

const rug = {
  liquidityUsd: 2_000, poolCreatedAt: "2026-12-10T06:00:00Z",
  top10Pct: 85, mintAuthority: "yes", freezeAuthority: "yes", isHoneypot: "unknown",
  buys24h: 100, sells24h: 5, gtScore: 20, devHoldingPct: 40,
};
const rugChecks = evaluate(rug, now);
assert.equal(verdictOf(rugChecks), "red");
assert.ok(rugChecks.filter((c) => c.level === "bad").length >= 3);

const thin = { ...healthy, liquidityUsd: 50_000 };
assert.equal(verdictOf(evaluate(thin, now)), "yellow");

// normalize: picks the deepest pool, reads holder/security fields
const rec = normalize(
  { data: { attributes: { name: "Bonk", symbol: "BONK", address: "DezX", price_usd: "0.00001",
      total_reserve_in_usd: "9000000", volume_usd: { h24: "1000000" } } },
    included: [
      { type: "pool", attributes: { name: "small", reserve_in_usd: "1000" } },
      { type: "pool", attributes: { name: "BONK / SOL", reserve_in_usd: "9000000",
          pool_created_at: "2023-01-01T00:00:00Z",
          transactions: { h24: { buys: 10, sells: 9 } },
          price_change_percentage: { h24: "2.5" } } },
    ] },
  { data: { attributes: { gt_score: 90, gt_verified: true, mint_authority: "no",
      freeze_authority: "no", is_honeypot: "no",
      holders: { count: 800000, distribution_percentage: { top_10: "25.5" } } } } }
);
assert.equal(rec.poolName, "BONK / SOL");
assert.equal(rec.top10Pct, 25.5);
assert.equal(rec.holders, 800000);

// simulate: Rp160.000 at Rp16.000/USD, $0.01 token, $20k pool
const sim = simulate(160000, 16000, 0.01, 20000);
assert.equal(Math.round(sim.tokens), 1000);
assert.ok(sim.impactPct > 0 && sim.impactPct < 1);
assert.ok(sim.backIdr < 160000 && sim.backIdr > 150000);
// tiny pool: round trip hurts
const simThin = simulate(16000000, 16000, 0.01, 2000);
assert.ok(simThin.impactPct > 40);
assert.ok(simThin.backIdr <= 16000000 / 2);
assert.equal(simulate(0, 16000, 0.01, 2000), null);

// pushHistory: newest first, dedupes by address, caps at 5
let hist = [];
for (let i = 1; i <= 7; i++) hist = pushHistory(hist, { address: "A" + i, symbol: "S" + i, verdict: "yellow" });
assert.equal(hist.length, 5);
assert.equal(hist[0].address, "A7");
hist = pushHistory(hist, { address: "A5", symbol: "S5", verdict: "green" });
assert.equal(hist[0].address, "A5");
assert.equal(hist.filter((e) => e.address === "A5").length, 1);
assert.equal(pushHistory(null, { address: "X" }).length, 1);

console.log("all tests passed");
