(function () {
  "use strict";

  const toastEl = document.getElementById("guide-toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2200);
  }

  // 1. Copy code buttons
  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.copyTarget;
      const el = targetId ? document.getElementById(targetId) : null;
      if (!el) return;
      const text = el.innerText;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast("已複製程式碼到剪貼簿"))
          .catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    });
  });

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      showToast("已複製程式碼到剪貼簿");
    } catch (_) {
      showToast("複製失敗，請手動選取");
    }
    document.body.removeChild(textarea);
  }

  // 2. Interactive Widget 1: Flutter 3-Layer / 3-Tree / Single-Pass Layout tabs
  const archTabs = Array.from(document.querySelectorAll("[data-arch-tab]"));
  const archPanels = {
    layers: document.getElementById("arch-panel-layers"),
    trees: document.getElementById("arch-panel-trees"),
    layout: document.getElementById("arch-panel-layout")
  };

  function setArchTab(activeKey) {
    archTabs.forEach((btn) => {
      const isMatch = btn.dataset.archTab === activeKey;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });
    Object.keys(archPanels).forEach((key) => {
      if (archPanels[key]) {
        archPanels[key].hidden = key !== activeKey;
      }
    });
  }

  archTabs.forEach((btn) => {
    btn.addEventListener("click", () => setArchTab(btn.dataset.archTab));
  });

  const archDetails = {
    framework:
      "<p><strong>Framework 框架層（Dart）：</strong>完全以 Dart 撰寫，提供開發者日常接觸的宣告式 Widget、手勢識別、動畫控制器與佈局協議。自 Flutter 3.47–3.50 起，<code>material_ui</code> 與 <code>cupertino_ui</code> 已正式解耦為獨立套件，可按週迭代不受 SDK 核心發版限制。</p>",
    engine:
      "<p><strong>Engine 引擎層（C/C++）：</strong>核心動力所在，內建 Dart VM/AOT Runtime、Impeller 與 Skia 渲染管線、文字排版引擎與除錯協議。Impeller 在建置期預編譯著色器，大幅消除首次動畫卡頓。</p>",
    embedder:
      "<p><strong>Embedder 嵌入層（平台原生）：</strong>以各平台原生語言（Swift/ObjC、Kotlin/Java、C++、JS/Wasm）實作，向作業系統取得繪圖表面（Surface）、輸入事件、字型與系統外掛橋接通道。</p>"
  };

  const layerButtons = Array.from(document.querySelectorAll("[data-arch-layer]"));
  const archDetailBox = document.getElementById("arch-detail-box");

  function setArchLayer(key) {
    if (archDetailBox && archDetails[key]) {
      archDetailBox.innerHTML = archDetails[key];
    }
    layerButtons.forEach((btn) => {
      const isMatch = btn.dataset.archLayer === key;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });
  }

  layerButtons.forEach((btn) => {
    btn.addEventListener("click", () => setArchLayer(btn.dataset.archLayer));
  });

  // 3. Interactive Widget 2: Benchmark tabs (120Hz vs Stack Overflow 2026)
  const benchTabs = Array.from(document.querySelectorAll("[data-bench-tab]"));
  const benchPanels = {
    scroll: document.getElementById("bench-panel-scroll"),
    lang: document.getElementById("bench-panel-lang")
  };

  let scrollChart = null;
  let langChart = null;
  let backendChart = null;

  function setBenchTab(activeKey) {
    benchTabs.forEach((btn) => {
      const isMatch = btn.dataset.benchTab === activeKey;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });
    Object.keys(benchPanels).forEach((key) => {
      if (benchPanels[key]) {
        benchPanels[key].hidden = key !== activeKey;
      }
    });
    if (activeKey === "scroll" && scrollChart) scrollChart.resize();
    if (activeKey === "lang" && langChart) langChart.resize();
  }

  benchTabs.forEach((btn) => {
    btn.addEventListener("click", () => setBenchTab(btn.dataset.benchTab));
  });

  // 4. Initialize Chart.js Visualizations (palette synced with Supercharge Book Jacket tokens)
  function initCharts() {
    if (typeof window.Chart !== "function") return;

    const textColor = "#3B4252";
    const gridColor = "rgba(22, 36, 71, 0.09)";

    const ctxScroll = document.getElementById("scrollChart");
    if (ctxScroll) {
      scrollChart = new window.Chart(ctxScroll, {
        type: "bar",
        data: {
          labels: ["FPS (越高越好)", "Release 包體 (MB)", "捲動記憶體增長 (MB)"],
          datasets: [
            {
              label: "Flutter (Impeller)",
              data: [117.75, 41.6, 14.0],
              backgroundColor: "#162447",
              borderRadius: 6
            },
            {
              label: "Kotlin (Compose)",
              data: [119.84, 13.3, 6.33],
              backgroundColor: "#2E6F5E",
              borderRadius: 6
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { labels: { color: textColor, font: { size: 12 } } },
            tooltip: { mode: "index", intersect: false }
          },
          scales: {
            x: { ticks: { color: textColor, font: { size: 11 } }, grid: { display: false } },
            y: { ticks: { color: textColor }, grid: { color: gridColor } }
          }
        }
      });
    }

    const ctxLang = document.getElementById("langChart");
    if (ctxLang) {
      langChart = new window.Chart(ctxLang, {
        type: "bar",
        data: {
          labels: [
            "C# (語言)",
            "ASP.NET Core (Web 框架第 4)",
            "Kotlin Multiplatform 採用率 (JetBrains)",
            "Dart (語言)"
          ],
          datasets: [
            {
              label: "比例 (%)",
              data: [27.1, 19.9, 18.0, 4.9],
              backgroundColor: ["#162447", "#2E6F5E", "#B4690E", "#4A6FA5"],
              borderRadius: 6
            }
          ]
        },
        options: {
          indexAxis: "y",
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: (ctx) => ctx.parsed.x + "%" } }
          },
          scales: {
            x: {
              ticks: { color: textColor, callback: (v) => v + "%" },
              grid: { color: gridColor }
            },
            y: { ticks: { color: textColor, font: { size: 12 } }, grid: { display: false } }
          }
        }
      });
    }

    const ctxBackend = document.getElementById("backendChart");
    if (ctxBackend) {
      backendChart = new window.Chart(ctxBackend, {
        type: "radar",
        data: {
          labels: ["高併發吞吐", "企業身分合規", "ORM / 向量查詢", "人才庫規模", "Flutter 整合速度"],
          datasets: [
            {
              label: "ASP.NET Core (.NET 10/11)",
              data: [98, 98, 95, 90, 75],
              borderColor: "#2E6F5E",
              backgroundColor: "rgba(46, 111, 94, 0.18)",
              borderWidth: 2
            },
            {
              label: "Dart (Serverpod / Frog)",
              data: [62, 50, 60, 35, 96],
              borderColor: "#162447",
              backgroundColor: "rgba(22, 36, 71, 0.16)",
              borderWidth: 2
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: "bottom", labels: { color: textColor, font: { size: 12 } } }
          },
          scales: {
            r: {
              suggestedMin: 0,
              suggestedMax: 100,
              ticks: { display: false },
              pointLabels: { color: textColor, font: { size: 11 } },
              grid: { color: gridColor },
              angleLines: { color: gridColor }
            }
          }
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCharts);
  } else {
    initCharts();
  }
})();
