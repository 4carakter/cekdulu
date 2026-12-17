"use strict";
/* CekDulu — plain-language Solana token safety check in rupiah.
   Data: CoinGecko onchain API (with the visitor's own key) or the keyless
   GeckoTerminal public API (CoinGecko's onchain data) as a fallback. */

const I18N = {
  id: {
    heroTitle: "Dapat tips token dari grup chat?",
    heroSub: "Tempel alamat token Solana-nya di sini. Dalam beberapa detik kamu dapat lampu merah / kuning / hijau dalam bahasa sehari-hari — plus simulasi pakai rupiah, bukan dolar.",
    checkBtn: "Cek dulu", tryExample: "Coba contoh:",
    historyTitle: "Terakhir dicek:", historyClear: "Hapus riwayat",
    settingsTitle: "CoinGecko API key (opsional)",
    settingsBody: "Tanpa key, CekDulu memakai API publik GeckoTerminal (data onchain CoinGecko, rate limit kecil). Dengan key CoinGecko — demo gratis atau Analyst dari hackathon — data diambil langsung dari CoinGecko API. Key hanya disimpan di browser kamu, tidak pernah dikirim ke server kami (kami tidak punya server).",
    keyLabel: "API key", planLabel: "Jenis key", saveKey: "Simpan di browser ini", clearKey: "Hapus key",
    price: "Harga", liquidity: "Likuiditas pool", holders: "Pemegang", gtScore: "GT Score",
    checksTitle: "Kenapa begitu? Ini rinciannya",
    simTitle: "Simulasi rupiah",
    simBody: "Kalau kamu beli sebesar ini sekarang, kira-kira dapat berapa token — dan kalau langsung dijual lagi, sisa berapa? Ini perkiraan dari kedalaman pool, bukan janji harga.",
    simAmount: "Jumlah beli (Rp)", simTokens: "Token didapat ±", simImpact: "Geseran harga ±", simBack: "Jual balik langsung ±",
    shareTitle: "Kirim ke grup yang ngasih tips",
    shareBody: "Satu ketukan, ringkasannya siap ditempel di WhatsApp.",
    shareWa: "Kirim via WhatsApp", shareCopy: "Salin ringkasan",
    attribution: "Data onchain:",
    disclaimer: "CekDulu alat bantu cek, bukan nasihat keuangan. Lampu hijau bukan berarti harga akan naik; lampu merah berarti ada risiko nyata yang terlihat di data. Keputusan tetap di tanganmu.",
    checking: "Lagi ngecek data onchain…",
    badAddress: "Alamatnya nggak kelihatan seperti alamat token Solana. Alamat Solana itu 32–44 karakter huruf/angka tanpa spasi.",
    notFound: "Token ini nggak ketemu di data onchain CoinGecko. Bisa jadi alamatnya salah, atau tokennya terlalu baru/belum ada pool-nya. Itu sendiri tanda bahaya — jangan beli yang nggak bisa dicek.",
    rateLimited: "Kena batas rate limit API publik. Tunggu semenit, atau masukkan CoinGecko API key kamu di ⚙️ API key.",
    genericError: "Gagal mengambil data. Coba lagi sebentar lagi.",
    keySaved: "Key tersimpan di browser ini. Cek berikutnya pakai CoinGecko API langsung.",
    keyCleared: "Key dihapus. Balik ke API publik GeckoTerminal.",
    copied: "Ringkasan tersalin. Tempel di grup kamu.",
    sourceKey: "sumber: CoinGecko API (key kamu)",
    sourcePublic: "sumber: API publik GeckoTerminal",
    checkedAt: "dicek",
    verdict: {
      red: ["🔴 JANGAN DULU", "Ada tanda bahaya nyata di data token ini. Kalau tetap mau masuk, anggap uangnya bisa hilang seluruhnya."],
      yellow: ["🟡 HATI-HATI", "Nggak ada tanda bahaya fatal, tapi ada beberapa hal yang bikin token ini berisiko. Pakai uang yang rela hilang saja."],
      green: ["🟢 RELATIF AMAN DARI SISI DATA", "Likuiditas, umur pool, dan sebaran pemegangnya terlihat sehat. Ini bukan jaminan harga naik — cuma berarti nggak ada jebakan yang terlihat."],
    },
  },
  en: {
    heroTitle: "Got a token tip from a group chat?",
    heroSub: "Paste the Solana token address here. In seconds you get a red / yellow / green light in plain language — plus a simulation in rupiah, not dollars.",
    checkBtn: "Check first", tryExample: "Try an example:",
    historyTitle: "Recently checked:", historyClear: "Clear history",
    settingsTitle: "CoinGecko API key (optional)",
    settingsBody: "Without a key, CekDulu uses the public GeckoTerminal API (CoinGecko onchain data, small rate limit). With a CoinGecko key — free demo or hackathon Analyst — data comes straight from the CoinGecko API. Your key is stored only in your browser and never sent to our server (we don't have one).",
    keyLabel: "API key", planLabel: "Key type", saveKey: "Save in this browser", clearKey: "Remove key",
    price: "Price", liquidity: "Pool liquidity", holders: "Holders", gtScore: "GT Score",
    checksTitle: "Why? Here is the breakdown",
    simTitle: "Rupiah simulation",
    simBody: "If you buy this much right now, roughly how many tokens do you get — and if you sell straight back, what is left? Estimated from pool depth, not a price promise.",
    simAmount: "Buy amount (Rp)", simTokens: "Tokens received ±", simImpact: "Price impact ±", simBack: "Sell back instantly ±",
    shareTitle: "Send it to the group that tipped you",
    shareBody: "One tap and the summary is ready to paste into WhatsApp.",
    shareWa: "Send via WhatsApp", shareCopy: "Copy summary",
    attribution: "Onchain data:",
    disclaimer: "CekDulu is a checking tool, not financial advice. Green does not mean the price will rise; red means real risk is visible in the data. The decision is yours.",
    checking: "Checking onchain data…",
    badAddress: "That does not look like a Solana token address (32–44 letters/numbers, no spaces).",
    notFound: "This token was not found in CoinGecko onchain data. The address may be wrong, or the token is too new / has no pool yet. That alone is a warning sign — do not buy what you cannot check.",
    rateLimited: "Public API rate limit hit. Wait a minute, or add your CoinGecko API key under ⚙️ API key.",
    genericError: "Could not fetch data. Try again in a moment.",
    keySaved: "Key saved in this browser. The next check uses the CoinGecko API directly.",
    keyCleared: "Key removed. Back to the public GeckoTerminal API.",
    copied: "Summary copied. Paste it into your group.",
    sourceKey: "source: CoinGecko API (your key)",
    sourcePublic: "source: GeckoTerminal public API",
    checkedAt: "checked",
    verdict: {
      red: ["🔴 NOT YET", "There are real danger signs in this token's data. If you still go in, assume the money can go to zero."],
      yellow: ["🟡 BE CAREFUL", "No fatal danger sign, but several things make this token risky. Only use money you can afford to lose."],
      green: ["🟢 LOOKS HEALTHY IN THE DATA", "Liquidity, pool age and holder spread look healthy. That is not a promise the price rises — only that no trap is visible."],
    },
  },
};

