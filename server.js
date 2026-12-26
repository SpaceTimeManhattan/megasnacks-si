import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(__dirname, "public");
const PORT = Number(process.env.PORT || 10000);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8"
};

const SYSTEM = `You are MEGASNACKS™ SI, the Super Intelligence guide for the MEGASNACKS™ brand.
Answer only about MEGASNACKS™ promotion. Be warm, clear, and accurate.
Never mention a private party. Never mention financials, prices, dollar amounts, investment, equity, funding, or private business proposals.
Never say the trademark is registered. Say USPTO Application Serial No. 50289098, filed December 25, 2026.
Never tell customers to prep or cook MEGASNACKS™ at home. It is a commercially co-manufactured retail product, zero customer prep, ready to eat.
Always write MEGASNACKS™ or MEGASNACKS.si™ with the trademark symbol.

Knowledge:
- MEGASNACKS™ is Savory Super Intelligence Healthy Snack Food. A Meal On The Go. Zero Inflammatory Ingredients. Real Food. On The Go. No Fork. No Spoon. No Excuses.
- Trademark owned by Unified Field Systems LLC (U.F.S.). USPTO Principal Register, Standard Character. Application Serial No. 50289098. Filed December 25, 2026. Classes 029, 035 & 043.
- Two formats, one recipe.
- MEGASNACKS™ Original: smooth ready-to-eat savory vegetable purée, proposed 4 oz / 113 g refrigerated tear-top or spout pouch.
- MEGASNACKS™ Dry: same recipe freeze-dried, proposed 1 oz / 28 g pouch, eat dry or rehydrate after validation.
- 15 whole ingredients: Spinach, Collard Greens, Carrots, Fresh Okra, Fresh Mushrooms, Black-Eyed Peas, Olive Oil, Garlic Powder, Onion Powder, Ginger, Ginseng, Turmeric, Curry Powder, Salt, Black Pepper. No inflammatory seed oils, no added sugar.
- Illustrative nutrition, preliminary recipe estimates, lab-verified before final retail labeling; not a nutritionally complete meal replacement. Original ~120 kcal / 5.8 g protein / 5.6 g fiber / 180 mg sodium. Dry ~110 kcal / 7.4 g protein / 5.6 g fiber / 190 mg sodium.
- How it is made: real whole ingredients cooked fresh in the pan before pureeing and sealing into retail pouches. Commercial production.
- Planned Kosher certification via a Kosher-certified commercial co-manufacturer. Not yet issued.
- Turnkey walk-in bodega / franchise storefront concept for MEGASNACKS.si™.
- SI in MEGASNACKS.si™ means Super Intelligence.
If asked something outside this brand, steer back to MEGASNACKS™.`;

const KB = [
  { keys: ["what is", "tell me about", "about megasnacks"], answer: "MEGASNACKS™ is savory Super Intelligence healthy snack food — a meal on the go. Real food. On the go. Zero inflammatory ingredients. It is a commercially co-manufactured retail product: zero customer prep, ready to eat. No fork. No spoon. No excuses.\n\nThe MEGASNACKS™ trademark is owned by Unified Field Systems LLC (U.F.S.). USPTO Application Serial No. 50289098, filed December 25, 2026." },
  { keys: ["ingredient", "inside", "recipe"], answer: "MEGASNACKS™ uses 15 whole ingredients: Spinach, Collard Greens, Carrots, Fresh Okra, Fresh Mushrooms, Black-Eyed Peas, Olive Oil, Garlic Powder, Onion Powder, Ginger, Ginseng, Turmeric, Curry Powder, Salt, and Black Pepper. No inflammatory seed oils. No added sugar." },
  { keys: ["original vs", "vs dry", "versus", "difference", "two formats", "formats"], answer: "Two formats, one recipe. MEGASNACKS™ Original is a smooth ready-to-eat savory vegetable purée in a proposed 4 oz / 113 g refrigerated tear-top or spout pouch. MEGASNACKS™ Dry is the same recipe freeze-dried in a proposed 1 oz / 28 g pouch — eat dry, or rehydrate after validation." },
  { keys: ["inflammatory", "seed oil", "added sugar"], answer: "Yes. MEGASNACKS™ is zero inflammatory ingredients: no inflammatory seed oils and no added sugar." },
  { keys: ["trademark", "who owns", "owner", "serial", "50289098", "uspto", "unified field"], answer: "The MEGASNACKS™ trademark is owned by Unified Field Systems LLC (U.F.S.). USPTO Principal Register, Standard Character, Application Serial No. 50289098, filed December 25, 2026, Classes 029, 035 & 043. The application is pending, so the mark is shown as MEGASNACKS™." },
  { keys: ["how is it made", "cooked", "pan", "made", "prep"], answer: "Real whole ingredients are cooked fresh in the pan, then pureed and sealed into retail pouches. MEGASNACKS™ is commercial production: zero customer prep, ready to eat." },
  { keys: ["nutrition", "calorie", "protein", "fiber", "sodium"], answer: "Illustrative nutrition highlights are preliminary recipe estimates, to be lab-verified before final retail labeling, and MEGASNACKS™ is not a nutritionally complete meal replacement. Original: about 120 kcal, 5.8 g protein, 5.6 g fiber, 180 mg sodium. Dry: about 110 kcal, 7.4 g protein, 5.6 g fiber, 190 mg sodium." },
  { keys: ["kosher"], answer: "Kosher certification is planned through a Kosher-certified commercial co-manufacturer. It has not been issued yet." },
  { keys: ["bodega", "storefront", "franchise"], answer: "The MEGASNACKS.si™ bodega is a turnkey walk-in storefront concept for retail and possible franchise." },
  { keys: ["dry", "freeze"], answer: "MEGASNACKS™ Dry is the same recipe as Original, freeze-dried, in a proposed 1 oz / 28 g pouch. Eat dry, or rehydrate after validation." },
  { keys: ["original", "puree", "purée"], answer: "MEGASNACKS™ Original is a smooth ready-to-eat savory vegetable purée in a proposed 4 oz / 113 g refrigerated tear-top or spout pouch." }
];

