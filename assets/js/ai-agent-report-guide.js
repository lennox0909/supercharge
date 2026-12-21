(() => {
  const rootEl = document.getElementById("aar-root");
  if (!rootEl) return;

  /* ---------- Chapter Jumpbar Scroll-Spy ---------- */
  const jumpLinks = Array.from(rootEl.querySelectorAll(".aar-jump-link"));
  const jumpSections = jumpLinks
    .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
    .filter(Boolean);
  if ("IntersectionObserver" in window && jumpSections.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            jumpLinks.forEach((l) =>
              l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id)
            );
          }
        });
      },
      { rootMargin: "-90px 0px -70% 0px", threshold: 0 }
    );
    jumpSections.forEach((s) => obs.observe(s));
  }

  /* ---------- Inline Citation Drawers ---------- */
  rootEl.querySelectorAll(".cit-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.cit;
      const drawer = document.getElementById("cit-drawer-" + id);
      if (!drawer) return;
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      drawer.hidden = open;
    });
  });

  let allCitsOpen = false;
  const toggleAllBtn = document.getElementById("toggleAllCits");
  if (toggleAllBtn) {
    toggleAllBtn.addEventListener("click", () => {
      allCitsOpen = !allCitsOpen;
      rootEl.querySelectorAll(".cit-btn").forEach((btn) => {
        btn.setAttribute("aria-expanded", String(allCitsOpen));
        const drawer = document.getElementById("cit-drawer-" + btn.dataset.cit);
        if (drawer) drawer.hidden = !allCitsOpen;
      });
      toggleAllBtn.textContent = allCitsOpen ? "收合來源" : "展開來源";
    });
  }

  /* ---------- In-Article Full-Text Search ---------- */
  const searchInput = document.getElementById("globalSearch");
  const searchMeta = document.getElementById("searchMeta");
  const mainEl = document.getElementById("reportMain");
  let hits = [];
  let hitIdx = -1;

  function clearMarks() {
    if (!mainEl) return;
    mainEl.querySelectorAll("mark.search-hit").forEach((m) => {
      m.replaceWith(document.createTextNode(m.textContent));
    });
    mainEl.normalize();
    hits = [];
    hitIdx = -1;
    if (searchMeta) searchMeta.textContent = "";
  }

  function jumpHit(idx) {
    if (!hits.length) return;
    if (hitIdx >= 0 && hits[hitIdx]) hits[hitIdx].classList.remove("current");
    hitIdx = (idx + hits.length) % hits.length;
    hits[hitIdx].classList.add("current");
    hits[hitIdx].scrollIntoView({ behavior: "smooth", block: "center" });
    if (searchMeta) searchMeta.textContent = `${hitIdx + 1} / ${hits.length}`;
  }

  function doSearch(q) {
    clearMarks();
    if (!mainEl || !q || q.length < 2) return;
    const lower = q.toLowerCase();
    const walker = document.createTreeWalker(mainEl, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const p = node.parentElement;
        if (!p || ["SCRIPT", "STYLE", "INPUT", "BUTTON"].includes(p.tagName)) {
          return NodeFilter.FILTER_REJECT;
        }
        return node.nodeValue.toLowerCase().includes(lower)
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_SKIP;
      },
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const txt = node.nodeValue;
      const frag = document.createDocumentFragment();
      let pos = 0;
      const txtLow = txt.toLowerCase();
      while (true) {
        const i = txtLow.indexOf(lower, pos);
        if (i === -1) break;
        if (i > pos) frag.appendChild(document.createTextNode(txt.slice(pos, i)));
        const mark = document.createElement("mark");
        mark.className = "search-hit";
        mark.textContent = txt.slice(i, i + q.length);
        frag.appendChild(mark);
        pos = i + q.length;
      }
      if (pos < txt.length) frag.appendChild(document.createTextNode(txt.slice(pos)));
      node.parentNode.replaceChild(frag, node);
    });
    hits = Array.from(mainEl.querySelectorAll("mark.search-hit"));
    if (hits.length) {
      jumpHit(0);
    } else if (searchMeta) {
      searchMeta.textContent = "0 筆";
    }
  }

  if (searchInput) {
    let searchTimer;
    searchInput.addEventListener("input", () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => doSearch(searchInput.value.trim()), 200);
    });
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && hits.length) {
        e.preventDefault();
        jumpHit(e.shiftKey ? hitIdx - 1 : hitIdx + 1);
      }
    });
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      }
    });
  }

  /* ---------- Appendix Acronym Live Filter ---------- */
  const appInput = document.getElementById("appendixSearch");
  const appTable = document.getElementById("appendixTable");
  const appCount = document.getElementById("appendixCount");
  if (appInput && appTable) {
    const appRows = Array.from(appTable.querySelectorAll("tbody tr"));
    const total = appRows.length;
    appInput.addEventListener("input", () => {
      const q = appInput.value.trim().toLowerCase();
      let shown = 0;
      appRows.forEach((tr) => {
        const match = !q || tr.textContent.toLowerCase().includes(q);
        tr.style.display = match ? "" : "none";
        if (match) shown++;
      });
      if (appCount) appCount.textContent = `${shown} / ${total} 筆`;
    });
  }

  /* ---------- WIDGET 0: Interactive Architecture Diagram ---------- */
  const w0Info = {
    "web-client": [
      "Web / 行動 / 桌面應用",
      "使用者面對的前端介面（Web App、Electron/Tauri 桌面端、iOS/Android App），透過 AG-UI 即時接收代理事件流、工具進度與生成式介面（A2UI）。",
    ],
    "ide-client": [
      "IDE / 程式碼編輯器",
      "VS Code、Zed、JetBrains 等開發環境，透過 ACP 協定將多款編碼代理無縫接入編輯器的檔案緩衝區、終端與差異審閱流程。",
    ],
    "ag-ui": [
      "AG-UI（事件串流協定）",
      "Agent-User Interaction Protocol：以標準化 SSE / WebSocket 事件流同步代理思考狀態、工具呼叫進度、雙向共享狀態與人工審批（HITL）。",
    ],
    acp: [
      "ACP（編輯器協定）",
      "Agent Client Protocol：標準化程式碼編輯器與 AI 編碼代理之間的通訊介面，使同一代理可跨不同 IDE 運行而免重複客製外掛。",
    ],
    "layer-llm": [
      "LLM 模型介面與交錯思維",
      "透過模型轉接器屏蔽各供應商 API 差異，支援原生交錯思維鏈（Interleaved Thinking），讓代理在思考與工具呼叫之間動態調整策略。",
    ],
    "layer-decode": [
      "受限解碼（Constrained Decoding）",
      "在詞元取樣階段透過預先編譯的語法狀態機遮罩無效 Logits，確保工具呼叫輸出 100% 符合目標 JSON Schema 契約。",
    ],
    "layer-memory": [
      "上下文與分層記憶",
      "管理工作記憶、壓縮快照（Compaction）與長期持久記憶（如 Mem0、Zep 時序圖譜、Letta 三層記憶），避免上下文腐化。",
    ],
    "layer-skill": [
      "技能與外掛鉤子（Skills & Hooks）",
      "以三層漸進式揭露按需載入 SKILL.md SOP，並以確定性生命週期 Hooks 在模型外部強制執行安全紅線（如阻擋讀取 .env）。",
    ],
    "layer-trace": [
      "檢查點與追蹤（Checkpoints & Tracing）",
      "持久化每輪狀態快照以支援跨日暫停恢復與時間旅行除錯，並透過 OpenTelemetry 完整記錄軌跡與詞元成本。",
    ],
    a2a: [
      "A2A（水平協作協定）",
      "Agent2Agent Protocol（v1.0.0，AAIF 專案）：基於 HTTP / JSON-RPC 2.0 與 Agent Card，實現跨組織、跨框架代理間的黑盒任務委派。",
    ],
    "remote-agent": [
      "遠端 AI Agent",
      "部署於其他微服務、部門或外部供應商的專業代理，僅透過 A2A 介面交換任務與產出，無須暴露內部提示詞與工具實作。",
    ],
    mcp: [
      "MCP（垂直整合協定）",
      "Model Context Protocol（2026-07-28 無狀態核心改版）：標準化代理向下存取外部工具、資料庫與沙盒的介面，支援集中式 OAuth 2.1。",
    ],
    "ext-db": [
      "企業資料庫與 API",
      "PostgreSQL、Snowflake、Jira、CRM 與內部 REST/GraphQL 服務，透過 MCP 伺服器以最小權限與結構化契約暴露給代理。",
    ],
    "ext-sandbox": [
      "雲端隔離沙盒",
      "E2B、Daytona、Modal 等基於 Firecracker microVM 或 gVisor 的隔離執行環境，安全承載代理生成的程式碼與終端命令。",
    ],
    "ext-local": [
      "本機檔案與終端",
      "透過本機 stdio MCP 子行程或受控 Shell 存取開發者工作區檔案、Git 儲存庫與測試工具，須搭配行程群組回收與權限管控。",
    ],
  };

  const w0Tag = document.getElementById("w0Tag");
  const w0Desc = document.getElementById("w0Desc");
  const w0Nodes = rootEl.querySelectorAll("[data-w0]");
  if (w0Tag && w0Desc) {
    w0Nodes.forEach((el) => {
      const key = el.dataset.w0;
      if (!w0Info[key]) return;
      const activate = () => {
        w0Nodes.forEach((n) => n.classList.remove("active"));
        el.classList.add("active");
        w0Tag.textContent = w0Info[key][0];
        w0Desc.textContent = w0Info[key][1];
      };
      el.addEventListener("click", activate);
      el.addEventListener("mouseenter", activate);
    });
  }

  /* ---------- WIDGET 1: Log Bar Chart & Primitive Cards ---------- */
  const w1Bars = [
    {
      title: "直接載入多組 MCP 工具（基準）",
      sub: "MCP（Model Context Protocol，模型上下文協定）",
      val: 150000,
      label: "~150,000 tokens",
      cls: "red",
      badge: "",
      note: "<strong>工程註解（直接載入多組 MCP 工具）：</strong>將數十至數百個 MCP 工具的完整 JSON Schema 急切注入系統提示詞，單次對話初始即耗去約 15 萬詞元，嚴重稀釋模型注意力並拉高每輪成本。",
    },
    {
      title: "Antigravity 客製化共享預算上限",
      sub: "Harness（代理執行框架）",
      val: 20000,
      label: "20,000 tokens",
      cls: "gray",
      badge: "",
      note: "<strong>工程註解（Antigravity 共享預算上限）：</strong>由代理鞍座在執行期對規則、技能與客製化提示施加上限治理（20,000 tokens），避免無節制堆疊規則導致核心任務視窗遭排擠。",
    },
    {
      title: "Agent Skill 主體建議上限（L2）",
      sub: "Skill（代理技能指令層）",
      val: 5000,
      label: "≤ 5,000 tokens",
      cls: "gray",
      badge: "",
      note: "<strong>工程註解（Agent Skill L2 主體上限）：</strong>僅在任務命中該技能時才載入 SKILL.md 完整操作手冊，建議控制在 5,000 tokens 以內，超長參考資料則下放至 L3 附屬檔案按需讀取。",
    },
    {
      title: "透過 MCP 執行程式碼模式",
      sub: "MCP 程式碼介面＋沙盒執行",
      val: 2000,
      label: "~2,000 tokens",
      cls: "blue",
      badge: "-98.7%",
      note: "<strong>工程註解（透過 MCP 執行程式碼模式）：</strong>透過在沙盒內以程式碼介面按需調用 MCP 工具並就地過濾結果，可將傳統直接載入約 150,000 tokens 壓縮至 ~2,000 tokens（降幅達 98.7%），大幅降低成本與注意力稀釋。",
    },
    {
      title: "Hermes 凍結提示記憶 (MEMORY+USER)",
      sub: "Memory（持久記憶快照）",
      val: 1300,
      label: "~1,300 tokens",
      cls: "teal",
      badge: "",
      note: "<strong>工程註解（Hermes 凍結提示記憶）：</strong>將精煉後的長期記憶與使用者偏好（MEMORY.md + USER.md）以固定低開銷快照注入系統提示，兼顧 KV Cache 命中率與跨月記憶延續。",
    },
    {
      title: "閒置 Agent Skill 中繼資料（L1）",
      sub: "Skill（三層漸進式揭露首層）",
      val: 100,
      label: "~100 tokens",
      cls: "teal",
      badge: "僅載入 L1",
      note: "<strong>工程註解（閒置 Agent Skill L1 中繼資料）：</strong>未觸發的技能僅在初始上下文保留名稱與簡短描述（約 100 tokens），讓系統可掛載數十種專業技能而幾乎不增加背景負擔。",
    },
  ];

  const w1Chart = document.getElementById("w1Chart");
  const w1BarNote = document.getElementById("w1BarNote");
  if (w1Chart && w1BarNote) {
    const logMin = Math.log10(15.85);
    const logMax = Math.log10(158500);
    w1Bars.forEach((b, i) => {
      const pct = Math.max(
        6,
        Math.min(82, ((Math.log10(b.val) - logMin) / (logMax - logMin)) * 78)
      );
      const row = document.createElement("div");
      row.className = "w1-row" + (i === 3 ? " active" : "");
      row.innerHTML = `
        <div class="w1-lbl"><strong>${b.title}</strong><small>${b.sub}</small></div>
        <div class="w1-track">
          <div class="w1-bar ${b.cls}" style="width:${pct.toFixed(1)}%"></div>
          <span class="w1-val">${b.label}</span>
          ${b.badge ? `<span class="w1-badge-inline ${b.cls}">${b.badge}</span>` : ""}
        </div>
      `;
      const showNote = () => {
        w1Chart.querySelectorAll(".w1-row").forEach((r) => r.classList.remove("active"));
        row.classList.add("active");
        w1BarNote.innerHTML = b.note;
      };
      row.addEventListener("mouseenter", showNote);
      row.addEventListener("click", showNote);
      w1Chart.appendChild(row);
    });
  }

  const w1PrimAdvice = {
    harness: [
      "使用時機建議：Agent Harness（代理執行框架）",
      "當團隊需要掌控核心推論迴圈、上下文預算配額、檢查點恢復、多代理調度與最高層安全邊界時，應投資或選用成熟穩健的 Agent Harness，而非只依賴更換更貴的底層模型。",
    ],
    mcp: [
      "使用時機建議：MCP（Model Context Protocol（模型上下文協定））",
      "當需要連接內部資料庫（Postgres、Snowflake）、Jira 或專有 REST API，且需要集中式 OAuth 2.1 驗證、嚴格 JSON Schema 輸入契約與機密憑證隔離時，優先建置 MCP 伺服器。",
    ],
    skill: [
      "使用時機建議：Agent Skill（代理技能 SKILL.md）",
      "當目標是沉澱團隊標準作業程序（SOP）、程式碼審查規範、除錯手冊或領域知識，並希望以低詞元開銷（L1 ~100 tokens）跨 Antigravity、Claude Code 與 Cursor 共用時，優先封裝為 Agent Skill。",
    ],
    plugin: [
      "使用時機建議：Plugin（外掛套件 plugin.json）",
      "當需要將多個 Skills、MCP 伺服器設定、子代理與確定性生命週期 Hooks（例如以 exit code 2 攔截危險指令）打包成版本化套件分發給整個工程團隊時，採用 Plugin 作為治理單元。",
    ],
  };

  const w1Cards = rootEl.querySelectorAll(".w1-prim-card");
  const w1CalloutTitle = document.getElementById("w1CalloutTitle");
  const w1CalloutBody = document.getElementById("w1CalloutBody");
  if (w1CalloutTitle && w1CalloutBody) {
    w1Cards.forEach((card) => {
      card.addEventListener("click", () => {
        const k = card.dataset.prim;
        if (!w1PrimAdvice[k]) return;
        w1Cards.forEach((c) => c.classList.remove("active"));
        card.classList.add("active");
        w1CalloutTitle.textContent = w1PrimAdvice[k][0];
        w1CalloutBody.textContent = w1PrimAdvice[k][1];
      });
    });
  }

  /* ---------- WIDGET 2: P50 Latency Range & Sandbox Tips ---------- */
  const w2LatencyData = [
    {
      title: "單次對話 (Single-shot)",
      sub: "無狀態 (Stateless)",
      min: 0.5,
      max: 2.0,
      label: "0.5–2.0 s",
      cls: "gray",
      tip: "<strong>單次對話 (Single-shot) — 0.5–2.0 s：</strong>完全無狀態請求，直接串流回傳 LLM 結果，適合分類、摘要、翻譯與即時自動補全。",
    },
    {
      title: "同步／串流工具迴圈 (≤5 輪)",
      sub: "請求記憶體內 (In-memory)",
      min: 2.0,
      max: 6.0,
      label: "2.0–6.0 s",
      cls: "gray",
      tip: "<strong>同步／串流工具迴圈 (≤5 輪) — 2.0–6.0 s：</strong>於單次 HTTP/SSE 連線記憶體內完成數次檢索或 API 呼叫，適合即時客服問答與輕量互動助手。",
    },
    {
      title: "持久工作流代理 (Durable)",
      sub: "持久化儲存 (DB / 佇列)",
      min: 3.0,
      max: 10.0,
      label: "3.0–10.0 s",
      cls: "blue",
      tip: "<strong>持久工作流代理 (Durable) — 3.0–10.0 s：</strong>狀態持久化於 PostgreSQL / Temporal / 佇列，支援跨分鐘或跨日暫停與斷點續傳，適合審批流程與多步驟後端任務。",
    },
    {
      title: "多代理編排 (Multi-agent)",
      sub: "共享暫存區 / 訊息匯流排",
      min: 5.0,
      max: 20.0,
      label: "5.0–20.0 s",
      cls: "amber",
      tip: "<strong>多代理編排 (Multi-agent) — 5.0–20.0 s：</strong>多個專職子代理透過共享暫存區或訊息匯流排協作驗證，適合深度研究報告、大型程式碼重構與複雜跨系統任務。",
    },
  ];

  const w2RowsEl = document.getElementById("w2RangeRows");
  const w2LatencyTip = document.getElementById("w2LatencyTip");
  if (w2RowsEl && w2LatencyTip) {
    w2LatencyData.forEach((d, i) => {
      const leftPct = (d.min / 22) * 100;
      const widthPct = Math.max(4, ((d.max - d.min) / 22) * 100);
      const valLeft = Math.min(82, leftPct + widthPct + 2.5);
      const row = document.createElement("div");
      row.className = "w2-range-row" + (i === 2 ? " active" : "");
      row.innerHTML = `
        <div class="w2-range-lbl"><strong>${d.title}</strong><small>${d.sub}</small></div>
        <div class="w2-range-track">
          <div class="w2-range-line"></div>
          <div class="w2-range-seg ${d.cls}" style="left:${leftPct.toFixed(1)}%;width:${widthPct.toFixed(1)}%"></div>
          <span class="w2-range-val" style="left:${valLeft.toFixed(1)}%">${d.label}</span>
        </div>
      `;
      const act = () => {
        w2RowsEl.querySelectorAll(".w2-range-row").forEach((r) => r.classList.remove("active"));
        row.classList.add("active");
        w2LatencyTip.innerHTML = d.tip;
      };
      row.addEventListener("mouseenter", act);
      row.addEventListener("click", act);
      w2RowsEl.appendChild(row);
    });
  }

  const w2SandboxTip = document.getElementById("w2SandboxTip");
  if (w2SandboxTip) {
    rootEl.querySelectorAll("[data-w2tip]").forEach((item) => {
      const act = () => {
        rootEl.querySelectorAll("[data-w2tip]").forEach((x) => x.classList.remove("active"));
        item.classList.add("active");
        w2SandboxTip.innerHTML = "<strong>隔離與費率解析：</strong>" + item.dataset.w2tip;
      };
      item.addEventListener("mouseenter", act);
      item.addEventListener("click", act);
    });
  }

  /* ---------- WIDGET 3: Scenario Filter Matrix ---------- */
  const w3Scenarios = {
    all: {
      plats: ["opencode", "antigravity", "hermes", "n8n"],
      rec: "四套平台分別對應<strong>研發編碼</strong>、<strong>多代理協作</strong>、<strong>常駐自演化</strong>與<strong>企業工作流</strong>；實務上可透過 MCP 協定將編碼或助理代理與 n8n 後端雙向串接。",
    },
    coding: {
      plats: ["opencode", "antigravity"],
      rec: "<strong>軟體研發編碼推薦：OpenCode v2.x + Google Antigravity v2.0+。</strong>偏好開源可控、多模型／本機 Ollama 切換與 TypeScript 鉤子客製者首選 OpenCode；重度全端 Web 開發、需要瀏覽器實測閉環與最多 5 代理並行協作者首選 Antigravity，兩者可共用 <code>AGENTS.md</code>、<code>SKILL.md</code> 與 MCP。",
    },
    assistant: {
      plats: ["hermes"],
      rec: "<strong>常駐個人／維運助理推薦：Hermes Agent v0.19+。</strong>內建跨通訊閘道（Telegram / Slack 等）、排程巡檢、MEMORY/USER 策展筆記與任務後自動沉澱 SKILL.md 閉環學習，搭配加固 Docker 或 Modal／Daytona 休眠沙盒即可長期自主運轉。",
    },
    enterprise: {
      plats: ["n8n", "antigravity"],
      rec: "<strong>企業跨系統自動化推薦：n8n v2.x 為確定性流程骨幹（輔以 MCP 雙向串接代理）。</strong>以逾 400 項企業整合節點、人工審批與 Redis+Postgres Queue 模式穩定承載高吞吐工作流，並將關鍵業務流程封裝為 MCP 工具供前端代理安全調用。",
    },
    privacy: {
      plats: ["opencode", "hermes", "n8n"],
      rec: "<strong>嚴格隱私自架推薦：OpenCode（MIT 開源）＋ Hermes Agent（Docker/Nix 自架）＋ n8n（自架免費）。</strong>三者皆支援完全部署於企業內網並串接本機推論引擎（Ollama / vLLM / llama.cpp），確保原始碼、記憶與憑證不外流。",
    },
  };

  const w3Matrix = document.getElementById("w3Matrix");
  const w3RecText = document.getElementById("w3RecText");
  if (w3Matrix && w3RecText) {
    rootEl.querySelectorAll("#w3Filters .w3-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sc = btn.dataset.scenario;
        const cfg = w3Scenarios[sc];
        if (!cfg) return;
        rootEl.querySelectorAll("#w3Filters .w3-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        w3RecText.innerHTML = cfg.rec;
        w3Matrix.querySelectorAll("[data-plat]").forEach((cell) => {
          const p = cell.dataset.plat;
          const active = cfg.plats.includes(p);
          cell.classList.toggle("dimmed", sc !== "all" && !active);
          cell.classList.toggle("highlighted", sc !== "all" && active);
        });
      });
    });
  }
})();
