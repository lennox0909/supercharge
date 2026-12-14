(function () {
  "use strict";

  const root = document.getElementById("ip-compliance-root");
  if (!root) return;

  function wrapLabel(str, maxLen = 14) {
    if (str.length <= maxLen) return str;
    const lines = [];
    let current = "";
    for (let i = 0; i < str.length; i += 1) {
      current += str[i];
      if (current.length >= maxLen) {
        lines.push(current);
        current = "";
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  const commonTooltipConfig = {
    callbacks: {
      title: (context) => {
        const label = context[0].label;
        return Array.isArray(label) ? label.join("") : label;
      }
    }
  };

  /* 1. Paradigm Chart (Chart.js) */
  let paradigmChartInstance = null;

  function initParadigmChart(mode) {
    const canvas = document.getElementById("paradigmChart");
    const noteEl = document.getElementById("paradigmChartNote");
    if (!canvas || typeof Chart === "undefined") return;

    const ctx = canvas.getContext("2d");
    if (paradigmChartInstance) paradigmChartInstance.destroy();

    if (mode === "re") {
      paradigmChartInstance = new Chart(ctx, {
        type: "bar",
        data: {
          labels: [
            wrapLabel("傳統人類逆向專家耗時 (分鐘)"),
            wrapLabel("GPT-5.5 代理逆向耗時 (分鐘)"),
            wrapLabel("傳統團隊工程人力成本 (百美元)"),
            wrapLabel("GPT-5.5 推論運算成本 (百美元)")
          ],
          datasets: [
            {
              label: "資源消耗指標",
              data: [720, 10, 36, 0.0173],
              backgroundColor: ["#43506B", "#B45309", "#162447", "#14533C"],
              borderRadius: 6,
              maxBarThickness: 56
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              ...commonTooltipConfig,
              callbacks: {
                ...commonTooltipConfig.callbacks,
                label: (c) => {
                  const idx = c.dataIndex;
                  if (idx === 0) return "720 分鐘 (約 12 小時)";
                  if (idx === 1) return "10 分鐘 (壓縮 72 倍)";
                  if (idx === 2) return "約 3,600 美元 (資深工程師工時)";
                  return "1.73 美元 (UK AISI 2026/04 實測)";
                }
              }
            }
          },
          scales: {
            y: { beginAtZero: true, grid: { color: "#EEF1F6" }, ticks: { font: { size: 11 } } },
            x: { grid: { display: false }, ticks: { font: { size: 11 } } }
          }
        }
      });
      if (noteEl) {
        noteEl.innerHTML =
          "<strong>數據解讀：</strong>英國人工智慧安全研究院（UK AISI）2026 年 4 月測試顯示，GPT-5.5 僅花費約 10 分鐘與 1.73 美元即完成人類專家需 12 小時（720 分鐘）之逆向工程挑戰，時間壓縮達 72 倍。";
      }
    } else {
      paradigmChartInstance = new Chart(ctx, {
        type: "bar",
        data: {
          labels: [
            wrapLabel("業界軟體架構健康基準線"),
            wrapLabel("ArtCraft 架構最高評分"),
            wrapLabel("ArtCraft 可維護性上限"),
            wrapLabel("PhotoCraft 模組化評分")
          ],
          datasets: [
            {
              label: "SIG 品質星等評分 (滿分 5.0)",
              data: [3.0, 2.5, 1.9, 0.7],
              backgroundColor: ["#14533C", "#162447", "#B45309", "#B91C1C"],
              borderRadius: 6,
              maxBarThickness: 56
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              ...commonTooltipConfig,
              callbacks: {
                ...commonTooltipConfig.callbacks,
                label: (c) => `SIG 品質評分：${c.parsed.y} 顆星 (滿分 5.0)`
              }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 5,
              grid: { color: "#EEF1F6" },
              ticks: { font: { size: 11 } }
            },
            x: { grid: { display: false }, ticks: { font: { size: 11 } } }
          }
        }
      });
      if (noteEl) {
        noteEl.innerHTML =
          "<strong>數據解讀：</strong>Software Improvement Group（SIG）掃描 ArtCraft 旗下 7 款仿製應用逾 120 萬行程式碼，可維護性全數低於 2 顆星，PhotoCraft 模組化更僅 0.7 星，充滿 AI「重命名變數之近似重複」技術債。";
      }
    }
  }

  const chartBtns = Array.from(document.querySelectorAll("[data-chart-mode]"));
  chartBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.chartMode;
      chartBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      initParadigmChart(mode);
    });
  });

  /* 2. Global & Local Case Explorer */
  const casesData = [
    {
      id: "artcraft",
      category: "ai-oss",
      region: "美國 / 跨國開源",
      year: "2026.09–11",
      title: "ArtCraft 重製 Adobe/Office 套件案",
      tag: "AI 乾淨室邊界 × 契約與商業外觀",
      summary:
        "前 Storyteller.ai 執行長以 Claude Opus 5.5 迅速以 Rust 重寫 Photoshop 等 17 款商業軟體並開源（累積約 7.5 萬星）。",
      facts:
        "主張僅依公開檔案規格（PSD/OOXML）與觀察行為實作，未反編譯或使用外洩碼。截至 2026 年底 Adobe 尚未提告，但社群實測 30 項濾鏡僅 5 項一致，且 SIG 掃描顯示架構評分極低。",
      legalAnalysis: [
        "<strong>著作權未必敗訴，但舉證薄弱：</strong>依 Sega、Google v. Oracle 先例功能不受保護，但單一開發者操作訓練自公開語料的 AI，傳統雙團隊隔離舉證大幅削弱。",
        "<strong>三大隱形破口：</strong>(1) Adobe ToS 第 17 條禁止監控輸入輸出重建軟體，美國 Bowers 先例肯認契約凌駕合理使用（歐盟則宣告無效）；(2) PhotoCraft 介面神似恐涉 Trade Dress 混淆；(3) 成熟後易遭工作流程專利狙擊。"
      ],
      takeaway:
        "企業切勿將早期 AI 重製開源工具寫入對外交付產品，否則對客戶負違約與侵權賠償的是企業自身。"
    },
    {
      id: "gta6",
      category: "game-dmca",
      region: "美國 / 全球平台",
      year: "2026.11",
      title: "GTA 6「Leonida」PC 移植下架案",
      tag: "外洩資產紅線 × DMCA 鐵腕執法",
      summary:
        "駭客外洩 GTA 6 Xbox 執行檔後，社群發起 Leonida 非官方 PC 移植專案，採「自備檔案（BYOF）」仍遭全數封殺。",
      facts:
        "專案儲存庫不附帶遊戲資產，要求用戶自行匯入檔案以規避盜版責任。Take-Two 隨即發出 DMCA 通知，GitHub 連同主庫與 3,007 個分支庫（forks）一併下架，Discord 亦遭關閉；同期並出現 36 個冒名木馬網域。",
      legalAnalysis: [
        "<strong>BYOF 擋不住蓄意誤導認定：</strong>Take-Two 直指 GTA 6 尚未發行 PC 版，用戶所能匯入的必然是未授權外洩檔，且專案重製受保護表達構成未授權衍生著作。",
        "<strong>訴訟消耗戰威力：</strong>回顧 2021–2023 年 Take-Two 控告 re3/reVC 逆向專案，即便開發者提 DMCA 反通知，仍歷經 19 個月高昂訴訟才和解撤訴。"
      ],
      takeaway:
        "任何建立於外洩執行檔或未授權破解素材的 AI 移植專案，在大廠 DMCA 與訴訟壓力下幾乎無存活空間。"
    },
    {
      id: "chardet",
      category: "ai-oss",
      region: "跨國開源社群",
      year: "2026.03",
      title: "chardet 7.0 AI「洗授權」爭議",
      tag: "著佐權污染悖論 × 來源清白",
      summary:
        "月下載 1.3 億次的 Python 套件原採 LGPL 2.1，維護者以 Claude Code 重寫 7.0 版並單方面改掛寬鬆 MIT 授權。",
      facts:
        "維護者開啟空白儲存庫並下令 Claude 不得參考 LGPL 碼，JPlag 檢測相似度平均僅 0.04%。但原作者帳號發 Issue 抗議，指出長期維護者深度熟悉舊碼，非真正乾淨室。",
      legalAnalysis: [
        "<strong>來源污染悖論：</strong>原本 LGPL 2.1 只要動態連結即可合法商用；改掛爭議 MIT 7.0 後，一旦法院認定屬衍生著作即構成違約，且純 AI 重寫碼恐無著作權。",
        "<strong>相似度低不等於乾淨室：</strong>企業法務反將新版視為「放射性資產」並建議退回舊版。"
      ],
      takeaway:
        "嚴禁以 AI 重寫 GPL/LGPL/AGPL 套件來解除開源授權限制，此舉只會製造更嚴重的合規未爆彈。"
    },
    {
      id: "tw-ui-case",
      category: "taiwan",
      region: "台灣智商法院",
      year: "112 民著上 14",
      title: "半導體設備「觸控面板 UI」外包連坐案",
      tag: "UI 電腦程式著作 × 定作人選任過失",
      summary:
        "設備商將驅動程式與觸控 UI 全權委外給離職日籍工程師，雖有免責報價單仍被判連坐賠償新台幣 692.7 萬元。",
      facts:
        "被告抗辯僅經營硬體裝機，且報價單載明「任何軟體損害概不負責」。法院認定觸控圖控介面具創意巧思受著作權保護，且被告明知業界傳聞卻未盡查證義務。",
      legalAnalysis: [
        "<strong>UI 受電腦程式著作保護：</strong>非通用程式或單純受限於軟硬體規格之觸控操作畫面，只要展現設計者創意即受保護。",
        "<strong>民法第 189 條連坐責任：</strong>現代企業負有更高智財主動查證義務，免責聲明無法阻卻對第三人之侵權賠償。"
      ],
      takeaway:
        "委託外部團隊或自由接案者以 Vibe Coding 交件時，企業必須建立實質查核與權源驗證程序。"
    },
    {
      id: "lawsnote",
      category: "taiwan",
      region: "台灣智商法院",
      year: "2026.12.03",
      title: "Lawsnote 七法 v. 法源資訊爬蟲二審案",
      tag: "爬蟲刑民分界 × 公平交易法第 25 條",
      summary:
        "七法爬取法源 9.8 萬筆法規沿革，一審原重判徒刑 4 年與賠償 1.05 億元，二審逆轉改判無罪但保留民事不公平競爭空間。",
      facts:
        "智商法院 114 年度刑智上訴字第 25 號認定法規沿革受限客觀異動缺編輯著作創作性，且未致伺服器異常或資料遭刪改，不符刑法第 359 條「致生損害」要件。",
      legalAnalysis: [
        "<strong>無罪不等於民事合法：</strong>判決明確指出，七法藉爬蟲節省成本與法源直接競爭，是否違反《公平交易法》第 25 條榨取他人努力，得另循民事救濟。",
        "<strong>對照 591 與科研市集案：</strong>台灣法院多次認定未經轉化即爬取或抄襲網站架構直接競爭，構成公平法第 25 條侵權。"
      ],
      takeaway:
        "AI Agent 蒐集外部資料時，即便未觸犯刑法妨害電腦使用罪，仍可能面臨高額民事不公平競爭求償。"
    },
    {
      id: "gema-getty",
      category: "training",
      region: "德國 vs. 英國",
      year: "2025.11–2026.07",
      title: "GEMA v. OpenAI/Suno 與 Getty v. Stability AI",
      tag: "模型權重「記憶化」跨國司法大分裂",
      summary:
        "針對大模型參數權重是否構成侵權重製，德國慕尼黑法院與英國高等/上訴法院作出完全相反的指標裁決。",
      facts:
        "德國法院在 GEMA v. OpenAI (2025/11) 與 Suno (2026/07) 認定簡單提示即輸出高度相符歌詞旋律，證明權重「記憶化」構成著作權重製；英國法院在 Getty 案則認定權重僅為統計數學參數，不屬侵權複製物（僅判浮水印商標侵權）。",
      legalAnalysis: [
        "<strong>歐盟 AI 法第 53 條非免責港：</strong>德國法院強調責任在 AI 營運商而非使用者，且遵守透明義務不免除著作權授權。",
        "<strong>美國折衷路徑：</strong>Anthropic 與 Meta 案傾向認定合法取得書籍訓練具轉化性，但 Anthropic 因使用盜版影子圖書館達成 15 億美元天價和解。"
      ],
      takeaway:
        "跨境營運必須因應不同法域對「模型輸出重現」的嚴格程度，強制開啟輸出比對過濾器。"
    },
    {
      id: "doe-github",
      category: "training",
      region: "美國第九巡迴法院",
      year: "2026.09.16",
      title: "Doe 1 v. GitHub Copilot 授權標頭案",
      tag: "DMCA §1202(b) × 輸出重現風險",
      summary:
        "第九巡迴上訴法院公開判決維持駁回原告依 DMCA 第 1202(b) 條主張「移除著作權管理資訊（CMI）」之請求。",
      facts:
        "原告主張 Copilot 學習公開開源碼後輸出建議程式碼卻未附帶原授權聲明。法院認為 AI 生成新程式碼輸出時未附帶標頭，不同於從原複製物中移除 CMI。",
      legalAnalysis: [
        "<strong>免責不代表輸出可照抄：</strong>該裁定僅限縮 DMCA 1202(b) 適用；若模型原封不動輸出長段受保護開源碼，仍可能構成傳統著作權與授權違約侵權。",
        "<strong>對照 Disney v. Midjourney：</strong>好萊塢片廠控告 Midjourney 輸出重現知名視覺角色案持續進行，警示前端 UI 視覺元素切勿觸碰受保護 IP。"
      ],
      takeaway:
        "企業仍必須在編碼代理工具中強制開啟「公開程式碼比對過濾器（Code Referencing Filter）」。"
    },
    {
      id: "perplexity-jp",
      category: "game-dmca",
      region: "日本東京地院",
      year: "2025.08",
      title: "日本三大報系訴 Perplexity AI 檢索生成案",
      tag: "RAG 即時爬取 × 市場替代紅線",
      summary:
        "讀賣、日經與朝日新聞接連控告 Perplexity AI，劃出日本著作權法第 30 條之 4 資訊分析例外之界線。",
      facts:
        "三大報系指出 Perplexity 未經授權即時爬取付費與新聞報導內容，並直接生成高度濃縮摘要提供用戶閱讀，導致讀者無須點擊原新聞網站。",
      legalAnalysis: [
        "<strong>非享受目的之界線：</strong>日本著作權法第 30-4 條雖允許 AI 訓練分析，但設下「不得不正當損害著作權人利益」但書，直接替代原作市場即越線。",
        "<strong>平台執法共同趨勢：</strong>如同遊戲大廠對非官方移植專案零容忍，內容平台對未經授權之 RAG 爬取亦採取全面訴訟阻擊。"
      ],
      takeaway:
        "設計具即時聯網檢索（RAG）功能之 AI Agent 時，應取得資料授權並提供原文導流，避免直接摘要替代原服務。"
    }
  ];

  let currentFilter = "all";
  let selectedCaseId = "artcraft";

  function renderCaseDetail(c) {
    const panel = document.getElementById("caseDetailPanel");
    if (!panel || !c) return;
    panel.innerHTML = `
      <div class="ip-detail-badge">
        <span>${c.region}</span>
        <span>/</span>
        <span class="tabular">${c.year}</span>
      </div>
      <h3 class="ip-detail-title">${c.title}</h3>
      <div class="ip-detail-tag">${c.tag}</div>
      <div class="ip-detail-block">
        <strong>案件事實與技術脈絡</strong>
        <p style="margin:0.35rem 0 0;">${c.facts}</p>
      </div>
      <div>
        <strong style="font-size:0.86rem;color:var(--ink);">核心法理與爭點拆解</strong>
        <ul class="ip-detail-list">
          ${c.legalAnalysis.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="ip-detail-takeaway">
        <div class="ip-detail-takeaway__label">給開發與法務團隊的實務啟示</div>
        <div>${c.takeaway}</div>
      </div>
    `;
  }

  function renderCases() {
    const grid = document.getElementById("caseGrid");
    if (!grid) return;
    const filtered =
      currentFilter === "all"
        ? casesData
        : casesData.filter((c) => c.category === currentFilter);

    grid.innerHTML = filtered
      .map((c) => {
        const isSelected = c.id === selectedCaseId;
        return `
          <button type="button" class="ip-case-card${isSelected ? " is-selected" : ""}" data-case-id="${c.id}" aria-pressed="${isSelected}">
            <div>
              <div class="ip-case-card__meta">
                <span class="ip-case-card__region">${c.region}</span>
                <span class="ip-case-card__year tabular">${c.year}</span>
              </div>
              <h3 class="ip-case-card__title">${c.title}</h3>
              <p class="ip-case-card__summary">${c.summary}</p>
            </div>
            <div class="ip-case-card__foot">
              <span>${c.tag}</span>
              <span>檢視詳情</span>
            </div>
          </button>`;
      })
      .join("");

    grid.querySelectorAll("[data-case-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedCaseId = btn.dataset.caseId;
        renderCases();
      });
    });

    const activeCase = casesData.find((c) => c.id === selectedCaseId) || filtered[0];
    renderCaseDetail(activeCase);
  }

  const caseFilters = document.getElementById("caseFilters");
  if (caseFilters) {
    caseFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      caseFilters.querySelectorAll("[data-filter]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      currentFilter = btn.dataset.filter;
      const filtered =
        currentFilter === "all"
          ? casesData
          : casesData.filter((c) => c.category === currentFilter);
      if (filtered.length > 0 && !filtered.some((c) => c.id === selectedCaseId)) {
        selectedCaseId = filtered[0].id;
      }
      renderCases();
    });
  }

  /* 3. 5-Jurisdiction Legal Comparator */
  const jurisdictionData = {
    tw: [
      {
        title: "1. 著作權與人類創作門檻",
        badge: "TIPO 函釋與 2026 指引",
        desc: "僅自然人具著作人適格。「以 AI 為輔助且有人類實質創意投入」方受保護；單純下指令由 AI 獨立產出不受保護。原創觸控 UI 與商業字型檔均受嚴格保護。"
      },
      {
        title: "2. GUI 設計專利重大變革",
        badge: "2026.10 行政院通過修法",
        desc: "專利法第 121、124 條將電腦圖像與 GUI 直接擬制為「物品」，解除必須附屬於實體螢幕之限制，AR/VR 虛擬介面可單獨申請，並增訂近似設計合案與 12 個月優惠期。"
      },
      {
        title: "3. 逆向工程與防盜拷措施",
        badge: "著作權法第 80-2 條",
        desc: "破解防盜拷措施並提供工具具一年以下刑責。還原工程例外限「合法授權用戶」為「達成軟體相容性」之必要範圍，複製競品功能完全不適用。"
      },
      {
        title: "4. 服務條款與爬蟲規範",
        badge: "刑法第 359 條 × 公平法 25",
        desc: "爬蟲擷取公開資訊若未致系統損害雖未必成立刑責（如 2026 七法二審案），但未經轉化即榨取他人投資成果直接競爭，仍構成《公平交易法》第 25 條民事侵權。"
      },
      {
        title: "5. AI 基本法立法進度",
        badge: "2025.12.23 三讀通過",
        desc: "確立七大原則，第 13 條明定應維護智慧財產權，第 18 條給予施行後二年緩衝期（約至 2028 年 1 月前）完成作用法調適。"
      },
      {
        title: "6. 公部門與涉外原則",
        badge: "涉外民事法律適用法第 42 條",
        desc: "智財權依保護地法（屬地主義）。公部門標案適用工程會契約範本第 16 條無條件智財擔保，並嚴禁使用陸製資通訊與 DeepSeek。"
      }
    ],
    us: [
      {
        title: "1. 著作權與人類作者紅線",
        badge: "USCO 2025 報告 × 最高法院",
        desc: "USCO 認定現有技術下單靠反覆修改提示詞不足取得作者地位；美國聯邦最高法院於 2026 年 3 月駁回 Thaler 案上訴，穩固人類作者要件。"
      },
      {
        title: "2. 設計專利與商業外觀",
        badge: "Design Patent & Trade Dress",
        desc: "GUI 設計專利不問是否接觸或獨立創作，外觀近似即侵權；若產品整體視覺介面（如 PhotoCraft）致消費者混淆來源，亦構成 Trade Dress 侵權。"
      },
      {
        title: "3. 逆向工程契約優先效力",
        badge: "Bowers v. Baystate 先例",
        desc: "雖 Sega 與 Google v. Oracle 容許為相容性進行功能分析，但聯邦上訴法院肯認 ToS/EULA 中的「禁止逆向條款」具強制力、可凌駕合理使用。"
      },
      {
        title: "4. 公開爬蟲與契約違約分化",
        badge: "hiQ / Bright Data / Reddit 案",
        desc: "登出狀態爬取公開網頁原則不觸犯 CFAA，但登入帳號同意條款、使用假帳號或繞過 CAPTCHA 仍會引爆州法違約與不公平競爭訴訟（如 Reddit 訴 Anthropic）。"
      },
      {
        title: "5. 模型訓練合理使用分水嶺",
        badge: "Anthropic 15 億美元和解",
        desc: "合法取得書籍訓練傾向構成轉化性合理使用（Bartz / Kadrey），但使用盜版書庫或直接市場替代（Ross 案）則遭重罰。"
      },
      {
        title: "6. 聯邦 AI 採購強制規範",
        badge: "OMB M-25-21 & M-25-22",
        desc: "聯邦機構採購合約必須「永久禁止」供應商將政府非公開輸入與輸出用於訓練外部商業模型，並要求揭露 AI 用例清冊。"
      }
    ],
    eu: [
      {
        title: "1. 著作權與 TDM 退出機制",
        badge: "歐盟數位單一市場指令 Art. 4",
        desc: "允許文本與資料探勘（TDM），但權利人得以機器可讀方式明示保留（Opt-out）。德國慕尼黑法院在 GEMA 案認定模型「記憶化」輸出構成重製侵權。"
      },
      {
        title: "2. 新設計法規納入「動畫」",
        badge: "Reg. (EU) 2024/2822",
        desc: "2026 年 7 月 1 日全面施行，正式將設計保護擴張至 GUI、圖形符號以及「動態（movement）、過場效果（transitions）與任何類型動畫」。"
      },
      {
        title: "3. 逆向觀察權不可由契約排除",
        badge: "電腦程式指令 2009/24/EC",
        desc: "第 5(3) 與第 8 條保障合法用戶觀察、研究與測試程式運作原理之權利，並宣告任何禁止此類行為之契約條款無效（與美國立場相反）。"
      },
      {
        title: "4. 資料庫權與公開網站條款",
        badge: "Ryanair v. PR Aviation & GDPR",
        desc: "不受著作權或資料庫權保護之公開網站，歐盟法院肯認得以契約條款禁止爬蟲；且公開個資仍受 GDPR 嚴格拘束。"
      },
      {
        title: "5. EU AI Act 強大域外效力",
        badge: "2025.08.02 GPAI 規則適用",
        desc: "第 2 條明定只要 AI 輸出在歐盟境內被使用即適用。第 53 條要求公開訓練資料摘要與著作權政策；第 50 條強制合成內容具機器可讀標示。"
      },
      {
        title: "6. 公部門採購示範條款",
        badge: "MCC-AI-High-Risk / Light",
        desc: "歐盟執委會發布公共採購示範條款，要求高風險與一般 AI 系統供應商接受資料隔離與稽核權。"
      }
    ],
    jp: [
      {
        title: "1. 著作權與人類創作判斷",
        badge: "文化廳《AI 與著作權通用理解》",
        desc: "採「創作意圖」與「創作寄與」綜合判斷，單純輸入簡短提示詞無著作權；需透過反覆調整參數與人工編修展現個性方受保護。"
      },
      {
        title: "2. 意匠法 GUI 圖像保護",
        badge: "日本意匠法修正擴張",
        desc: "已放寬保護記錄於雲端伺服器或投影顯示之操作圖像與圖示，即便無實體裝置載體亦可單獨取得意匠權。"
      },
      {
        title: "3. 柔軟的資訊分析例外條款",
        badge: "著作權法第 30 條之 4",
        desc: "允許以「非享受著作表現」為目的（如 AI 機器學習）利用著作，但設下「不得不正當損害著作權人利益」之但書紅線。"
      },
      {
        title: "4. 檢索生成（RAG）侵權紅線",
        badge: "2025.08 三大報系訴 Perplexity",
        desc: "讀賣、日經與朝日新聞接連控告 Perplexity AI，指出即時爬取付費與新聞報導並輸出摘要已直接替代原作市場，超出第 30-4 條容許範圍。"
      },
      {
        title: "5. 不正競爭防止法保護",
        badge: "商品形態模仿與營業秘密",
        desc: "對於未達著作權門檻但具顯著識別性之介面外觀或大規模資料掠奪，可依不正競爭防止法請求禁制令與損害賠償。"
      },
      {
        title: "6. 企業 AI 治理指引",
        badge: "總務省與經產省 AI 事業者指引",
        desc: "強調全生命週期風險評估、明確區分模型開發者與業務應用者之責任分擔，並重視訓練與輸出端侵權過濾。"
      }
    ],
    cn: [
      {
        title: "1. AI 生成物獨創性趨嚴",
        badge: "2026 上海與長沙法院新判例",
        desc: "早年北京互聯網法院 Li v. Liu 案曾肯認多輪提示詞受保護；但 2026 年上海與長沙開福法院建立「生成前構思、生成控制、生成後編輯」三階段嚴格審查，駁回單純指令或微調案件。"
      },
      {
        title: "2. 局部外觀設計專利保護",
        badge: "專利法第 2 條 GUI 局部設計",
        desc: "允許針對電子產品顯示裝置之局部圖形使用者介面申請外觀設計專利，成為互聯網大廠防禦介面抄襲的常用武器。"
      },
      {
        title: "3. 反不正當競爭法強力執法",
        badge: "數據權益與「搭便車」禁令",
        desc: "法院廣泛運用反不正當競爭法第 2 條與網絡專條，嚴懲繞過反爬蟲技術措施抓取平台數據或「換皮」抄襲產品結構之行為。"
      },
      {
        title: "4. 生成式 AI 服務管理暫行辦法",
        badge: "網信辦等七部門聯合規管",
        desc: "要求具輿論屬性或社會動員能力之服務履行算法備案，並明確要求使用具有合法來源的訓練數據，不得侵害他人智慧財產權。"
      },
      {
        title: "5. 強制顯式與隱式內容標識",
        badge: "AI 生成合成內容標識規範",
        desc: "強制要求對 AI 生成圖像、音視頻與虛擬場景添加顯著提示標識及不可篡改之檔案中繼資料（Metadata）隱式浮水印。"
      },
      {
        title: "6. 台灣公部門採購限制",
        badge: "跨境供應鏈特別注意",
        desc: "台灣工程會 2025 年 5 月特別聲明嚴禁政府標案使用大陸廠牌資通訊軟硬體與 DeepSeek 等生成式 AI，承包商須嚴格隔離開發環境。"
      }
    ]
  };

  function renderJurisdiction(jur) {
    const container = document.getElementById("jurisdictionContent");
    if (!container) return;
    const items = jurisdictionData[jur] || jurisdictionData.tw;
    container.innerHTML = items
      .map(
        (item) => `
        <article class="ip-jur-card">
          <span class="ip-jur-card__badge">${item.badge}</span>
          <h4 class="ip-jur-card__title">${item.title}</h4>
          <p class="ip-jur-card__desc">${item.desc}</p>
        </article>`
      )
      .join("");
  }

  const jurTabs = document.getElementById("jurisdictionTabs");
  if (jurTabs) {
    jurTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-jur]");
      if (!btn) return;
      jurTabs.querySelectorAll("[data-jur]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderJurisdiction(btn.dataset.jur);
    });
  }

  /* 4. Stakeholder Roles & Indemnity Chart */
  const roleData = {
    gov: {
      title: "政府機關視角：主權可控、零風險轉嫁與供應鏈透明",
      subtitle: "身兼監理者、內部使用者與資訊系統採購方三重角色",
      points: [
        {
          label: "內部使用三不原則",
          text: "依行政院指引與數發部 2026 手冊：不可完全信任 AI 產出、嚴禁於機密文書使用、嚴禁上傳應保密與個資，且輔助業務須適當揭露。"
        },
        {
          label: "採購契約無條件智財擔保",
          text: "依工程會《資訊服務採購契約範本》第 16 條，得標廠商須擔保第三人不得向機關主張權利，若廠商偷用 Vibe Coding 抄襲 UI 須負全額賠償與解約責任。"
        },
        {
          label: "禁陸製資通訊與 DeepSeek",
          text: "工程會 2025 年 5 月特別聲明嚴禁履約過程使用大陸廠牌資通訊產品及 DeepSeek 製作履約成果；投標文件若因 AI 雷同將觸發採購法第 50 條調查。"
        },
        {
          label: "國際 AIBOM 驗收標準",
          text: "美國 OMB M-25-22 永久禁止廠商拿政府資料訓練商業模型；各國政府正要求交付機器可讀之 AI 物料清單（AIBOM）。"
        }
      ]
    },
    buyer: {
      title: "私人企業視角（技術買方/新創）：防範賠償黑洞與 M&A 折價",
      subtitle: "在極速開發與資產可估值性之間建立內控護欄",
      points: [
        {
          label: "破除「付費企業版就全賠」迷思",
          text: "主流供應商 IP 賠償普遍限於「未經修改的輸出」，且排除個人消費版、Beta 功能與跨平台模型路由，法務必須審閱模型路由與修改條款。"
        },
        {
          label: "M&A 與募資盡職調查（DD）",
          text: "Black Duck 報告顯示 94% 併購交易存在開源授權衝突。2026 年買方必查 AI 生成碼權利鏈結，無人類創作留證之核心資產將遭嚴重估值折價。"
        },
        {
          label: "台灣中小企業「內外分界」策略",
          text: "對內部批次縮圖、對帳表轉換等可回滾作業可試用開源 AI 工具；但凡寫入對外產品或交付客戶之設計稿與系統，絕不冒險採用早期灰色工具。"
        },
        {
          label: "消滅 Shadow AI",
          text: "禁止員工以個人免費帳號開發公司資產，統一採購具零資料留存與程式碼比對過濾器之企業方案。"
        }
      ]
    },
    vendor: {
      title: "軟體原廠視角（SaaS 權利人）：重構逆向門檻崩盤後的新護城河",
      subtitle: "從「二進位難解讀」轉向「雲端核心、設計專利與誘餌舉證」",
      points: [
        {
          label: "核心邏輯雲端化（SaaS）",
          text: "下發至用戶端之程式終究難以阻絕反編譯，將核心演算法、推論引擎與關鍵狀態留存於雲端伺服器是最根本屏障。"
        },
        {
          label: "對抗性防禦與誘餌舉證",
          text: "可導入 BLA（Blind LLM Agents）等混淆結構干擾 AI 逆向代理並推高其 Token 成本；資料平台可效法 Reddit 植入隱形「誘餌貼文」作為爬蟲洗白鐵證。"
        },
        {
          label: "搶占 GUI 設計專利紅利",
          text: "善用台灣 2026 年專利法修法與歐盟 2024/2822 新規，將儀表板布局、圖示家族與特色過場動畫申請設計專利，徹底抵銷對手乾淨室抗辯。"
        },
        {
          label: "建立官方授權計畫與 SLA 生態",
          text: "開放官方資料授權 API 既可創收，亦能在訴訟中補強「市場損害」論據；以企業級合規認證（ISO 42001/SOC 2）拉開與早期重製版差距。"
        }
      ]
    }
  };

  function renderRole(roleKey) {
    const data = roleData[roleKey] || roleData.gov;
    const box = document.getElementById("roleDetailBox");
    if (!box) return;
    box.innerHTML = `
      <div style="margin-bottom:0.85rem;">
        <h3 class="ip-card__title">${data.title}</h3>
        <p class="ip-card__sub">${data.subtitle}</p>
      </div>
      <div class="ip-stack">
        ${data.points
          .map(
            (p) => `
          <div class="ip-role-point">
            <div class="ip-role-point__title">${p.label}</div>
            <p class="ip-role-point__text">${p.text}</p>
          </div>`
          )
          .join("")}
      </div>
    `;
  }

  const roleTabs = document.getElementById("roleTabs");
  if (roleTabs) {
    roleTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-role]");
      if (!btn) return;
      roleTabs.querySelectorAll("[data-role]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderRole(btn.dataset.role);
    });
  }

  function initIndemnityChart() {
    const canvas = document.getElementById("indemnityChart");
    if (!canvas || typeof Chart === "undefined") return;
    new Chart(canvas.getContext("2d"), {
      type: "bar",
      data: {
        labels: [
          wrapLabel("企業版原生模型且未修改輸出"),
          wrapLabel("企業版開啟過濾器但經人工修改"),
          wrapLabel("透過第三方雲端路由呼叫他牌模型"),
          wrapLabel("個人消費版 (Pro/Max) 或 Beta 預覽版")
        ],
        datasets: [
          {
            label: "商業 IP 賠償保障涵蓋度指標 (%)",
            data: [95, 35, 20, 0],
            backgroundColor: ["#14533C", "#B45309", "#162447", "#B91C1C"],
            borderRadius: 6,
            maxBarThickness: 36
          }
        ]
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            ...commonTooltipConfig,
            callbacks: {
              ...commonTooltipConfig.callbacks,
              label: (c) => {
                const notes = [
                  "最高保障：符合條款前提下提供抗辯與賠償（部分設費用上限）",
                  "大幅縮水：OpenAI/Google/Anthropic 普遍排除「客戶修改後」之侵權",
                  "權責斷裂：如 AWS Bedrock 僅賠自家 Nova，託管模型須回歸原商條款",
                  "完全免責：條款明確排除賠償義務，企業須自行承擔全部風險"
                ];
                return `${c.parsed.x}% — ${notes[c.dataIndex]}`;
              }
            }
          }
        },
        scales: {
          x: {
            beginAtZero: true,
            max: 100,
            grid: { color: "#EEF1F6" },
            ticks: { font: { size: 11 }, callback: (v) => `${v}%` }
          },
          y: { grid: { display: false }, ticks: { font: { size: 11 } } }
        }
      }
    });
  }

  /* 5. Interactive 4-Stage SDLC Checklist */
  const checklistStages = [
    {
      stage: "階段一：輸入端淨化（Input Hygiene）",
      accent: "",
      items: [
        { id: "c1", text: "嚴禁向 AI 餵入競品介面截圖、商業設計原檔（Figma/PSD）或外洩/破解執行檔" },
        { id: "c2", text: "提示詞僅描述抽象功能與通用設計原則，排除特定商業品牌、影視角色與在世藝術家風格" },
        { id: "c3", text: "資料蒐集優先採用官方 API，遵守 robots.txt 且絕不繞過 CAPTCHA 或登入限制爬取；嚴禁上傳機密與陸製受禁 AI" }
      ]
    },
    {
      stage: "階段二：開發與隔離紀律（Process Isolation）",
      accent: "ip-stage-card--ochre",
      items: [
        { id: "c4", text: "消滅 Shadow AI，全面配發具不訓練承諾與開啟「公開程式碼比對過濾器」之企業級帳號" },
        { id: "c5", text: "若需相容性重寫，採用「實體環境隔離」與人員角色區隔，而非僅靠提示詞下令不看原碼" },
        { id: "c6", text: "嚴禁以 AI 重寫 GPL/LGPL/AGPL 套件洗授權；系統性留存手繪草圖、提示詞迭代與人工大幅修改 Diff 歷程" }
      ]
    },
    {
      stage: "階段三：產出端與 UI/UX 查核（IP Clearance）",
      accent: "ip-stage-card--green",
      items: [
        { id: "c7", text: "旗艦介面、自製圖示與特色微互動動畫上線前，完成以圖搜圖比對及台、歐、美 GUI 設計專利檢索" },
        { id: "c8", text: "清查前端程式碼引入之外部套件、圖庫與商業字型（特別是中文字型之網頁/App/伺服器商用授權）" },
        { id: "c9", text: "CI/CD 強制納入 SCA 開源授權與架構品質掃描，並針對對外產品產出標準化 SBOM 與 AIBOM" }
      ]
    },
    {
      stage: "階段四：契約防火牆與跨境揭露（Safeguards）",
      accent: "ip-stage-card--warn",
      items: [
        { id: "c10", text: "委外開發契約明訂 AI 使用揭露義務、人類實質創作歷程交付與第三人智財侵權賠償擔保" },
        { id: "c11", text: "嚴格區分「內部可回滾批次流程」與「對外交付產品」，禁止將早期灰色 AI 開源工具寫入商用交付物" },
        { id: "c12", text: "跨境發行至歐盟、韓國、中國之 AI 合成介面與影音，內建機器可讀 Metadata 標記與人工生成揭露" }
      ]
    }
  ];

  const checkedIds = new Set(["c1", "c4", "c8"]);

  function renderChecklist() {
    const grid = document.getElementById("checklistGrid");
    const scoreEl = document.getElementById("readinessScore");
    if (!grid) return;

    grid.innerHTML = checklistStages
      .map(
        (st) => `
        <div class="ip-stage-card ${st.accent}">
          <h3 class="ip-stage-card__title">${st.stage}</h3>
          <div class="ip-check-list">
            ${st.items
              .map((item) => {
                const isChecked = checkedIds.has(item.id);
                return `
                  <label class="ip-check-item${isChecked ? " is-checked" : ""}">
                    <input type="checkbox" data-check-id="${item.id}" ${isChecked ? "checked" : ""}>
                    <span>${item.text}</span>
                  </label>`;
              })
              .join("")}
          </div>
        </div>`
      )
      .join("");

    grid.querySelectorAll("[data-check-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.dataset.checkId;
        if (cb.checked) checkedIds.add(id);
        else checkedIds.delete(id);
        renderChecklist();
      });
    });

    if (scoreEl) {
      const total = 12;
      const count = checkedIds.size;
      const pct = Math.round((count / total) * 100);
      scoreEl.textContent = `${count} / ${total} 項已落實 (${pct}%)`;
      scoreEl.className = `ip-readiness-score tabular ${
        pct >= 80
          ? "ip-readiness-score--high"
          : pct >= 40
            ? "ip-readiness-score--mid"
            : "ip-readiness-score--low"
      }`;
    }
  }

  const resetBtn = document.getElementById("resetChecklistBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      checkedIds.clear();
      renderChecklist();
    });
  }

  initParadigmChart("re");
  renderCases();
  renderJurisdiction("tw");
  renderRole("gov");
  initIndemnityChart();
  renderChecklist();
})();