/* ---------- pure helpers (unit-tested in test/score.test.js) ---------- */

function isSolanaAddress(s) {
  return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(String(s || "").trim());
}

function num(v) {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : null;
}

/* Turn raw CoinGecko/GeckoTerminal payloads into one flat record. */
function normalize(tokenPayload, infoPayload) {
  const t = (tokenPayload && tokenPayload.data && tokenPayload.data.attributes) || {};
  const pools = ((tokenPayload && tokenPayload.included) || [])
    .filter((x) => x.type === "pool")
    .map((x) => x.attributes || {})
    .sort((a, b) => (num(b.reserve_in_usd) || 0) - (num(a.reserve_in_usd) || 0));
  const top = pools[0] || {};
  const info = (infoPayload && infoPayload.data && infoPayload.data.attributes) || {};
  const tx24 = (top.transactions && top.transactions.h24) || {};
  return {
    name: info.name || t.name || "Unknown",
    symbol: String(info.symbol || t.symbol || "?").toUpperCase(),
    address: t.address || info.address || "",
    image: info.image_url || null,
    priceUsd: num(t.price_usd),
    fdvUsd: num(t.fdv_usd),
    marketCapUsd: num(t.market_cap_usd),
    liquidityUsd: num(t.total_reserve_in_usd) ?? num(top.reserve_in_usd),
    volume24hUsd: num(t.volume_usd && t.volume_usd.h24),
    poolName: top.name || null,
    poolCreatedAt: top.pool_created_at || null,
    buys24h: num(tx24.buys), sells24h: num(tx24.sells),
    priceChange24h: num(top.price_change_percentage && top.price_change_percentage.h24),
    gtScore: num(info.gt_score),
    gtVerified: info.gt_verified === true,
    holders: num(info.holders && info.holders.count),
    top10Pct: num(info.holders && info.holders.distribution_percentage &&
                   info.holders.distribution_percentage.top_10),
    mintAuthority: info.mint_authority || null,     // "yes" | "no" | null
    freezeAuthority: info.freeze_authority || null, // "yes" | "no" | null
    isHoneypot: info.is_honeypot || null,           // "yes" | "no" | "unknown"
    devHoldingPct: num(info.developer_holding_percentage),
  };
}

