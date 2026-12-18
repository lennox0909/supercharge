(function () {
  "use strict";

  const charts = {};
  let currentMetaTab = "pnl";
  let currentXrTab = "ship";

  const palette = {
    text: "#334155",
    muted: "#64748B",
    grid: "rgba(22, 36, 71, 0.09)",
    tooltipBg: "#162447",
    indigo: "#162447",
    indigoSoft: "rgba(22, 36, 71, 0.78)",
    blue: "#3B6EA5",
    green: "#2E6F5E",
    ochre: "#B4690E",
    rose: "#B91C1C",
    slate: "#94A3B8"
  };

  function destroyChart(id) {
    if (charts[id]) {
      charts[id].destroy();
      delete charts[id];
    }
  }

  // =========================================================================
  // 1. Widget 01: 4-Phase Timeline & 2026 Divergence Filter
  // =========================================================================
  const phaseDetails = [
    "<strong>階段一（1992–2020）概念前史與硬體試水：</strong>《雪崩》提出元宇宙概念，2014 年 Facebook 以 20 億美元收購 Oculus 引爆首波 VR 投資潮，2017 年一度降溫；2020 年疫情居家需求疊加 299 美元 Quest 2 推出，推動全球 AR/VR 頭顯於 2021 年創下 1,120 萬台階段高峰。",
    "<strong>階段二（2021–2022）敘事狂熱與資本頂峰：</strong>Roblox 以逾 450 億美元市值上市、Facebook 更名 Meta Platforms 並啟動百億美元級投入；2022 上半年流入元宇宙資金突破 1,200 億美元，虛擬地產暴漲 500%–700%，精品與消費品牌爭相發行 NFT。",
    "<strong>階段三（2023–2024）升息、生成式 AI 崛起與幻滅低谷：</strong>聯準會升息、LUNA/FTX 爆雷與 ChatGPT 問世形成三重打擊。2024 上半年全球元宇宙新創融資跌至 4.64 億美元（對照 AI 新創 2024 全年吸金 1,315 億美元）；微軟、騰訊、PICO、Nike 與星巴克陸續撤退。",
    "<strong>階段四（2025–2026）結構性解體與「去元宇宙化」落地：</strong>「元宇宙」淡出主流財報，2026 年 Meta 裁員 10%、Vision Pro 縮減供貨、Magic Leap 放棄自有品牌；原技術棧重組分流為 AI 智慧眼鏡、UGC 遊戲經濟、工業數位孿生（OpenUSD）與世界模型／實體 AI 四大務實賽道。"
  ];

  function selectTimelinePhase(idx) {
    const detailBox = document.getElementById("phase-detail-box");
    if (detailBox && phaseDetails[idx]) {
      detailBox.innerHTML = phaseDetails[idx];
    }
    document.querySelectorAll("[data-phase]").forEach((btn) => {
      const isMatch = Number(btn.dataset.phase) === idx;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });
  }

  function setDivergenceFilter(mode) {
    document.querySelectorAll("[data-div-filter]").forEach((btn) => {
      const isMatch = btn.dataset.divFilter === mode;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });
    document.querySelectorAll(".div-item").forEach((el) => {
      if (mode === "all") el.classList.remove("mh-hidden");
      else if (mode === "survive") el.classList.toggle("mh-hidden", !el.classList.contains("div-survive"));
      else if (mode === "collapse") el.classList.toggle("mh-hidden", !el.classList.contains("div-collapse"));
    });
  }

  // =========================================================================
  // 2. Widget 02: Dual-Scale TAM Forecast vs. 2024 Actual Revenue
  // =========================================================================
  function renderWidget1() {
    if (typeof window.Chart !== "function") return;

    const tamEl = document.getElementById("chart-tam-forecast");
    if (tamEl) {
      destroyChart("tam");
      charts.tam = new window.Chart(tamEl.getContext("2d"), {
        type: "bar",
        data: {
          labels: [
            "Citi GPS (2030 上限)",
            "Goldman Sachs (長期)",
            "Morgan Stanley (中國)",
            "McKinsey (2030 上限)",
            "PwC (2030 GDP增益)",
            "Bloomberg Intel (2024)"
          ],
          datasets: [
            {
              label: "預測規模（兆美元）",
              data: [13.0, 8.0, 8.0, 5.0, 1.5, 0.7833],
              backgroundColor: [
                "#162447",
                "rgba(22, 36, 71, 0.86)",
                "rgba(22, 36, 71, 0.74)",
                "rgba(22, 36, 71, 0.62)",
                palette.green,
                palette.rose
              ],
              borderRadius: 6,
              barPercentage: 0.65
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
              backgroundColor: palette.tooltipBg,
              callbacks: {
                label: (ctx) => {
                  const v = ctx.raw;
                  return v < 1
                    ? ` $${(v * 1000).toFixed(1)} 億美元（2024 檢核基準）`
                    : ` $${v.toFixed(1)} 兆美元`;
                }
              }
            }
          },
          scales: {
            x: {
              grid: { color: palette.grid },
              ticks: { color: palette.muted, callback: (v) => "$" + v + "T" }
            },
            y: {
              grid: { display: false },
              ticks: { color: palette.text, font: { weight: "600", size: 11 } }
            }
          }
        }
      });
    }

    const actEl = document.getElementById("chart-actual-2024");
    if (actEl) {
      destroyChart("actual2024");
      charts.actual2024 = new window.Chart(actEl.getContext("2d"), {
        type: "bar",
        data: {
          labels: [
            "Roblox (2024 營收)",
            "Meta Reality Labs",
            "NVIDIA ProViz (FY25)",
            "Unity Software",
            "Matterport",
            "HTC 宏達電 (折合美元)"
          ],
          datasets: [
            {
              label: "2024 實際相關營收（億美元）",
              data: [36.02, 21.46, 18.78, 18.13, 1.7, 0.93],
              backgroundColor: [
                palette.green,
                palette.rose,
                palette.blue,
                palette.indigo,
                palette.ochre,
                palette.slate
              ],
              borderRadius: 6,
              barPercentage: 0.65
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
              backgroundColor: palette.tooltipBg,
              callbacks: {
                label: (ctx) =>
                  ` $${ctx.raw.toFixed(2)} 億美元（佔六大合計 ${((ctx.raw / 97.02) * 100).toFixed(1)}%）`
              }
            }
          },
          scales: {
            x: {
              grid: { color: palette.grid },
              ticks: { color: palette.muted, callback: (v) => "$" + v + "億" }
            },
            y: {
              grid: { display: false },
              ticks: { color: palette.text, font: { weight: "600", size: 11 } }
            }
          }
        }
      });
    }
  }

  // =========================================================================
  // 3. Widget 03: Meta Reality Labs (P&L vs Product Mix Reversal)
  // =========================================================================
  function renderWidget2() {
    if (typeof window.Chart !== "function") return;
    const canvas = document.getElementById("chart-meta-rl");
    if (!canvas) return;

    destroyChart("meta");
    const ctx = canvas.getContext("2d");
    const noteEl = document.getElementById("meta-chart-note");

    if (currentMetaTab === "pnl") {
      if (noteEl) {
        noteEl.textContent =
          "資料來源：Meta Platforms 歷年 SEC Form 10-K 與 2026Q3 財報。2020–2026Q3 累計營收約 $131.0 億，累計營業虧損達 -$963.55 億（若含 2019 年 -$45 億則逾 -$1,008 億）。";
      }
      charts.meta = new window.Chart(ctx, {
        type: "bar",
        data: {
          labels: ["2020", "2021", "2022", "2023", "2024", "2025", "2026 Q1-Q3"],
          datasets: [
            {
              label: "年度營收（億美元）",
              data: [11.4, 22.74, 21.59, 18.96, 21.46, 22.07, 12.8],
              backgroundColor: palette.green,
              borderRadius: 6,
              yAxisID: "y"
            },
            {
              label: "年度營業虧損（億美元）",
              data: [-66.23, -101.93, -137.17, -161.2, -177.29, -191.93, -127.8],
              backgroundColor: palette.rose,
              borderRadius: 6,
              yAxisID: "y"
            },
            {
              label: "累計營業虧損（右軸，億美元）",
              type: "line",
              data: [-66.23, -168.16, -305.33, -466.53, -643.82, -835.75, -963.55],
              borderColor: palette.indigo,
              backgroundColor: palette.indigo,
              borderWidth: 2.5,
              tension: 0.25,
              pointRadius: 4,
              yAxisID: "y1"
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: "index", intersect: false },
          plugins: {
            legend: { labels: { color: palette.text, font: { size: 11 } } },
            tooltip: { backgroundColor: palette.tooltipBg }
          },
          scales: {
            x: { grid: { display: false }, ticks: { color: palette.text } },
            y: {
              position: "left",
              grid: { color: palette.grid },
              ticks: { color: palette.muted, callback: (v) => "$" + v + "億" }
            },
            y1: {
              position: "right",
              grid: { display: false },
              ticks: { color: palette.indigo, callback: (v) => "$" + v + "億" }
            }
          }
        }
      });
    } else {
      if (noteEl) {
        noteEl.textContent =
          "資料來源：Treeview 依出貨量與均價推估。2025 年 AI 智慧眼鏡終端生態銷售推估躍升至 $21.5 億（含 EssilorLuxottica 鏡框份額），首度大幅超越萎縮至 $6.6 億的 Quest 硬體。";
      }
      charts.meta = new window.Chart(ctx, {
        type: "bar",
        data: {
          labels: ["2021 年", "2025 年（歷史性反轉）"],
          datasets: [
            {
              label: "Quest VR/MR 硬體推估銷售（億美元）",
              data: [18.5, 6.6],
              backgroundColor: palette.rose,
              borderRadius: 6,
              barPercentage: 0.55
            },
            {
              label: "AI 智慧眼鏡終端生態銷售推估（億美元）",
              data: [0.45, 21.5],
              backgroundColor: palette.green,
              borderRadius: 6,
              barPercentage: 0.55
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { labels: { color: palette.text } },
            tooltip: {
              backgroundColor: palette.tooltipBg,
              callbacks: { label: (c) => ` ${c.dataset.label}: $${c.raw} 億美元` }
            }
          },
          scales: {
            x: { grid: { display: false }, ticks: { color: palette.text, font: { weight: "600" } } },
            y: {
              grid: { color: palette.grid },
              ticks: { color: palette.muted, callback: (v) => "$" + v + "億" }
            }
          }
        }
      });
    }
  }

  function switchMetaTab(tab) {
    currentMetaTab = tab;
    document.querySelectorAll("[data-meta-tab]").forEach((btn) => {
      const isMatch = btn.dataset.metaTab === tab;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });
    renderWidget2();
  }

  // =========================================================================
  // 4. Widget 04: Roblox vs. Unity Software
  // =========================================================================
  function renderWidget3() {
    if (typeof window.Chart !== "function") return;
    const canvas = document.getElementById("chart-roblox-unity");
    if (!canvas) return;

    destroyChart("ru");
    charts.ru = new window.Chart(canvas.getContext("2d"), {
      type: "line",
      data: {
        labels: ["2021", "2022", "2023", "2024", "2025"],
        datasets: [
          {
            label: "Roblox 年度營收（億美元）",
            data: [19.19, 22.25, 27.99, 36.02, 48.91],
            borderColor: palette.indigo,
            backgroundColor: "rgba(22, 36, 71, 0.12)",
            fill: true,
            borderWidth: 3,
            tension: 0.3,
            pointRadius: 5
          },
          {
            label: "Unity Software 年度營收（億美元）",
            data: [11.11, 13.91, 21.87, 18.13, 18.5],
            borderColor: palette.ochre,
            backgroundColor: "rgba(180, 105, 14, 0.1)",
            fill: false,
            borderWidth: 3,
            borderDash: [5, 4],
            tension: 0.25,
            pointRadius: 5
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { labels: { color: palette.text } },
          tooltip: {
            backgroundColor: palette.tooltipBg,
            callbacks: { label: (c) => ` ${c.dataset.label}: $${c.raw} 億美元` }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: palette.text } },
          y: {
            grid: { color: palette.grid },
            ticks: { color: palette.muted, callback: (v) => "$" + v + "億" }
          }
        }
      }
    });
  }

  function switchRuTab(tab) {
    document.querySelectorAll("[data-ru-tab]").forEach((btn) => {
      const isMatch = btn.dataset.ruTab === tab;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });
    const chartWrap = document.getElementById("ru-chart-wrap");
    const metricsWrap = document.getElementById("ru-metrics-wrap");
    if (chartWrap) chartWrap.classList.toggle("mh-hidden", tab !== "rev");
    if (metricsWrap) metricsWrap.classList.toggle("mh-hidden", tab !== "metrics");
    if (tab === "rev" && charts.ru) charts.ru.resize();
  }

  // =========================================================================
  // 5. Widget 05: XR Hardware Migration (Shipments vs 2026Q2 Share)
  // =========================================================================
  function renderWidget4() {
    if (typeof window.Chart !== "function") return;
    const canvas = document.getElementById("chart-xr-hardware");
    if (!canvas) return;

    destroyChart("xr");
    const ctx = canvas.getContext("2d");
    const noteEl = document.getElementById("xr-chart-note");

    if (currentXrTab === "ship") {
      if (noteEl) {
        noteEl.textContent =
          "資料來源：IDC、Counterpoint Research、Omdia、Treeview 公開追蹤數據彙整。2026–2027 眼部穿戴含無螢幕 AI 眼鏡與輕量顯示眼鏡產業預測（近 1,700 萬 / 逾 2,500 萬台）。";
      }
      charts.xr = new window.Chart(ctx, {
        type: "bar",
        data: {
          labels: ["2021 (頭顯高峰)", "2024", "2025 (分岔轉折)", "2026 (預估)"],
          datasets: [
            {
              label: "全球 VR / MR 封閉頭顯出貨（百萬台）",
              data: [11.2, 7.5, 4.3, 3.2],
              backgroundColor: palette.rose,
              borderRadius: 6
            },
            {
              label: "全球 AI 智慧眼鏡／眼部穿戴出貨（百萬副）",
              data: [0.3, 2.0, 8.7, 17.0],
              backgroundColor: palette.green,
              borderRadius: 6
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { labels: { color: palette.text } },
            tooltip: {
              backgroundColor: palette.tooltipBg,
              callbacks: { label: (c) => ` ${c.dataset.label}: 約 ${c.raw} 百萬台/副` }
            }
          },
          scales: {
            x: { grid: { display: false }, ticks: { color: palette.text } },
            y: {
              grid: { color: palette.grid },
              ticks: { color: palette.muted, callback: (v) => v + "M" }
            }
          }
        }
      });
    } else {
      if (noteEl) {
        noteEl.textContent =
          "資料來源：IDC 2026 年 Q2 廣義 XR 設備追蹤口徑（涵蓋無螢幕語音／攝影 AI 眼鏡）。無螢幕 AI 眼鏡佔比由 2025Q2 的 61.9% 攀升至 2026Q2 的 70.3%。";
      }
      charts.xr = new window.Chart(ctx, {
        type: "doughnut",
        data: {
          labels: ["無螢幕 AI 智慧眼鏡 (70.3%)", "輕量顯示 AR / ER 眼鏡與 MR/VR 頭顯 (29.7%)"],
          datasets: [
            {
              data: [70.3, 29.7],
              backgroundColor: [palette.green, palette.indigo],
              borderWidth: 0,
              hoverOffset: 8
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "60%",
          plugins: {
            legend: { position: "bottom", labels: { color: palette.text, padding: 16 } },
            tooltip: {
              backgroundColor: palette.tooltipBg,
              callbacks: { label: (c) => ` 佔比：${c.raw}%` }
            }
          }
        }
      });
    }
  }

  function switchXrTab(tab) {
    currentXrTab = tab;
    document.querySelectorAll("[data-xr-tab]").forEach((btn) => {
      const isMatch = btn.dataset.xrTab === tab;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });
    renderWidget4();
  }

  // =========================================================================
  // 6. Widget 06: Web3 Crash Drawdown Chart
  // =========================================================================
  function renderWidget5() {
    if (typeof window.Chart !== "function") return;
    const canvas = document.getElementById("chart-web3-crash");
    if (!canvas) return;

    destroyChart("web3");
    charts.web3 = new window.Chart(canvas.getContext("2d"), {
      type: "bar",
      data: {
        labels: ["The Sandbox (SAND)", "Decentraland (MANA)", "Matterport (退市市值較高點)"],
        datasets: [
          {
            label: "自歷史高點累計蒸發幅度（%）",
            data: [99.7, 99.16, 72.9],
            backgroundColor: [palette.rose, "rgba(185, 28, 28, 0.78)", palette.ochre],
            borderRadius: 6,
            barPercentage: 0.55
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
            backgroundColor: palette.tooltipBg,
            callbacks: { label: (c) => ` 較高點縮水 -${c.raw}%` }
          }
        },
        scales: {
          x: {
            max: 100,
            grid: { color: palette.grid },
            ticks: { color: palette.muted, callback: (v) => "-" + v + "%" }
          },
          y: {
            grid: { display: false },
            ticks: { color: palette.text, font: { weight: "600" } }
          }
        }
      }
    });
  }

  // =========================================================================
  // 7. Wire Listeners & Init
  // =========================================================================
  function init() {
    document.querySelectorAll("[data-phase]").forEach((btn) => {
      btn.addEventListener("click", () => selectTimelinePhase(Number(btn.dataset.phase)));
    });

    document.querySelectorAll("[data-div-filter]").forEach((btn) => {
      btn.addEventListener("click", () => setDivergenceFilter(btn.dataset.divFilter));
    });

    document.querySelectorAll("[data-meta-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchMetaTab(btn.dataset.metaTab));
    });

    document.querySelectorAll("[data-ru-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchRuTab(btn.dataset.ruTab));
    });

    document.querySelectorAll("[data-xr-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchXrTab(btn.dataset.xrTab));
    });

    selectTimelinePhase(0);
    renderWidget1();
    renderWidget2();
    renderWidget3();
    renderWidget4();
    renderWidget5();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
