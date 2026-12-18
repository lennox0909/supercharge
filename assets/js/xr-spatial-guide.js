(function () {
  "use strict";

  // ------------------------------------------------------------------
  // 1. Market Bifurcation Chart & Views
  // ------------------------------------------------------------------
  const marketDatasets = {
    scope: {
      chartTitle: "研調機構統計口徑與年增率對比（2026）",
      chartSub: "納入無螢幕智慧眼鏡後，2026 上半年呈現 +70.5% 爆發；僅計顯示型裝置則轉為 −38.7%。",
      insightTitle: "關鍵口徑落差判讀",
      insightSub: "同一季度發布的報告，因是否計入無螢幕眼鏡而結論相反。",
      labels: [
        "Counterpoint 智慧眼鏡 (26H1)",
        "IDC 全品類含無螢幕 (26H1)",
        "IDC 全品類含無螢幕 (26Q2)",
        "IDC 頭顯+顯示眼鏡 (26全年預估)",
        "IDC 頭顯+顯示眼鏡 (MR預測)",
        "Omdia 僅顯示裝置 (26H1)"
      ],
      values: [212.0, 70.5, 35.3, 9.5, -27.2, -38.7],
      unit: "%",
      insights: [
        {
          title: "無螢幕 AI 眼鏡成絕對主力",
          val: "70.3%",
          desc: "IDC 2026 Q2 總出貨 354.7 萬台中，70.3% 為純語音／拍攝無螢幕眼鏡；連同顯示型眼鏡合計佔 84.6%，傳統頭顯僅餘 54.8 萬台（年減 23.3%）。"
        },
        {
          title: "2027 反彈高度仰賴分體式眼鏡",
          val: "+40.5%",
          desc: "IDC 9 月將 2026–2028 全品類預測定為 +26.3%、+40.5%、+26.4%，其中 2027 年躍升關鍵在於 Meta VR Glasses 能否準時於春季出貨。"
        },
        {
          title: "AR 光學路線分歧",
          val: "46% vs 52%",
          desc: "Counterpoint 2026 Q3 顯示 AR 佔 XR 出貨約 35%，其中光波導眼鏡達 AR 之 46%，Birdbath／平面稜鏡佔 52%。"
        }
      ]
    },
    share: {
      chartTitle: "2026 主要廠商市佔率分佈（依統計口徑）",
      chartSub: "Meta 橫跨雙市場龍頭，但純頭顯與顯示裝置佔比已自逾七成滑落至五成上下。",
      insightTitle: "生態洗牌與通路緊縮訊號",
      insightSub: "中國光學眼鏡廠崛起，Apple 門市展示重心疑似轉移。",
      labels: [
        "Meta（Counterpoint 智慧眼鏡 26H1）",
        "Meta（IDC 全品類 XR 26Q2）",
        "Meta（Counterpoint AR/VR OEM Q3）",
        "Meta（Omdia 僅顯示裝置 26H1）",
        "Meta（IDC 頭顯+顯示眼鏡 26Q2）",
        "RayNeo（IDC 顯示類 26Q2）",
        "XREAL（IDC 顯示類 26Q2）",
        "Viture（IDC 顯示類 26Q2）",
        "Rokid（IDC 顯示類 26Q2）"
      ],
      values: [84.0, 68.7, 52.0, 48.2, 45.7, 12.0, 8.4, 7.5, 6.6],
      unit: "%",
      insights: [
        {
          title: "中系顯示眼鏡廠快速爬升",
          val: "+592.2%",
          desc: "IDC 顯示類追蹤顯示 Rokid 年增 592.2%、RayNeo 年增 83.3%、Viture 於 AR 類佔 63.4%；大中華區顯示裝置佔比升至 16.3%。"
        },
        {
          title: "Apple Vision Pro 通路大幅緊縮",
          val: "3 / 269 家",
          desc: "彭博 2026 年 12 月查核全美 269 家 Apple Store，僅剩 3 家可當店取貨，宅配延至 2027 年初，多數展示桌改放 HomeView。"
        },
        {
          title: "Steam Frame 滲透率穩步爬升",
          val: "8.76%",
          desc: "2026 年 11 月 Steam 硬體調查中，Valve Steam Frame 佔 VR 頭顯比重由前次 5.49% 上升至 8.76%。"
        }
      ]
    },
    price: {
      chartTitle: "記憶體（DRAM）短缺引發 2026 頭顯逆勢調漲",
      chartSub: "AI 伺服器搶佔記憶體產能延續至 2027 年後，Meta 於 4 月 19 日調漲全線 Quest（美元售價）。",
      insightTitle: "價格門檻上移的市場衝擊",
      insightSub: "入門款突破 300 美元心理關卡，削弱休閒玩家誘因。",
      labels: [
        "Quest 3S (128GB) 調漲前",
        "Quest 3S (128GB) 調漲後 (+16.7%)",
        "Quest 3S (256GB) 調漲前",
        "Quest 3S (256GB) 調漲後 (+12.5%)",
        "Quest 3 (512GB) 調漲前",
        "Quest 3 (512GB) 調漲後 (+20.0%)"
      ],
      values: [299.99, 349.99, 399.99, 449.99, 499.99, 599.99],
      unit: " USD",
      insights: [
        {
          title: "台灣官網同步調漲 15.6%–18.9%",
          val: "+NT$1,591~3,182",
          desc: "台灣官網售價分別由 319.99、419.99、529.99 美元升至 369.99、479.99 與 629.99 美元（配件維持原價）。"
        },
        {
          title: "高階旗艦同樣無法倖免",
          val: "+200 USD",
          desc: "Apple Vision Pro (M5) 美國首發原價 3,499–3,900 美元，2026 年底傳受記憶體短缺影響調漲至 3,699–4,199 美元區間。"
        },
        {
          title: "對比掌機的價格競爭力流失",
          val: "> $300",
          desc: "Quest 3S 跌破 300 美元甜區後，面臨 Nintendo Switch 2 等大眾遊戲機更強烈的購機排擠效應。"
        }
      ]
    },
    finance: {
      chartTitle: "Meta Reality Labs 季度與年度營業虧損軌跡（億美元）",
      chartSub: "自 2020 年累積虧損逾 800 億美元後，2026 年裁員約 10% 並收斂虧損目標。",
      insightTitle: "補貼模式極限與現金流轉折",
      insightSub: "廣告現金牛支撐硬體研發，但 AI 資本支出拉高使自由現金流首度承壓。",
      labels: [
        "2025 全年營收",
        "2025 全年營業虧損",
        "2026 上半年營業虧損",
        "2026 Q3 營業虧損",
        "2026 全年虧損指引 (中值)",
        "2027 預期虧損收斂"
      ],
      values: [22.7, -191.9, -86.5, -41.29, -185.0, -150.0],
      unit: " 億美元",
      insights: [
        {
          title: "2026 Q3 虧損年減 6.84%",
          val: "−41.29 億美元",
          desc: "Q3 營收 4.43 億美元（受 Quest 銷量下滑年減 5.74%），但虧損已較去年同期（44.32 億）與 Q2（46.19 億）收窄。"
        },
        {
          title: "累計銷量里程碑",
          val: "2,000 萬 / 700 萬",
          desc: "業界報導指 Quest 累計銷量逾 2,000 萬台，AI 智慧眼鏡累計突破 700 萬副，且 2025 年眼鏡銷量倍增逾三倍。"
        },
        {
          title: "廣告營收與 AI 資本支出拉鋸",
          val: "−21.2 億美元 FCF",
          desc: "Meta 2026 Q3 總營收 646.01 億美元（廣告佔 97.7%），惟全年 AI 資本支出上看 1,350–1,450 億美元，使 Q3 自由現金流轉負。"
        }
      ]
    }
  };

  let marketChartInstance = null;

  function renderMarketChart(data) {
    const canvas = document.getElementById("marketChart");
    if (!canvas || typeof window.Chart !== "function") return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (marketChartInstance) {
      marketChartInstance.destroy();
    }

    const cPrimary = "#162447";
    const cOchre = "#B4690E";
    const cContext = "#94A3B8";
    const cGrid = "rgba(22, 36, 71, 0.09)";
    const cText = "#4B5563";
    const cInk = "#1D2433";

    const bgColors = data.values.map((v, idx) => {
      if (data.unit === " USD") return idx % 2 === 1 ? cPrimary : cContext;
      return v >= 0 ? cPrimary : cOchre;
    });

    marketChartInstance = new window.Chart(ctx, {
      type: "bar",
      data: {
        labels: data.labels,
        datasets: [
          {
            data: data.values,
            backgroundColor: bgColors,
            borderRadius: 6,
            barPercentage: 0.62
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
            backgroundColor: cInk,
            padding: 10,
            cornerRadius: 8,
            callbacks: {
              label: (context) => {
                const val = context.parsed.x;
                const sign = data.unit === "%" && val > 0 ? "+" : "";
                return `${sign}${val}${data.unit}`;
              }
            }
          }
        },
        scales: {
          x: {
            grid: { color: cGrid, drawBorder: false },
            border: { display: false },
            ticks: {
              color: cText,
              font: { size: 12 },
              callback: (value) => `${value}${data.unit === "%" ? "%" : ""}`
            }
          },
          y: {
            grid: { display: false, drawBorder: false },
            border: { display: false },
            ticks: {
              color: cInk,
              font: { size: 12, weight: "500" }
            }
          }
        }
      }
    });
  }

  function switchMarketView(key, btn) {
    const data = marketDatasets[key];
    if (!data) return;

    const track = btn ? btn.closest(".xr-segmented-track") : null;
    if (track) {
      track.querySelectorAll(".xr-seg-btn").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
    }
    if (btn) {
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
    }

    const cTitle = document.getElementById("market-chart-title");
    const cSub = document.getElementById("market-chart-sub");
    const iTitle = document.getElementById("market-insight-title");
    const iSub = document.getElementById("market-insight-sub");
    const iList = document.getElementById("market-insight-list");

    if (cTitle) cTitle.textContent = data.chartTitle;
    if (cSub) cSub.textContent = data.chartSub;
    if (iTitle) iTitle.textContent = data.insightTitle;
    if (iSub) iSub.textContent = data.insightSub;
    if (iList) {
      iList.innerHTML = data.insights
        .map(
          (item) => `
          <div class="xr-metric-item">
            <div class="xr-metric-item__head">
              <span class="xr-metric-item__title">${item.title}</span>
              <span class="xr-metric-item__val">${item.val}</span>
            </div>
            <p class="xr-metric-item__desc">${item.desc}</p>
          </div>
        `
        )
        .join("");
    }

    renderMarketChart(data);
  }

  // ------------------------------------------------------------------
  // 2. Optical Triangle Interactive Switcher
  // ------------------------------------------------------------------
  const opticalData = {
    vrglasses: {
      name: "Meta VR Glasses（對角社群估 ~87°）",
      deg: "70° H × 66° V",
      h: 70,
      v: 66,
      ppdText: "37 PPD",
      ppdPct: 81,
      weightText: "約 100 g（+~300g 算力盒）",
      weightPct: 13,
      note: "為在約 100 公克開放式鏡框內達成媲美 Vision Pro 的 37 PPD 銳利度，將視野壓縮至 70°×66°。巴哈姆特等社群實測模擬後直呼接近「顯微鏡視角」，專為私人巨幕與辦公而生。"
    },
    picospace: {
      name: "PICO Space Pro（2 片式 Pancake）",
      deg: "105° H × 85° V",
      h: 105,
      v: 85,
      ppdText: "均 40 / 中心 45.82 PPD",
      ppdPct: 100,
      weightText: "264 g（+390g 算力盒）",
      weightPct: 34,
      note: "以兩片式 Pancake 光學搭配 3,875 PPI Micro-OLED，罕見同時守住 105° 寬廣橫向視野與 45.82 PPD 中心解析度，並保留較 Vision Pro 輕約 65% 的頭戴負擔。"
    },
    avpm5: {
      name: "Apple Vision Pro (M5)（第三方估算）",
      deg: "~100° H × 77° V",
      h: 100,
      v: 77,
      ppdText: "34–36.6 PPD（第三方估）",
      ppdPct: 79,
      weightText: "750–800 g（+353g 電池）",
      weightPct: 100,
      note: "Apple 官方未揭露單眼解析度、FOV 與 PPD；第三方估單眼約 3,660×3,200、約 34 至 36.6 PPD。M5 版改配含鎢合金配重之雙圈編織頭帶，配重改善但總重增約 150g。"
    },
    galaxyxr: {
      name: "Samsung Galaxy XR（官方全視野）",
      deg: "109° H × 100° V",
      h: 109,
      v: 100,
      ppdText: "未公布（粗估 ~32.6–38.4 PPD）",
      ppdPct: 76,
      weightText: "545 g（+302g 電池）",
      weightPct: 70,
      note: "憑藉雙眼 2,728 萬像素拿下最寬闊的 109°×100° 垂直與水平視野，代價則是維持 545 公克傳統頭盔體積，Wired 實測指出額頭壓力與風扇發熱較明顯。"
    },
    quest3: {
      name: "Meta Quest 3（實測約 103.8°×96.4°）",
      deg: "110° H × 96° V",
      h: 110,
      v: 96,
      ppdText: "峰值 25 / 均 18.8–22 PPD",
      ppdPct: 55,
      weightText: "515 g（一體機前置電池）",
      weightPct: 66,
      note: "採用雙 LCD 面板與 Pancake 鏡片，以 110° 寬視野與 120Hz 成為遊戲與 MR 性價比標竿，但 PPD 僅約旗艦 Micro-OLED 的一半，前置電池較易壓迫臉頰。"
    }
  };

  function selectOpticalDevice(key, btn) {
    const d = opticalData[key];
    if (!d) return;

    if (btn && btn.parentElement) {
      btn.parentElement.querySelectorAll(".xr-pill-filter").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
    }

    const w = Math.min(240, Math.round((d.h / 109) * 240));
    const h = Math.min(180, Math.round((d.v / 100) * 180));
    const x = Math.round(140 - w / 2);
    const y = Math.round(105 - h / 2);

    const rect = document.getElementById("fov-rect");
    const degEl = document.getElementById("fov-label-deg");
    const nameEl = document.getElementById("fov-label-name");
    const ppdEl = document.getElementById("opt-ppd");
    const ppdBar = document.getElementById("opt-ppd-bar");
    const wEl = document.getElementById("opt-weight");
    const wBar = document.getElementById("opt-weight-bar");
    const noteEl = document.getElementById("opt-note");

    if (rect) {
      rect.setAttribute("x", String(x));
      rect.setAttribute("y", String(y));
      rect.setAttribute("width", String(w));
      rect.setAttribute("height", String(h));
    }
    if (degEl) degEl.textContent = d.deg;
    if (nameEl) nameEl.textContent = d.name;
    if (ppdEl) ppdEl.textContent = d.ppdText;
    if (ppdBar) ppdBar.style.width = `${d.ppdPct}%`;
    if (wEl) wEl.textContent = d.weightText;
    if (wBar) wBar.style.width = `${d.weightPct}%`;
    if (noteEl) noteEl.textContent = d.note;
  }

  // ------------------------------------------------------------------
  // 3. Hardware Spec Matrix & Inline Detail Drawer
  // ------------------------------------------------------------------
  const devices = [
    {
      id: "avpm5",
      category: "flagship",
      eyetrack: true,
      dp: false,
      name: "Apple Vision Pro (M5)",
      badge: "旗艦空間運算",
      form: "全罩頭顯＋外接電池",
      release: "2025/10 美國首發（台 2025/11/28 開賣）",
      price: "美 $3,499 起（年底傳漲至 $3,699–4,199）；台 NT$119,900 起",
      panel: "雙 Micro-OLED（7.5µm），標稱 2,300 萬總像素（估 3,660×3,200）",
      fovPpd: "估 ~100°×77° / 34–36.6 PPD",
      chip: "Apple M5＋R1 / 16GB",
      weight: "750–800g（電池 353g）",
      passthrough: "12ms；Optic ID 虹膜＋4 眼追",
      refresh: "90 / 96 / 100 / 120Hz（92% DCI-P3，Dolby Vision）",
      storage: "256GB / 512GB / 1TB",
      ipdWire: "自動電動 51–75mm；Wi-Fi 6、BT 5.3、H2 超低延遲",
      ergo: "改配 3D 雙圈編織頭帶＋鎢合金配重插片（另售 NT$3,490），重心比 M2 穩但總重增約 150g 仍是全場最重。無法配戴框鏡，須加購 ZEISS 磁吸鏡片（台 NT$3,290–3,490；AppleCare+ 不保處方鏡片損壞）。續航一般 2.5h／觀影 3h。"
    },
    {
      id: "galaxyxr",
      category: "flagship",
      eyetrack: true,
      dp: false,
      name: "Samsung Galaxy XR",
      badge: "Android XR 首發旗艦",
      form: "全罩頭顯＋外接電池",
      release: "2025/10/21 上市",
      price: "美 $1,799.99（手把另購 $249.99）；英 £1,699",
      panel: "雙 Micro-OLED（4,032 PPI），單眼 3,552×3,840（2,728 萬像素）",
      fovPpd: "109°×100° / 官方未公布（粗估 ~32.6–38.4 PPD）",
      chip: "Snapdragon XR2+ Gen 2 / 16GB",
      weight: "545g（電池 302g）",
      passthrough: "全彩透視＋虹膜辨識＋4 眼追",
      refresh: "60 / 72Hz（預設）/ 90Hz（95–96% DCI-P3）",
      storage: "256GB",
      ipdWire: "自動電動 54–70mm；Wi-Fi 7、BT 5.4、USB-C",
      ergo: "額托＋後旋鈕硬帶與可拆遮光片。Wired 實測指出額頭壓力較大、風扇運轉聲可聞且額頭易發熱出汗，低光透視偏暗有噪點。官方備註框鏡與隱眼恐影響眼追精度，建議加購處方鏡片；續航一般 2h／影片 2.5h。"
    },
    {
      id: "picospace",
      category: "flagship",
      eyetrack: true,
      dp: true,
      name: "PICO Space Pro",
      badge: "輕量高畫質分體旗艦",
      form: "輕量頭顯＋100Gbps 光纖盒",
      release: "2026/12/2 中國首發（海外未定）",
      price: "¥15,999（256GB，首發 ¥13,499）／¥17,499（512GB）",
      panel: "雙 1.35\" Micro-OLED（3,875 PPI），單眼 3,840×3,552（2,728 萬）",
      fovPpd: "105°×85° / 均 40、中心 45.82 PPD",
      chip: "3nm Snapdragon Elite＋PICO Luna / 16GB",
      weight: "264g 裸機（算力盒 390g）",
      passthrough: "8ms（低光 10ms）＋1ms TLens 對焦＋4 眼追",
      refresh: "90Hz（95% DCI-P3、入眼 120–150 nits、Dolby Vision）",
      storage: "256GB / 512GB UFS 3.1",
      ipdWire: "自動電動 58–72mm；Wi-Fi 6E/7、DP 直連 4K 90Hz（需 Connect Dock）",
      ergo: "鎂鋁＋碳纖結構與軟編織頭帶，可容框鏡亦可配磁吸鏡片。陸媒實測外接供電下可配戴 5–6 小時，但若將算力盒放入密閉口袋會跳出散熱受限警示，全沉浸開 4–5 視窗將提示渲染壓力；電池 54.32Wh 觀影 >3h。"
    },
    {
      id: "vrglasses",
      category: "flagship",
      eyetrack: true,
      dp: true,
      name: "Meta VR Glasses",
      badge: "2027 春季次世代眼鏡",
      form: "眼鏡式頭顯＋光纖算力盒",
      release: "預定 2027 年春季（首波 13 國）",
      price: "美 $1,299.99（手把另購，相容 Touch Plus）",
      panel: "雙 Micro-OLED，單眼 2,412×2,288（1,104 萬像素）",
      fovPpd: "70°×66°（對角估 ~87°） / 37 PPD",
      chip: "Snapdragon Reality Elite（盒內）/ 媒體報 12GB",
      weight: "約 100g（盒未官宣，媒報 ~300g）",
      passthrough: "全彩透視＋4 眼追＋臉部／手部追蹤",
      refresh: "120Hz（Dolby Vision、IMAX Enhanced）",
      storage: "媒報 128GB＋microSD 最高 1TB",
      ipdWire: "56–70mm；算力盒 USB-C 支援 DisplayPort 直連輸入",
      ergo: "鎂合金開放周邊與無風扇被動散熱，徹底解除臉頰壓迫，但鼻樑長期承受 100g 之耐受度仍待 2027 實機驗證（陸媒引述測算稱額頭承重力約為鼻樑 30 倍）；官方頁面尚未公布處方鏡片方案。播放最長 3h。"
    },
    {
      id: "quest3",
      category: "mainstream",
      eyetrack: false,
      dp: false,
      name: "Meta Quest 3",
      badge: "主流 MR 一體機",
      form: "主流一體機",
      release: "2023/10 上市（2026/4 調漲）",
      price: "美 $599.99（512GB）；台官網 $629 美元",
      panel: "雙 LCD，單眼 2,064×2,208（911 萬像素）",
      fovPpd: "110°×96° / 峰值 25 PPD",
      chip: "Snapdragon XR2 Gen 2 / 8GB",
      weight: "515g（電池內置前罩）",
      passthrough: "全彩 18 PPD（延遲約 35–40ms）／無眼追",
      refresh: "72 / 90 / 120Hz（Pancake 鏡片）",
      storage: "512GB",
      ipdWire: "手動連續 58–70mm（支援 53–75mm）；Wi-Fi 6E、3.5mm 孔",
      ergo: "標配軟布 Y 形頭帶呈前重後輕，重度用戶多須另購第三方電池硬頭帶；內建眼距微調可容納眼鏡。因無眼動追蹤，無法透過動態注視點渲染減低發熱。實測均續航約 2.2h（觀影約 2h40m）。"
    },
    {
      id: "quest3s",
      category: "mainstream",
      eyetrack: false,
      dp: false,
      name: "Meta Quest 3S",
      badge: "入門 MR 一體機",
      form: "入門一體機",
      release: "2024/10 上市（2026/4 調漲）",
      price: "美 $349.99 / $449.99；台 $370 / $480 美元",
      panel: "單塊 Fast-Switch LCD，1,832×1,920（703 萬）",
      fovPpd: "96°×90° / 峰值 20 PPD",
      chip: "Snapdragon XR2 Gen 2 / 8GB",
      weight: "514g",
      passthrough: "全彩 18 PPD＋IR 泛光燈／無眼追",
      refresh: "最高 120Hz（Fresnel 菲涅爾鏡片）",
      storage: "128GB / 256GB",
      ipdWire: "手動 3 段式（58/63/68mm）；Wi-Fi 6E、無 3.5mm 耳機孔",
      ergo: "採用 Fresnel 鏡片甜區較小且無 3.5mm 孔，附眼鏡墊片。3 段式固定 IPD 在多人輪替共用時適配彈性較手動連續或電動調整差；均續航約 2.5h（18W 充電）。"
    },
    {
      id: "steamframe",
      category: "mainstream",
      eyetrack: true,
      dp: false,
      name: "Valve Steam Frame",
      badge: "ARM64＋PC 串流雙模",
      form: "獨立＋專用 6GHz 串流雙模",
      release: "2026/09 開放預購與出貨",
      price: "美 $1,059（256GB）／$1,299（1TB；電源另購 $29）",
      panel: "雙 LCD，單眼 2,160×2,160（933 萬像素）",
      fovPpd: "最高 110° / 視場適中",
      chip: "Snapdragon 8 Gen 3 (4nm) / 16GB",
      weight: "約 440g（核心 185g＋後電池帶 245g）",
      passthrough: "單色透視（全彩模組另購 $149）／有眼追",
      refresh: "72–144Hz（144Hz 實驗性；Pancake）",
      storage: "256GB / 1TB UFS＋microSD 擴充",
      ipdWire: "手動旋鈕 60–70mm；Wi-Fi 7＋專用 6GHz 接收器＋PCIe 擴充埠",
      ergo: "電池後置平衡比 Quest 3 輕約 75g，核心具通風散熱，可容納寬達 140mm 鏡框（Zenni 處方插片另售）。電池僅 21.6Wh（iFixit 標 20.9Wh），實測續航約 1–2 小時，早期評論指系統仍待除錯。台日港透過 KOMODO 訂購。"
    },
    {
      id: "pico4ultra",
      category: "mainstream",
      eyetrack: false,
      dp: false,
      name: "PICO 4 Ultra",
      badge: "消費／企業 MR 一體機",
      form: "後置配重 MR 一體機",
      release: "2024/08 上市",
      price: "歐 €600；企業版 MSRP 美 $699",
      panel: "雙 2.56\" LCD，單眼 2,160×2,160（933 萬）",
      fovPpd: "105°×105° / 均 20.8、峰值 22.5 PPD",
      chip: "Snapdragon XR2 Gen 2 / 12GB",
      weight: "580g（裸機 304g，後置配重）",
      passthrough: "雙 32MP 全彩 20.6 PPD＋深度／無眼追",
      refresh: "90Hz（Pancake 鏡片）",
      storage: "256GB",
      ipdWire: "手動連續 58–72mm；Wi-Fi 7",
      ergo: "後置電池配重帶來比前置一體機更均衡的長時舒適度，支援 45W 快充（官方公開對比頁未載 Wh 瓦時數）；企業版於 2026 年在機器人訓練與空間擷取領域保持穩健需求。"
    },
    {
      id: "vivefocus",
      category: "mainstream",
      eyetrack: true,
      dp: true,
      name: "HTC VIVE Focus Vision",
      badge: "企業／PCVR 雙模",
      form: "企業／PCVR 雙模頭顯",
      release: "2024/09 上市",
      price: "台 NT$34,900（美 $999；有線組約 NT$5,299）",
      panel: "雙 LCD，單眼 2,448×2,448（1,199 萬像素）",
      fovPpd: "最高 120°（第三方列 116°×96°）",
      chip: "Snapdragon XR2 Gen 1 (7nm) / 12GB",
      weight: "估 702–785g（後置熱插拔電池）",
      passthrough: "雙 16MP 立體全彩＋120Hz 眼追",
      refresh: "獨立 90Hz／DP 模式 120Hz（Beta）",
      storage: "128GB＋microSD 最高 2TB",
      ipdWire: "自動電動 54–73mm；Wi-Fi 6E、DisplayPort、3.5mm 孔",
      ergo: "具備自動電動 IPD 與熱插拔電池（2h＋20m 備援），極適合大空間 LBE 與多人輪替企業訓練；惟獨立運算沿用 7nm XR2 Gen 1，導致一體機效能顯著落後 XR2 Gen 2 機種，臉部追蹤器須另購 100 美元。"
    },
    {
      id: "psvr2",
      category: "mainstream",
      eyetrack: true,
      dp: true,
      name: "PlayStation VR2",
      badge: "PS5 主機繫留（可轉接 PC）",
      form: "有線主機／PC 頭顯",
      release: "2023/02 上市",
      price: "美現約 $399（首發 $550）；PC 轉接器 NT$1,880",
      panel: "雙 OLED HDR，單眼 2,000×2,040（816 萬）",
      fovPpd: "110°",
      chip: "由 PS5 主機或 PC GPU 運算",
      weight: "560g（不含連接線）",
      passthrough: "單色透視；PS5 支援眼追／PC 版停用",
      refresh: "90 / 120Hz（Fresnel 鏡片）",
      storage: "依主機而定",
      ipdWire: "USB-C（PS5）／轉 DP 1.4（PC）；3.5mm 孔",
      ergo: "重量相對輕巧但須受限於單條連接線。透過官方 PC 轉接器雖可暢玩 SteamVR 遊戲，卻會停用 HDR、眼動追蹤、頭戴回饋、自適應板機與 Tempest 3D 音效（社群另以非官方工具嘗試喚醒）。"
    }
  ];

  let currentFilter = "all";
  let selectedDeviceId = "avpm5";

  function updateDeviceDetail() {
    const d = devices.find((item) => item.id === selectedDeviceId);
    if (!d) return;

    const badge = document.getElementById("detail-badge");
    const name = document.getElementById("detail-name");
    const rel = document.getElementById("detail-release");
    const kvs = document.getElementById("detail-kvs");
    const ergo = document.getElementById("detail-ergo");

    if (badge) badge.textContent = d.badge;
    if (name) name.textContent = d.name;
    if (rel) rel.textContent = d.release;
    if (ergo) ergo.textContent = d.ergo;
    if (kvs) {
      kvs.innerHTML = `
        <div class="xr-kv-card"><div class="xr-kv-label">更新率／色域／光學</div><div class="xr-kv-val">${d.refresh}</div></div>
        <div class="xr-kv-card"><div class="xr-kv-label">儲存空間配置</div><div class="xr-kv-val">${d.storage}</div></div>
        <div class="xr-kv-card"><div class="xr-kv-label">瞳距與無線／介面</div><div class="xr-kv-val">${d.ipdWire}</div></div>
        <div class="xr-kv-card"><div class="xr-kv-label">眼動與 DisplayPort 支援</div><div class="xr-kv-val">${d.eyetrack ? "具眼追" : "無眼追"} ／ ${d.dp ? "支援 DP 直連" : "無原生 DP"}</div></div>
      `;
    }
  }

  function renderDeviceTable() {
    const tbody = document.getElementById("spec-tbody");
    if (!tbody) return;

    const filtered = devices.filter((d) => {
      if (currentFilter === "all") return true;
      if (currentFilter === "flagship") return d.category === "flagship";
      if (currentFilter === "mainstream") return d.category === "mainstream";
      if (currentFilter === "eyetrack") return d.eyetrack;
      if (currentFilter === "dp") return d.dp;
      return true;
    });

    if (filtered.length > 0 && !filtered.some((d) => d.id === selectedDeviceId)) {
      selectedDeviceId = filtered[0].id;
    }

    tbody.innerHTML = filtered
      .map(
        (d) => `
        <tr class="is-clickable ${d.id === selectedDeviceId ? "is-selected" : ""}" data-device-id="${d.id}" tabindex="0" role="button" aria-label="檢視 ${d.name} 詳細規格">
          <td><strong>${d.name}</strong></td>
          <td>${d.form}</td>
          <td>${d.price}</td>
          <td>${d.panel}</td>
          <td>${d.fovPpd}</td>
          <td>${d.chip}</td>
          <td>${d.weight}</td>
          <td>${d.passthrough}</td>
        </tr>
      `
      )
      .join("");

    updateDeviceDetail();
  }

  function filterDevices(filterKey, btn) {
    currentFilter = filterKey;
    if (btn && btn.parentElement) {
      btn.parentElement.querySelectorAll(".xr-pill-filter").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
    }
    renderDeviceTable();
  }

  // ------------------------------------------------------------------
  // 4. Five OS Architectures Interactive Switcher
  // ------------------------------------------------------------------
  const osData = {
    horizon: {
      chip: "客製化 Android（Chromium M146 網頁核）",
      title: "Meta Horizon OS",
      oem: "已暫緩（確認中止華碩、聯想 VR 合作，聚焦第一方）",
      metrics: [
        { k: "空間視窗模式", v: "多視窗空間＋VR 沉浸；v74–v209 強化現代化導覽與鍵盤觸控板" },
        { k: "舊應用相容層", v: "支援標準 Android App、WebXR；Quest 舊作無縫跨至 VR Glasses" },
        { k: "關鍵開發介面", v: "Meta Spatial SDK ＋ Camera2 Passthrough Camera API (1,728×1,728)" }
      ],
      store: "IAP 與 App 標準抽成 30%（部分續訂 15%）。2026 年 1–9 月開發者營收達數億美元，且免費遊玩內購（IAP）收入首度超越買斷制 App！Horizon+ 訂戶逾百萬、分成約 2,000 萬美元；累計承諾逾 1.2 億美元資助第三方團隊。",
      evolve: "2 月終止 Workrooms 與 Quest for Business 企業直銷；3 月《Horizon Worlds》VR 版兩日反轉後定調保留存取但停止開發新 VR 內容；將 Link 更名為 Meta Horizon Link。面臨同時適配 110° Quest 與 70° VR Glasses 之工程考驗。"
    },
    visionos: {
      chip: "Apple 自研空間架構（共用 macOS／iOS 框架）",
      title: "Apple visionOS（26／27／27.3）",
      oem: "封閉生態（僅限 Apple 自研雙晶片硬體）",
      metrics: [
        { k: "空間視窗模式", v: "Shared Space 多 App 並存、Progressive／Full Immersion、Travel Mode" },
        { k: "舊應用相容層", v: "多數 iOS／iPadOS App 零修改以 2D 視窗運行；macOS 深度串接" },
        { k: "關鍵開發介面", v: "RealityKit、Reality Composer Pro 3（支援高斯潑濺）、CompositorServices" }
      ],
      store: "標準抽成 30%、小型開發者方案 15%。官方未單獨公布 visionOS 營收（整體 App Store 生態 2025 年促成 1.4 兆美元交易）。Xcode 26 代理式編碼與端側模型顯著降低開發門檻。",
      evolve: "visionOS 27 大開四道內容大門：macOS Spatial Preview 雙向編輯 3D USD、內建 NVIDIA CloudXR 的 Windows 注視點串流、Safari Web Environments 預設啟用，以及曲面視窗與空間全景，持續深耕醫療與 3D 設計垂直領域。"
    },
    androidxr: {
      chip: "Android 分支＋OpenXR 1.1 原生整合",
      title: "Google Android XR",
      oem: "開放多廠牌 OEM（三星、Gentle Monster、Warby Parker 等）",
      metrics: [
        { k: "空間視窗模式", v: "Home Space 與 Full Space Managed（API Level 4 空間容器）" },
        { k: "舊應用相容層", v: "原生承接 Google Play 龐大 Android 手機／平板 App 生態" },
        { k: "關鍵開發介面", v: "Jetpack XR SDK（SceneCore／ARCore Beta）＋ Android Studio 眼鏡模擬器" }
      ],
      store: "依 2026 年新規（美英歐 6/30、日本 12/31 實施）：新安裝 IAP 抽 20%、訂閱 10%，採 Google 金流另加 5%。Galaxy XR 買家搭贈逾 1,000 美元 Explorer Pack。",
      evolve: "單一系統覆蓋頭顯與輕量智慧眼鏡（12 月 Warby Parker 系列 395 美元起，可配對 Android 與 iPhone）。API Level 4 支援 XR_EXT_spatial_container，但早期 Galaxy XR 實測亦暴露眼追按鈕偏移與未優化平板 App 粗糙落差。"
    },
    steamos: {
      chip: "Arch Linux（ARM64）＋ KDE Plasma 桌面",
      title: "Valve SteamOS 3（Steam Frame）",
      oem: "開放 PC 生態（目前由 Steam Frame 首發搭載）",
      metrics: [
        { k: "空間視窗模式", v: "獨立 VR、獨立平面大螢幕、PCVR 串流、PC 平面串流共 4 模式" },
        { k: "舊應用相容層", v: "FEX 轉譯層執行 x86 PC 遊戲 ＋ Lepton 執行層相容 Android App" },
        { k: "關鍵開發介面", v: "OpenXR 1.1 認證、SteamVR 2.19 注視點串流、開放安裝第三方商店" }
      ],
      store: "至 2026 年 12 月 15 日已有 353 款「Great on Frame」認證遊戲（104 款 VR、248 款平面、1 套合輯），每套附《Half-Life: Alyx》與專用 6GHz 接收器。",
      evolve: "12 月 1 日全面推送 SteamOS 0.5 更新，正式加入 PCVR 透視視圖、WebXR 與 Intel 顯卡支援。直接在 4nm ARM64 晶片上開放完整桌面自由度，成為硬核 PC 玩家與雙棲用戶的最強開放終端。"
    },
    picoos: {
      chip: "Android 客製空間系統（6.0 系統層合成重構）",
      title: "PICO OS 6",
      oem: "目前僅限自有硬體（PICO Space Pro 等）",
      metrics: [
        { k: "空間視窗模式", v: "渲染管線上移至作業系統層，2D 與 3D 內容低開銷同空間混排" },
        { k: "舊應用相容層", v: "相容 Android App、Linux App、900+ 舊版 PICO 遊戲與 WebXR" },
        { k: "關鍵開發介面", v: "OpenXR 1.1 認證、PICO Connect 8K／三螢幕鏡像、4DGS 體積影片" }
      ],
      store: "在中國深度綁定騰訊、愛奇藝、抖音、紅果短劇與支付寶免密生態，並藉 Seedance Space 年費 Token 制（人民幣 948–5,988 元）構築 AIGC 3D 影視變現模式。",
      evolve: "配合 PICO Space Pro 於 2026 年 12 月中國首發，加入交通／平躺模式與 AI 2D 轉 3D 影音。早期陸媒實測肯定其手眼協同接近 visionOS，惟頁面滑動手勢偶發誤觸，尚待後續韌體迭代優化。"
    }
  };

  function selectOS(key, btn) {
    const d = osData[key];
    if (!d) return;

    const track = btn ? btn.closest(".xr-segmented-track") : null;
    if (track) {
      track.querySelectorAll(".xr-seg-btn").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
    }
    if (btn) {
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
    }

    const chip = document.getElementById("os-chip");
    const title = document.getElementById("os-title");
    const oem = document.getElementById("os-oem");
    const metrics = document.getElementById("os-metrics");
    const store = document.getElementById("os-store");
    const evolve = document.getElementById("os-evolve");

    if (chip) chip.textContent = d.chip;
    if (title) title.textContent = d.title;
    if (oem) oem.textContent = d.oem;
    if (store) store.textContent = d.store;
    if (evolve) evolve.textContent = d.evolve;
    if (metrics) {
      metrics.innerHTML = d.metrics
        .map(
          (m) => `
          <div class="xr-kv-card">
            <div class="xr-kv-label">${m.k}</div>
            <div class="xr-kv-val" style="font-weight:500;">${m.v}</div>
          </div>
        `
        )
        .join("");
    }
  }

  // ------------------------------------------------------------------
  // 5. Privacy Conflict Tabs
  // ------------------------------------------------------------------
  const privacyTabs = {
    gaze: {
      tag: "結構性衝突 01",
      title: "注意力主權：Apple 系統層阻隔 vs Valve 強制授權",
      desc: "Apple 隱私白皮書直指「你看哪裡，就能洩漏你在想什麼」。若開放連續眼動數據串流，第三方應用即可建立極具侵略性的潛意識心理畫像。因此 Apple 選擇從合成器層阻隔原始視線（連 Apple 本身亦不取得），App 僅能接收使用者捏合點擊瞬間的結果。",
      facts: [
        { t: "Optic ID 硬體加密", v: "Secure Enclave", d: "Vision Pro 虹膜特徵僅存於本機安全隔離區，永不離開裝置。" },
        { t: "Valve 跟進防線", v: "SteamVR 2.19.1", d: "2026 年 11 月起，將 Steam Frame 眼動數據分享給任何 PC App 前強制跳出授權詢問。" },
        { t: "Meta BIPA 集體訴訟", v: "$5,000 / 項", d: "Quest 條款曾遭美國伊利諾州 BIPA 法案提告；VR Glasses 導入眼追與 Codec Avatars 後監控疑慮再起。" }
      ]
    },
    youth: {
      tag: "結構性衝突 02",
      title: "透視相機 API 開放與兒少防護漏洞",
      desc: "Apple 至今在 App Store 全面禁用原始透視相機；Meta 則率先透過 Horizon OS v74–v209 的 Camera2 Passthrough Camera API 釋出 1,728×1,728@60Hz 左右畫面，解鎖了工業維修指引與物體辨識，卻也同步暴露兒少權限控管缺口。",
      facts: [
        { t: "Developer Hub 繞過漏洞", v: "官方文件自承", d: "Meta 開發者文件坦承，若經由 Meta VR Developer Hub 安裝應用，家長對青少年帳號設定的相機限制將失效。" },
        { t: "全美 52 州總檢察長和解", v: "最高 185.9 億美元", d: "2026 年 8 月 Meta 揭露已就青少年心理健康與社群媒體訴訟達成協議，並於 Q3 認列 98.9 億美元費用。" },
        { t: "參議院吹哨者聽證", v: "VR 兒少安全", d: "前研究人員指控該公司忽視兒童在 VR 接觸不當內容的內部調查（Meta 否認並稱文件遭曲解）。" }
      ]
    },
    bystander: {
      tag: "結構性衝突 03",
      title: "街頭智慧眼鏡偷拍爭議與外包肯亞人工審核風暴",
      desc: "當智慧眼鏡外型逼近日常墨鏡且原生整合 IG／FB 直播，早期指示燈遭貼紙破解引發「變態眼鏡」反彈。2026 年歐洲調查報導更揭發私密畫面外包審核鏈，引爆跨國訴訟與公共場域禁令潮。",
      facts: [
        { t: "肯亞奈洛比 AI 標註鏈", v: "GDPR 衝擊", d: "瑞典 Svenska Dagbladet 調查指歐洲 Meta AI 眼鏡拍下之裸露、如廁與信用卡畫面流向肯亞外包團隊進行 AI 審核。" },
        { t: "集體訴訟擴及路人", v: "美加州／荷蘭", d: "2026 年 8 月底加州聯邦集體訴訟將原告擴大至「未購買眼鏡卻被拍下的路人」；荷蘭消費者團體亦訴請停售。" },
        { t: "公共場所聯手反制", v: "多國設限", d: "Burning Man、紐約夜店 Basement、DEFCON、英國影院與加拿大國防部設限；挪威政府擬訂特定場域暫時禁令。" }
      ]
    },
    google: {
      tag: "結構性衝突 04",
      title: "Google「自廢武功」哲學、三大盲點與底層系統修補",
      desc: "汲取 2013 年 Google Glass 遭辱為「Glassholes」的教訓，Google 於 2026 年 12 月首波 Android XR 智慧眼鏡（40–44 公克）採取最嚴格的自我限制，但仍存在結構性信任與技術盲點。",
      facts: [
        { t: "硬體與 API 雙重封鎖", v: "禁直播／禁人臉", d: "納入紅標實體斷電開關、防遮擋 LED、端側路人臉部自動打碼與四麥濾除旁人音訊；API 禁絕社群直播與人臉辨識。" },
        { t: "三大結構盲點", v: "肉眼難辨打碼", d: "1. 配對 iPhone 後難完整管轄 iOS 生態；2. 廣告本業致對話連動信任折價（Private AI Compute 尚未上線）；3. 路人無法確認是否已打碼。" },
        { t: "底層漏洞仍須修補", v: "visionOS 27 安全更新", d: "即使注重隱私如 Apple，2026 年仍於 visionOS 修補 APFS 越界寫入、核心競爭條件執行任意碼等高風險 CVE 漏洞。" }
      ]
    }
  };

  function selectPrivacyTab(key, btn) {
    const d = privacyTabs[key];
    if (!d) return;

    const track = btn ? btn.closest(".xr-segmented-track") : null;
    if (track) {
      track.querySelectorAll(".xr-seg-btn").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
    }
    if (btn) {
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
    }

    const tag = document.getElementById("priv-tag");
    const title = document.getElementById("priv-title");
    const desc = document.getElementById("priv-desc");
    const facts = document.getElementById("priv-facts");

    if (tag) tag.textContent = d.tag;
    if (title) title.textContent = d.title;
    if (desc) desc.textContent = d.desc;
    if (facts) {
      facts.innerHTML = d.facts
        .map(
          (f) => `
          <div class="xr-metric-item">
            <div class="xr-metric-item__head">
              <span class="xr-metric-item__title">${f.t}</span>
              <span class="xr-metric-item__val">${f.v}</span>
            </div>
            <p class="xr-metric-item__desc">${f.d}</p>
          </div>
        `
        )
        .join("");
    }
  }

  // ------------------------------------------------------------------
  // 6. Scenario Recommender
  // ------------------------------------------------------------------
  const scenarios = {
    gaming: {
      badge: "消費級主流 VR 遊戲與健身",
      rec: "Meta Quest 3（512GB）或 Quest 3S",
      why: "目前內容庫最完整，Horizon+ 訂閱（逾百萬訂戶）性價比高，兼顧全彩混合實境與無線 PC 串流，加上 2026 年陸續推出《Forefront》與《Little Nightmares VR》等作維繫遊玩節奏。",
      risk: "2026 年 4 月記憶體通膨後 Quest 3 漲至 599.99 美元（台灣官網 629 美元），Quest 3S 亦突破 300 美元關卡；且 Horizon 商店營收已明顯向免費社交遊戲微交易傾斜。",
      hidden: "建議編列預算升級第三方硬質或電池平衡頭帶以改善前重壓迫；Quest 3S 採 3 段固定 IPD 與 Fresnel 鏡片且無 3.5mm 耳機孔，畫質要求較高者建議直上 Quest 3。"
    },
    pcvr: {
      badge: "硬核 PCVR 與平面 Steam 雙棲",
      rec: "Valve Steam Frame（美 $1,059 起）或觀望 PICO Space Pro",
      why: "Steam Frame 內附專用 6GHz Wi-Fi 6E 接收器，以眼動追蹤驅動 250 Mbps 注視點串流，且運行開放 Linux 桌面（可藉 FEX 與 Lepton 執行 PC 與 Android 應用），台灣可經 KOMODO 訂購；追求極致 4K Micro-OLED 與有線無壓縮者可留意 PICO Space Pro。",
      risk: "Steam Frame 預設僅單色透視（全彩模組須另購 149 美元）、續航實測僅約 1–2 小時且初期系統仍有 Bug；PICO Space Pro 海外上市時間、定價與內容生態尚待確認。",
      hidden: "Steam Frame 電源變壓器另購 29 美元、人體工學配件 59 美元；若選擇 PS VR2 接 PC（轉接器 NT$1,880），須留意官方會停用 HDR、眼追、頭戴震動與自適應板機。"
    },
    cinema: {
      badge: "私人 4K 巨幕影院與多螢幕辦公",
      rec: "Apple Vision Pro (M5)、Samsung Galaxy XR，或觀望 Meta VR Glasses",
      why: "Vision Pro 擁有業界最佳的微幅手眼互動、Mac Virtual Display 與眼動隱私隔離；Galaxy XR 定價僅約一半（1,799.99 美元）卻配備更高 2,728 萬像素與 109° 寬視野，且支援雙邊無線連接 Windows 辦公。",
      risk: "Vision Pro (M5) 重量高達 750–800g 且 2026 年底美國直營店供貨大幅緊縮；Galaxy XR 實測顯示額頭壓力與風扇發熱明顯；Meta VR Glasses 則須實機驗證 70° 窄 FOV 是否造成壓迫。",
      hidden: "Vision Pro 與 Galaxy XR 皆須另購磁吸處方鏡片（ZEISS 鏡片在台售價 NT$3,290–3,490），且 AppleCare+ 明確不涵蓋處方鏡片意外損壞。"
    },
    dev: {
      badge: "XR 軟體開發者與內容工作室",
      rec: "OpenXR 1.1＋Unity 6／Godot；高階 3D／醫療並行 visionOS 27",
      why: "以 OpenXR 1.1 搭配 Unity 6 或已獲雙平台原生支援的開源 Godot 作為單一代碼庫基底，可最大化橫跨 Android XR、Quest、PICO 與 Steam Frame，有效避險單一平台戰略急轉彎；商業視覺化與建築孿生可評估 Unreal Engine 5.9。",
      risk: "OpenXR 仍受廠商擴充碎片化困擾（例如 Android XR 空間容器強制要求 FULL_SPACE_MANAGED 託管模式），必須在執行期查詢 runtime 能力，切忌依賴 OS 版本號寫死邏輯。",
      hidden: "面對 2027 年無螢幕智慧眼鏡與語音代理浪潮，建議提早為應用導入 Apple App Intents 與 MCP 連接器介面，並關注 WebXR 零安裝預覽管線。"
    },
    enterprise: {
      badge: "企業訓練、數位孿生、醫療與機器人",
      rec: "Apple Vision Pro（醫療／設計）、PICO 4 Ultra／Space Pro（機器人）、VIVE Focus Vision（LBE）",
      why: "上述機型具備自動電動 IPD 輪替、無損 DisplayPort 直連或明確的企業／垂直支援，在資料主權、地端部署與多工協作上較具保障（如土木 BIM／GIS、手術導航與中國機器人遙操作採集）。",
      risk: "Meta 已於 2026 年 2 月終止 Quest for Business 與託管服務直銷，歐美訓練機構若採購消費機或未來 VR Glasses，將面臨無官方 MDM 裝置管理、無 Kiosk 模式與不可換衛生面罩的窘境。",
      hidden: "依據 APMIC 2026 年台灣企業調查，82% 將資料主權與合規列為首重顧慮、64% 選地端部署。導入空間 AI 代理時，務必落實最小權限、人類最終確認與完整稽核紀錄。"
    }
  };

  function selectScenario(key, btn) {
    const d = scenarios[key];
    if (!d) return;

    if (btn && btn.parentElement) {
      btn.parentElement.querySelectorAll(".xr-pill-filter").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
    }

    const badge = document.getElementById("sc-badge");
    const rec = document.getElementById("sc-rec");
    const why = document.getElementById("sc-why");
    const risk = document.getElementById("sc-risk");
    const hidden = document.getElementById("sc-hidden");

    if (badge) badge.textContent = d.badge;
    if (rec) rec.textContent = d.rec;
    if (why) why.textContent = d.why;
    if (risk) risk.textContent = d.risk;
    if (hidden) hidden.textContent = d.hidden;
  }

  // ------------------------------------------------------------------
  // 7. Wire up Event Listeners & Initialize
  // ------------------------------------------------------------------
  function init() {
    document.querySelectorAll("[data-market-view]").forEach((btn) => {
      btn.addEventListener("click", () => switchMarketView(btn.dataset.marketView, btn));
    });

    document.querySelectorAll("[data-optical-device]").forEach((btn) => {
      btn.addEventListener("click", () => selectOpticalDevice(btn.dataset.opticalDevice, btn));
    });

    document.querySelectorAll("[data-device-filter]").forEach((btn) => {
      btn.addEventListener("click", () => filterDevices(btn.dataset.deviceFilter, btn));
    });

    document.querySelectorAll("[data-os-key]").forEach((btn) => {
      btn.addEventListener("click", () => selectOS(btn.dataset.osKey, btn));
    });

    document.querySelectorAll("[data-privacy-tab]").forEach((btn) => {
      btn.addEventListener("click", () => selectPrivacyTab(btn.dataset.privacyTab, btn));
    });

    document.querySelectorAll("[data-scenario-key]").forEach((btn) => {
      btn.addEventListener("click", () => selectScenario(btn.dataset.scenarioKey, btn));
    });

    const specTbody = document.getElementById("spec-tbody");
    if (specTbody) {
      specTbody.addEventListener("click", (e) => {
        const tr = e.target.closest("tr[data-device-id]");
        if (!tr) return;
        selectedDeviceId = tr.dataset.deviceId;
        renderDeviceTable();
      });

      specTbody.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          const tr = e.target.closest("tr[data-device-id]");
          if (tr) {
            e.preventDefault();
            selectedDeviceId = tr.dataset.deviceId;
            renderDeviceTable();
          }
        }
      });
    }

    switchMarketView("scope", document.querySelector("[data-market-view='scope']"));
    selectOpticalDevice("vrglasses", document.querySelector("[data-optical-device='vrglasses']"));
    renderDeviceTable();
    selectOS("horizon", document.querySelector("[data-os-key='horizon']"));
    selectPrivacyTab("gaze", document.querySelector("[data-privacy-tab='gaze']"));
    selectScenario("gaming", document.querySelector("[data-scenario-key='gaming']"));

    const reveals = document.querySelectorAll(".xr-reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      reveals.forEach((el) => observer.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