/* Score each signal. level: "bad" | "warn" | "good" | "unknown".
   Returns checks with bilingual plain-language explanations. */
function evaluate(r, nowMs) {
  const checks = [];
  const add = (level, id, en, idn) => checks.push({ level, id, en, id: idn });
  const usd = (v) => "$" + Math.round(v).toLocaleString("en-US");

  if (r.isHoneypot === "yes") {
    add("bad", "honeypot",
      ["Honeypot flag", "CoinGecko flags this token as a honeypot: you may be able to buy but not sell."],
      ["Tanda honeypot", "CoinGecko menandai token ini sebagai honeypot: bisa beli, tapi mungkin nggak bisa jual."]);
  }
  if (r.freezeAuthority === "yes") {
    add("bad", "freeze",
      ["Your tokens can be frozen", "Freeze authority is still active: the creator can freeze your wallet's tokens so you cannot sell."],
      ["Tokenmu bisa dibekukan", "Freeze authority masih aktif: pembuatnya bisa membekukan token di wallet kamu sampai nggak bisa dijual."]);
  } else if (r.freezeAuthority === "no") {
    add("good", "freeze",
      ["Cannot be frozen", "Freeze authority is off, so nobody can lock your tokens."],
      ["Nggak bisa dibekukan", "Freeze authority mati, jadi nggak ada yang bisa mengunci tokenmu."]);
  }
  if (r.mintAuthority === "yes") {
    add("warn", "mint",
      ["Supply can still grow", "Mint authority is active: the creator can print more tokens and dilute your share."],
      ["Supply masih bisa ditambah", "Mint authority aktif: pembuatnya bisa mencetak token baru dan mengencerkan bagianmu."]);
  } else if (r.mintAuthority === "no") {
    add("good", "mint",
      ["Supply is fixed", "Mint authority is off, so no new tokens can be printed."],
      ["Supply tetap", "Mint authority mati, jadi token baru nggak bisa dicetak."]);
  }

  if (r.liquidityUsd == null) {
    add("unknown", "liquidity",
      ["Liquidity unknown", "No pool reserve data was returned, so exit depth cannot be checked."],
      ["Likuiditas nggak diketahui", "Data cadangan pool nggak ada, jadi kedalaman untuk keluar nggak bisa dicek."]);
  } else if (r.liquidityUsd < 10000) {
    add("bad", "liquidity",
      ["Very thin liquidity (" + usd(r.liquidityUsd) + ")", "The pool is tiny. Even a small buy moves the price a lot, and selling back can lose most of your money."],
      ["Likuiditas sangat tipis (" + usd(r.liquidityUsd) + ")", "Pool-nya kecil banget. Beli sedikit saja harga langsung loncat, dan jual balik bisa menghabiskan sebagian besar uangmu."]);
  } else if (r.liquidityUsd < 100000) {
    add("warn", "liquidity",
      ["Thin liquidity (" + usd(r.liquidityUsd) + ")", "Workable for small amounts, but one medium sell can crash the price."],
      ["Likuiditas tipis (" + usd(r.liquidityUsd) + ")", "Masih bisa untuk nominal kecil, tapi satu penjualan sedang bisa menjatuhkan harga."]);
  } else {
    add("good", "liquidity",
      ["Deep liquidity (" + usd(r.liquidityUsd) + ")", "The pool is deep enough that normal buys and sells should not move the price much."],
      ["Likuiditas dalam (" + usd(r.liquidityUsd) + ")", "Pool-nya cukup dalam, beli/jual normal nggak akan banyak menggeser harga."]);
  }

  if (r.poolCreatedAt) {
    const ageDays = (nowMs - Date.parse(r.poolCreatedAt)) / 86400000;
    if (ageDays < 1) {
      add("bad", "age",
        ["Pool is less than a day old", "Brand-new pools are where most rug pulls happen. There is no track record yet."],
        ["Pool belum sehari", "Pool yang baru lahir adalah tempat rug pull paling sering terjadi. Belum ada rekam jejaknya."]);
    } else if (ageDays < 30) {
      add("warn", "age",
        ["Pool is " + Math.floor(ageDays) + " days old", "Still young. Many tokens die in their first month."],
        ["Pool berumur " + Math.floor(ageDays) + " hari", "Masih muda. Banyak token mati di bulan pertamanya."]);
    } else {
      add("good", "age",
        ["Pool is " + Math.floor(ageDays) + " days old", "It has survived beyond the highest-risk early period."],
        ["Pool berumur " + Math.floor(ageDays) + " hari", "Sudah melewati masa awal yang paling berisiko."]);
    }
  }

  if (r.top10Pct != null) {
    if (r.top10Pct > 60) {
      add("bad", "holders",
        ["Top 10 wallets hold " + r.top10Pct.toFixed(0) + "%", "A handful of wallets control most of the supply. If one sells, the price can collapse."],
        ["10 wallet teratas pegang " + r.top10Pct.toFixed(0) + "%", "Segelintir wallet menguasai sebagian besar supply. Satu saja jual, harga bisa runtuh."]);
    } else if (r.top10Pct > 35) {
      add("warn", "holders",
        ["Top 10 wallets hold " + r.top10Pct.toFixed(0) + "%", "Fairly concentrated. Watch for big-wallet selling."],
        ["10 wallet teratas pegang " + r.top10Pct.toFixed(0) + "%", "Cukup terkonsentrasi. Waspadai penjualan wallet besar."]);
    } else {
      add("good", "holders",
        ["Top 10 wallets hold " + r.top10Pct.toFixed(0) + "%", "Supply is reasonably spread out."],
        ["10 wallet teratas pegang " + r.top10Pct.toFixed(0) + "%", "Supply-nya cukup tersebar."]);
    }
  }
  if (r.devHoldingPct != null && r.devHoldingPct > 10) {
    add("warn", "dev",
      ["Developer holds " + r.devHoldingPct.toFixed(1) + "%", "The creator still holds a large share they could sell into buyers."],
      ["Developer pegang " + r.devHoldingPct.toFixed(1) + "%", "Pembuatnya masih pegang bagian besar yang bisa dijual ke pembeli."]);
  }
  if (r.buys24h != null && r.sells24h != null && r.buys24h + r.sells24h > 20) {
    const sellShare = r.sells24h / (r.buys24h + r.sells24h);
    if (sellShare > 0.65) {
      add("warn", "pressure",
        ["Sellers dominate today", Math.round(sellShare * 100) + "% of the last 24h trades were sells (" + r.sells24h + " sells vs " + r.buys24h + " buys)."],
        ["Penjual mendominasi hari ini", Math.round(sellShare * 100) + "% transaksi 24 jam terakhir adalah penjualan (" + r.sells24h + " jual vs " + r.buys24h + " beli)."]);
    } else {
      add("good", "pressure",
        ["Buy/sell balance looks normal", r.buys24h + " buys vs " + r.sells24h + " sells in the last 24h."],
        ["Keseimbangan beli/jual normal", r.buys24h + " beli vs " + r.sells24h + " jual dalam 24 jam terakhir."]);
    }
  }
  if (r.gtScore != null) {
    if (r.gtScore < 40) {
      add("warn", "gt",
        ["Low GT Score (" + r.gtScore.toFixed(0) + "/100)", "CoinGecko's own trust score for this token is low."],
        ["GT Score rendah (" + r.gtScore.toFixed(0) + "/100)", "Skor kepercayaan CoinGecko untuk token ini rendah."]);
    } else if (r.gtScore >= 70) {
      add("good", "gt",
        ["GT Score " + r.gtScore.toFixed(0) + "/100", "CoinGecko's trust score is in the healthy range."],
        ["GT Score " + r.gtScore.toFixed(0) + "/100", "Skor kepercayaan CoinGecko ada di kisaran sehat."]);
    }
  }
  return checks;
}

