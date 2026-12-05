/* ==========================================================================
   英語の語源アトラス（English Etymology Atlas）— Application Controller
   ========================================================================== */

(function () {
  "use strict";

  const CORE = window.ETYM_CORE;
  const LEX = window.ETYM_LEXICON;

  if (!CORE || !LEX) return;

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function originClass(origin) {
    switch (origin) {
      case "latin":
        return "origin-latin";
      case "greek":
        return "origin-greek";
      case "french":
        return "origin-french";
      case "germanic":
        return "origin-germanic";
      default:
        return "origin-other";
    }
  }

  function roleLabel(role) {
    switch (role) {
      case "prefix":
        return "接頭辞 Prefix";
      case "root":
        return "語根 Root";
      case "suffix":
        return "接尾辞 Suffix";
      default:
        return "連結要素";
    }
  }

  /* ------------------------------------------------------------------------
     0. Sync Dynamic Hero Stats & Mobile Navigation
     ------------------------------------------------------------------------ */
  function initHeroStats() {
    const rootsEl = document.getElementById("stat-roots-count");
    const affixesEl = document.getElementById("stat-affixes-count");
    const labEl = document.getElementById("stat-lab-count");
    const storiesEl = document.getElementById("stat-stories-count");

    const synthComboCount = CORE.SYNTH_ROOTS.reduce(
      (sum, r) => sum + Object.keys(r.combos).length,
      0
    );

    if (rootsEl) rootsEl.textContent = `${LEX.CORE_ROOTS.length}`;
    if (affixesEl) affixesEl.textContent = `${LEX.CORE_PREFIXES.length + LEX.CORE_SUFFIXES.length}`;
    if (labEl) labEl.textContent = `${CORE.DISSECTOR_WORDS.length + synthComboCount}+`;
    if (storiesEl) storiesEl.textContent = `${LEX.STORIES.length + LEX.DOUBLETS.length}`;

    const rootTabCount = document.getElementById("tab-count-roots");
    const prefTabCount = document.getElementById("tab-count-prefixes");
    const suffTabCount = document.getElementById("tab-count-suffixes");
    if (rootTabCount) rootTabCount.textContent = `(${LEX.CORE_ROOTS.length})`;
    if (prefTabCount) prefTabCount.textContent = `(${LEX.CORE_PREFIXES.length})`;
    if (suffTabCount) suffTabCount.textContent = `(${LEX.CORE_SUFFIXES.length})`;
  }

  function initMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------------
     1. Instant Global Lexicon Search
     ------------------------------------------------------------------------ */
  function initGlobalSearch() {
    const input = document.getElementById("global-search-input");
    const clearBtn = document.getElementById("global-search-clear");
    const resultsBox = document.getElementById("global-search-results");
    if (!input || !resultsBox) return;

    const index = [];

    LEX.CORE_ROOTS.forEach((r) => {
      index.push({
        kind: "語根",
        title: `${r.root} — ${r.coreImage}`,
        sub: `${r.originLabel} ${r.etymon} ｜ ${r.derivatives.map((d) => d.word).join(", ")}`,
        haystack: `${r.root} ${r.coreImage} ${r.etymon} ${r.pie} ${r.summary} ${r.derivatives
          .map((d) => `${d.word} ${d.meaning}`)
          .join(" ")}`.toLowerCase(),
        action: () => {
          openRootModal(r.id);
        }
      });
    });

    CORE.DISSECTOR_WORDS.forEach((w) => {
      index.push({
        kind: "単語解剖",
        title: `${w.word}（${w.meaning}）`,
        sub: w.formula,
        haystack: `${w.word} ${w.meaning} ${w.formula} ${w.parts.map((p) => p.text).join(" ")}`.toLowerCase(),
        action: () => {
          selectLabMode("dissector");
          selectDissectorWord(w.word, true);
          document.getElementById("lab")?.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    LEX.CORE_PREFIXES.forEach((p) => {
      index.push({
        kind: "接頭辞",
        title: `${p.code} — ${p.meaning}`,
        sub: p.examples.join(" / "),
        haystack: `${p.code} ${p.meaning} ${p.variants} ${p.examples.join(" ")}`.toLowerCase(),
        action: () => {
          selectLexiconTab("prefixes", p.code.split(" ")[0]);
          document.getElementById("lexicon")?.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    LEX.CORE_SUFFIXES.forEach((s) => {
      index.push({
        kind: "接尾辞",
        title: `${s.code}（${s.group}）— ${s.meaning}`,
        sub: s.examples.join(" / "),
        haystack: `${s.code} ${s.group} ${s.meaning} ${s.examples.join(" ")}`.toLowerCase(),
        action: () => {
          selectLexiconTab("suffixes", s.code.split(" ")[0]);
          document.getElementById("lexicon")?.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    LEX.STORIES.forEach((st) => {
      index.push({
        kind: "語源物語",
        title: `${st.word}（${st.jp}）`,
        sub: st.etymon,
        haystack: `${st.word} ${st.jp} ${st.etymon} ${st.body} ${st.category}`.toLowerCase(),
        action: () => {
          renderStories("すべて");
          document.getElementById("stories")?.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    LEX.DOUBLETS.forEach((d) => {
      index.push({
        kind: "同源語",
        title: d.words.join(" / "),
        sub: d.root,
        haystack: `${d.words.join(" ")} ${d.root} ${d.story}`.toLowerCase(),
        action: () => {
          document.getElementById("doublets")?.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    function runSearch() {
      const q = input.value.trim().toLowerCase();
      if (clearBtn) clearBtn.hidden = q.length === 0;
      if (q.length < 1) {
        resultsBox.hidden = true;
        resultsBox.innerHTML = "";
        return;
      }

      const hits = index.filter((item) => item.haystack.includes(q)).slice(0, 10);
      if (hits.length === 0) {
        resultsBox.innerHTML = `<div style="padding:12px 14px;font-size:0.86rem;color:var(--ink-muted);">「${esc(
          input.value.trim()
        )}」に一致する項目が見つかりませんでした。例：spect, port, education, salary, panic</div>`;
        resultsBox.hidden = false;
        return;
      }

      resultsBox.innerHTML = hits
        .map(
          (h, idx) => `
          <button type="button" class="search-hit" data-hit-idx="${idx}">
            <span class="search-hit-main">
              <span class="search-hit-title">${esc(h.title)}</span>
              <span class="search-hit-sub">${esc(h.sub)}</span>
            </span>
            <span class="search-hit-kind">${esc(h.kind)}</span>
          </button>`
        )
        .join("");

      resultsBox.querySelectorAll(".search-hit").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.getAttribute("data-hit-idx"));
          resultsBox.hidden = true;
          if (hits[i]) hits[i].action();
        });
      });

      resultsBox.hidden = false;
    }

    input.addEventListener("input", runSearch);
    input.addEventListener("focus", () => {
      if (input.value.trim().length > 0) runSearch();
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        input.value = "";
        clearBtn.hidden = true;
        resultsBox.hidden = true;
        input.focus();
      });
    }

    document.addEventListener("click", (ev) => {
      if (!resultsBox.contains(ev.target) && ev.target !== input) {
        resultsBox.hidden = true;
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Section 1: Vocabulary Strata, Historical Timeline & Grimm's Law
     ------------------------------------------------------------------------ */
  function initHistorySection() {
    const barEl = document.getElementById("strata-bar");
    const panelEl = document.getElementById("strata-panel");
    const tabsEl = document.getElementById("timeline-tabs");
    const stageEl = document.getElementById("timeline-stage");
    const grimmEl = document.getElementById("grimm-grid");

    let activeStratumId = CORE.STRATA[0].id;

    function renderStrata() {
      if (!barEl || !panelEl) return;
      barEl.innerHTML = CORE.STRATA.map((s) => {
        const isActive = s.id === activeStratumId;
        return `
          <button
            type="button"
            class="strata-segment ${isActive ? "is-active" : "is-dimmed"}"
            style="width:${s.percent}%;background-color:${s.color};"
            data-stratum="${s.id}"
            aria-pressed="${isActive}"
            title="${esc(s.label)}（約${s.percent}%）"
          >
            <span>${esc(s.shortLabel)}</span>
          </button>`;
      }).join("");

      barEl.querySelectorAll(".strata-segment").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeStratumId = btn.getAttribute("data-stratum");
          renderStrata();
        });
      });

      const cur = CORE.STRATA.find((s) => s.id === activeStratumId) || CORE.STRATA[0];
      panelEl.innerHTML = `
        <div class="strata-panel-top">
          <h4>${esc(cur.label)}</h4>
          <span class="strata-pct" style="color:${cur.color};">約 ${cur.percent}%</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <span class="origin-tag ${cur.originClass}">${esc(cur.period)}</span>
          <span style="font-size:0.83rem;font-weight:700;color:var(--ink-secondary);">${esc(cur.role)}</span>
        </div>
        <p style="margin:0;font-size:0.9rem;color:var(--ink-secondary);line-height:1.7;">${esc(cur.description)}</p>
        <div class="strata-examples">
          ${cur.examples
            .map(
              (ex) => `<span class="word-chip"><strong>${esc(ex.word)}</strong><span>${esc(ex.jp)}</span></span>`
            )
            .join("")}
        </div>
      `;
    }

    let activeEraId = CORE.TIMELINE[0].id;

    function renderTimeline() {
      if (!tabsEl || !stageEl) return;
      tabsEl.innerHTML = CORE.TIMELINE.map((era) => {
        const active = era.id === activeEraId;
        return `
          <button type="button" class="timeline-tab ${active ? "is-active" : ""}" data-era="${era.id}" aria-pressed="${active}">
            <span class="timeline-era-year">${esc(era.year)}</span>
            <span class="timeline-era-name">${esc(era.shortName)}</span>
          </button>`;
      }).join("");

      tabsEl.querySelectorAll(".timeline-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeEraId = btn.getAttribute("data-era");
          renderTimeline();
        });
      });

      const era = CORE.TIMELINE.find((e) => e.id === activeEraId) || CORE.TIMELINE[0];
      stageEl.innerHTML = `
        <div class="timeline-stage-head">
          <h3 class="timeline-stage-title">${esc(era.title)}</h3>
          <span class="timeline-stage-period">${esc(era.year)}</span>
        </div>
        <div class="timeline-stage-body">
          <div>
            <p style="margin:0;font-size:0.94rem;color:var(--ink-secondary);line-height:1.78;">${esc(era.summary)}</p>
            <ul class="timeline-highlights">
              ${era.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
            </ul>
          </div>
          <div class="timeline-words-box">
            <h4>この時代を象徴する語彙・語根</h4>
            <div class="timeline-word-list">
              ${era.words
                .map(
                  (w) => `
                  <div class="timeline-word-row">
                    <strong class="mono" style="color:var(--accent-primary);font-size:0.9rem;">${esc(w.word)}</strong>
                    <span style="color:var(--ink-secondary);text-align:right;">${esc(w.desc)}</span>
                  </div>`
                )
                .join("")}
            </div>
          </div>
        </div>
      `;
    }

    if (grimmEl) {
      grimmEl.innerHTML = CORE.GRIMM_LAW.map(
        (g) => `
        <article class="grimm-item">
          <div class="grimm-shift">${esc(g.shift)}</div>
          <div style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:10px;">${esc(g.note)}</div>
          <div class="grimm-pairs">
            ${g.pairs
              .map(
                (p) => `
                <div class="grimm-pair">
                  <span class="mono" style="font-size:0.79rem;">${esc(p.classical)}</span>
                  <span>→ <strong>${esc(p.native)}</strong></span>
                </div>`
              )
              .join("")}
          </div>
        </article>`
      ).join("");
    }

    renderStrata();
    renderTimeline();
  }

  /* ------------------------------------------------------------------------
     3. Section 2: Interactive Morpheme Lab (Mode A: Dissector / Mode B: Synth)
     ------------------------------------------------------------------------ */
  let labState = {
    mode: "dissector",
    level: "すべて",
    query: "",
    word: CORE.DISSECTOR_WORDS[0].word,
    synthRootId: CORE.SYNTH_ROOTS[0].id,
    synthPrefixId: Object.keys(CORE.SYNTH_ROOTS[0].combos)[0]
  };

  function selectLabMode(mode) {
    labState.mode = mode;
    const panelDissector = document.getElementById("lab-panel-dissector");
    const panelSynth = document.getElementById("lab-panel-synth");
    document.querySelectorAll(".lab-mode-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lab-mode") === mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    if (panelDissector) panelDissector.hidden = mode !== "dissector";
    if (panelSynth) panelSynth.hidden = mode !== "synthesizer";
  }

  function selectDissectorWord(wordStr, resetFilter) {
    if (resetFilter) {
      labState.level = "すべて";
      labState.query = "";
      const searchEl = document.getElementById("dissector-search");
      if (searchEl) searchEl.value = "";
    }
    labState.word = wordStr;
    renderDissector();
  }

  function renderDissector() {
    const filterWrap = document.getElementById("dissector-level-pills");
    const chipsWrap = document.getElementById("dissector-chips");
    const stageWrap = document.getElementById("blueprint-stage");
    if (!filterWrap || !chipsWrap || !stageWrap) return;

    const levels = ["すべて", "基礎", "TOEIC・ビジネス", "学術・大学入試", "科学・医療"];
    filterWrap.innerHTML = levels
      .map(
        (lv) => `
        <button type="button" class="filter-pill ${labState.level === lv ? "is-active" : ""}" data-lv="${lv}">
          ${esc(lv)}
        </button>`
      )
      .join("");

    filterWrap.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        labState.level = btn.getAttribute("data-lv");
        renderDissector();
      });
    });

    const q = labState.query.trim().toLowerCase();
    const filtered = CORE.DISSECTOR_WORDS.filter((w) => {
      const okLevel = labState.level === "すべて" || w.level === labState.level;
      const okQuery =
        !q ||
        w.word.toLowerCase().includes(q) ||
        w.meaning.toLowerCase().includes(q) ||
        w.parts.some((p) => p.text.toLowerCase().includes(q) || p.gloss.toLowerCase().includes(q));
      return okLevel && okQuery;
    });

    if (filtered.length > 0 && !filtered.some((w) => w.word === labState.word)) {
      labState.word = filtered[0].word;
    }

    chipsWrap.innerHTML =
      filtered.length > 0
        ? filtered
            .map(
              (w) => `
              <button type="button" class="dissect-chip ${w.word === labState.word ? "is-active" : ""}" data-word="${esc(
                w.word
              )}">
                ${esc(w.word)}
              </button>`
            )
            .join("")
        : `<span style="font-size:0.86rem;color:var(--ink-muted);">該当する単語がありません。別のキーワードをお試しください。</span>`;

    chipsWrap.querySelectorAll(".dissect-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        labState.word = btn.getAttribute("data-word");
        renderDissector();
      });
    });

    const entry = CORE.DISSECTOR_WORDS.find((w) => w.word === labState.word) || CORE.DISSECTOR_WORDS[0];
    const hasRootModal = LEX.CORE_ROOTS.some((r) => r.id === entry.rootId);

    const blocksHtml = entry.parts
      .map((p, idx) => {
        const plus = idx > 0 ? `<span class="morph-plus" aria-hidden="true">+</span>` : "";
        return `${plus}
          <div class="morph-block role-${esc(p.role)}" style="animation-delay:${idx * 55}ms;">
            <span class="morph-role-label">${esc(roleLabel(p.role))}</span>
            <span class="morph-part">${esc(p.text)}</span>
            <span class="morph-gloss">${esc(p.gloss)}</span>
          </div>`;
      })
      .join("");

    const siblingsHtml = entry.siblings
      .map((sib) => {
        const isDissectable = CORE.DISSECTOR_WORDS.some((w) => w.word === sib);
        if (isDissectable) {
          return `<button type="button" class="dissect-chip" data-jump-word="${esc(sib)}">${esc(sib)} ↗</button>`;
        }
        return `<span class="mini-word">${esc(sib)}</span>`;
      })
      .join("");

    stageWrap.innerHTML = `
      <div class="blueprint-top">
        <div>
          <h3 class="blueprint-word">${esc(entry.word)}</h3>
          <div class="blueprint-meta">
            <span class="blueprint-ipa">${esc(entry.ipa)}</span>
            <span class="origin-tag ${originClass(entry.origin)}">${esc(entry.originLabel)}</span>
            <span class="origin-tag origin-other">${esc(entry.level)}</span>
          </div>
        </div>
        <div class="blueprint-meaning">${esc(entry.meaning)}</div>
      </div>

      <div class="morpheme-blocks">${blocksHtml}</div>

      <div class="blueprint-formula">
        <strong>意味の組み立て：</strong>${esc(entry.formula)}
      </div>

      <div class="blueprint-note">${esc(entry.note)}</div>

      <div class="blueprint-example">
        <span class="en-sent">“${esc(entry.exampleEn)}”</span>
        <span>${esc(entry.exampleJp)}</span>
      </div>

      <div class="blueprint-siblings">
        <span class="siblings-label">同じ語根の兄弟語：</span>
        ${siblingsHtml}
        ${
          hasRootModal
            ? `<button type="button" class="btn btn-secondary btn-sm" style="margin-left:auto;" data-open-root="${esc(
                entry.rootId
              )}">語根ファミリー樹形図を見る →</button>`
            : ""
        }
      </div>
    `;

    stageWrap.querySelectorAll("[data-jump-word]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectDissectorWord(btn.getAttribute("data-jump-word"), true);
      });
    });

    stageWrap.querySelectorAll("[data-open-root]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openRootModal(btn.getAttribute("data-open-root"));
      });
    });
  }

  function renderSynthesizer() {
    const rootsWrap = document.getElementById("synth-root-grid");
    const prefixesWrap = document.getElementById("synth-prefix-grid");
    const resultWrap = document.getElementById("synth-result-card");
    const treeWrap = document.getElementById("synth-tree-container");
    if (!rootsWrap || !prefixesWrap || !resultWrap || !treeWrap) return;

    const curRoot = CORE.SYNTH_ROOTS.find((r) => r.id === labState.synthRootId) || CORE.SYNTH_ROOTS[0];
    if (!curRoot.combos[labState.synthPrefixId]) {
      labState.synthPrefixId = Object.keys(curRoot.combos)[0];
    }

    rootsWrap.innerHTML = CORE.SYNTH_ROOTS.map((r) => {
      const active = r.id === curRoot.id;
      return `
        <button type="button" class="synth-root-btn ${active ? "is-active" : ""}" data-sroot="${r.id}">
          <span class="synth-root-code">${esc(r.code)}</span>
          <span class="synth-root-gloss">${esc(r.gloss)}</span>
        </button>`;
    }).join("");

    rootsWrap.querySelectorAll(".synth-root-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        labState.synthRootId = btn.getAttribute("data-sroot");
        renderSynthesizer();
      });
    });

    prefixesWrap.innerHTML = CORE.SYNTH_PREFIXES.map((p) => {
      const valid = Boolean(curRoot.combos[p.id]);
      const active = p.id === labState.synthPrefixId;
      return `
        <button
          type="button"
          class="synth-prefix-btn ${active ? "is-active" : ""}"
          data-sprefix="${p.id}"
          ${valid ? "" : "disabled"}
          title="${valid ? `${p.label} + ${curRoot.code}` : "この組み合わせの主要語は未収録"}"
        >
          <strong>${esc(p.label)}</strong>
          <span>${esc(p.gloss)}</span>
        </button>`;
    }).join("");

    prefixesWrap.querySelectorAll(".synth-prefix-btn:not(:disabled)").forEach((btn) => {
      btn.addEventListener("click", () => {
        labState.synthPrefixId = btn.getAttribute("data-sprefix");
        renderSynthesizer();
      });
    });

    const combo = curRoot.combos[labState.synthPrefixId];
    const prefMeta = CORE.SYNTH_PREFIXES.find((p) => p.id === labState.synthPrefixId);

    resultWrap.innerHTML = `
      <div style="display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
        <div>
          <span class="origin-tag ${originClass(curRoot.origin)}">${esc(curRoot.originLabel)} · PIE ${esc(curRoot.pie)}</span>
          <h3 class="blueprint-word" style="margin-top:6px;">${esc(combo.word)}</h3>
          <span class="blueprint-ipa">${esc(combo.ipa)}</span>
        </div>
        <div class="blueprint-meaning">${esc(combo.meaning)}</div>
      </div>

      <div class="morpheme-blocks" style="margin-bottom:12px;">
        <div class="morph-block role-prefix">
          <span class="morph-role-label">接頭辞 Prefix</span>
          <span class="morph-part">${esc(prefMeta ? prefMeta.label : "")}</span>
          <span class="morph-gloss">${esc(prefMeta ? prefMeta.gloss : "")}</span>
        </div>
        <span class="morph-plus">+</span>
        <div class="morph-block role-root">
          <span class="morph-role-label">語根 Root</span>
          <span class="morph-part">${esc(curRoot.code)}</span>
          <span class="morph-gloss">${esc(curRoot.gloss)}</span>
        </div>
      </div>

      <div class="blueprint-formula" style="margin-bottom:10px;">
        <strong>合成ロジック：</strong>${esc(combo.formula)}
      </div>
      <p style="margin:0 0 10px;font-size:0.88rem;color:var(--ink-secondary);">${esc(combo.note)}</p>
      <div style="font-size:0.82rem;color:var(--ink-muted);">
        関連派生語：<span class="mono" style="color:var(--ink-primary);font-weight:600;">${esc(combo.deriv)}</span>
      </div>
    `;

    // Interactive SVG Branching Word Tree for the selected root
    const entries = Object.entries(curRoot.combos);
    const svgW = 520;
    const rowH = 38;
    const svgH = Math.max(210, entries.length * rowH + 28);
    const rootX = 76;
    const rootY = svgH / 2;
    const leafX = 282;

    const branchesSvg = entries
      .map(([pid, c], i) => {
        const y = 26 + i * rowH;
        const active = pid === labState.synthPrefixId;
        const stroke = active ? "#8b2635" : "#c7beb2";
        const strokeW = active ? 2.5 : 1.3;
        const pillFill = active ? "#8b2635" : "#faf7f1";
        const pillStroke = active ? "#8b2635" : "#cfc6b9";
        const textFill = active ? "#ffffff" : "#1f1b17";
        const glossFill = active ? "#8b2635" : "#6c6256";
        const midX = (rootX + 54 + leafX) / 2;

        return `
          <g class="svg-tree-node" data-tree-prefix="${pid}" style="cursor:pointer;" role="button" tabindex="0" aria-label="${esc(
            c.word
          )} ${esc(c.meaning)}">
            <path d="M ${rootX + 54} ${rootY} C ${midX} ${rootY}, ${midX} ${y}, ${leafX} ${y}" fill="none" stroke="${stroke}" stroke-width="${strokeW}" />
            <rect x="${leafX}" y="${y - 13}" width="122" height="26" rx="5" fill="${pillFill}" stroke="${pillStroke}" stroke-width="1"/>
            <text x="${leafX + 10}" y="${y + 4}" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="${textFill}">${esc(
              c.word
            )}</text>
            <text x="${leafX + 130}" y="${y + 4}" font-family="Noto Sans JP, sans-serif" font-size="11" font-weight="${
              active ? "700" : "500"
            }" fill="${glossFill}">${esc(c.meaning.slice(0, 10))}</text>
          </g>`;
      })
      .join("");

    treeWrap.innerHTML = `
      <svg class="synth-tree-svg" viewBox="0 0 ${svgW} ${svgH}" role="img" aria-label="${esc(
        curRoot.code
      )} の派生語ツリー">
        ${branchesSvg}
        <g>
          <rect x="14" y="${rootY - 26}" width="116" height="52" rx="8" fill="#1e1a17" stroke="#c89b54" stroke-width="1.4"/>
          <text x="72" y="${rootY - 4}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#faf7f1">${esc(
            curRoot.code.split(" ")[0]
          )}</text>
          <text x="72" y="${rootY + 14}" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="11" fill="#e6c690">${esc(
            curRoot.gloss
          )}</text>
        </g>
      </svg>
    `;

    treeWrap.querySelectorAll(".svg-tree-node").forEach((node) => {
      const activate = () => {
        labState.synthPrefixId = node.getAttribute("data-tree-prefix");
        renderSynthesizer();
      };
      node.addEventListener("click", activate);
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    });
  }

  function initLab() {
    document.querySelectorAll(".lab-mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectLabMode(btn.getAttribute("data-lab-mode"));
      });
    });

    const searchEl = document.getElementById("dissector-search");
    if (searchEl) {
      searchEl.addEventListener("input", () => {
        labState.query = searchEl.value;
        renderDissector();
      });
    }

    renderDissector();
    renderSynthesizer();
  }

  /* ------------------------------------------------------------------------
     4. Section 3: Morpheme Encyclopedia (Roots / Prefixes / Suffixes) + Modal
     ------------------------------------------------------------------------ */
  let lexState = {
    tab: "roots",
    filter: "すべて",
    query: ""
  };

  function selectLexiconTab(tab, prefillQuery) {
    lexState.tab = tab;
    lexState.filter = "すべて";
    if (typeof prefillQuery === "string") {
      lexState.query = prefillQuery;
      const input = document.getElementById("lexicon-search");
      if (input) input.value = prefillQuery;
    }
    renderLexicon();
  }

  function renderLexicon() {
    const tabsWrap = document.getElementById("lexicon-tabs");
    const filtersWrap = document.getElementById("lexicon-filter-pills");
    const countEl = document.getElementById("lexicon-count");
    const gridWrap = document.getElementById("lexicon-grid");
    if (!tabsWrap || !filtersWrap || !gridWrap) return;

    tabsWrap.querySelectorAll(".lexicon-tab").forEach((btn) => {
      const active = btn.getAttribute("data-lex-tab") === lexState.tab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const q = lexState.query.trim().toLowerCase();

    if (lexState.tab === "roots") {
      const originFilters = [
        { id: "すべて", label: "すべて" },
        { id: "latin", label: "ラテン語系" },
        { id: "greek", label: "ギリシャ語系" },
        { id: "germanic", label: "印欧・ゲルマン" }
      ];
      filtersWrap.innerHTML = originFilters
        .map(
          (f) => `<button type="button" class="filter-pill ${lexState.filter === f.id ? "is-active" : ""}" data-lf="${
            f.id
          }">${esc(f.label)}</button>`
        )
        .join("");

      const items = LEX.CORE_ROOTS.filter((r) => {
        const okFilter = lexState.filter === "すべて" || r.origin === lexState.filter;
        const okQ =
          !q ||
          r.root.toLowerCase().includes(q) ||
          r.coreImage.toLowerCase().includes(q) ||
          r.etymon.toLowerCase().includes(q) ||
          r.summary.toLowerCase().includes(q) ||
          r.derivatives.some((d) => d.word.toLowerCase().includes(q) || d.meaning.toLowerCase().includes(q));
        return okFilter && okQ;
      });

      if (countEl) countEl.textContent = `${items.length} / ${LEX.CORE_ROOTS.length} 語根を表示中（カードをクリックすると放射状ツリーが開きます）`;

      gridWrap.className = "roots-grid";
      gridWrap.innerHTML =
        items.length > 0
          ? items
              .map(
                (r) => `
                <button type="button" class="root-card" data-root-id="${esc(r.id)}">
                  <div class="root-card-head">
                    <div>
                      <div class="root-card-code">${esc(r.root)}</div>
                      <span class="root-card-pie">${esc(r.etymon)} · PIE ${esc(r.pie)}</span>
                    </div>
                    <span class="origin-tag ${originClass(r.origin)}">${esc(r.originLabel)}</span>
                  </div>
                  <div class="root-card-image">「${esc(r.coreImage)}」</div>
                  <p class="root-card-summary">${esc(r.summary)}</p>
                  <div class="root-card-words">
                    ${r.derivatives.map((d) => `<span class="mini-word">${esc(d.word)}</span>`).join("")}
                  </div>
                  <span class="root-card-cta">派生語ツリーと解説を開く →</span>
                </button>`
              )
              .join("")
          : `<p style="grid-column:1/-1;color:var(--ink-muted);">一致する語根が見つかりませんでした。</p>`;

      gridWrap.querySelectorAll(".root-card").forEach((card) => {
        card.addEventListener("click", () => {
          openRootModal(card.getAttribute("data-root-id"));
        });
      });
    } else if (lexState.tab === "prefixes") {
      const groups = ["すべて", "方向・位置", "否定・反対", "数量・程度", "時間・順序", "関係・集合"];
      filtersWrap.innerHTML = groups
        .map(
          (g) => `<button type="button" class="filter-pill ${lexState.filter === g ? "is-active" : ""}" data-lf="${g}">${esc(
            g
          )}</button>`
        )
        .join("");

      const items = LEX.CORE_PREFIXES.filter((p) => {
        const okFilter = lexState.filter === "すべて" || p.group.includes(lexState.filter.slice(0, 2));
        const okQ =
          !q ||
          p.code.toLowerCase().includes(q) ||
          p.meaning.toLowerCase().includes(q) ||
          p.variants.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q) ||
          p.examples.some((e) => e.toLowerCase().includes(q));
        return okFilter && okQ;
      });

      if (countEl) countEl.textContent = `${items.length} / ${LEX.CORE_PREFIXES.length} 接頭辞を表示中`;
      gridWrap.className = "affix-grid";
      gridWrap.innerHTML = items
        .map(
          (p) => `
          <article class="affix-card">
            <div class="affix-head">
              <span class="affix-code">${esc(p.code)}</span>
              <span class="affix-group">${esc(p.group)}</span>
            </div>
            <div class="affix-meaning">${esc(p.meaning)}</div>
            <div class="affix-variants">異形・同化形：${esc(p.variants)}</div>
            <p class="affix-desc">${esc(p.desc)}</p>
            <div class="affix-examples">
              ${p.examples.map((ex) => `<div><strong>${esc(ex.split("（")[0])}</strong>${ex.includes("（") ? `（${esc(ex.split("（")[1])}` : ""}</div>`).join("")}
            </div>
          </article>`
        )
        .join("");
    } else {
      const groups = ["すべて", "名詞化", "形容詞化", "動詞化", "副詞化"];
      filtersWrap.innerHTML = groups
        .map(
          (g) => `<button type="button" class="filter-pill ${lexState.filter === g ? "is-active" : ""}" data-lf="${g}">${esc(
            g
          )}</button>`
        )
        .join("");

      const items = LEX.CORE_SUFFIXES.filter((s) => {
        const okFilter = lexState.filter === "すべて" || s.group.includes(lexState.filter);
        const okQ =
          !q ||
          s.code.toLowerCase().includes(q) ||
          s.group.toLowerCase().includes(q) ||
          s.meaning.toLowerCase().includes(q) ||
          s.desc.toLowerCase().includes(q) ||
          s.examples.some((e) => e.toLowerCase().includes(q));
        return okFilter && okQ;
      });

      if (countEl) countEl.textContent = `${items.length} / ${LEX.CORE_SUFFIXES.length} 接尾辞を表示中`;
      gridWrap.className = "affix-grid";
      gridWrap.innerHTML = items
        .map(
          (s) => `
          <article class="affix-card is-suffix">
            <div class="affix-head">
              <span class="affix-code">${esc(s.code)}</span>
              <span class="affix-group">${esc(s.group)}</span>
            </div>
            <div class="affix-meaning">${esc(s.meaning)}</div>
            <p class="affix-desc">${esc(s.desc)}</p>
            <div class="affix-examples">
              ${s.examples.map((ex) => `<div><strong>${esc(ex)}</strong></div>`).join("")}
            </div>
          </article>`
        )
        .join("");
    }

    filtersWrap.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        lexState.filter = btn.getAttribute("data-lf");
        renderLexicon();
      });
    });
  }

  function initLexicon() {
    const tabsWrap = document.getElementById("lexicon-tabs");
    const searchInput = document.getElementById("lexicon-search");
    const assimBody = document.getElementById("assimilation-tbody");

    if (tabsWrap) {
      tabsWrap.querySelectorAll(".lexicon-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          lexState.tab = btn.getAttribute("data-lex-tab");
          lexState.filter = "すべて";
          renderLexicon();
        });
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        lexState.query = searchInput.value;
        renderLexicon();
      });
    }

    if (assimBody) {
      assimBody.innerHTML = LEX.ASSIMILATION_RULES.map(
        (a) => `
        <tr>
          <td><strong class="mono" style="color:var(--morph-prefix);">${esc(a.prefix)}</strong></td>
          <td class="mono" style="font-size:0.83rem;">${esc(a.trigger)}</td>
          <td><strong class="mono" style="color:var(--accent-primary);">${esc(a.forms)}</strong></td>
          <td class="mono" style="font-size:0.82rem;">${esc(a.examples)}</td>
          <td style="font-size:0.84rem;color:var(--ink-secondary);">${esc(a.why)}</td>
        </tr>`
      ).join("");
    }

    renderLexicon();
  }

  /* ------------------------------------------------------------------------
     Root Detail Modal with Dynamic Radial SVG Word Family Tree
     ------------------------------------------------------------------------ */
  let lastFocusedEl = null;

  function buildRadialTreeSvg(rootObj) {
    const cx = 330;
    const cy = 148;
    const rx = 215;
    const ry = 104;
    const derivs = rootObj.derivatives;
    const n = derivs.length;

    const nodes = derivs
      .map((d, idx) => {
        const angle = -Math.PI / 2 + (idx / n) * Math.PI * 2;
        const x = cx + Math.cos(angle) * rx;
        const y = cy + Math.sin(angle) * ry;
        const boxW = 132;
        const boxH = 38;
        return `
          <line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#c4b8a8" stroke-width="1.5" stroke-dasharray="3 3"/>
          <g>
            <rect x="${x - boxW / 2}" y="${y - boxH / 2}" width="${boxW}" height="${boxH}" rx="6" fill="#ffffff" stroke="#d5cbbe" stroke-width="1.1"/>
            <text x="${x}" y="${y - 2}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#1f1b17">${esc(
              d.word
            )}</text>
            <text x="${x}" y="${y + 12}" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="9.5" fill="#6b6156">${esc(
              d.meaning.slice(0, 11)
            )}</text>
          </g>`;
      })
      .join("");

    return `
      <svg viewBox="0 0 660 296" style="width:100%;height:auto;display:block;" role="img" aria-label="${esc(
        rootObj.root
      )} 放射状語源ファミリー図">
        ${nodes}
        <g>
          <circle cx="${cx}" cy="${cy}" r="50" fill="#1e1a17" stroke="#c89b54" stroke-width="2"/>
          <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700" fill="#faf7f1">${esc(
            rootObj.root.split(" ")[0]
          )}</text>
          <text x="${cx}" y="${cy + 15}" text-anchor="middle" font-family="Noto Sans JP, sans-serif" font-size="10.5" fill="#e6c690">${esc(
            rootObj.coreImage.slice(0, 8)
          )}</text>
        </g>
      </svg>`;
  }

  function openRootModal(rootId) {
    const rootObj = LEX.CORE_ROOTS.find((r) => r.id === rootId);
    const backdrop = document.getElementById("root-modal-backdrop");
    const content = document.getElementById("root-modal-content");
    if (!rootObj || !backdrop || !content) return;

    lastFocusedEl = document.activeElement;

    content.innerHTML = `
      <div style="padding-right:36px;">
        <div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <span class="origin-tag ${originClass(rootObj.origin)}">${esc(rootObj.originLabel)} ${esc(rootObj.etymon)}</span>
          <span class="mono" style="font-size:0.8rem;color:var(--ink-muted);">PIE ${esc(rootObj.pie)}</span>
        </div>
        <h3 style="font-family:var(--font-serif-jp);font-size:1.55rem;margin:0 0 4px;">
          <span class="mono" style="color:var(--accent-primary);">${esc(rootObj.root)}</span> — 「${esc(rootObj.coreImage)}」
        </h3>
        <p style="margin:0;font-size:0.92rem;color:var(--ink-secondary);">${esc(rootObj.summary)}</p>
      </div>

      <div class="modal-tree-box">
        ${buildRadialTreeSvg(rootObj)}
      </div>

      <h4 style="font-size:0.86rem;letter-spacing:0.06em;color:var(--ink-muted);margin:0 0 10px;">代表的な派生語ファミリー（${
        rootObj.derivatives.length
      }語）</h4>
      <div class="modal-deriv-list">
        ${rootObj.derivatives
          .map(
            (d) => `
            <div class="modal-deriv-item">
              <div>
                <div class="modal-deriv-word">${esc(d.word)}</div>
                <span class="modal-deriv-split">${esc(d.split)}</span>
              </div>
              <div>
                <strong style="font-size:0.93rem;">${esc(d.meaning)}</strong>
                <div style="font-size:0.84rem;color:var(--ink-secondary);">${esc(d.note)}</div>
              </div>
            </div>`
          )
          .join("")}
      </div>
    `;

    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("root-modal-close")?.focus();
  }

  function closeRootModal() {
    const backdrop = document.getElementById("root-modal-backdrop");
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function initModalEvents() {
    const backdrop = document.getElementById("root-modal-backdrop");
    const closeBtn = document.getElementById("root-modal-close");
    if (closeBtn) closeBtn.addEventListener("click", closeRootModal);
    if (backdrop) {
      backdrop.addEventListener("click", (ev) => {
        if (ev.target === backdrop) closeRootModal();
      });
    }
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") closeRootModal();
    });
  }

  /* ------------------------------------------------------------------------
     5. Section 4: Triplets, Farm vs Table & Surprising Doublets
     ------------------------------------------------------------------------ */
  function initDoubletsSection() {
    const tripletBody = document.getElementById("triplets-tbody");
    const farmGrid = document.getElementById("farm-grid");
    const doubletsGrid = document.getElementById("doublets-grid");

    if (tripletBody) {
      tripletBody.innerHTML = LEX.TRIPLETS.map(
        (t) => `
        <tr>
          <td><strong>${esc(t.meaning)}</strong></td>
          <td><span class="tier-word">${esc(t.oe)}</span><span class="tier-note">${esc(t.oeNote)}</span></td>
          <td><span class="tier-word">${esc(t.fr)}</span><span class="tier-note">${esc(t.frNote)}</span></td>
          <td><span class="tier-word">${esc(t.la)}</span><span class="tier-note">${esc(t.laNote)}</span></td>
        </tr>`
      ).join("");
    }

    if (farmGrid) {
      farmGrid.innerHTML = LEX.FARM_TABLE.map(
        (f) => `
        <article class="farm-card">
          <div class="farm-pair">
            <div class="farm-side">
              <span class="origin-tag origin-germanic" style="margin-bottom:4px;align-self:flex-start;">古英語（牧場）</span>
              <span class="farm-word">${esc(f.farm)}</span>
              <span style="font-size:0.78rem;color:var(--ink-muted);">${esc(f.farmJp)}</span>
            </div>
            <span class="farm-arrow" aria-hidden="true">⇄</span>
            <div class="farm-side farm-side-right">
              <span class="origin-tag origin-french" style="margin-bottom:4px;align-self:flex-end;">仏語（食卓）</span>
              <span class="farm-word">${esc(f.table)}</span>
              <span style="font-size:0.78rem;color:var(--ink-muted);">${esc(f.tableJp)}</span>
            </div>
          </div>
          <p class="farm-note">${esc(f.note)}</p>
        </article>`
      ).join("");
    }

    if (doubletsGrid) {
      doubletsGrid.innerHTML = LEX.DOUBLETS.map(
        (d) => `
        <article class="doublet-card">
          <div class="doublet-words">
            ${d.words.map((w) => `<span class="doublet-word-pill">${esc(w)}</span>`).join("")}
          </div>
          <div class="doublet-root">${esc(d.root)}</div>
          <p class="doublet-story">${esc(d.story)}</p>
        </article>`
      ).join("");
    }
  }

  /* ------------------------------------------------------------------------
     6. Section 5: Stories Gallery, Calendar Origins & Folk Etymology Myths
     ------------------------------------------------------------------------ */
  let activeStoryCat = "すべて";

  function renderStories(category) {
    if (category) activeStoryCat = category;
    const pillsEl = document.getElementById("stories-filter-pills");
    const gridEl = document.getElementById("stories-grid");
    if (!pillsEl || !gridEl) return;

    const cats = ["すべて", "神話・古典", "意外な日常語", "世界・日本からの借用語", "ビジネス・IT"];
    pillsEl.innerHTML = cats
      .map(
        (c) => `<button type="button" class="filter-pill ${activeStoryCat === c ? "is-active" : ""}" data-sc="${c}">${esc(
          c
        )}</button>`
      )
      .join("");

    pillsEl.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderStories(btn.getAttribute("data-sc"));
      });
    });

    const filtered = LEX.STORIES.filter((s) => activeStoryCat === "すべて" || s.category === activeStoryCat);
    gridEl.innerHTML = filtered
      .map(
        (s) => `
        <article class="story-card">
          <div class="story-top">
            <span class="story-word">${esc(s.word)}</span>
            <span class="origin-tag ${originClass(s.origin)}">${esc(s.originLabel)}</span>
          </div>
          <div class="story-jp">${esc(s.jp)}</div>
          <div class="story-etymon">${esc(s.etymon)}</div>
          <p class="story-body">${esc(s.body)}</p>
        </article>`
      )
      .join("");
  }

  function initStoriesSection() {
    renderStories("すべて");

    const calTabs = document.getElementById("calendar-tabs");
    const calContainer = document.getElementById("calendar-container");
    let calMode = "days";

    function renderCalendar() {
      if (!calTabs || !calContainer) return;
      calTabs.querySelectorAll(".filter-pill").forEach((btn) => {
        btn.classList.toggle("is-active", btn.getAttribute("data-cal") === calMode);
      });

      if (calMode === "days") {
        calContainer.className = "calendar-grid-days";
        calContainer.innerHTML = LEX.DAYS.map(
          (d) => `
          <article class="cal-card">
            <div class="cal-name">${esc(d.en)}</div>
            <div class="cal-jp">${esc(d.jp)}</div>
            <div class="cal-deity">${esc(d.deity)}</div>
            <p class="cal-desc">${esc(d.desc)}</p>
          </article>`
        ).join("");
      } else {
        calContainer.className = "calendar-grid-months";
        calContainer.innerHTML = LEX.MONTHS.map(
          (m) => `
          <article class="cal-card">
            <div class="cal-name">${esc(m.en)}</div>
            <div class="cal-jp">${esc(m.jp)}</div>
            <div class="cal-deity">${esc(m.deity)}</div>
            <p class="cal-desc">${esc(m.desc)}</p>
          </article>`
        ).join("");
      }
    }

    if (calTabs) {
      calTabs.querySelectorAll(".filter-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          calMode = btn.getAttribute("data-cal");
          renderCalendar();
        });
      });
    }
    renderCalendar();

    const mythGrid = document.getElementById("myth-grid");
    if (mythGrid) {
      mythGrid.innerHTML = LEX.FOLK_MYTHS.map(
        (m) => `
        <article class="myth-card">
          <h4 class="myth-word">${esc(m.word)}</h4>
          <div class="myth-false">${esc(m.myth)}</div>
          <p class="myth-true"><strong>${esc(m.truth.slice(0, 6))}</strong>${esc(m.truth.slice(6))}</p>
        </article>`
      ).join("");
    }
  }

  /* ------------------------------------------------------------------------
     7. Section 6: Interactive Etymology Quiz
     ------------------------------------------------------------------------ */
  function initQuiz() {
    const catWrap = document.getElementById("quiz-cat-pills");
    const progressEl = document.getElementById("quiz-progress-fill");
    const countStat = document.getElementById("quiz-stat-num");
    const scoreStat = document.getElementById("quiz-stat-score");
    const streakStat = document.getElementById("quiz-stat-streak");
    const bodyEl = document.getElementById("quiz-body");
    const nextBtn = document.getElementById("quiz-next-btn");
    const restartBtn = document.getElementById("quiz-restart-btn");
    if (!catWrap || !bodyEl) return;

    const categories = ["すべて", "語根・接辞推理", "歴史・二重語", "物語・民間語源"];
    let state = {
      cat: "すべて",
      pool: LEX.QUIZ.slice(),
      idx: 0,
      score: 0,
      streak: 0,
      answered: false
    };

    function startQuiz(cat) {
      state.cat = cat;
      state.pool = LEX.QUIZ.filter((q) => cat === "すべて" || q.category === cat);
      state.idx = 0;
      state.score = 0;
      state.streak = 0;
      state.answered = false;
      renderCatPills();
      renderQuestion();
    }

    function renderCatPills() {
      catWrap.innerHTML = categories
        .map(
          (c) => `<button type="button" class="filter-pill ${state.cat === c ? "is-active" : ""}" data-qcat="${c}">${esc(
            c
          )}</button>`
        )
        .join("");

      catWrap.querySelectorAll(".filter-pill").forEach((btn) => {
        btn.addEventListener("click", () => startQuiz(btn.getAttribute("data-qcat")));
      });
    }

    function updateStats() {
      if (countStat) countStat.textContent = `${Math.min(state.idx + 1, state.pool.length)} / ${state.pool.length}`;
      if (scoreStat) scoreStat.textContent = `${state.score}`;
      if (streakStat) streakStat.textContent = `${state.streak}`;
      if (progressEl) {
        const pct = state.pool.length > 0 ? ((state.idx + (state.answered ? 1 : 0)) / state.pool.length) * 100 : 0;
        progressEl.style.width = `${Math.min(100, pct)}%`;
      }
    }

    function renderQuestion() {
      updateStats();
      if (nextBtn) nextBtn.hidden = true;
      if (restartBtn) restartBtn.hidden = true;

      if (state.idx >= state.pool.length) {
        const ratio = state.pool.length ? state.score / state.pool.length : 0;
        let rank = "語源見習い（Apprentice）";
        let comment = "接頭辞と語根の基本パターンをもう一度「分解ラボ」で試すと一気に視界が開けます！";
        if (ratio >= 0.9) {
          rank = "オックスフォード語源博士（Lexicographer）";
          comment = "見事な語源リテラシー！初見の難単語でも構造から意味を鮮やかに見抜ける実力です。";
        } else if (ratio >= 0.7) {
          rank = "印欧語研究員（Philologist）";
          comment = "素晴らしい成績です！語根のネットワークと歴史的地層のつながりをしっかり掴んでいます。";
        } else if (ratio >= 0.5) {
          rank = "語根ハンター（Root Hunter）";
          comment = "良い調子です！二重語や子音同化の法則を押さえるとさらに語彙力が加速します。";
        }

        bodyEl.innerHTML = `
          <div class="quiz-summary">
            <span class="quiz-rank-badge">${esc(rank)}</span>
            <div class="quiz-final-score">${state.score} <span style="font-size:1.3rem;color:var(--ink-muted);">/ ${
          state.pool.length
        }</span></div>
            <p style="max-width:52ch;margin:0 auto;color:var(--ink-secondary);">${esc(comment)}</p>
          </div>
        `;
        if (restartBtn) restartBtn.hidden = false;
        return;
      }

      const q = state.pool[state.idx];
      const letters = ["A", "B", "C", "D"];

      bodyEl.innerHTML = `
        <div class="quiz-q-cat">Q${state.idx + 1} · ${esc(q.category)}</div>
        <h3 class="quiz-question">${esc(q.question)}</h3>
        <div class="quiz-options" id="quiz-options">
          ${q.options
            .map(
              (opt, i) => `
              <button type="button" class="quiz-opt" data-opt="${i}">
                <span class="quiz-opt-idx">${letters[i]}</span>
                <span>${esc(opt)}</span>
              </button>`
            )
            .join("")}
        </div>
        <div id="quiz-feedback-slot"></div>
      `;

      bodyEl.querySelectorAll(".quiz-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (state.answered) return;
          state.answered = true;
          const picked = Number(btn.getAttribute("data-opt"));
          const isOk = picked === q.answer;
          if (isOk) {
            state.score += 1;
            state.streak += 1;
          } else {
            state.streak = 0;
          }

          bodyEl.querySelectorAll(".quiz-opt").forEach((b, i) => {
            b.disabled = true;
            if (i === q.answer) b.classList.add("is-correct");
            else if (i === picked && !isOk) b.classList.add("is-wrong");
          });

          const slot = document.getElementById("quiz-feedback-slot");
          if (slot) {
            slot.innerHTML = `
              <div class="quiz-feedback ${isOk ? "is-ok" : "is-ng"}">
                <strong>${isOk ? "正解！" : "惜しい！"}</strong> ${esc(q.explain)}
              </div>`;
          }

          updateStats();
          if (nextBtn) {
            nextBtn.textContent = state.idx + 1 < state.pool.length ? "次の問題へ →" : "結果を見る →";
            nextBtn.hidden = false;
          }
        });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        state.idx += 1;
        state.answered = false;
        renderQuestion();
      });
    }

    if (restartBtn) {
      restartBtn.addEventListener("click", () => startQuiz(state.cat));
    }

    startQuiz("すべて");
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initHeroStats();
    initMobileNav();
    initGlobalSearch();
    initHistorySection();
    initLab();
    initLexicon();
    initModalEvents();
    initDoubletsSection();
    initStoriesSection();
    initQuiz();

    if (typeof window.initEtymologyVisitorCounter === "function") {
      window.initEtymologyVisitorCounter();
    }
  });
})();
