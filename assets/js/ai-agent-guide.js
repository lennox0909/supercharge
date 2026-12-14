(function () {
  "use strict";

  const guideRoot = document.querySelector(".guide-page");
  if (!guideRoot) return;

  const videosUrl = guideRoot.dataset.videosUrl || "/youtube-videos.json";
  const articleKey = guideRoot.dataset.articleKey || "ai-agent-architecture-guide";

  // Fallback metadata if root youtube-videos.json cannot be fetched (e.g. file:// preview)
  const FALLBACK_VIDEOS = {
    sec1: {
      title: "01｜揭開 2026 AI 代理架構堆疊的神秘面紗",
      subtitle: "涵蓋代理核心迴圈、交錯思維鏈、受限解碼、多層記憶與四大開放協定",
      url: ""
    },
    sec2: {
      title: "02｜企業級 AI Agent 的底層解剖學",
      subtitle: "深度拆解 Agent Harness、MCP 無狀態核心、Skill 三層揭露與 Plugin 安全鉤子",
      url: ""
    },
    sec3: {
      title: "03｜架構師的藍圖：建置原生 AI 代理系統",
      subtitle: "Electron vs Tauri、stdio 子行程治理、macOS/Windows 安全防線與行動端 25 秒限制",
      url: ""
    },
    sec4: {
      title: "04｜建置生產級 AI Agent Web 應用程式",
      subtitle: "AG-UI 雙向串流、Temporal/Durable Objects 持久執行、微虛擬機沙盒與 OWASP 防禦",
      url: ""
    },
    sec5: {
      title: "05｜結構百獸圖：導航 AI Agent 平台生態",
      subtitle: "OpenCode、Google Antigravity、Hermes Agent 與 n8n 架構剖析與分層落地策略",
      url: ""
    }
  };

  function extractYouTubeId(input) {
    if (!input) return "";
    const trimmed = String(input).trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
    const match = trimmed.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    return match ? match[1] : "";
  }

  function showToast(msg) {
    const toast = document.getElementById("guide-toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  function getLocalOverride(key) {
    try {
      return localStorage.getItem(`supercharge_yt_${articleKey}_${key}`);
    } catch (e) {
      return null;
    }
  }

  function setLocalOverride(key, value) {
    try {
      if (value) {
        localStorage.setItem(`supercharge_yt_${articleKey}_${key}`, value);
      } else {
        localStorage.removeItem(`supercharge_yt_${articleKey}_${key}`);
      }
    } catch (e) {
      // Ignore storage errors in private browsing
    }
  }

  function renderYouTubeCard(container, catalog) {
    const key = container.dataset.videoKey;
    const meta = (catalog && catalog[key]) || FALLBACK_VIDEOS[key];
    if (!meta) return;

    const configId = extractYouTubeId(meta.url || meta.videoId || "");
    const localRaw = getLocalOverride(key);
    const activeId = localRaw !== null ? extractYouTubeId(localRaw) : configId;

    const playerHtml = activeId
      ? `<div class="yt-frame">
           <iframe
             src="https://www.youtube-nocookie.com/embed/${activeId}?rel=0"
             title="${meta.title}"
             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
             allowfullscreen></iframe>
         </div>`
      : `<div class="yt-placeholder">
           <div class="yt-placeholder__play" aria-hidden="true">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
           </div>
           <div class="yt-placeholder__title">${meta.title}</div>
           <p class="yt-placeholder__hint">
             尚未於根目錄 <code>youtube-videos.json</code> 設定 <code>${articleKey}.${key}.url</code>。填入 YouTube 網址或 11 碼影片 ID 後即可自動嵌入播放。
           </p>
         </div>`;

    container.innerHTML = `
      <div class="yt-card__head">
        <div class="yt-card__meta">
          <span class="yt-card__icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </span>
          <div>
            <div class="yt-card__title">${meta.title}</div>
            <div class="yt-card__sub">${meta.subtitle}</div>
          </div>
        </div>
        <button type="button" class="yt-card__toggle">${activeId ? "本機測試更換" : "本機預覽連結"}</button>
      </div>
      ${playerHtml}
      <div class="yt-edit-bar" hidden>
        <input type="text" class="yt-input" value="${activeId ? "https://youtu.be/" + activeId : ""}"
          placeholder="貼上 YouTube 網址（例如 https://youtu.be/xxxxx）或 11 碼影片 ID 進行本機預覽">
        <button type="button" class="yt-save-btn">套用預覽</button>
      </div>
    `;

    const toggleBtn = container.querySelector(".yt-card__toggle");
    const editBar = container.querySelector(".yt-edit-bar");
    const inputEl = container.querySelector(".yt-input");
    const saveBtn = container.querySelector(".yt-save-btn");

    toggleBtn.addEventListener("click", () => {
      editBar.hidden = !editBar.hidden;
      if (!editBar.hidden) inputEl.focus();
    });

    const applyPreview = () => {
      const raw = inputEl.value.trim();
      if (!raw) {
        setLocalOverride(key, "");
        renderYouTubeCard(container, catalog);
        showToast("已恢復使用 youtube-videos.json 設定");
        return;
      }
      const parsed = extractYouTubeId(raw);
      if (!parsed) {
        showToast("無法辨識 YouTube 網址或影片 ID，請檢查格式");
        return;
      }
      setLocalOverride(key, parsed);
      renderYouTubeCard(container, catalog);
      showToast("已套用本機預覽（永久設定請寫入根目錄 youtube-videos.json）");
    };

    saveBtn.addEventListener("click", applyPreview);
    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") applyPreview();
    });
  }

  // Load centralized root youtube-videos.json
  const ytCards = Array.from(document.querySelectorAll(".yt-embed-card"));
  if (ytCards.length) {
    fetch(videosUrl)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const catalog = (data && data[articleKey]) || FALLBACK_VIDEOS;
        ytCards.forEach((card) => renderYouTubeCard(card, catalog));
      })
      .catch(() => {
        ytCards.forEach((card) => renderYouTubeCard(card, FALLBACK_VIDEOS));
      });
  }

  // 1. Section 1: Core Agent Loop Stepper
  const loopSteps = [
    "<strong>1. 觀察環境 (Observe)：</strong> 由於 Transformer 每次推論皆為無狀態，代理鞍座在每輪請求前透過「上下文工程」組裝系統規則、工具定義、相關記憶與環境狀態，並維持靜態前綴以命中 <strong>Prompt Caching (KV Cache)</strong>，大幅降低 TTFT 與輸入帳單。",
    "<strong>2. 交錯思維鏈推理 (Interleaved Thinking)：</strong> 取代早期易遺忘目標的 ReAct 外部提示詞，2026 主流模型（如 Anthropic Interleaved Thinking、Gemini Thought Signature）將工具呼叫前的完整思考區塊連同防竄改簽章保留於上下文，使數十輪長程任務維持高度一致。",
    "<strong>3. 工具呼叫與受限解碼 (Constrained Decoding)：</strong> 模型不直接執行系統指令，而是由 <strong>XGrammar</strong> 等 C 語言狀態機引擎（vLLM 實測 TPOT 提速最高 5 倍）透過對數機率遮罩確保 100% JSON 合法。須謹記：「格式合法不等於內容正確」，且應在思考區塊完成後再套用結構約束以避免「推論稅」。",
    "<strong>4. 捕獲回饋與上下文壓縮 (Feedback &amp; Compaction)：</strong> 應用程式派發器驗證參數並安全執行工具，捕獲 stdout / stderr 與錯誤碼送回模型。當視窗逼近上限時，鞍座清除過時龐大工具輸出並摘要中段歷程，對抗「中間遺忘效應」。"
  ];

  const loopDetail = document.getElementById("loop-detail");
  const loopBtns = Array.from(document.querySelectorAll(".loop-btn"));
  if (loopDetail && loopBtns.length) {
    const setLoopStep = (idx) => {
      loopDetail.innerHTML = loopSteps[idx];
      loopBtns.forEach((btn, i) => {
        const active = i === idx;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    };
    loopBtns.forEach((btn) =>
      btn.addEventListener("click", () => setLoopStep(Number(btn.dataset.step)))
    );
    setLoopStep(0);
  }

  // 2. Section 1: Open-Source Memory Engines
  const memoryData = {
    mem0: {
      title: "Mem0（約 62.7K Stars）",
      arch: "背景管線抽取式記憶（支援 user_id / agent_id / session_id 三維度）",
      conflict: "採 AUDN 週期，2026 新版支援單次純新增萃取與時間感知衰退 (Memory Decay)",
      fit: "API 簡潔、結合向量與 BM25 混合檢索；適合個人化客服與助理。注意：抽取品質仰賴背景 LLM，且第三方實測與官方託管跑分落差大。"
    },
    zep: {
      title: "Zep / Graphiti（約 29.6K Stars）",
      arch: "動態時序知識圖譜 (Temporal Knowledge Graph)",
      conflict: "雙時序模型（交易時間 T_tx + 有效時間 T_valid），衝突時標記舊邊 invalid_at 而非硬刪除",
      fit: "完整保留歷史稽核軌跡與時間點查詢，混合檢索加交叉編碼器重排目標 100ms 內回傳；最適合法務、金融與保險合規場景。"
    },
    letta: {
      title: "Letta / 原 MemGPT（約 24.1K Stars）",
      arch: "代理自管理三層記憶 (Core / Recall / Archival)",
      conflict: "代理自主呼叫工具搬移記憶，並於空檔透過「睡眠時段運算 (Sleep-time Compute)」整理線索",
      fit: "高度自主性，適合長期演化的個人代理；但若代理判斷失準，記憶分層較難除錯。"
    },
    tencent: {
      title: "TencentDB Agent Memory（約 18.4K Stars）",
      arch: "L0–L3 四層語意金字塔（原文、事實、場景、畫像）+ Mermaid 符號化壓縮",
      conflict: "以倒數排名融合 (RRF) 合併向量與 BM25，並內建團隊記憶中心 (Memory Hub)",
      fit: "高壓縮比且可追溯原文證據鏈，適合企業知識庫與多角色協作；v2.0 團隊功能較新，導入前須自行壓測。"
    }
  };

  const memPanel = document.getElementById("memory-panel");
  const memTabs = Array.from(document.querySelectorAll(".mem-tab"));
  if (memPanel && memTabs.length) {
    const setMemTab = (key) => {
      const d = memoryData[key];
      memPanel.innerHTML = `
        <div class="info-tile__title" style="margin-bottom:0.75rem;">${d.title}</div>
        <div class="three-col-grid">
          <div class="info-tile">
            <div class="info-tile__sub">核心架構</div>
            <p class="info-tile__body">${d.arch}</p>
          </div>
          <div class="info-tile">
            <div class="info-tile__sub">衝突與時效處理</div>
            <p class="info-tile__body">${d.conflict}</p>
          </div>
          <div class="info-tile">
            <div class="info-tile__sub">適用場景與取捨</div>
            <p class="info-tile__body">${d.fit}</p>
          </div>
        </div>
      `;
      memTabs.forEach((t) => {
        const active = t.dataset.mem === key;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-pressed", String(active));
      });
    };
    memTabs.forEach((t) => t.addEventListener("click", () => setMemTab(t.dataset.mem)));
    setMemTab("mem0");
  }

  // 3. Section 2: 4-Layer Abstraction Anatomy & Skill Tiers
  const layerData = {
    harness: {
      badge: "確定性編排 ＋ 機率性推論",
      desc: "包圍在模型外部的完整系統軟體（九大子系統：模型轉接、上下文建構、工具派發、執行規劃、回饋迴圈、持久狀態、品質閘門、安全審批與追蹤）。外流之 Claude Code 鞍座即高達 51.2 萬行程式碼；僅重設計鞍座即可讓同一模型基準成績從 52.8% 躍升至 66.5%。",
      tip: "企業戰略警示：若不擁有自己的 Agent Harness，就不擁有自己的記憶，長期互動資產將鎖死於單一雲端廠商。"
    },
    mcp: {
      badge: "確定性執行 · 跨平台移植性極高",
      desc: "解決代理與外部世界間的「連接性」。由 Host、Client、Server 透過 JSON-RPC 2.0 溝通，提供 Tools、Resources、Prompts 三大原語。支援本機 stdio 與遠端 Streamable HTTP（強制 OAuth 2.1 與 PKCE），憑證隔離於伺服器端不外洩給模型。",
      tip: "上下文省流王牌：「透過 MCP 執行程式碼」模式可將基準任務詞元用量從 150,000 個驟降至 2,000 個（降幅 98.7%）。"
    },
    skill: {
      badge: "機率性遵循 · 支援逾 70 平台",
      desc: "基於 agentskills.io 開放標準的純檔案目錄（核心為 SKILL.md，選配 scripts/、references/、assets/）。相較於每輪常駐的全域規則 AGENTS.md，Skill 專責特定任務才按需載入的深層 SOP，有效控制上下文預算。",
      tip: "邊界限制：Skill 是供模型閱讀的文字指導，無法保證 100% 遵守，也無法獨立維護 OAuth 工作階段或隔離資料庫憑證。"
    },
    plugin: {
      badge: "確定性強制攔截 · 宿主綁定",
      desc: "2026 現代 Plugin（如 Claude Code、OpenCode、Antigravity）將多份 Skill、.mcp.json、子代理與生命週期鉤子打包為版本化套件。關鍵價值在於 PreToolUse / tool.execute.before 等在模型外部執行的確定性程式碼，可強制阻擋讀取 .env 等危險行為。",
      tip: "安全注意：Plugin 鉤子通常直接以宿主使用者權限運行於沙盒之外，未經程式碼審計安裝第三方外掛形同授予 RCE 權限。"
    }
  };

  const layerDetail = document.getElementById("layer-detail");
  const layerBtns = Array.from(document.querySelectorAll(".layer-btn"));
  if (layerDetail && layerBtns.length) {
    const setLayer = (key) => {
      const d = layerData[key];
      layerDetail.innerHTML = `
        <span class="inline-tag">${d.badge}</span>
        <p>${d.desc}</p>
        <div class="guide-alert guide-alert--tip"><strong>關鍵實務洞察：</strong>${d.tip}</div>
      `;
      layerBtns.forEach((b) => {
        const active = b.dataset.layer === key;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
    };
    layerBtns.forEach((b) => b.addEventListener("click", () => setLayer(b.dataset.layer)));
    setLayer("harness");
  }

  const tierBtns = Array.from(document.querySelectorAll(".tier-btn"));
  tierBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tierBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
    });
  });

  // 4. Section 3: Native Engineering Tabs
  const nativeContent = {
    stdio: `
      <p><strong>杜絕本機 stdio MCP 殭屍行程與孤兒行程的三項工程紀律</strong></p>
      <p>使用 <code>npx -y</code> 包裝啟動或主程式意外崩潰時，常留下吞噬數 GB 記憶體的孤兒行程或未回收的殭屍行程（ChatGPT macOS 桌面版曾踩此雷）。</p>
      <div class="three-col-grid">
        <div class="info-tile">
          <div class="info-tile__sub">1. 行程群組階梯回收</div>
          <p class="info-tile__body">建立 POSIX Process Group / Windows Job Object，卸載依序執行：關閉 stdin (EOF) → 等待 → SIGTERM 整個群組 → SIGKILL 並回收狀態。</p>
        </div>
        <div class="info-tile">
          <div class="info-tile__sub">2. 拔除多餘包裝層</div>
          <p class="info-tile__body">優先採 <code>uvx</code> 或直接執行目標二進位檔；若用容器隔離，退出與啟動時須主動掃描並銷毀殘留容器。</p>
        </div>
        <div class="info-tile">
          <div class="info-tile__sub">3. 錯誤域與狀態隔離</div>
          <p class="info-tile__body">單一遠端 OAuth 異常不得阻塞無關本機 stdio 啟動；驗證鎖檔應綁定 OAuth 狀態而非易變 PID。</p>
        </div>
      </div>`,
    security: `
      <div class="two-col-grid">
        <div class="info-tile">
          <div class="info-tile__title" style="margin-bottom:0.4rem;">macOS：公證直發與 TCC 盲點</div>
          <p class="info-tile__body" style="margin-bottom:0.5rem;">Mac App Store 的 App Sandbox 會封鎖外部 git 與 stdio 工具，因此主流開發代理皆採 <strong>Developer ID + Hardened Runtime + Notarization</strong> 官網直發。</p>
          <div class="guide-alert guide-alert--warn" style="margin-top:0;"><strong>重大盲點：</strong>TCC 不保護 <code>~/.ssh/*</code>、<code>~/.aws/*</code> 與 <code>~/.zsh_history</code>！鞍座內部必須實作路徑黑名單，憑證須存於 macOS Keychain。</div>
        </div>
        <div class="info-tile">
          <div class="info-tile__title" style="margin-bottom:0.4rem;">Windows：runFullTrust 與 DPAPI 風險</div>
          <p class="info-tile__body" style="margin-bottom:0.5rem;">高達 97% 新上架 MSIX 軟體宣告 <strong>runFullTrust</strong> 繞過 AppContainer 嚴格沙盒；且 DPAPI 金鑰派生自登入使用者身分，同上下文惡意子行程即可解密所有憑證。</p>
          <div class="guide-alert guide-alert--tip" style="margin-top:0;"><strong>終極解法：</strong>將正式環境長效金鑰移出端點，改由集中式 MCP 憑證仲介閘道於呼叫當下簽發短時效臨時憑證。</div>
        </div>
      </div>`,
    local: `
      <div class="four-col-grid">
        <div class="info-tile">
          <div class="info-tile__title">llama.cpp</div>
          <p class="info-tile__body" style="margin-top:0.35rem;">底層 C/C++ 引擎，支援 GGUF、GBNF 受限文法與 CUDA/Metal/Vulkan/ROCm，最適合精細控制 FIM 與層數卸載。</p>
        </div>
        <div class="info-tile">
          <div class="info-tile__title">Apple MLX</div>
          <p class="info-tile__body" style="margin-top:0.35rem;">專為 Apple Silicon 統一記憶體最佳化，Mac 上吞吐較 llama.cpp 快 <strong>10%–30%</strong>（35B MoE 可達 50–80 tok/s）。</p>
        </div>
        <div class="info-tile">
          <div class="info-tile__title">Ollama</div>
          <p class="info-tile__body" style="margin-top:0.35rem;">待機僅佔 50–100 MB RAM，極適合常駐背景代理；<strong>務必手動將預設 4K 視窗調升至 32K–64K</strong>。</p>
        </div>
        <div class="info-tile">
          <div class="info-tile__title">LM Studio / vLLM</div>
          <p class="info-tile__body" style="margin-top:0.35rem;">LM Studio 適合開發期評測（閒置佔 0.5–1.4 GB RAM）；多使用者高併發服務請直上具 PagedAttention 的 vLLM。</p>
        </div>
      </div>`,
    mobile: `
      <div class="guide-alert guide-alert--warn" style="margin-top:0;margin-bottom:0.9rem;">
        <strong>系統級高牆：</strong>iOS <code>BGAppRefreshTask</code> 實測僅存活 <strong>25–28 秒</strong>（BGProcessingTask 約 2–3 分鐘），Android Doze 亦會凍結背景運算。<strong>行動端絕不應承載長時程工具迴圈</strong>，而應透過 AG-UI 與推播對接雲端持久執行後端，手機專注 UI、語音與 Face ID / Keystore 審批。
      </div>
      <div class="two-col-grid">
        <div class="info-tile">
          <div class="info-tile__title">Apple Foundation Models (iOS 26/27)</div>
          <p class="info-tile__body" style="margin-top:0.35rem;">原生支援結構化輸出與工具呼叫（4,096 詞元視窗），可無縫升階至 32K 私有雲端運算，並透過 <strong>App Intents</strong> 深度串聯 Siri AI。</p>
        </div>
        <div class="info-tile">
          <div class="info-tile__title">Android AICore (Gemini Nano)</div>
          <p class="info-tile__body" style="margin-top:0.35rem;">限定支援晶片且<strong>僅限前景執行</strong>（輸入上限約 4,000 詞元），可搭配 Android 16+ 實驗性 <strong>AppFunctions</strong> 暴露原生能力。</p>
        </div>
      </div>`
  };

  const nativePanel = document.getElementById("native-panel");
  const nativeTabs = Array.from(document.querySelectorAll(".native-tab"));
  if (nativePanel && nativeTabs.length) {
    const setNativeTab = (key) => {
      nativePanel.innerHTML = nativeContent[key];
      nativeTabs.forEach((t) => {
        const active = t.dataset.native === key;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-pressed", String(active));
      });
    };
    nativeTabs.forEach((t) => t.addEventListener("click", () => setNativeTab(t.dataset.native)));
    setNativeTab("stdio");
  }

  // 5. Section 4: Backend SDK / Sandbox / OWASP
  const webContent = {
    frameworks: `
      <div class="three-col-grid">
        <div class="info-tile">
          <div class="info-tile__title">LangGraph (Py/TS)</div>
          <p class="info-tile__body" style="margin-top:0.35rem;">有向狀態圖、內建 Postgres 檢查點與時間旅行除錯；企業複雜多分支與嚴格 HITL 生產首選。</p>
        </div>
        <div class="info-tile">
          <div class="info-tile__title">Vercel AI SDK v6/v7 (TS)</div>
          <p class="info-tile__body" style="margin-top:0.35rem;">支援逾 25 供應商與內建 MCP，v7 加入代理審批與持久工作流；Next.js 全端團隊首選。</p>
        </div>
        <div class="info-tile">
          <div class="info-tile__title">OpenAI Agents SDK</div>
          <p class="info-tile__body" style="margin-top:0.35rem;">輕量原語（Handoffs / Guardrails），預設無狀態，長時持久須搭 Temporal；適合快速上線多代理路由。</p>
        </div>
        <div class="info-tile">
          <div class="info-tile__title">Claude Agent SDK</div>
          <p class="info-tile__body" style="margin-top:0.35rem;">封裝 Claude Code 實戰迴圈與子代理（啟動本機 CLI 子行程）；高安全檔案編輯與編碼任務首選。</p>
        </div>
        <div class="info-tile">
          <div class="info-tile__title">Pydantic AI v2 (Py)</div>
          <p class="info-tile__body" style="margin-top:0.35rem;">型別安全驅動，原生整合 Temporal / DBOS 等 8 種持久引擎並內建 OpenTelemetry 追蹤。</p>
        </div>
        <div class="info-tile">
          <div class="info-tile__title">Google ADK v2</div>
          <p class="info-tile__body" style="margin-top:0.35rem;">圖形工作流運行時與原生 A2A Task API 委派；Google Cloud 原生與多模態系統首選。</p>
        </div>
      </div>`,
    sandbox: `
      <p>共享核心的一般 Docker 無法防範核心逃逸，多租戶執行 AI 生成程式碼必須採用 <strong>Firecracker microVM</strong>（&lt;125ms 冷啟動、&lt;5MiB 開銷）、<strong>gVisor</strong> 或 <strong>Kata Containers v4.3.0+</strong>。</p>
      <div class="three-col-grid">
        <div class="info-tile">
          <div class="info-tile__title">E2B (開源 Apache 2.0)</div>
          <div class="info-tile__sub tabular">Firecracker · $0.0504/vCPU-hr</div>
          <p class="info-tile__body">支援<strong>記憶體保留暫停與原地恢復</strong>（極契合 HITL 審批）、網路代理機密注入、BYOC 與 SOC 2 / HIPAA；僅 Linux CPU。</p>
        </div>
        <div class="info-tile">
          <div class="info-tile__title">Daytona (已轉閉源)</div>
          <div class="info-tile__sub tabular">&lt;90ms 冷啟動 · H100 $2.27/hr</div>
          <p class="info-tile__body">支援 Linux/Win/macOS 與 RTX 4090–B300 GPU；但原開源庫已於 2026 年 6 月封存轉商業服務，無開源退出路徑。</p>
        </div>
        <div class="info-tile">
          <div class="info-tile__title">Modal</div>
          <div class="info-tile__sub tabular">gVisor · H100 ~$3.95/hr</div>
          <p class="info-tile__body">適合已運行無伺服器 Python ML 管線的團隊，採快照還原至新沙盒續跑（不支援原地恢復）。</p>
        </div>
      </div>`,
    owasp: `
      <div class="guide-alert guide-alert--warn" style="margin-top:0;margin-bottom:0.9rem;">
        <strong>鐵律：所有安全邊界皆須強制執行於模型外部！</strong>真實事故曾發生代理誤判錯誤碼於週末重試 230 萬次，燒毀 <strong>$47,000 美元</strong> API 費用。
      </div>
      <div class="two-col-grid">
        <div class="info-tile">
          <div class="info-tile__title" style="margin-bottom:0.35rem;">OWASP ASI01–ASI10 四道防線</div>
          <p class="info-tile__body">① 窄域工具契約與獨立短時效代理身分；② SBOM / <strong>AgBOM</strong> 供應鏈簽章驗證，防範 MCP Tool Poisoning、Rug Pull 與 Tool Shadowing；③ 最大迴圈數與預算熔斷器；④ 反審批疲勞（逾時預設拒絕、呈現原始參數）。</p>
        </div>
        <div class="info-tile">
          <div class="info-tile__title" style="margin-bottom:0.35rem;">OpenTelemetry GenAI 與軌跡評估</div>
          <p class="info-tile__body">捨棄傳統 APM，採 OTel <code>gen_ai.*</code> 巢狀追蹤樹對接 Langfuse / Phoenix / LangSmith（注意規格仍在演進，PII 原文須經脫敏管線）。搭配模型分層路由（省 40%–60% 費用）與最終環境狀態軌跡評估。</p>
        </div>
      </div>`
  };

  const webPanel = document.getElementById("web-panel");
  const webTabs = Array.from(document.querySelectorAll(".web-tab"));
  if (webPanel && webTabs.length) {
    const setWebTab = (key) => {
      webPanel.innerHTML = webContent[key];
      webTabs.forEach((t) => {
        const active = t.dataset.web === key;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-pressed", String(active));
      });
    };
    webTabs.forEach((t) => t.addEventListener("click", () => setWebTab(t.dataset.web)));
    setWebTab("frameworks");
  }

  // 6. Section 5: 4 Platforms & Architecture Decision Wizard
  const platformData = {
    opencode: {
      tag: "MIT 開源 · 230K+ Stars · BYOM 200+ 模型",
      title: "OpenCode v2.x：徹底解耦的伺服器核心編碼鞍座",
      highlights: [
        "<strong>Client-Server 徹底分離：</strong>V2 以背景伺服器 <code>opencode serve</code> 為重心，TUI (SolidJS + Worker Thread 零卡頓)、Web 與 Electron 桌面端全數對接同一 OpenAPI 3.1 REST 伺服器，並提供 <code>opencode acp</code>。",
        "<strong>編碼防幻覺硬核工程：</strong>內建「死迴圈偵測」（連 3 次相同參數呼叫即中斷）、9 層容錯替換策略（含 Levenshtein 距離）與逾 30 種語言原生 LSP 診斷。",
        "<strong>擴充與權限注意：</strong>完整支援 MCP、SKILL.md 與強大 <code>@opencode/plugin</code> 鉤子（催生 Oh My OpenCode）；<strong>安全提醒：</strong>V2 預設允許外部目錄且 build 權限偏寬鬆，生產用請改設為 <code>ask</code> 並搭配容器。"
      ]
    },
    antigravity: {
      tag: "Google 平台家族 · 瀏覽器閉環驗證 · 按運算量計費",
      title: "Google Antigravity 2.0：代理優先與多模型動態編排平台",
      highlights: [
        "<strong>視覺化交付物 (Artifacts)：</strong>產出任務清單、計畫書、多檔 Diff 與走查，開發者可像 Google Docs 一樣直接行內留言修正方向而不中斷執行。",
        "<strong>瀏覽器閉環實測：</strong>自動啟動開發伺服器並驅動受控 Chrome 點擊測試、抓 Console 錯誤並錄影截圖佐證，搭配網址白名單防間接注入。",
        "<strong>雙向多模型編排：</strong>Orchestrator 在單輪內動態交接 Gemini 4 Carbon（規劃）與 Hydrogen（高速執行），實測<strong>省 24% 配額並提速 19%</strong>；亦支援 <code>/teamwork</code> 對抗式稽核團隊。注意個人免費版資料可能留存 18 個月，企業請選 VPC 企業版。"
      ]
    },
    hermes: {
      tag: "Nous Research · MIT 開源 · 143K+ Stars · 零遙測",
      title: "Hermes Agent：閉環自我進化與跨通訊閘道常駐運行時",
      highlights: [
        "<strong>四層閉環學習記憶：</strong>① 凍結快照預算記憶（MEMORY.md 2,200 字元 + USER.md 1,375 字元）保護 Prompt Cache 不擊穿；② SQLite WAL + FTS5 (含 CJK 分詞) 歸檔；③ 外掛使用者建模；④ 背景分叉審查自動淬鍊並維護 <code>SKILL.md</code>（14/30 天自動淘汰過時技能）。",
        "<strong>六大入口與六大隔離後端：</strong>原生整合 Telegram / Discord / Slack / WhatsApp / Cron 排程，工具可運行於加固 Docker、SSH、Modal/Daytona 休眠沙盒或 HPC Singularity。",
        "<strong>部署鐵律：</strong>屬於依賴本機 <code>~/.hermes</code> 的<strong>有狀態、單寫者優先</strong>運行時，嚴禁多實例共用同一資料目錄。"
      ]
    },
    n8n: {
      tag: "Fair-Code (Sustainable Use License) · 4,104+ 節點生態",
      title: "n8n v2.x：視覺化編排與雙向 MCP 企業自動化中樞",
      highlights: [
        "<strong>雙向 MCP 樞紐：</strong>向內透過 <code>MCP Client Tool</code> 精準裁剪外部工具；向外透過實例級 MCP 或 <code>MCP Server Trigger</code> 將公司內部逾 400 種 ERP/CRM 固定流程一鍵封裝為受控 MCP 伺服器。",
        "<strong>高吞吐 Queue Mode：</strong>Main 與 Webhook 驗證 HMAC-SHA256 後迅速回傳 202 寫入 Redis，由多組 Worker 容器執行耗時 LangChain 迴圈並以 PostgreSQL 持久化。注意多副本須將 <code>/mcp*</code> 固定路由至單一 Webhook 副本。",
        "<strong>授權紅線：</strong>內部自動化與對外自營 AI 客服免費合法；<strong>嚴禁未經商業授權轉售軟體，或打造代存終端客戶第三方帳號憑證的多租戶自動化 SaaS</strong>。"
      ]
    }
  };

  const platPanel = document.getElementById("platform-panel");
  const platBtns = Array.from(document.querySelectorAll(".plat-btn"));
  if (platPanel && platBtns.length) {
    const setPlatform = (key) => {
      const d = platformData[key];
      platPanel.innerHTML = `
        <span class="inline-tag">${d.tag}</span>
        <div class="info-tile__title" style="font-size:1.02rem;">${d.title}</div>
        <ul class="highlight-list">
          ${d.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      `;
      platBtns.forEach((b) => {
        const active = b.dataset.platform === key;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
    };
    platBtns.forEach((b) => b.addEventListener("click", () => setPlatform(b.dataset.platform)));
    setPlatform("opencode");
  }

  const wizardData = {
    dev: {
      rec: "推薦組合：OpenCode v2 + 本地 Ollama / 多模型 BYOM + AGENTS.md / SKILL.md",
      note: "適合重視開源可控、TypeScript 鉤子客製與統一伺服器 API 的工程團隊。落地避坑：請務必收緊 V2 預設外部目錄權限並於容器內執行高風險任務。"
    },
    webdev: {
      rec: "推薦組合：Google Antigravity 2.0 + Git Worktrees + 瀏覽器網址白名單",
      note: "適合重度全端與前端團隊，善用視覺化 Artifacts 計畫審閱與 Chrome 閉環錄影驗收。落地避坑：重度平行任務請評估 AI Ultra 配額，機密專案務必選用企業版 VPC 方案。"
    },
    ops: {
      rec: "推薦組合：Hermes Agent + 加固 Docker / Modal 休眠沙盒 + Telegram/Slack 閘道",
      note: "適合建立 24/7 待命、具跨月記憶並能自動將排障經驗淬鍊成 SKILL.md 的常駐助理。落地避坑：嚴守單寫者資料目錄隔離規範，不可多實例同時寫入同一 ~/.hermes。"
    },
    enterprise: {
      rec: "推薦組合：自架 n8n (Queue Mode: Main + Redis + Workers + Postgres) + MCP Server Trigger",
      note: "遵循「MCP 先行、確定性流程為底」，將內部 ERP/CRM 安全封裝為細粒度工具供上游代理調用。落地避坑：多 Webhook 副本務必將 /mcp* 固定路由至單一副本。"
    },
    saas: {
      rec: "推薦組合：LangGraph / Vercel AI SDK + Temporal / Durable Objects + E2B microVM + AG-UI + OTel GenAI",
      note: "超出 n8n 授權範圍（須代管終端客戶憑證）或需深度客製多代理商業產品的終極全碼架構。落地避坑：強制部署 API 預算熔斷器、AgBOM 供應鏈驗證與後端獨立授權檢查。"
    }
  };

  const wizResult = document.getElementById("wizard-result");
  const wizBtns = Array.from(document.querySelectorAll(".wiz-btn"));
  if (wizResult && wizBtns.length) {
    const setWizard = (key) => {
      const d = wizardData[key];
      wizResult.innerHTML = `<strong>${d.rec}</strong><span class="wizard-result__note">${d.note}</span>`;
      wizBtns.forEach((b) => {
        const active = b.dataset.wiz === key;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
    };
    wizBtns.forEach((b) => b.addEventListener("click", () => setWizard(b.dataset.wiz)));
    setWizard("dev");
  }

  // 7. Glossary Modal
  const glossaryItems = [
    ["A2A", "Agent2Agent Protocol", "代理對代理協定"],
    ["A2UI", "Agent-to-UI", "代理對使用者介面宣告式規格"],
    ["AAIF", "Agentic AI Foundation", "代理式人工智慧基金會（Linux 基金會旗下）"],
    ["ACP", "Agent Client Protocol", "代理用戶端協定（編輯器對編碼代理標準）"],
    ["AG-UI", "Agent-User Interaction Protocol", "代理與使用者互動協定"],
    ["AgBOM", "Agent Bill of Materials", "代理物料清單"],
    ["ASI", "Agentic Security Issue", "代理式安全議題（OWASP 十大風險前綴）"],
    ["BYOM", "Bring Your Own Model", "自帶模型模式"],
    ["CFG", "Context-Free Grammar", "上下文無關文法"],
    ["CIMD", "Client ID Metadata Documents", "用戶端識別碼中繼資料文件"],
    ["DPAPI", "Data Protection API", "Windows 資料保護應用程式介面"],
    ["E2B", "English to Bytes", "開源 AI 代理微虛擬機雲端沙盒平台"],
    ["FSM", "Finite State Machine", "有限狀態機"],
    ["FTS5", "Full-Text Search Version 5", "SQLite 第五代全文檢索擴充模組"],
    ["GBNF", "GGML Backus-Naur Form", "GGML 擴充巴科斯範式文法"],
    ["HITL", "Human-in-the-Loop", "人工介入迴圈（人機協作審批機制）"],
    ["JSON-RPC", "JSON Remote Procedure Call", "基於 JSON 之遠端程序呼叫協定"],
    ["KV Cache", "Key-Value Cache", "鍵值快取（Transformer 注意力快取）"],
    ["LSP", "Language Server Protocol", "語言伺服器協定"],
    ["MCP", "Model Context Protocol", "模型上下文協定"],
    ["microVM", "Micro Virtual Machine", "微型虛擬機"],
    ["MRTR", "Multi Round-Trip Requests", "多往返請求模式（MCP 2026 無狀態機制）"],
    ["OAuth", "Open Authorization", "開放授權標準協定"],
    ["OTel", "OpenTelemetry", "開放遙測可觀測性標準框架"],
    ["OWASP", "Open Worldwide Application Security Project", "開放網頁應用安全計畫"],
    ["PKCE", "Proof Key for Code Exchange", "代碼交換金鑰證明（OAuth 防攔截）"],
    ["RCE", "Remote Code Execution", "遠端程式碼執行漏洞"],
    ["ReAct", "Reasoning and Acting", "推論與行動交錯代理框架"],
    ["SBOM", "Software Bill of Materials", "軟體物料清單"],
    ["SSE", "Server-Sent Events", "伺服器推送事件串流協定"],
    ["stdio", "Standard Input / Output", "標準輸入與輸出（本機行程間管道）"],
    ["TCC", "Transparency, Consent, and Control", "macOS 透明性、同意與控制隱私架構"],
    ["TPOT", "Time Per Output Token", "每輸出詞元生成時間"],
    ["TTFT", "Time to First Token", "首詞元回應時間"],
    ["TUI", "Terminal User Interface", "終端機使用者介面"]
  ];

  const glossaryModal = document.getElementById("glossary-modal");
  const openGlossaryBtn = document.getElementById("open-glossary-btn");
  const closeGlossaryBtn = document.getElementById("close-glossary-btn");
  const glossarySearch = document.getElementById("glossary-search");
  const glossaryList = document.getElementById("glossary-list");

  if (glossaryModal && openGlossaryBtn && glossaryList) {
    const renderGlossary = (filter = "") => {
      const q = filter.trim().toLowerCase();
      const filtered = glossaryItems.filter(
        ([abbr, en, zh]) =>
          abbr.toLowerCase().includes(q) ||
          en.toLowerCase().includes(q) ||
          zh.toLowerCase().includes(q)
      );
      if (!filtered.length) {
        glossaryList.innerHTML = `<p style="text-align:center;color:var(--ink-muted);padding:1.5rem 0;">找不到符合「${filter}」的專有名詞</p>`;
        return;
      }
      glossaryList.innerHTML = filtered
        .map(
          ([abbr, en, zh]) => `
          <div class="glossary-row">
            <div>
              <span class="glossary-row__abbr">${abbr}</span>
              <span class="glossary-row__en">${en}</span>
            </div>
            <div class="glossary-row__zh">${zh}</div>
          </div>`
        )
        .join("");
    };

    const closeGlossary = () => {
      glossaryModal.hidden = true;
      openGlossaryBtn.focus();
    };

    openGlossaryBtn.addEventListener("click", () => {
      glossaryModal.hidden = false;
      renderGlossary(glossarySearch ? glossarySearch.value : "");
      if (glossarySearch) glossarySearch.focus();
    });

    if (closeGlossaryBtn) closeGlossaryBtn.addEventListener("click", closeGlossary);
    glossaryModal.addEventListener("click", (e) => {
      if (e.target === glossaryModal) closeGlossary();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !glossaryModal.hidden) closeGlossary();
    });
    if (glossarySearch) {
      glossarySearch.addEventListener("input", (e) => renderGlossary(e.target.value));
    }
  }
})();