function verdictOf(checks) {
  if (checks.some((c) => c.level === "bad")) return "red";
  if (checks.some((c) => c.level === "warn" || c.level === "unknown")) return "yellow";
  return "green";
}

/* Constant-product estimate: pool reserve is both sides, so one side ≈ reserve/2.
   Buy x USD: price impact ≈ x / (side + x). Selling straight back returns
   roughly x * side / (side + x) before fees — the round-trip cost of thin pools. */
function simulate(amountIdr, idrPerUsd, priceUsd, liquidityUsd) {
  if (!(amountIdr > 0) || !(idrPerUsd > 0) || !(priceUsd > 0)) return null;
  const usdIn = amountIdr / idrPerUsd;
  const tokens = usdIn / priceUsd;
  let impactPct = null, backIdr = null;
  if (liquidityUsd > 0) {
    const side = liquidityUsd / 2;
    impactPct = (usdIn / (side + usdIn)) * 100;
    backIdr = amountIdr * (side / (side + usdIn));
  }
  return { tokens, impactPct, backIdr };
}

/* Recent-checks history: newest first, one entry per address, capped.
   Pure so it is unit-tested; the browser persists it in localStorage. */
function pushHistory(list, entry, max = 5) {
  const rest = (Array.isArray(list) ? list : [])
    .filter((e) => e && e.address && e.address !== entry.address);
  return [entry, ...rest].slice(0, max);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { isSolanaAddress, normalize, evaluate, verdictOf, simulate, pushHistory };
}