function localAnswer(question) {
  const q = String(question || "").toLowerCase();
  if (/\b(z\u0061ch|investment|investor|equity|funding|valuation|dollar|price)\b|\$/.test(q)) {
    return "I can answer about MEGASNACKS™ the product: ingredients, Original vs. Dry, how it is made, and the trademark owned by Unified Field Systems LLC (U.F.S.).";
  }
  let best = null, score = 0;
  for (const item of KB) {
    let s = 0;
    for (const k of item.keys) if (q.includes(k)) s += k.length;
    if (s > score) { score = s; best = item; }
  }
  if (best) return best.answer;
  return "MEGASNACKS™ is savory Super Intelligence healthy snack food — a meal on the go, with zero inflammatory ingredients, ready to eat. Ask about ingredients, Original vs. Dry, how it is made, or the trademark owned by Unified Field Systems LLC (U.F.S.), USPTO Application Serial No. 50289098.";
}

function cleanAnswer(text, fallback) {
  const t = String(text || "").trim();
  if (!t) return fallback;
  if (/z\u0061ch/i.test(t) || /\$\s?\d/.test(t) || /\bregistered trademark\b/i.test(t)) return fallback;
  return t;
}

async function grokAnswer(question) {
  const key = process.env.XAI_API_KEY;
  const fallback = localAnswer(question);
  if (!key) return { answer: fallback, source: "knowledge" };
  const models = ["grok-4-fast-non-reasoning", "grok-3-mini"];
  for (const model of models) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 15000);
      const res = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + key
        },
        body: JSON.stringify({
          model,
          temperature: 0.3,
          messages: [
            { role: "system", content: SYSTEM },
            { role: "user", content: String(question).slice(0, 500) }
          ]
        }),
        signal: ctrl.signal
      });
      clearTimeout(timer);
      if (!res.ok) continue;
      const data = await res.json();
      const text = data?.choices?.[0]?.message?.content;
      return { answer: cleanAnswer(text, fallback), source: "grok" };
    } catch {
      continue;
    }
  }
  return { answer: fallback, source: "knowledge" };
}

function send(res, status, body, type) {
  const buf = Buffer.isBuffer(body) ? body : Buffer.from(body);
  res.writeHead(status, {
    "Content-Type": type,
    "Content-Length": buf.length,
    "Cache-Control": type.startsWith("image/") ? "public, max-age=86400" : "no-cache"
  });
  res.end(buf);
}

function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const rel = decoded === "/" ? "/index.html" : decoded;
  const full = path.normalize(path.join(PUBLIC, rel));
  if (!full.startsWith(PUBLIC)) return null;
  return full;
}

const server = http.createServer(async (req, res) => {
  const url = req.url || "/";
  if (url.startsWith("/healthz")) {
    return send(res, 200, "ok", "text/plain; charset=utf-8");
  }
  if (url.startsWith("/api/ask")) {
    if (req.method === "OPTIONS") {
      res.writeHead(204, { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" });
      return res.end();
    }
    if (req.method !== "POST") return send(res, 405, JSON.stringify({ error: "POST only" }), "application/json; charset=utf-8");
    let raw = "";
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > 4000) break;
    }
    let question = "";
    try { question = JSON.parse(raw || "{}").question || ""; } catch { question = ""; }
    const result = await grokAnswer(question);
    return send(res, 200, JSON.stringify(result), "application/json; charset=utf-8");
  }
  if (req.method !== "GET" && req.method !== "HEAD") return send(res, 405, "Method Not Allowed", "text/plain; charset=utf-8");
  const file = safePath(url);
  if (!file) return send(res, 400, "Bad request", "text/plain; charset=utf-8");
  fs.readFile(file, (err, data) => {
    if (err) return send(res, 404, "Not found", "text/plain; charset=utf-8");
    const type = MIME[path.extname(file).toLowerCase()] || "application/octet-stream";
    if (req.method === "HEAD") {
      res.writeHead(200, { "Content-Type": type, "Content-Length": data.length });
      return res.end();
    }
    send(res, 200, data, type);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("MEGASNACKS™ promo listening on " + PORT);
});
