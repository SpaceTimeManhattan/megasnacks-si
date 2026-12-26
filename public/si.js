/* MEGASNACKS™ SI — client Q&A with optional /api/ask, always-on local knowledge engine. */
(function () {
  const STARTERS = [
    "What is MEGASNACKS™?",
    "What ingredients are inside?",
    "Original vs. Dry?",
    "Is it zero inflammatory?",
    "Who owns the MEGASNACKS™ trademark?",
    "How is it made?"
  ];

  const KB = [
    {
      id: "what",
      keys: ["what is", "what's megasnacks", "whats megasnacks", "tell me about", "about megasnacks", "who are you", "what are you"],
      answer: "MEGASNACKS™ is savory Super Intelligence healthy snack food — a meal on the go. It is real food, on the go, with zero inflammatory ingredients. MEGASNACKS™ is a commercially co-manufactured retail product: zero customer prep, ready to eat. No fork. No spoon. No excuses.\n\nThe MEGASNACKS™ trademark is owned by Unified Field Systems LLC (U.F.S.). USPTO Principal Register, Standard Character, Application Serial No. 50289098, filed December 25, 2026."
    },
    {
      id: "ingredients",
      keys: ["ingredient", "inside", "what's in", "whats in", "made of", "recipe", "spinach", "okra", "collard", "ginseng", "turmeric"],
      answer: "MEGASNACKS™ is made with 15 whole ingredients:\n1. Spinach\n2. Collard Greens\n3. Carrots\n4. Fresh Okra\n5. Fresh Mushrooms\n6. Black-Eyed Peas\n7. Olive Oil\n8. Garlic Powder\n9. Onion Powder\n10. Ginger\n11. Ginseng\n12. Turmeric\n13. Curry Powder\n14. Salt\n15. Black Pepper\n\nNo inflammatory seed oils. No added sugar."
    },
    {
      id: "formats",
      keys: ["original vs", "vs dry", "versus", "difference", "two formats", "formats", "original and dry", "which format"],
      answer: "Two formats, one recipe.\n\nMEGASNACKS™ Original is a smooth, ready-to-eat savory vegetable purée in a proposed 4 oz / 113 g refrigerated tear-top or spout pouch.\n\nMEGASNACKS™ Dry is the same recipe, freeze-dried, in a proposed 1 oz / 28 g pouch. Eat it dry, or rehydrate after validation.\n\nBoth are commercially made retail products. Zero customer prep. Ready to eat."
    },
    {
      id: "original",
      keys: ["original", "puree", "purée", "4 oz", "113"],
      answer: "MEGASNACKS™ Original is a smooth, ready-to-eat savory vegetable purée in a proposed 4 oz / 113 g refrigerated tear-top or spout pouch. Tear, squeeze, enjoy. It is commercially co-manufactured — zero customer prep.\n\nIllustrative nutrition, preliminary recipe estimates to be lab-verified before final retail labeling: about 120 kcal, 5.8 g protein, 5.6 g fiber, and 180 mg sodium. MEGASNACKS™ is not a nutritionally complete meal replacement."
    },
    {
      id: "dry",
      keys: ["dry", "freeze", "freeze-dried", "freeze dried", "1 oz", "28 g", "rehydrat"],
      answer: "MEGASNACKS™ Dry is the same savory recipe as Original, freeze-dried, in a proposed 1 oz / 28 g pouch. Eat dry, or rehydrate after validation.\n\nIllustrative nutrition, preliminary recipe estimates to be lab-verified before final retail labeling: about 110 kcal, 7.4 g protein, 5.6 g fiber, and 190 mg sodium. MEGASNACKS™ is not a nutritionally complete meal replacement."
    },
    {
      id: "inflammatory",
      keys: ["inflammatory", "seed oil", "seed oils", "added sugar", "healthy", "clean"],
      answer: "Yes. MEGASNACKS™ is positioned as zero inflammatory ingredients: no inflammatory seed oils and no added sugar. It is savory Super Intelligence healthy snack food, made from real whole ingredients including spinach, collard greens, carrots, okra, mushrooms, black-eyed peas, and olive oil."
    },
    {
      id: "trademark",
      keys: ["trademark", "who owns", "owner", "ufs", "u.f.s", "unified field", "serial", "50289098", "uspto", "tm"],
      answer: "The MEGASNACKS™ trademark is owned by Unified Field Systems LLC (U.F.S.).\n\nIt is a USPTO Principal Register, Standard Character application, Serial No. 50289098, filed December 25, 2026, in International Classes 029, 035 & 043. The application is pending, so the brand is shown as MEGASNACKS™."
    },
    {
      id: "made",
      keys: ["how is it made", "how it's made", "how its made", "cooked", "pan", "pureed", "production", "manufactur", "co-manufact", "prep", "cook at home", "prepare"],
      answer: "MEGASNACKS™ is a commercially co-manufactured retail product. Real whole ingredients are cooked fresh in the pan, then pureed and sealed into retail pouches.\n\nCustomers do not prep or cook it. Zero customer prep. Ready to eat. No fork. No spoon. No excuses."
    },
    {
      id: "nutrition",
      keys: ["nutrition", "calorie", "kcal", "protein", "fiber", "sodium", "label"],
      answer: "Illustrative nutrition highlights are preliminary recipe estimates, to be lab-verified before final retail labeling. MEGASNACKS™ is not a nutritionally complete meal replacement.\n\nMEGASNACKS™ Original (proposed 4 oz / 113 g): about 120 kcal, 5.8 g protein, 5.6 g fiber, 180 mg sodium.\n\nMEGASNACKS™ Dry (proposed 1 oz / 28 g): about 110 kcal, 7.4 g protein, 5.6 g fiber, 190 mg sodium."
    },
    {
      id: "kosher",
      keys: ["kosher"],
      answer: "Kosher certification for MEGASNACKS™ is planned through a Kosher-certified commercial co-manufacturer. It is a planned certification, not a certification that has already been issued."
    },
    {
      id: "bodega",
      keys: ["bodega", "storefront", "franchise", "store", "walk-in", "walk in", "retail location"],
      answer: "The MEGASNACKS.si™ bodega storefront is a turnkey walk-in concept for retail and possible franchise: a practical neighborhood shop built around ready-to-eat MEGASNACKS™ Original and MEGASNACKS™ Dry."
    },
    {
      id: "eat",
      keys: ["how do i eat", "how to eat", "ready to eat", "fork", "spoon", "on the go", "grab"],
      answer: "MEGASNACKS™ is ready to eat. Tear, squeeze, enjoy — no fork, no spoon, no excuses. MEGASNACKS™ Original is a smooth savory vegetable purée. MEGASNACKS™ Dry can be eaten dry, or rehydrated after validation. There is zero customer prep."
    },
    {
      id: "si",
      keys: ["super intelligence", "what does si", "what is si", ".si"],
      answer: "In MEGASNACKS.si™, SI stands for Super Intelligence. The brand line is Savory Super Intelligence Healthy Snack Food — a meal on the go. I am MEGASNACKS™ SI, here to answer questions about the product, ingredients, formats, how it is made, and the trademark owned by Unified Field Systems LLC (U.F.S.)."
    }
  ];

  const BLOCK = /\b(z\u0061ch|investment|investor|equity|funding|valuation|dollar|price|pricing|\$)\b/i;

  function normalize(q) {
    return String(q || "").toLowerCase().replace(/[™®]/g, "").replace(/\s+/g, " ").trim();
  }

  function localAnswer(question) {
    const q = normalize(question);
    if (!q) return "Ask me anything about MEGASNACKS™ — the product, ingredients, Original vs. Dry, how it is made, or who owns the trademark.";
    if (BLOCK.test(q)) {
      return "I can help with MEGASNACKS™ the product: what it is, the 15 whole ingredients, Original vs. Dry, nutrition highlights, how it is made, planned Kosher certification, the bodega storefront concept, and the trademark owned by Unified Field Systems LLC (U.F.S.).";
    }
    let best = null;
    let bestScore = 0;
    for (const item of KB) {
      let score = 0;
      for (const k of item.keys) {
        if (q.includes(k)) score += k.length;
      }
      if (score > bestScore) { bestScore = score; best = item; }
    }
    if (best && bestScore > 0) return best.answer;
    return "MEGASNACKS™ is savory Super Intelligence healthy snack food — a meal on the go, with zero inflammatory ingredients, commercially made and ready to eat.\n\nAsk about the 15 whole ingredients, MEGASNACKS™ Original vs. MEGASNACKS™ Dry, how it is made, nutrition highlights, planned Kosher certification, the bodega storefront, or the MEGASNACKS™ trademark owned by Unified Field Systems LLC (U.F.S.), USPTO Application Serial No. 50289098.";
  }

  async function ask(question) {
    const fallback = localAnswer(question);
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 12000);
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
        signal: ctrl.signal
      });
      clearTimeout(t);
      if (!res.ok) return fallback;
      const data = await res.json();
      const text = data && typeof data.answer === "string" ? data.answer.trim() : "";
      if (!text) return fallback;
      if (/z\u0061ch/i.test(text) || /\$\s?\d/.test(text)) return fallback;
      return text;
    } catch (e) {
      return fallback;
    }
  }

  function addMsg(log, text, who) {
    const d = document.createElement("div");
    d.className = "msg " + who;
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
  }

  function bind(root) {
    const log = root.querySelector("[data-log]");
    const chips = root.querySelector("[data-chips]");
    const form = root.querySelector("[data-form]");
    const input = root.querySelector("[data-input]");
    addMsg(log, "Hi — I’m MEGASNACKS™ SI. Ask me about MEGASNACKS™: the savory Super Intelligence healthy snack food, a meal on the go.", "bot");
    STARTERS.forEach((label) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.addEventListener("click", () => submit(label));
      chips.appendChild(b);
    });
    async function submit(text) {
      const q = String(text || "").trim();
      if (!q) return;
      addMsg(log, q, "user");
      input.value = "";
      const pending = document.createElement("div");
      pending.className = "msg bot";
      pending.textContent = "MEGASNACKS™ SI is thinking…";
      log.appendChild(pending);
      const answer = await ask(q);
      pending.textContent = answer;
      log.scrollTop = log.scrollHeight;
    }
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      submit(input.value);
    });
  }

  document.querySelectorAll("[data-chat]").forEach(bind);

  const fab = document.getElementById("fab");
  const drawer = document.getElementById("drawer");
  const closeBtn = document.getElementById("closeDrawer");
  function setOpen(open) {
    drawer.hidden = !open;
    fab.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      const inp = drawer.querySelector("[data-input]");
      if (inp) inp.focus();
    }
  }
  fab.addEventListener("click", () => setOpen(drawer.hidden));
  closeBtn.addEventListener("click", () => setOpen(false));
})();