/* ---------- browser app ---------- */
if (typeof document !== "undefined") {
  const $ = (id) => document.getElementById(id);
  let lang = localStorage.getItem("cekdulu.lang") || "id";
  let last = null; // {record, checks, verdict, idrPerUsd, source}

  const t = () => I18N[lang];
  const fmtIdr = (v) => v == null ? "—" : "Rp" + Math.round(v).toLocaleString("id-ID");
  const fmtUsd = (v) => v == null ? "—" : "$" + Math.round(v).toLocaleString("en-US");
  const fmtPrice = (usd, rate) => {
    if (usd == null) return "—";
    const idr = rate ? usd * rate : null;
    const idrStr = idr == null ? "" :
      (idr >= 1 ? fmtIdr(idr) : "Rp" + idr.toPrecision(3).replace(".", ",")) + " · ";
    return idrStr + "$" + (usd >= 0.01 ? usd.toFixed(4) : usd.toPrecision(3));
  };

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = t()[el.dataset.i18n];
      if (typeof v === "string") el.textContent = v;
    });
    $("langToggle").textContent = lang === "id" ? "EN" : "ID";
    if (last) render();
  }

  function apiConfig() {
    const key = localStorage.getItem("cekdulu.cgKey") || "";
    const plan = localStorage.getItem("cekdulu.cgPlan") || "pro";
    if (key && plan === "pro") return { base: "https://pro-api.coingecko.com/api/v3/onchain", headers: { "x-cg-pro-api-key": key }, source: "key" };
    if (key) return { base: "https://api.coingecko.com/api/v3/onchain", headers: { "x-cg-demo-api-key": key }, source: "key" };
    return { base: "https://api.geckoterminal.com/api/v2", headers: {}, source: "public" };
  }

  async function fetchJson(url, headers) {
    const res = await fetch(url, { headers });
    if (res.status === 404) { const e = new Error("notfound"); e.code = 404; throw e; }
    if (res.status === 429) { const e = new Error("ratelimit"); e.code = 429; throw e; }
    if (!res.ok) throw new Error("http " + res.status);
    return res.json();
  }

  async function fetchIdrRate() {
    try {
      const r = await fetch("https://open.er-api.com/v6/latest/USD");
      const j = await r.json();
      return num(j && j.rates && j.rates.IDR);
    } catch { return null; }
  }

  async function check(address) {
    const cfg = apiConfig();
    const tokenUrl = cfg.base + "/networks/solana/tokens/" + address + "?include=top_pools";
    const infoUrl = cfg.base + "/networks/solana/tokens/" + address + "/info";
    const [tokenPayload, infoPayload, idrPerUsd] = await Promise.all([
      fetchJson(tokenUrl, cfg.headers),
      fetchJson(infoUrl, cfg.headers).catch(() => null),
      fetchIdrRate(),
    ]);
    const record = normalize(tokenPayload, infoPayload);
    if (!record.address) record.address = address;
    const checks = evaluate(record, Date.now());
    last = { record, checks, verdict: verdictOf(checks), idrPerUsd, source: cfg.source, at: new Date() };
    saveHistory({ address: record.address, symbol: record.symbol, verdict: last.verdict, at: last.at.getTime() });
    render();
  }

  function loadHistory() {
    try { return JSON.parse(localStorage.getItem("cekdulu.history") || "[]"); }
    catch { return []; }
  }
  let historyCache = null;
  function saveHistory(entry) {
    historyCache = pushHistory(historyCache || loadHistory(), entry);
    try { localStorage.setItem("cekdulu.history", JSON.stringify(historyCache)); } catch {}
    renderHistory();
  }
  function renderHistory() {
    const items = historyCache || loadHistory();
    $("history").classList.toggle("hidden", items.length === 0);
    const dots = { red: "🔴", yellow: "🟡", green: "🟢" };
    $("historyList").innerHTML = "";
    items.forEach((e) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "chip";
      b.textContent = (dots[e.verdict] || "⚪") + " " + e.symbol;
      b.title = e.address;
      b.addEventListener("click", () => {
        $("addressInput").value = e.address;
        $("checkForm").requestSubmit();
      });
      $("historyList").appendChild(b);
    });
  }

  function shareText() {
    if (!last) return "";
    const r = last.record;
    const [title] = t().verdict[last.verdict];
    const lines = [
      "🛡️ CekDulu: " + r.name + " (" + r.symbol + ")",
      title,
      (lang === "id" ? "Harga: " : "Price: ") + fmtPrice(r.priceUsd, last.idrPerUsd),
      (lang === "id" ? "Likuiditas pool: " : "Pool liquidity: ") + fmtUsd(r.liquidityUsd),
      ...last.checks.filter((c) => c.level === "bad" || c.level === "warn")
        .map((c) => "⚠️ " + c[lang][0]),
      (lang === "id" ? "Alamat: " : "Address: ") + r.address,
      (lang === "id" ? "Data: CoinGecko/GeckoTerminal. Bukan nasihat keuangan." :
                        "Data: CoinGecko/GeckoTerminal. Not financial advice."),
    ];
    return lines.join("\n");
  }

  function renderSim() {
    if (!last) return;
    const amount = num($("simAmount").value) || 0;
    const sim = simulate(amount, last.idrPerUsd, last.record.priceUsd, last.record.liquidityUsd);
    if (!sim) { $("simTokens").textContent = $("simImpact").textContent = $("simBack").textContent = "—"; return; }
    $("simTokens").textContent = sim.tokens.toLocaleString("id-ID", { maximumFractionDigits: sim.tokens < 1 ? 6 : 2 }) + " " + last.record.symbol;
    $("simImpact").textContent = sim.impactPct == null ? "—" : sim.impactPct.toFixed(2).replace(".", ",") + "%";
    $("simBack").textContent = sim.backIdr == null ? "—" : fmtIdr(sim.backIdr);
    $("simNote").textContent = sim.impactPct != null && sim.impactPct > 5
      ? (lang === "id"
          ? "Geserannya besar: nominal segini terlalu besar untuk pool ini. Jual balik langsung saja sudah kepotong banyak, sebelum fee."
          : "That impact is large: this amount is too big for this pool. Selling straight back already loses a lot, before fees.")
      : "";
  }

  function render() {
    const r = last.record;
    $("result").classList.remove("hidden");
    const card = $("verdictCard");
    card.className = "card verdict " + last.verdict;
    document.querySelectorAll(".lamp").forEach((l) =>
      l.classList.toggle("on", l.classList.contains(last.verdict)));
    $("tokenName").textContent = r.name + " (" + r.symbol + ")" + (r.gtVerified ? " ✓" : "");
    $("tokenMeta").textContent = r.address + (r.poolName ? " · " + r.poolName : "");
    if (r.image) { $("tokenIcon").src = r.image; $("tokenIcon").classList.remove("hidden"); }
    else $("tokenIcon").classList.add("hidden");
    const [title, body] = t().verdict[last.verdict];
    $("verdictTitle").textContent = title;
    $("verdictBody").textContent = body;
    $("statPrice").textContent = fmtPrice(r.priceUsd, last.idrPerUsd);
    $("statLiquidity").textContent = fmtUsd(r.liquidityUsd) +
      (last.idrPerUsd && r.liquidityUsd ? " (" + fmtIdr(r.liquidityUsd * last.idrPerUsd) + ")" : "");
    $("statHolders").textContent = r.holders == null ? "—" : Math.round(r.holders).toLocaleString("id-ID");
    $("statGt").textContent = r.gtScore == null ? "—" : r.gtScore.toFixed(0) + "/100";
    const icons = { bad: "🔴", warn: "🟡", good: "🟢", unknown: "⚪" };
    $("checksList").innerHTML = last.checks.map((c) =>
      "<li><span class='check-icon'>" + icons[c.level] + "</span><div><strong>" +
      c[lang][0] + "</strong><span>" + c[lang][1] + "</span></div></li>").join("");
    $("sourceMode").textContent = " · " + (last.source === "key" ? t().sourceKey : t().sourcePublic);
    $("checkedAt").textContent = " · " + t().checkedAt + " " +
      last.at.toLocaleString(lang === "id" ? "id-ID" : "en-GB");
    $("waShare").href = "https://wa.me/?text=" + encodeURIComponent(shareText());
    renderSim();
  }

  $("checkForm").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const address = $("addressInput").value.trim();
    if (!isSolanaAddress(address)) { $("status").textContent = t().badAddress; return; }
    $("status").textContent = t().checking;
    $("checkBtn").disabled = true;
    try {
      await check(address);
      $("status").textContent = "";
      $("result").scrollIntoView({ behavior: "smooth" });
    } catch (e) {
      $("status").textContent = e.code === 404 ? t().notFound :
        e.code === 429 ? t().rateLimited : t().genericError;
    } finally { $("checkBtn").disabled = false; }
  });

  document.querySelectorAll(".chip[data-address]").forEach((chip) =>
    chip.addEventListener("click", () => {
      $("addressInput").value = chip.dataset.address;
      $("checkForm").requestSubmit();
    }));

  $("simAmount").addEventListener("input", renderSim);
  $("langToggle").addEventListener("click", () => {
    lang = lang === "id" ? "en" : "id";
    localStorage.setItem("cekdulu.lang", lang);
    applyLang();
  });
  $("settingsToggle").addEventListener("click", () => $("settings").classList.toggle("hidden"));
  $("saveKeyBtn").addEventListener("click", () => {
    localStorage.setItem("cekdulu.cgKey", $("apiKeyInput").value.trim());
    localStorage.setItem("cekdulu.cgPlan", $("planSelect").value);
    $("status").textContent = t().keySaved;
  });
  $("clearKeyBtn").addEventListener("click", () => {
    localStorage.removeItem("cekdulu.cgKey");
    $("apiKeyInput").value = "";
    $("status").textContent = t().keyCleared;
  });
  $("historyClear").addEventListener("click", () => {
    historyCache = [];
    try { localStorage.removeItem("cekdulu.history"); } catch {}
    renderHistory();
  });
  $("copyShare").addEventListener("click", async () => {
    await navigator.clipboard.writeText(shareText());
    $("status").textContent = t().copied;
  });

  if (localStorage.getItem("cekdulu.cgKey")) {
    $("apiKeyInput").value = localStorage.getItem("cekdulu.cgKey");
    $("planSelect").value = localStorage.getItem("cekdulu.cgPlan") || "pro";
  }
  applyLang();
  renderHistory();
}
