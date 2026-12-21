    (function () {
      'use strict';

      // =========================================================================
      // Utility: Theme Toggle & Standalone HTML Download
      // =========================================================================
      function showToast(msg) {
        const box = document.getElementById('toastBox');
        const text = document.getElementById('toastMessage');
        if (!box || !text) return;
        text.textContent = msg;
        box.classList.remove('opacity-0', 'translate-y-2');
        box.classList.add('opacity-100', 'translate-y-0');
        clearTimeout(box._timer);
        box._timer = setTimeout(() => {
          box.classList.add('opacity-0', 'translate-y-2');
          box.classList.remove('opacity-100', 'translate-y-0');
        }, 2600);
      }

      function isDarkMode() {
        return false;
      }

      function setupThemeAndDownload() {
        // Respect system preference initially
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
          document.documentElement.classList.add('dark');
        }

        const themeBtn = document.getElementById('themeToggleBtn');
        if (themeBtn) {
          themeBtn.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
            redrawAllWidgets();
        const jumpLinks = Array.from(document.querySelectorAll("#vpimp-root .vpimp-jump-link"));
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

          });
        }

        const dlBtn = document.getElementById('downloadHtmlBtn');
        if (dlBtn) {
          dlBtn.addEventListener('click', () => {
            try {
              const htmlContent = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
              const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'VPIMP_DepthAnything_AppleSpatial_Report.html';
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              setTimeout(() => URL.revokeObjectURL(url), 1000);
              showToast('已開始下載完整互動式 HTML 研究報告');
            } catch (err) {
              console.error('Download error:', err);
              showToast('下載失敗，請嘗試使用瀏覽器另存新檔');
            }
          });
        }
      }

      // Helper for HiDPI Canvas sizing
      function prepCanvas(canvas) {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(200, Math.floor(rect.width));
        const h = Math.max(150, Math.floor(rect.height));
        if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
          canvas.width = Math.floor(w * dpr);
          canvas.height = Math.floor(h * dpr);
        }
        const ctx = canvas.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return { ctx, w, h };
      }

      // =========================================================================
      // WIDGET 1: 2024–2026 Model Evolution Pareto Explorer
      // =========================================================================
      const w1Models = [
        {
          id: 'dav2s', name: 'DAv2-Small', fullName: 'Depth Anything V2-Small (VPIMP)', year: '2024.06',
          x: 0.90, y: 0.56, r: 10, color: '#4f46e5', cat: ['all', 'realtime'],
          tag: '2024 • VPIMP 基準', license: 'Apache-2.0',
          scale: '相對逆深度', temporal: '單幀（需外部 EMA）', speed: '24.8M / ANE 24.6–33.9 ms', vp: '極高（現用基準）',
          desc: 'DINOv2 ViT-S + DPT，經 1.3B 全合成教師與 6,200 萬無標註影像蒸餾。49.8 MB Core ML 模型於 ANE 僅需 ~30 ms，透明表面與細部結構較 V1 大幅躍升。'
        },
        {
          id: 'vda', name: 'VDA / oVDA', fullName: 'Video Depth Anything & oVDA', year: '2025',
          x: 0.80, y: 0.74, r: 11, color: '#0ea5e9', cat: ['all', 'realtime'],
          tag: 'CVPR 2025 • 時序串流', license: '開源',
          scale: '相對／度量雙版本', temporal: '原生超長影片一致 (TAE 1.09)', speed: '28.4M / 30–42 FPS (Jetson 20 FPS)', vp: '高（理想升級候選）',
          desc: '凍結 DAv2 編碼器並以 4 層時空注意力頭搭配關鍵幀重疊混合消除閃爍；線上串流版 oVDA 在邊緣裝置達 20 FPS，能從源頭消除 EMA 拖影。'
        },
        {
          id: 'da3', name: 'DA3 (S/B/G)', fullName: 'Depth Anything 3 (ByteDance Seed)', year: '2025.11',
          x: 0.65, y: 0.82, r: 14, color: '#2563eb', cat: ['all', 'realtime', 'metric'],
          tag: '2025.11 • 任意視角統一', license: 'S/B Apache-2.0',
          scale: '相對／嵌套度量 (1.40B)', temporal: '原生多視角 + DA3-Streaming', speed: 'S 0.03B / B 0.11B / G 1.15B', vp: '中高（適 S/B 移植）',
          desc: '以單一標準 DINOv2 與跨視角注意力、Dual-DPT 同時預測深度與射線圖，相機姿態超越 VGGT 35.7%–44.3%，幾何準確率提升 23.6%–25.1%。'
        },
        {
          id: 'dp2', name: 'Depth Pro 2', fullName: 'Apple Depth Pro 2 (S / H+)', year: '2026.11',
          x: 0.78, y: 0.92, r: 13, color: '#10b981', cat: ['all', 'realtime', 'metric'],
          tag: '2026.11 • 帕累托前緣', license: '附程式與權重',
          scale: '絕對度量（免 EXIF）', temporal: '無緩衝 KV Cache 串流 (44 ms)', speed: 'S (24.3M) 44.8 FPS @1080p', vp: '極高潛力（適 M5）',
          desc: '換裝 DINOv3 與長邊正規化 2D RoPE，支援原生解析度推論與因果串流；焦距估計 δ25 達 88.6%，刷新單圖／影片邊界 F1 與時序抖動紀錄。'
        },
        {
          id: 'sharp', name: 'Apple SHARP', fullName: 'Apple SHARP (單圖前饋 3DGS)', year: '2026',
          x: 0.36, y: 0.90, r: 15, color: '#9333ea', cat: ['all', 'metric'],
          tag: 'ICLR 2026 • 單圖 3DGS', license: '研究自訂授權',
          scale: '絕對度量 3DGS', temporal: '單圖鄰近多視角一致', speed: 'GPU <1 s / 渲染 >100 FPS', vp: '靜態空間場景極佳',
          desc: '整合 Depth Pro 骨幹單次前饋於 1 秒內輸出 3D 高斯場景（M4 Max Core ML 約 1.9 s），LPIPS 降低 25%–34%，高度契合空間場景前傾環顧體驗。'
        },
        {
          id: 'adepth', name: 'αDepth', fullName: 'Disney Research αDepth', year: '2026',
          x: 0.50, y: 0.78, r: 11, color: '#f59e0b', cat: ['all', 'stereo'],
          tag: 'NeurIPS 2026 • 軟邊界', license: '學術發表',
          scale: '依賴輸入深度圖', temporal: '單幀影像級', speed: '單次前饋外掛分解', vp: '雙層軟邊界借鏡方向',
          desc: '提出圓形 Alpha 表徵（CAR）消除 Alpha 凹谷偽影，在全場景髮絲、皮毛與散景軟邊界同步分解前／背景雙層顏色與深度，徹底解決滲色。'
        },
        {
          id: 'elastic3d', name: 'Elastic3D', fullName: 'Elastic3D (無深度單步 SVD)', year: '2026',
          x: 0.20, y: 0.88, r: 14, color: '#ec4899', cat: ['all', 'stereo'],
          tag: 'CVPR 2026 • 端到端生成', license: '學術發表',
          scale: '連續中位數視差 δ', temporal: '影片潛在空間原生一致', speed: '單步去噪 SVD（離線／雲端）', vp: '僅適雲端／離線轉檔',
          desc: '捨棄顯式深度估計與形變，以單步 SVD 搭配對極線注意力引導 VAE 解碼器直接合成右眼，專克酒杯折射與反光地板等傳統 DIBR 無解材質。'
        }
      ];

      let w1ActiveFilter = 'all';
      let w1SelectedId = 'dav2s';
      let w1NodeCoords = [];

      function updateW1Detail(m) {
        document.getElementById('w1Tag').textContent = m.tag;
        document.getElementById('w1License').textContent = m.license;
        document.getElementById('w1Title').textContent = m.fullName;
        document.getElementById('w1Desc').textContent = m.desc;
        document.getElementById('w1Scale').textContent = m.scale;
        document.getElementById('w1Temporal').textContent = m.temporal;
        document.getElementById('w1Speed').textContent = m.speed;
        document.getElementById('w1VP').textContent = m.vp;
      }

      function drawWidget1() {
        const canvas = document.getElementById('w1Canvas');
        if (!canvas) return;
        const { ctx, w, h } = prepCanvas(canvas);
        const dark = isDarkMode();

        ctx.clearRect(0, 0, w, h);
        const pad = { l: 44, r: 24, t: 24, b: 36 };
        const pw = w - pad.l - pad.r;
        const ph = h - pad.t - pad.b;

        // Grid
        ctx.strokeStyle = dark ? 'rgba(148,163,184,0.12)' : 'rgba(100,116,139,0.14)';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 4; i++) {
          const gy = pad.t + (ph * i) / 4;
          ctx.beginPath(); ctx.moveTo(pad.l, gy); ctx.lineTo(pad.l + pw, gy); ctx.stroke();
          const gx = pad.l + (pw * i) / 4;
          ctx.beginPath(); ctx.moveTo(gx, pad.t); ctx.lineTo(gx, pad.t + ph); ctx.stroke();
        }

        // Pareto Frontier Curve Hint
        ctx.save();
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = dark ? 'rgba(16,185,129,0.35)' : 'rgba(16,185,129,0.45)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(pad.l + pw * 0.20, pad.t + ph * (1 - 0.88));
        ctx.quadraticCurveTo(pad.l + pw * 0.65, pad.t + ph * (1 - 0.96), pad.l + pw * 0.90, pad.t + ph * (1 - 0.56));
        ctx.stroke();
        ctx.restore();

        // Axes Labels
        ctx.fillStyle = dark ? '#94a3b8' : '#64748b';
        ctx.font = '11px Inter, "Noto Sans TC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('← 離線／秒級推論　　　即時推論速度與裝置端適配度　　　即時串流 (ANE/GPU) →', pad.l + pw / 2, h - 10);

        ctx.save();
        ctx.translate(14, pad.t + ph / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillText('幾何邊界 / 時序 / 多視角保真度 →', 0, 0);
        ctx.restore();

        // Draw Nodes
        w1NodeCoords = [];
        const visible = w1Models.filter(m => m.cat.includes(w1ActiveFilter));
        visible.forEach(m => {
          const cx = pad.l + m.x * pw;
          const cy = pad.t + (1 - m.y) * ph;
          const selected = m.id === w1SelectedId;
          w1NodeCoords.push({ m, cx, cy, r: m.r + 6 });

          if (selected) {
            ctx.beginPath();
            ctx.arc(cx, cy, m.r + 7, 0, Math.PI * 2);
            ctx.fillStyle = m.color + '33';
            ctx.fill();
            ctx.strokeStyle = m.color;
            ctx.lineWidth = 2;
            ctx.stroke();
          }

          ctx.beginPath();
          ctx.arc(cx, cy, m.r, 0, Math.PI * 2);
          ctx.fillStyle = m.color;
          ctx.fill();
          ctx.strokeStyle = dark ? '#0f172a' : '#ffffff';
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.fillStyle = dark ? '#f1f5f9' : '#0f172a';
          ctx.font = (selected ? '700 ' : '600 ') + '11px Inter, "Noto Sans TC", sans-serif';
          ctx.textAlign = m.x > 0.78 ? 'right' : 'left';
          const lx = m.x > 0.78 ? cx - m.r - 6 : cx + m.r + 6;
          ctx.fillText(m.name, lx, cy + 4);
        });
      }

      function setupWidget1() {
        const canvas = document.getElementById('w1Canvas');
        const filterBtns = document.querySelectorAll('.w1-filter-btn');
        filterBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            w1ActiveFilter = btn.dataset.filter;
            filterBtns.forEach(b => {
              b.className = 'w1-filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 transition';
            });
            btn.className = 'w1-filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white transition';
            const firstMatch = w1Models.find(m => m.cat.includes(w1ActiveFilter));
            if (firstMatch && !w1Models.find(m => m.id === w1SelectedId && m.cat.includes(w1ActiveFilter))) {
              w1SelectedId = firstMatch.id;
              updateW1Detail(firstMatch);
            }
            drawWidget1();
          });
        });

        if (canvas) {
          canvas.addEventListener('click', (e) => {
            const rect = canvas.getBoundingClientRect();
            const mx = e.clientX - rect.left;
            const my = e.clientY - rect.top;
            let best = null, bestDist = 36;
            w1NodeCoords.forEach(n => {
              const d = Math.hypot(mx - n.cx, my - n.cy);
              if (d < bestDist) { bestDist = d; best = n.m; }
            });
            if (best) {
              w1SelectedId = best.id;
              updateW1Detail(best);
              drawWidget1();
            }
          });
        }
        updateW1Detail(w1Models[0]);
      }

      // =========================================================================
      // WIDGET 2: Depth Strength, Focus Plane & Vision Pro VAC Simulator
      // =========================================================================
      function drawWidget2() {
        const canvas = document.getElementById('w2Canvas');
        if (!canvas) return;
        const { ctx, w, h } = prepCanvas(canvas);
        const dark = isDarkMode();

        const zScreen = parseFloat(document.getElementById('w2ScreenSlider').value);
        const zObj = parseFloat(document.getElementById('w2FocusSlider').value);
        const strength = parseFloat(document.getElementById('w2StrengthSlider').value);

        // Optical calculations
        const dAccomm = 0.50; // Vision Pro ~2.0 m fixed focal plane
        const dVergence = 1.0 / zObj;
        const vac = dVergence - dAccomm; // Diopters
        const absVac = Math.abs(vac);

        // Stereo disparity on 4K 60 deg FOV screen (W=3840, B=0.064m)
        const fPx = 3840 / (2 * Math.tan((30 * Math.PI) / 180));
        const baseDispPx = fPx * 0.064 * (1 / zScreen - 1 / zObj);
        const dispPx = baseDispPx * strength;
        const dispPct = (dispPx / 3840) * 100;

        // Banach slope model (base A=20px, sigma=30px at S=1.0 -> |d'|max = A/(sigma*sqrt(e)) ~ 0.404)
        const maxSlope = (20 * strength) / (30 * Math.sqrt(Math.E));
        const converged = maxSlope < 1.0;

        // Update readouts
        document.getElementById('w2ScreenVal').textContent = `${zScreen.toFixed(1)} m (${(1/zScreen).toFixed(2)} D)`;
        const popLabel = zObj < zScreen - 0.05 ? `出屏至 ${zObj.toFixed(1)} m` : (zObj > zScreen + 0.05 ? `入屏至 ${zObj.toFixed(1)} m` : `貼齊銀幕 ${zObj.toFixed(1)} m`);
        document.getElementById('w2FocusVal').textContent = popLabel;
        document.getElementById('w2StrengthVal').textContent = `${strength.toFixed(1)}× (${Math.round(20 * strength)} px)`;

        const vacEl = document.getElementById('w2VacReadout');
        vacEl.textContent = `${vac >= 0 ? '+' : ''}${vac.toFixed(2)} D`;
        vacEl.className = 'font-mono text-sm font-bold ' + (absVac <= 0.25 ? 'text-emerald-600 dark:text-emerald-400' : (absVac <= 0.30 ? 'text-amber-600 dark:text-amber-400' : 'text-rose-600 dark:text-rose-400'));

        document.getElementById('w2DispReadout').textContent = `${dispPx >= 0 ? '+' : ''}${dispPx.toFixed(1)} px (${dispPct >= 0 ? '+' : ''}${dispPct.toFixed(2)}%)`;

        const slopeEl = document.getElementById('w2SlopeReadout');
        slopeEl.textContent = converged ? `${maxSlope.toFixed(2)} (< 1 收斂)` : `${maxSlope.toFixed(2)} (≥ 1 發散!)`;
        slopeEl.className = 'font-mono font-bold ' + (converged ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400');

        const errEl = document.getElementById('w2ErrReadout');
        errEl.textContent = converged ? `~${(0.11 * Math.pow(strength, 2)).toFixed(2)} px` : '震盪拉扯 (>25 px)';

        const badge = document.getElementById('w2StatusBadge');
        if (!converged) {
          badge.className = 'p-3 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300 font-medium leading-snug';
          badge.textContent = '⚠ 景深強度過高：邊緣斜率 |δ′| ≥ 1 違反 Banach 收斂條件，3 次不動點 DIBR 將於遮擋處產生邊緣拉伸。';
        } else if (absVac > 0.30) {
          badge.className = 'p-3 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300 font-medium leading-snug';
          badge.textContent = zObj < 1.25
            ? '⚠ 超出 Percival 舒適區（VAC > +0.30 D）：過度出屏易引發劇烈眼壓不適與立體視窗違規（SWV）。'
            : '⚠ 超出 Percival 舒適區（VAC < -0.30 D）：過度入屏且遠景視差大，容易造成眼球疲勞。';
        } else if (Math.abs(dispPx) > 64) {
          badge.className = 'p-3 rounded-lg bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 font-medium leading-snug';
          badge.textContent = '△ 視差超過 Lambooij 1°（64 px@4K）建議上限：短時間具衝擊力，但長時間觀影建議調降強度。';
        } else {
          badge.className = 'p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 font-medium leading-snug';
          badge.textContent = absVac < 0.08
            ? '✓ 最佳光學甜蜜點：主體輻輳深度貼合 Vision Pro 2.0 m 光學焦面，VAC 近乎為零且 3 步 DIBR 精準收斂。'
            : '✓ 位於 Percival 視覺舒適區（1.25–5.00 m）內，雙眼融合自然穩定。';
        }

        // Draw Top-Down Optical Diagram
        ctx.clearRect(0, 0, w, h);
        const padL = 56, padR = 24, midY = h * 0.50;
        const maxM = 6.0;
        const toX = (m) => padL + ((m / maxM) * (w - padL - padR));

        // Percival Comfort Zone Band (1.25m - 5.0m)
        const x125 = toX(1.25), x500 = toX(5.0);
        ctx.fillStyle = dark ? 'rgba(16,185,129,0.10)' : 'rgba(16,185,129,0.12)';
        ctx.fillRect(x125, 22, x500 - x125, h - 52);

        // Sharp ±0.25D Zone (1.33m - 4.0m)
        const x133 = toX(1.33), x400 = toX(4.0);
        ctx.fillStyle = dark ? 'rgba(16,185,129,0.12)' : 'rgba(16,185,129,0.14)';
        ctx.fillRect(x133, 22, x400 - x133, h - 52);

        // Axis Line & Meter Ticks
        ctx.strokeStyle = dark ? '#334155' : '#cbd5e1';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(padL, h - 30); ctx.lineTo(w - padR, h - 30); ctx.stroke();
        ctx.fillStyle = dark ? '#94a3b8' : '#64748b';
        ctx.font = '10px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        for (let m = 0; m <= 6; m++) {
          const tx = toX(m);
          ctx.beginPath(); ctx.moveTo(tx, h - 34); ctx.lineTo(tx, h - 26); ctx.stroke();
          ctx.fillText(m + 'm', tx, h - 12);
        }

        // Vision Pro Fixed Focal Plane at 2.0m
        const xFocus = toX(2.0);
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(xFocus, 22); ctx.lineTo(xFocus, h - 30); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = '#10b981';
        ctx.font = '600 10px Inter, "Noto Sans TC", sans-serif';
        ctx.fillText('光學焦面 2.0m (0.50D)', xFocus, 15);

        // Eyes (Left & Right)
        const eyeX = toX(0.15);
        const eyeSpread = 22;
        [midY - eyeSpread, midY + eyeSpread].forEach(ey => {
          ctx.beginPath();
          ctx.arc(eyeX, ey, 7, 0, Math.PI * 2);
          ctx.fillStyle = dark ? '#e2e8f0' : '#334155';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(eyeX + 3, ey, 3, 0, Math.PI * 2);
          ctx.fillStyle = '#4f46e5';
          ctx.fill();
        });
        ctx.fillStyle = dark ? '#cbd5e1' : '#475569';
        ctx.font = '600 10px Inter, "Noto Sans TC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('雙眼', eyeX, midY + eyeSpread + 18);

        // Virtual Screen Plane Z0
        const xScr = toX(zScreen);
        ctx.strokeStyle = '#6366f1';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(xScr, 36); ctx.lineTo(xScr, h - 46); ctx.stroke();
        ctx.fillStyle = '#6366f1';
        ctx.fillText(`巨幕 Z₀=${zScreen.toFixed(1)}m`, xScr, h - 36);

        // Vergence Rays to Perceived Object Depth
        const xObj = toX(zObj);
        ctx.strokeStyle = absVac > 0.30 ? 'rgba(244,63,94,0.7)' : 'rgba(14,165,233,0.75)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(eyeX + 4, midY - eyeSpread); ctx.lineTo(xObj, midY);
        ctx.moveTo(eyeX + 4, midY + eyeSpread); ctx.lineTo(xObj, midY);
        ctx.stroke();

        // Perceived Object Node
        ctx.beginPath();
        ctx.arc(xObj, midY, 8, 0, Math.PI * 2);
        ctx.fillStyle = absVac > 0.30 ? '#f43f5e' : '#0ea5e9';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
        ctx.font = '700 11px Inter, "Noto Sans TC", sans-serif';
        ctx.fillText(`主體 ${zObj.toFixed(1)}m`, xObj, midY - 14);
      }

      function setupWidget2() {
        ['w2ScreenSlider', 'w2FocusSlider', 'w2StrengthSlider'].forEach(id => {
          const el = document.getElementById(id);
          if (el) el.addEventListener('input', drawWidget2);
        });
      }

      // =========================================================================
      // WIDGET 3: 12 Hz GPU EMA & Scene-Cut Snap Simulator
      // =========================================================================
      let w3Noise = [];
      function generateW3Noise() {
        w3Noise = [];
        for (let i = 0; i < 60; i++) {
          // Box-Muller approximate Gaussian noise
          const u1 = Math.max(1e-6, Math.random());
          const u2 = Math.random();
          const z = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
          w3Noise.push(z * 0.055);
        }
      }

      function drawWidget3() {
        const canvas = document.getElementById('w3Canvas');
        if (!canvas) return;
        const { ctx, w, h } = prepCanvas(canvas);
        const dark = isDarkMode();

        const alpha = parseFloat(document.getElementById('w3AlphaSlider').value);
        const snapEnabled = document.getElementById('w3SceneCutToggle').checked;
        const dtMs = 83.333; // 12 Hz

        // Analytical Metrics
        const noiseStdRatio = Math.sqrt(alpha / (2 - alpha));
        const noiseDropPct = (1 - noiseStdRatio) * 100;
        const n90 = alpha >= 0.999 ? 1 : Math.log(0.1) / Math.log(1 - alpha);
        const settlingMs = n90 * dtMs;
        const frames24 = (settlingMs / 1000) * 24;
        const groupDelaySec = ((1 - alpha) / alpha) * (dtMs / 1000);
        const haloPx = groupDelaySec * 384; // 10% of 4K width per sec

        let modeTag = alpha <= 0.2 ? '極強平滑／高延遲' : (alpha <= 0.55 ? '中度平衡' : '低平滑／高靈敏');
        document.getElementById('w3AlphaVal').textContent = `α = ${alpha.toFixed(2)}（${modeTag}）`;
        document.getElementById('w3NoiseDrop').textContent = `-${noiseDropPct.toFixed(1)}%`;
        document.getElementById('w3Settling').textContent = `${Math.round(settlingMs)} ms`;
        document.getElementById('w3Frames').textContent = `約 ${frames24.toFixed(1)} 幀 (@24fps)`;
        document.getElementById('w3Halo').textContent = `${Math.round(haloPx)} px`;

        const cutEl = document.getElementById('w3CutStatus');
        if (snapEnabled) {
          cutEl.textContent = '已即時重置 (83 ms)';
          cutEl.className = 'font-bold text-sm text-emerald-600 dark:text-emerald-400';
        } else {
          cutEl.textContent = alpha < 0.35 ? '⚠ 嚴重跨鏡頭鬼影' : '輕微切鏡殘影';
          cutEl.className = 'font-bold text-sm text-rose-600 dark:text-rose-400';
        }

        // Build 60-step signal (5.0 seconds at 12 Hz):
        // 0..23: steady ~0.28, 24: Scene Cut -> 0.80, 42..59: smooth object move down to 0.45
        const raw = [];
        const ema = [];
        let snapIdx = -1;
        for (let i = 0; i < 60; i++) {
          let base = 0.28;
          if (i >= 24 && i < 42) base = 0.80;
          else if (i >= 42) base = 0.80 - Math.min(1, (i - 42) / 6) * 0.36;
          const val = Math.max(0.05, Math.min(0.95, base + (w3Noise[i] || 0)));
          raw.push(val);

          if (i === 0) {
            ema.push(val);
          } else {
            const mad = Math.abs(val - raw[i - 1]);
            const effAlpha = (snapEnabled && mad > 0.16) ? 1.0 : alpha;
            if (snapEnabled && mad > 0.16 && i === 24) snapIdx = i;
            ema.push(effAlpha * val + (1 - effAlpha) * ema[i - 1]);
          }
        }

        ctx.clearRect(0, 0, w, h);
        const pad = { l: 42, r: 18, t: 24, b: 30 };
        const pw = w - pad.l - pad.r;
        const ph = h - pad.t - pad.b;
        const toX = (i) => pad.l + (i / 59) * pw;
        const toY = (v) => pad.t + (1 - v) * ph;

        // Grid
        ctx.strokeStyle = dark ? 'rgba(148,163,184,0.12)' : 'rgba(100,116,139,0.14)';
        ctx.lineWidth = 1;
        [0, 0.25, 0.5, 0.75, 1].forEach(v => {
          const y = toY(v);
          ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + pw, y); ctx.stroke();
        });

        // Scene Cut vertical marker at i=24 (2.0s)
        const cutX = toX(24);
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(cutX, pad.t); ctx.lineTo(cutX, pad.t + ph); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = '#f59e0b';
        ctx.font = '600 10px Inter, "Noto Sans TC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('鏡頭硬切 (MAD > 0.16)', cutX, 14);

        // Raw Noisy Depth Line
        ctx.strokeStyle = dark ? 'rgba(148,163,184,0.45)' : 'rgba(100,116,139,0.45)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        raw.forEach((v, i) => {
          if (i === 0) ctx.moveTo(toX(i), toY(v));
          else ctx.lineTo(toX(i), toY(v));
        });
        ctx.stroke();

        // GPU EMA Output Line
        ctx.strokeStyle = '#0ea5e9';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ema.forEach((v, i) => {
          if (i === 0) ctx.moveTo(toX(i), toY(v));
          else ctx.lineTo(toX(i), toY(v));
        });
        ctx.stroke();

        // Highlight Snap Point
        if (snapIdx >= 0) {
          ctx.beginPath();
          ctx.arc(toX(snapIdx), toY(ema[snapIdx]), 5.5, 0, Math.PI * 2);
          ctx.fillStyle = '#10b981';
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        // Axis Labels & Legend
        ctx.fillStyle = dark ? '#94a3b8' : '#64748b';
        ctx.font = '10px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        for (let s = 0; s <= 5; s++) {
          ctx.fillText(s + '.0s', pad.l + (s / 5) * pw, h - 10);
        }
        ctx.textAlign = 'right';
        ctx.fillText('1.0', pad.l - 6, pad.t + 4);
        ctx.fillText('0.5', pad.l - 6, pad.t + ph / 2 + 4);
        ctx.fillText('0.0', pad.l - 6, pad.t + ph + 4);

        // Legend top-right
        ctx.textAlign = 'right';
        ctx.font = '600 10px Inter, "Noto Sans TC", sans-serif';
        ctx.fillStyle = dark ? '#94a3b8' : '#64748b';
        ctx.fillText('— 原始 12Hz ANE 深度', pad.l + pw - 115, 14);
        ctx.fillStyle = '#0ea5e9';
        ctx.fillText('▬ GPU EMA 輸出', pad.l + pw, 14);
      }

      function setupWidget3() {
        generateW3Noise();
        const slider = document.getElementById('w3AlphaSlider');
        const toggle = document.getElementById('w3SceneCutToggle');
        const reseed = document.getElementById('w3ReseedBtn');
        if (slider) slider.addEventListener('input', drawWidget3);
        if (toggle) toggle.addEventListener('change', drawWidget3);
        if (reseed) reseed.addEventListener('click', () => { generateW3Noise(); drawWidget3(); });
      }

      // =========================================================================
      // WIDGET 4: Cross-Pipeline Viewpoint & Occlusion Comparator
      // =========================================================================
      const w4Configs = {
        crop: {
          badge: '傳統視差裁切 (2D 剛性平移)',
          title: '傳統視差裁切（Parallax Cropping）',
          latency: '微秒級 / 2D 平面',
          desc: '僅將整張平面影像做剛性水平平移與邊緣裁切，無真實物體曲面深度，且平移影像中心像素會破壞光軸對齊，極易誘發視覺暈眩。',
          steps: ['2D 原圖輸入', '整張水平平移', '邊緣裁切 (破壞光軸)'],
          note: '注意畫面邊緣出現黑色裁切區，且前景人物與後方山景之間完全沒有相對立體視差。'
        },
        vpimp: {
          badge: 'VPIMP 即時 DIBR (0.4 ms 單層扭曲)',
          title: 'VPIMP 即時 4K 影片 DIBR 管線',
          latency: '~0.4 ms / 90 Hz 影片',
          desc: '以 12 Hz ANE 估計 518×392 相對逆深度，經 5 點平滑與 3 次不動點後向扭曲合成雙眼視差。在極低延遲下實現真實立體層次，但不含生成式補洞。',
          steps: ['DAv2-Small (ANE)', '5點平滑 + EMA', '3次不動點 DIBR', 'CameraIndexSwitch'],
          note: '前景與背景已呈現清晰立體位移；當視角偏移拉大時，前景邊緣後方會出現像素拉伸（Edge Stretching）條紋。'
        },
        spatial_photo: {
          badge: 'Apple 空間照片 (LDI + 反遮擋補全)',
          title: 'Apple 空間照片（visionOS 2）',
          latency: '1–3 秒 / 靜態照片',
          desc: '透過高解析度量深度估計與語意分層（LDI／MPI），於裝置端神經補全前景位移後露出的背景色彩與深度，並以 Stereo HEIC 嚴守 WWDC24 四大光學準則。',
          steps: ['度量深度+焦距', '語意分層 LDI/MPI', '神經反遮擋補全', '極線校正', 'Stereo HEIC'],
          note: '前景與背景乾淨分離，原本被遮擋的後方山線與雲層由神經網路無縫填補；嚴格維持水平光軸對齊。'
        },
        spatial_scene: {
          badge: 'Apple 空間場景 / SHARP (3DGS 多視角)',
          title: 'Apple 空間場景／SHARP 路線（visionOS 26–27）',
          latency: '<1 秒生成 / >100 FPS',
          desc: '將單張 2D 照片直接重建為連續多視角三維體積或度量 3D 高斯潑濺（3DGS），支援身體前傾環顧、半透明枝葉自然透視，並於 iOS 27 支援大角度重構。',
          steps: ['計算景深 / 編碼器', '前饋 3DGS 生成', '多視角背景補全', '即時體積光柵渲染'],
          note: '具備最豐富的連續景深與透視縮放效果，連細微樹葉與半透明邊緣後方也能隨角度自然浮現天空與遠景。'
        }
      };

      let w4Mode = 'spatial_photo';

      function updateW4Panel() {
        const cfg = w4Configs[w4Mode];
        document.getElementById('w4Badge').textContent = cfg.badge;
        document.getElementById('w4PanelTitle').textContent = cfg.title;
        document.getElementById('w4Latency').textContent = cfg.latency;
        document.getElementById('w4PanelDesc').textContent = cfg.desc;
        document.getElementById('w4ArtifactNote').textContent = cfg.note;

        const stepsEl = document.getElementById('w4Steps');
        stepsEl.innerHTML = cfg.steps.map((s, idx) =>
          `<span class="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[11px] font-medium">${idx + 1}. ${s}</span>`
        ).join('');
      }

      function drawWidget4() {
        const canvas = document.getElementById('w4Canvas');
        if (!canvas) return;
        const { ctx, w, h } = prepCanvas(canvas);
        const anglePct = parseFloat(document.getElementById('w4AngleSlider').value); // -100..100
        const shift = anglePct / 100; // -1..1
        document.getElementById('w4AngleVal').textContent = `${anglePct > 0 ? '+' : ''}${anglePct}%`;

        ctx.clearRect(0, 0, w, h);

        // Sky Gradient Background
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, '#0f172a');
        sky.addColorStop(0.55, '#1e3a8a');
        sky.addColorStop(1, '#38bdf8');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        // Mode-dependent parallax factors
        const bgShift = w4Mode === 'crop' ? shift * 34 : shift * -6;
        const midShift = w4Mode === 'crop' ? shift * 34 : shift * 14;
        const fgShift = w4Mode === 'crop' ? shift * 34 : shift * 38;
        const scaleBoost = w4Mode === 'spatial_scene' ? (1 + Math.abs(shift) * 0.06) : 1.0;

        ctx.save();
        if (w4Mode === 'spatial_scene') {
          ctx.translate(w / 2, h / 2);
          ctx.scale(scaleBoost, scaleBoost);
          ctx.translate(-w / 2, -h / 2);
        }

        // Far Mountains (Background Layer)
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.moveTo(-60 + bgShift, h);
        ctx.lineTo(w * 0.22 + bgShift, h * 0.44);
        ctx.lineTo(w * 0.48 + bgShift, h * 0.62);
        ctx.lineTo(w * 0.74 + bgShift, h * 0.36);
        ctx.lineTo(w + 60 + bgShift, h * 0.68);
        ctx.lineTo(w + 60 + bgShift, h);
        ctx.closePath();
        ctx.fill();

        // Sun / Moon behind subject (revealed when shifting in Spatial Photo / Scene!)
        const sunX = w * 0.56 + bgShift;
        const sunY = h * 0.34;
        const sunGlow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 34);
        sunGlow.addColorStop(0, '#fef08a');
        sunGlow.addColorStop(0.5, 'rgba(250,204,21,0.45)');
        sunGlow.addColorStop(1, 'rgba(250,204,21,0)');
        ctx.fillStyle = sunGlow;
        ctx.beginPath(); ctx.arc(sunX, sunY, 34, 0, Math.PI * 2); ctx.fill();

        // Midground Pillar / Tree Silhouette
        const treeX = w * 0.74 + midShift;
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(treeX - 7, h * 0.45, 14, h * 0.55);
        ctx.fillStyle = w4Mode === 'spatial_scene' ? 'rgba(16,185,129,0.78)' : '#0f766e';
        ctx.beginPath(); ctx.arc(treeX, h * 0.42, 32, 0, Math.PI * 2); ctx.fill();

        // Foreground Subject Center
        const subjX = w * 0.46 + fgShift;
        const subjY = h * 0.62;

        // If VPIMP DIBR mode & strong shift -> Render realistic Edge Stretching artifact in disocclusion gap!
        if (w4Mode === 'vpimp' && Math.abs(shift) > 0.15) {
          const gapW = Math.abs(fgShift - bgShift) * 0.65;
          const stretchX = shift > 0 ? subjX - 28 - gapW : subjX + 28;
          const grad = ctx.createLinearGradient(stretchX, 0, stretchX + gapW, 0);
          grad.addColorStop(0, shift > 0 ? 'rgba(51,65,85,0.6)' : 'rgba(99,102,241,0.85)');
          grad.addColorStop(1, shift > 0 ? 'rgba(99,102,241,0.85)' : 'rgba(51,65,85,0.6)');
          ctx.fillStyle = grad;
          ctx.fillRect(stretchX, subjY - 22, gapW, h - (subjY - 22));
          // Subtle horizontal stretch lines
          ctx.strokeStyle = 'rgba(255,255,255,0.25)';
          ctx.lineWidth = 1;
          for (let ly = subjY - 16; ly < h; ly += 6) {
            ctx.beginPath(); ctx.moveTo(stretchX, ly); ctx.lineTo(stretchX + gapW, ly); ctx.stroke();
          }
        }

        // Foreground Subject (Stylized Portrait Silhouette)
        ctx.fillStyle = '#6366f1';
        ctx.beginPath();
        ctx.arc(subjX, subjY - 34, 22, 0, Math.PI * 2); // Head
        ctx.fill();
        ctx.beginPath();
        ctx.roundRect(subjX - 30, subjY - 8, 60, h - subjY + 20, [24, 24, 0, 0]); // Shoulders
        ctx.fill();

        // Highlight rim
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(subjX, subjY - 34, 22, -Math.PI * 0.7, Math.PI * 0.2); ctx.stroke();

        // Spatial Scene 3DGS floating bokeh / depth cues
        if (w4Mode === 'spatial_scene') {
          ctx.fillStyle = 'rgba(255,255,255,0.22)';
          [
            { x: w * 0.2 + fgShift * 1.3, y: h * 0.28, r: 6 },
            { x: w * 0.85 + fgShift * 1.4, y: h * 0.76, r: 9 },
            { x: w * 0.3 + midShift * 1.1, y: h * 0.78, r: 5 }
          ].forEach(p => {
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
          });
        }

        ctx.restore();

        // Traditional Parallax Cropping: Show black clipped border!
        if (w4Mode === 'crop' && Math.abs(shift) > 0.02) {
          const clipW = Math.abs(bgShift);
          ctx.fillStyle = '#020617';
          if (shift > 0) ctx.fillRect(0, 0, clipW, h);
          else ctx.fillRect(w - clipW, 0, clipW, h);
          ctx.fillStyle = '#f43f5e';
          ctx.font = '700 10px Inter, "Noto Sans TC", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('裁切黑邊', shift > 0 ? Math.max(24, clipW / 2) : Math.min(w - 24, w - clipW / 2), h / 2);
        }

        // Spatial Photo Inpainted Indicator Tag
        if (w4Mode === 'spatial_photo' && Math.abs(shift) > 0.25) {
          ctx.fillStyle = 'rgba(16,185,129,0.9)';
          ctx.font = '600 10px Inter, "Noto Sans TC", sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText('✓ 遮擋背景已神經補全', 12, h - 12);
        } else if (w4Mode === 'vpimp' && Math.abs(shift) > 0.35) {
          ctx.fillStyle = 'rgba(251,191,36,0.95)';
          ctx.font = '600 10px Inter, "Noto Sans TC", sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText('△ 大視差邊緣拉伸區', 12, h - 12);
        }
      }

      function setupWidget4() {
        const tabs = document.querySelectorAll('.w4-tab');
        tabs.forEach(tab => {
          tab.addEventListener('click', () => {
            w4Mode = tab.dataset.mode;
            tabs.forEach(t => {
              t.className = 'w4-tab p-2.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-purple-400 transition text-left';
            });
            tab.className = 'w4-tab p-2.5 rounded-xl text-xs font-bold border-2 border-purple-500 bg-purple-50 dark:bg-purple-950/50 text-purple-800 dark:text-purple-200 transition text-left';
            updateW4Panel();
            drawWidget4();
          });
        });

        const slider = document.getElementById('w4AngleSlider');
        if (slider) slider.addEventListener('input', drawWidget4);

        // Allow direct horizontal drag / touch swipe on Canvas 4
        const canvas = document.getElementById('w4Canvas');
        if (canvas && slider) {
          let dragging = false, startX = 0, startVal = 0;
          const onStart = (clientX) => { dragging = true; startX = clientX; startVal = parseFloat(slider.value); };
          const onMove = (clientX) => {
            if (!dragging) return;
            const delta = ((clientX - startX) / canvas.clientWidth) * 200;
            const next = Math.max(-100, Math.min(100, Math.round((startVal + delta) / 2) * 2));
            slider.value = next;
            drawWidget4();
          };
          const onEnd = () => { dragging = false; };

          canvas.addEventListener('mousedown', e => onStart(e.clientX));
          window.addEventListener('mousemove', e => onMove(e.clientX));
          window.addEventListener('mouseup', onEnd);

          canvas.addEventListener('touchstart', e => { if (e.touches[0]) onStart(e.touches[0].clientX); }, { passive: true });
          canvas.addEventListener('touchmove', e => { if (e.touches[0]) onMove(e.touches[0].clientX); }, { passive: true });
          canvas.addEventListener('touchend', onEnd);
        }

        updateW4Panel();
      }

      // =========================================================================
      // Master Init & Resize Handler
      // =========================================================================
      function redrawAllWidgets() {
        try {
          drawWidget1();
          drawWidget2();
          drawWidget3();
          drawWidget4();
        } catch (err) {
          console.error('Widget draw error:', err);
        }
      }

      window.addEventListener('load', () => {
        // Theme & download shell omitted in Supercharge layout
        setupWidget1();
        setupWidget2();
        setupWidget3();
        setupWidget4();
        redrawAllWidgets();
      });

      let resizeTimer;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(redrawAllWidgets, 80);
      });
    })();
