(function () {
  "use strict";

  const stepperContainer = document.getElementById("stepper-container");
  if (!stepperContainer) return;

  /* =========================================================================
     8-Step SVG Diagrams (Harmonized to Supercharge Book-Jacket Palette)
     ========================================================================= */

  function renderStep1SVG() {
    return `
      <svg viewBox="0 0 640 280" class="cpsat-svg" role="img" aria-label="Presolve 邊界縮減管線圖">
        <defs>
          <marker id="arr-indigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#162447" />
          </marker>
        </defs>
        <rect x="20" y="34" width="170" height="206" rx="10" fill="#FAFAF8" stroke="#C2CBDC" stroke-width="1.5" />
        <text x="105" y="60" text-anchor="middle" fill="#172033" font-size="12.5" font-weight="700">原始輸入模型</text>
        <rect x="34" y="76" width="142" height="34" rx="6" fill="#FFFFFF" stroke="#DCE1EB" />
        <text x="105" y="97" text-anchor="middle" fill="#172033" font-size="11" class="svg-mono">x, y, z ∈ [0..4]</text>
        <rect x="34" y="120" width="142" height="30" rx="6" fill="#FFFFFF" stroke="#DCE1EB" />
        <text x="105" y="139" text-anchor="middle" fill="#43506B" font-size="11" class="svg-mono">C1: x + y ≤ 5</text>
        <rect x="34" y="158" width="142" height="30" rx="6" fill="#FEF3C7" stroke="#B45309" stroke-width="1.5" />
        <text x="105" y="177" text-anchor="middle" fill="#854D0E" font-size="11" font-weight="700" class="svg-mono">C2: y + z ≥ 5</text>
        <rect x="34" y="196" width="142" height="30" rx="6" fill="#FFFFFF" stroke="#DCE1EB" />
        <text x="105" y="215" text-anchor="middle" fill="#43506B" font-size="10.5" class="svg-mono">C3: AllDiff(x,y,z)</text>

        <line x1="194" y1="138" x2="236" y2="138" stroke="#162447" stroke-width="2" class="cpsat-dash" marker-end="url(#arr-indigo)" />

        <rect x="242" y="54" width="166" height="168" rx="10" fill="#162447" stroke="#253864" stroke-width="1.5" />
        <text x="325" y="84" text-anchor="middle" fill="#F4F6FA" font-size="13" font-weight="700">Presolve 預處理</text>
        <text x="325" y="106" text-anchor="middle" fill="#B8C5DF" font-size="10.5">掃描約束上下界：</text>
        <rect x="256" y="118" width="138" height="44" rx="6" fill="#0F1A34" stroke="#253864" />
        <text x="325" y="136" text-anchor="middle" fill="#B8C5DF" font-size="10.5" class="svg-mono">y ≥ 5 - max(z)</text>
        <text x="325" y="153" text-anchor="middle" fill="#F59E0B" font-size="11" font-weight="700" class="svg-mono">y ≥ 5 - 4 = 1</text>
        <text x="325" y="182" text-anchor="middle" fill="#B8C5DF" font-size="10.5" class="svg-mono">同理 z ≥ 5 - 4 = 1</text>
        <text x="325" y="204" text-anchor="middle" fill="#6EE7B7" font-size="10" font-weight="700">永久移除不可能的值</text>

        <line x1="412" y1="138" x2="452" y2="138" stroke="#162447" stroke-width="2" class="cpsat-dash" marker-end="url(#arr-indigo)" />

        <rect x="458" y="44" width="162" height="186" rx="10" fill="#E6F4EE" stroke="#14533C" stroke-width="1.5" />
        <text x="539" y="70" text-anchor="middle" fill="#14533C" font-size="12.5" font-weight="700">緊縮後定義域</text>
        <rect x="472" y="86" width="134" height="36" rx="6" fill="#FFFFFF" stroke="#A7F3D0" />
        <text x="539" y="109" text-anchor="middle" fill="#172033" font-size="11.5" class="svg-mono">x ∈ {0, 1, 2, 3, 4}</text>
        <rect x="472" y="132" width="134" height="36" rx="6" fill="#FFFFFF" stroke="#14533C" stroke-width="1.5" />
        <text x="539" y="155" text-anchor="middle" fill="#14533C" font-size="11.5" font-weight="700" class="svg-mono">y ∈ {1, 2, 3, 4}</text>
        <rect x="472" y="178" width="134" height="36" rx="6" fill="#FFFFFF" stroke="#14533C" stroke-width="1.5" />
        <text x="539" y="201" text-anchor="middle" fill="#14533C" font-size="11.5" font-weight="700" class="svg-mono">z ∈ {1, 2, 3, 4}</text>
      </svg>
    `;
  }

  function renderStep2SVG() {
    return `
      <svg viewBox="0 0 640 290" class="cpsat-svg" role="img" aria-label="Order Encoding 與 LCG 雙向橋接架構圖">
        <defs>
          <marker id="arr-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#162447" />
          </marker>
          <marker id="arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#14533C" />
          </marker>
        </defs>
        <rect x="20" y="16" width="600" height="128" rx="10" fill="#FAFAF8" stroke="#C2CBDC" stroke-width="1.5" />
        <text x="320" y="38" text-anchor="middle" fill="#172033" font-size="12.5" font-weight="700">Order Encoding（整數 ⇄ 布林文字）：x ∈ {0, 1, 2, 3, 4}</text>

        <rect x="44" y="52" width="106" height="34" rx="6" fill="#F1F3F7" stroke="#162447" stroke-width="1.5" />
        <text x="97" y="73" text-anchor="middle" fill="#162447" font-size="11.5" font-weight="700" class="svg-mono">[x ≤ 0]</text>
        <line x1="152" y1="69" x2="180" y2="69" stroke="#162447" stroke-width="1.8" marker-end="url(#arr-dark)" />

        <rect x="186" y="52" width="106" height="34" rx="6" fill="#F1F3F7" stroke="#162447" stroke-width="1.5" />
        <text x="239" y="73" text-anchor="middle" fill="#162447" font-size="11.5" font-weight="700" class="svg-mono">[x ≤ 1]</text>
        <line x1="294" y1="69" x2="322" y2="69" stroke="#162447" stroke-width="1.8" marker-end="url(#arr-dark)" />

        <rect x="328" y="52" width="106" height="34" rx="6" fill="#F1F3F7" stroke="#162447" stroke-width="1.5" />
        <text x="381" y="73" text-anchor="middle" fill="#162447" font-size="11.5" font-weight="700" class="svg-mono">[x ≤ 2]</text>
        <line x1="436" y1="69" x2="464" y2="69" stroke="#162447" stroke-width="1.8" marker-end="url(#arr-dark)" />

        <rect x="470" y="52" width="106" height="34" rx="6" fill="#FEF3C7" stroke="#B45309" stroke-width="1.5" />
        <text x="523" y="73" text-anchor="middle" fill="#854D0E" font-size="11.5" font-weight="700" class="svg-mono">[x ≤ 3]</text>

        <text x="320" y="108" text-anchor="middle" fill="#43506B" font-size="10.5">內建單調子句：[x ≤ 0] → [x ≤ 1] → [x ≤ 2] → [x ≤ 3]（[x ≤ 4] 恆真不需額外變數）</text>
        <text x="320" y="128" text-anchor="middle" fill="#162447" font-size="10.5" font-weight="600" class="svg-mono">當 ¬[x ≤ 3] = True 對應 x = 4；當 [x ≤ 1] ∧ ¬[x ≤ 0] 對應 x = 1</text>

        <rect x="20" y="164" width="248" height="106" rx="10" fill="#162447" />
        <text x="144" y="192" text-anchor="middle" fill="#F59E0B" font-size="12.5" font-weight="700">SAT 核心引擎 (CDCL)</text>
        <text x="144" y="214" text-anchor="middle" fill="#F4F6FA" font-size="10.5">只處理布林文字與子句資料庫</text>
        <text x="144" y="234" text-anchor="middle" fill="#6EE7B7" font-size="10.5" class="svg-mono">Unit Propagation + Learning</text>
        <text x="144" y="254" text-anchor="middle" fill="#B8C5DF" font-size="10">負責分支決策、回跳與記憶衝突</text>

        <line x1="272" y1="196" x2="364" y2="196" stroke="#162447" stroke-width="2" class="cpsat-dash" marker-end="url(#arr-dark)" />
        <text x="318" y="188" text-anchor="middle" fill="#162447" font-size="9.5" font-weight="700">通知邊界變化</text>

        <line x1="368" y1="238" x2="276" y2="238" stroke="#14533C" stroke-width="2" class="cpsat-dash" marker-end="url(#arr-green)" />
        <text x="318" y="256" text-anchor="middle" fill="#14533C" font-size="9.5" font-weight="700">惰性生成解釋子句</text>

        <rect x="372" y="164" width="248" height="106" rx="10" fill="#E6F4EE" stroke="#14533C" stroke-width="1.5" />
        <text x="496" y="192" text-anchor="middle" fill="#14533C" font-size="12.5" font-weight="700">CP 高階傳播器群</text>
        <text x="496" y="214" text-anchor="middle" fill="#172033" font-size="10.5" class="svg-mono">Linear (x+y≤5, y+z≥5)</text>
        <text x="496" y="234" text-anchor="middle" fill="#172033" font-size="10.5" class="svg-mono">AllDifferent(x, y, z)</text>
        <text x="496" y="254" text-anchor="middle" fill="#14533C" font-size="10">按需推導並吐出布林解釋 (LCG)</text>
      </svg>
    `;
  }

  function renderStep3SVG() {
    return `
      <svg viewBox="0 0 640 280" class="cpsat-svg" role="img" aria-label="Decision Level 1 搜尋樹分支圖">
        <defs>
          <marker id="arr-ochre" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#B45309" />
          </marker>
        </defs>
        <rect x="200" y="20" width="240" height="54" rx="10" fill="#F1F3F7" stroke="#5A6782" stroke-width="1.5" />
        <text x="320" y="42" text-anchor="middle" fill="#172033" font-size="12.5" font-weight="700">DL 0 (Root 節點)</text>
        <text x="320" y="61" text-anchor="middle" fill="#43506B" font-size="10.5" class="svg-mono">x∈[0..4], y∈[1..4], z∈[1..4]</text>

        <line x1="270" y1="74" x2="185" y2="146" stroke="#B45309" stroke-width="2.5" marker-end="url(#arr-ochre)" />
        <rect x="115" y="96" width="110" height="22" rx="5" fill="#FEF3C7" stroke="#B45309" />
        <text x="170" y="111" text-anchor="middle" fill="#854D0E" font-size="10" font-weight="700">啟發式優先探索</text>

        <rect x="55" y="152" width="220" height="78" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="2" />
        <text x="165" y="177" text-anchor="middle" fill="#854D0E" font-size="13" font-weight="700">DL 1 決策：x = 4</text>
        <text x="165" y="198" text-anchor="middle" fill="#172033" font-size="11" class="svg-mono">設定 ¬[x ≤ 3] = True</text>
        <text x="165" y="218" text-anchor="middle" fill="#854D0E" font-size="10">動機：最大化目標 x + z</text>

        <line x1="370" y1="74" x2="455" y2="146" stroke="#C2CBDC" stroke-width="2" stroke-dasharray="5 5" />
        <rect x="375" y="152" width="210" height="78" rx="10" fill="#FAFAF8" stroke="#C2CBDC" stroke-width="1.5" stroke-dasharray="5 4" />
        <text x="480" y="184" text-anchor="middle" fill="#5A6782" font-size="12.5" font-weight="700">另一分支：x ≤ 3</text>
        <text x="480" y="206" text-anchor="middle" fill="#5A6782" font-size="10.5">（暫緩探索，視左分支結果決定）</text>
      </svg>
    `;
  }

  function renderStep4SVG() {
    return `
      <svg viewBox="0 0 640 285" class="cpsat-svg" role="img" aria-label="約束傳播骨牌效應與衝突爆發圖">
        <defs>
          <marker id="arr-prop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#14533C" />
          </marker>
          <marker id="arr-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#B91C1C" />
          </marker>
        </defs>
        <rect x="20" y="54" width="128" height="68" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="2" />
        <text x="84" y="80" text-anchor="middle" fill="#854D0E" font-size="13" font-weight="700">x = 4</text>
        <text x="84" y="100" text-anchor="middle" fill="#854D0E" font-size="10" class="svg-mono">DL 1 分支決策</text>

        <line x1="150" y1="88" x2="212" y2="88" stroke="#14533C" stroke-width="2" class="cpsat-dash" marker-end="url(#arr-prop)" />
        <rect x="154" y="58" width="54" height="20" rx="4" fill="#E8EEF9" />
        <text x="181" y="72" text-anchor="middle" fill="#1E3A8A" font-size="10" font-weight="700" class="svg-mono">C1</text>

        <rect x="218" y="54" width="134" height="68" rx="10" fill="#E6F4EE" stroke="#14533C" stroke-width="1.8" />
        <text x="285" y="78" text-anchor="middle" fill="#14533C" font-size="13" font-weight="700">y = 1</text>
        <text x="285" y="96" text-anchor="middle" fill="#172033" font-size="10" class="svg-mono">4 + y ≤ 5 ⇒ y ≤ 1</text>
        <text x="285" y="112" text-anchor="middle" fill="#14533C" font-size="9.5">(結合 y≥1 唯一確定)</text>

        <line x1="354" y1="88" x2="416" y2="88" stroke="#14533C" stroke-width="2" class="cpsat-dash" marker-end="url(#arr-prop)" />
        <rect x="358" y="58" width="54" height="20" rx="4" fill="#E8EEF9" />
        <text x="385" y="72" text-anchor="middle" fill="#1E3A8A" font-size="10" font-weight="700" class="svg-mono">C2</text>

        <rect x="422" y="54" width="134" height="68" rx="10" fill="#E6F4EE" stroke="#14533C" stroke-width="1.8" />
        <text x="489" y="78" text-anchor="middle" fill="#14533C" font-size="13" font-weight="700">z = 4</text>
        <text x="489" y="96" text-anchor="middle" fill="#172033" font-size="10" class="svg-mono">1 + z ≥ 5 ⇒ z ≥ 4</text>
        <text x="489" y="112" text-anchor="middle" fill="#14533C" font-size="9.5">(結合 z≤4 唯一確定)</text>

        <path d="M 84 124 L 84 184 L 222 184" fill="none" stroke="#B91C1C" stroke-width="2" marker-end="url(#arr-err)" />
        <path d="M 489 124 L 489 184 L 418 184" fill="none" stroke="#B91C1C" stroke-width="2" marker-end="url(#arr-err)" />

        <rect x="228" y="152" width="184" height="72" rx="10" fill="#FEF2F2" stroke="#B91C1C" stroke-width="2" />
        <text x="320" y="177" text-anchor="middle" fill="#991B1B" font-size="13" font-weight="700">⊥ 觸發衝突 (Conflict)</text>
        <text x="320" y="197" text-anchor="middle" fill="#991B1B" font-size="11" font-weight="700" class="svg-mono">x = 4 且 z = 4</text>
        <text x="320" y="214" text-anchor="middle" fill="#991B1B" font-size="10">違反 C3: AllDifferent(x,y,z)</text>

        <rect x="34" y="242" width="572" height="30" rx="6" fill="#F1F3F7" />
        <text x="320" y="261" text-anchor="middle" fill="#172033" font-size="10.2" class="svg-mono">LCG 惰性生成解釋：(x=4 ⇒ y≤1)、(y≤1 ⇒ z=4)、¬(x=4 ∧ z=4)</text>
      </svg>
    `;
  }

  function renderStep5SVG() {
    return `
      <svg viewBox="0 0 640 295" class="cpsat-svg" role="img" aria-label="蘊含圖與 UIP 衝突切割圖">
        <defs>
          <marker id="arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#B91C1C" />
          </marker>
        </defs>
        <line x1="176" y1="22" x2="176" y2="210" stroke="#B91C1C" stroke-width="2" stroke-dasharray="6 5" />
        <rect x="66" y="12" width="220" height="22" rx="5" fill="#FEF2F2" stroke="#FCA5A5" />
        <text x="176" y="27" text-anchor="middle" fill="#991B1B" font-size="10.5" font-weight="700">UIP (Unique Implication Point) 切割線</text>

        <rect x="24" y="72" width="128" height="58" rx="10" fill="#FEF2F2" stroke="#B91C1C" stroke-width="2" />
        <text x="88" y="96" text-anchor="middle" fill="#991B1B" font-size="13" font-weight="700">元兇：x = 4</text>
        <text x="88" y="116" text-anchor="middle" fill="#991B1B" font-size="11" class="svg-mono">DL 1 決策</text>

        <line x1="154" y1="101" x2="222" y2="101" stroke="#5A6782" stroke-width="1.8" marker-end="url(#arr-red)" />
        <text x="188" y="92" text-anchor="middle" fill="#5A6782" font-size="10" class="svg-mono">C1</text>

        <rect x="228" y="72" width="116" height="58" rx="10" fill="#F1F3F7" stroke="#5A6782" stroke-width="1.5" />
        <text x="286" y="96" text-anchor="middle" fill="#172033" font-size="12" font-weight="700">y = 1</text>
        <text x="286" y="115" text-anchor="middle" fill="#43506B" font-size="10" class="svg-mono">x=4 → y≤1</text>

        <line x1="346" y1="101" x2="404" y2="101" stroke="#5A6782" stroke-width="1.8" marker-end="url(#arr-red)" />
        <text x="375" y="92" text-anchor="middle" fill="#5A6782" font-size="10" class="svg-mono">C2</text>

        <rect x="410" y="72" width="116" height="58" rx="10" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.8" />
        <text x="468" y="96" text-anchor="middle" fill="#991B1B" font-size="12" font-weight="700">z = 4</text>
        <text x="468" y="115" text-anchor="middle" fill="#991B1B" font-size="10" class="svg-mono">y≤1 → z=4</text>

        <path d="M 88 132 Q 310 198 545 152" fill="none" stroke="#B91C1C" stroke-width="1.8" marker-end="url(#arr-red)" />
        <path d="M 526 112 L 552 132" fill="none" stroke="#B91C1C" stroke-width="1.8" marker-end="url(#arr-red)" />
        <circle cx="584" cy="145" r="28" fill="#B91C1C" />
        <text x="584" y="143" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="700">⊥</text>
        <text x="584" y="159" text-anchor="middle" fill="#FECACA" font-size="9" font-weight="700">C3 衝突</text>

        <rect x="34" y="222" width="572" height="60" rx="10" fill="#162447" />
        <text x="320" y="246" text-anchor="middle" fill="#F59E0B" font-size="11" font-weight="700">CDCL 衝突分析結果 ➔ 寫入學習子句庫</text>
        <text x="320" y="268" text-anchor="middle" fill="#F4F6FA" font-size="13.5" font-weight="700" class="svg-mono">Learned Clause: ¬(x = 4)  ⟺  [x ≤ 3]  (回跳至 DL 0)</text>
      </svg>
    `;
  }

  function renderStep6SVG() {
    return `
      <svg viewBox="0 0 640 290" class="cpsat-svg" role="img" aria-label="剪枝後搜尋樹與找到可行解圖">
        <defs>
          <marker id="arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#14533C" />
          </marker>
        </defs>
        <rect x="210" y="16" width="220" height="46" rx="10" fill="#F1F3F7" stroke="#5A6782" stroke-width="1.5" />
        <text x="320" y="36" text-anchor="middle" fill="#172033" font-size="12" font-weight="700">DL 0 (已鎖定 x ≤ 3)</text>
        <text x="320" y="53" text-anchor="middle" fill="#991B1B" font-size="10" class="svg-mono">Learned: ¬(x = 4)</text>

        <line x1="265" y1="62" x2="150" y2="112" stroke="#FCA5A5" stroke-width="2" stroke-dasharray="4 4" />
        <rect x="75" y="114" width="150" height="44" rx="8" fill="#FEF2F2" stroke="#FCA5A5" />
        <text x="150" y="134" text-anchor="middle" fill="#B91C1C" font-size="12" font-weight="700" text-decoration="line-through">x = 4 (永久剪枝)</text>
        <text x="150" y="149" text-anchor="middle" fill="#991B1B" font-size="10">⊥ Conflict</text>

        <line x1="375" y1="62" x2="435" y2="108" stroke="#14533C" stroke-width="2.2" marker-end="url(#arr-ok)" />
        <rect x="355" y="112" width="180" height="48" rx="10" fill="#FEF3C7" stroke="#B45309" stroke-width="1.8" />
        <text x="445" y="133" text-anchor="middle" fill="#854D0E" font-size="12" font-weight="700">DL 1 決策：x = 3</text>
        <text x="445" y="150" text-anchor="middle" fill="#854D0E" font-size="10" class="svg-mono">C1 推導 y ∈ {1, 2}</text>

        <line x1="445" y1="160" x2="445" y2="196" stroke="#14533C" stroke-width="2.2" marker-end="url(#arr-ok)" />
        <rect x="295" y="202" width="300" height="66" rx="10" fill="#E6F4EE" stroke="#14533C" stroke-width="2" />
        <text x="445" y="226" text-anchor="middle" fill="#14533C" font-size="13" font-weight="700">找到可行解 (Incumbent)</text>
        <text x="445" y="246" text-anchor="middle" fill="#172033" font-size="12" font-weight="700" class="svg-mono">x = 3,  y = 2,  z = 4  ➔  Obj = 7</text>
        <text x="445" y="261" text-anchor="middle" fill="#14533C" font-size="10">下一步：強制加入目標切面 x + z ≥ 8</text>
      </svg>
    `;
  }

  function renderStep7SVG() {
    return `
      <svg viewBox="0 0 640 290" class="cpsat-svg" role="img" aria-label="LP 連續鬆弛與 Primal 等於 Dual 最優性證明圖">
        <rect x="18" y="16" width="320" height="258" rx="10" fill="#FAFAF8" stroke="#C2CBDC" stroke-width="1.5" />
        <text x="178" y="38" text-anchor="middle" fill="#172033" font-size="12" font-weight="700">LP 連續鬆弛平面 (x, z)</text>

        <line x1="70" y1="235" x2="285" y2="235" stroke="#43506B" stroke-width="1.5" />
        <line x1="70" y1="235" x2="70" y2="52" stroke="#43506B" stroke-width="1.5" />
        <text x="292" y="239" fill="#172033" font-size="11" font-weight="700" class="svg-mono">x</text>
        <text x="66" y="47" fill="#172033" font-size="11" font-weight="700" class="svg-mono">z</text>

        <rect x="70" y="67" width="126" height="126" fill="#E8EEF9" stroke="#162447" stroke-width="1.5" />
        <text x="133" y="135" text-anchor="middle" fill="#162447" font-size="11" font-weight="700">LP 可行區域</text>
        <text x="133" y="150" text-anchor="middle" fill="#43506B" font-size="10" class="svg-mono">x≤3, 1≤z≤4</text>

        <rect x="196" y="67" width="42" height="126" fill="#FEF2F2" stroke="#FCA5A5" stroke-dasharray="3 3" />
        <line x1="196" y1="54" x2="196" y2="242" stroke="#B91C1C" stroke-width="2" stroke-dasharray="5 3" />
        <text x="220" y="62" fill="#991B1B" font-size="10" font-weight="700">x≤3 割平面</text>

        <line x1="154" y1="25" x2="265" y2="136" stroke="#14533C" stroke-width="2.2" />
        <text x="266" y="148" fill="#14533C" font-size="10" font-weight="700" class="svg-mono">x+z=7</text>

        <line x1="204" y1="33" x2="280" y2="109" stroke="#B91C1C" stroke-width="1.8" stroke-dasharray="4 4" />
        <text x="282" y="106" fill="#991B1B" font-size="10" font-weight="700" class="svg-mono">x+z=8</text>

        <circle cx="196" cy="67" r="6" fill="#14533C" stroke="#FFFFFF" stroke-width="2" />
        <text x="180" y="61" text-anchor="end" fill="#14533C" font-size="11" font-weight="700" class="svg-mono">(3, 4)</text>

        <text x="196" y="250" text-anchor="middle" fill="#43506B" font-size="10" class="svg-mono">3</text>
        <text x="238" y="250" text-anchor="middle" fill="#991B1B" font-size="10" class="svg-mono">4</text>
        <text x="58" y="71" text-anchor="end" fill="#43506B" font-size="10" class="svg-mono">4</text>
        <text x="58" y="197" text-anchor="end" fill="#43506B" font-size="10" class="svg-mono">1</text>

        <rect x="356" y="28" width="266" height="234" rx="10" fill="#E6F4EE" stroke="#14533C" stroke-width="1.8" />
        <text x="489" y="58" text-anchor="middle" fill="#14533C" font-size="14" font-weight="700">Primal = Dual 證明完成</text>

        <rect x="376" y="76" width="226" height="48" rx="8" fill="#FFFFFF" stroke="#A7F3D0" />
        <text x="489" y="96" text-anchor="middle" fill="#5A6782" font-size="10" font-weight="700">目前可行解 (Primal Bound)</text>
        <text x="489" y="114" text-anchor="middle" fill="#14533C" font-size="13" font-weight="700" class="svg-mono">x + z = 3 + 4 = 7</text>

        <rect x="376" y="136" width="226" height="48" rx="8" fill="#FFFFFF" stroke="#A7F3D0" />
        <text x="489" y="156" text-anchor="middle" fill="#5A6782" font-size="10" font-weight="700">LP 理論天花板 (Dual Bound)</text>
        <text x="489" y="174" text-anchor="middle" fill="#162447" font-size="13" font-weight="700" class="svg-mono">max(x + z) ≤ 3 + 4 = 7</text>

        <rect x="376" y="198" width="226" height="46" rx="8" fill="#14533C" />
        <text x="489" y="226" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="700">狀態：OPTIMAL (最佳值 = 7)</text>
      </svg>
    `;
  }

  function renderStep8SVG() {
    return `
      <svg viewBox="0 0 640 290" class="cpsat-svg" role="img" aria-label="CP-SAT 多執行緒投資組合與共享匯流排架構圖">
        <defs>
          <marker id="arr-bus" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#162447" />
          </marker>
        </defs>
        <rect x="20" y="24" width="138" height="74" rx="8" fill="#E8EEF9" stroke="#162447" stroke-width="1.5" />
        <text x="89" y="50" text-anchor="middle" fill="#162447" font-size="11.5" font-weight="700">Worker 1: SAT Core</text>
        <text x="89" y="70" text-anchor="middle" fill="#43506B" font-size="10">純 CDCL 衝突學習</text>
        <text x="89" y="85" text-anchor="middle" fill="#5A6782" font-size="10">快速產生短子句</text>

        <rect x="174" y="24" width="138" height="74" rx="8" fill="#F1F3F7" stroke="#253864" stroke-width="1.5" />
        <text x="243" y="50" text-anchor="middle" fill="#162447" font-size="11.5" font-weight="700">Worker 2: LP-Guided</text>
        <text x="243" y="70" text-anchor="middle" fill="#43506B" font-size="10">線性鬆弛 + 割平面</text>
        <text x="243" y="85" text-anchor="middle" fill="#5A6782" font-size="10">收緊對偶上界 (Dual)</text>

        <rect x="328" y="24" width="138" height="74" rx="8" fill="#E6F4EE" stroke="#14533C" stroke-width="1.5" />
        <text x="397" y="50" text-anchor="middle" fill="#14533C" font-size="11.5" font-weight="700">Worker 3~6: LNS</text>
        <text x="397" y="70" text-anchor="middle" fill="#172033" font-size="10">大鄰域局部搜尋</text>
        <text x="397" y="85" text-anchor="middle" fill="#14533C" font-size="10">快速刷新最佳解</text>

        <rect x="482" y="24" width="138" height="74" rx="8" fill="#FEF3C7" stroke="#B45309" stroke-width="1.5" />
        <text x="551" y="50" text-anchor="middle" fill="#854D0E" font-size="11.5" font-weight="700">Worker 7: Pump</text>
        <text x="551" y="70" text-anchor="middle" fill="#854D0E" font-size="10">Feasibility Pump</text>
        <text x="551" y="85" text-anchor="middle" fill="#854D0E" font-size="10">專攻第一個可行解</text>

        <line x1="89" y1="102" x2="89" y2="154" stroke="#162447" stroke-width="1.8" class="cpsat-dash" marker-end="url(#arr-bus)" />
        <line x1="243" y1="102" x2="243" y2="154" stroke="#162447" stroke-width="1.8" class="cpsat-dash" marker-end="url(#arr-bus)" />
        <line x1="397" y1="102" x2="397" y2="154" stroke="#162447" stroke-width="1.8" class="cpsat-dash" marker-end="url(#arr-bus)" />
        <line x1="551" y1="102" x2="551" y2="154" stroke="#162447" stroke-width="1.8" class="cpsat-dash" marker-end="url(#arr-bus)" />

        <rect x="20" y="160" width="600" height="58" rx="10" fill="#162447" />
        <text x="320" y="185" text-anchor="middle" fill="#F59E0B" font-size="12.5" font-weight="700">中央共享匯流排 (Shared Response &amp; Clause Manager)</text>
        <text x="320" y="205" text-anchor="middle" fill="#B8C5DF" font-size="10.8">即時廣播：短學習子句 (Unit/Binary Clauses)  •  最新變數上下界  •  最佳可行解 (Incumbent)</text>

        <line x1="320" y1="218" x2="320" y2="240" stroke="#14533C" stroke-width="2.2" />
        <rect x="170" y="242" width="300" height="34" rx="8" fill="#E6F4EE" stroke="#14533C" stroke-width="1.5" />
        <text x="320" y="264" text-anchor="middle" fill="#14533C" font-size="12" font-weight="700">Primal 與 Dual 匯合 ➔ 輸出全域最佳解</text>
      </svg>
    `;
  }

  /* =========================================================================
     8-Step Walkthrough Data Model
     ========================================================================= */
  const STEPS = [
    {
      id: 1,
      shortTitle: "建模與 Presolve",
      moduleTag: "Presolve 預處理",
      title: "1. 建立模型與 Presolve 預處理縮減",
      decisionLevel: "Decision Level: 0 (Root)",
      visualTitle: "Presolve 邊界縮減管線",
      desc: [
        "首先將問題交給 CP-SAT：三個整數變數 <strong>x, y, z ∈ {0, 1, 2, 3, 4}</strong>，受限於線性不等式與全域約束 <code>AllDifferent</code>，目標是最大化 <strong>x + z</strong>。",
        "在正式搜尋前，<strong>Presolve（預處理器）</strong>會先掃描所有約束：觀察 <strong>C2 (y + z ≥ 5)</strong>，因為最大只能取 4，若 y = 0 則 z 必須 ≥ 5（不可能）。因此 Presolve 直接把 <strong>0</strong> 從 y 與 z 的可行域永久刪除。"
      ],
      insight: "Presolve 是 CP-SAT 速度極快的關鍵第一關，它常在開始搜尋前就消除大量冗餘變數、緊縮上下界，甚至直接化簡掉一半以上的問題規模。",
      objectiveStatus: { text: "上界估計 ≤ 8", variant: "idle" },
      constraints: [
        { id: "C1", expr: "x + y ≤ 5", status: "idle", note: "等待中" },
        { id: "C2", expr: "y + z ≥ 5", status: "active", note: "觸發縮減 y≥1, z≥1" },
        { id: "C3", expr: "AllDifferent(x, y, z)", status: "idle", note: "等待中" }
      ],
      domains: {
        x: { 0: "avail", 1: "avail", 2: "avail", 3: "avail", 4: "avail" },
        y: { 0: "pruned", 1: "avail", 2: "avail", 3: "avail", 4: "avail" },
        z: { 0: "pruned", 1: "avail", 2: "avail", 3: "avail", 4: "avail" }
      },
      learnedCount: 0,
      logs: [
        { type: "info", text: "[Presolve] 載入模型：3 個整數變數，3 條約束，目標 Maximize(x + z)" },
        { type: "prop", text: "[Presolve] 由 C2 (y + z ≥ 5) 且 y,z ≤ 4 推導 ➔ 緊縮 y ∈ [1..4], z ∈ [1..4]" },
        { type: "info", text: "[Presolve] 預處理完成，準備進入內部編碼階段。" }
      ],
      renderVisual: renderStep1SVG
    },
    {
      id: 2,
      shortTitle: "整數編碼與 LCG",
      moduleTag: "惰性子句生成 (LCG)",
      title: "2. 整數的布林編碼與惰性子句生成 (LCG)",
      decisionLevel: "Decision Level: 0 (Encoding)",
      visualTitle: "Order Encoding 整數轉布林對照與 LCG 架構",
      desc: [
        "CP-SAT 的心臟是一個極速的 <strong>SAT（布林可滿足性）引擎</strong>，它只懂 True / False。因此 CP-SAT 使用 <strong>階序編碼（Order Encoding）</strong>，將整數域拆解成一系列布林文字（Literals），例如 <code>[x ≤ 3]</code>。",
        "像 <code>AllDifferent</code> 這類高階約束不會一開始就展開成龐大的布林公式，而是保留為「CP 傳播器」，等到真的需要解釋推導原因時才<strong>惰性地（Lazily）</strong>生成子句。"
      ],
      insight: "Order Encoding 讓「區間不等式」能直接變成單一布林變數！對 5 個離散值只需 4 個布林變數（[x ≤ 4] 恆真），且 x = 4 等價於 ¬[x ≤ 3]，讓 CP 邊界傳播與 SAT 推論無縫對接。",
      objectiveStatus: { text: "上界估計 ≤ 8", variant: "idle" },
      constraints: [
        { id: "C1", expr: "x + y ≤ 5", status: "idle", note: "註冊為線性傳播器" },
        { id: "C2", expr: "y + z ≥ 5", status: "idle", note: "註冊為線性傳播器" },
        { id: "C3", expr: "AllDifferent(x, y, z)", status: "idle", note: "註冊為全域傳播器" }
      ],
      domains: {
        x: { 0: "avail", 1: "avail", 2: "avail", 3: "avail", 4: "avail" },
        y: { 0: "pruned", 1: "avail", 2: "avail", 3: "avail", 4: "avail" },
        z: { 0: "pruned", 1: "avail", 2: "avail", 3: "avail", 4: "avail" }
      },
      learnedCount: 0,
      logs: [
        { type: "info", text: "[SAT Engine] 為整數變數建立 Order Encoding 布林文字：[v ≤ 0], [v ≤ 1], [v ≤ 2], [v ≤ 3]" },
        { type: "info", text: "[LCG] 掛載 CP 傳播器 (Linear, AllDifferent)，採「按需生成解釋子句」模式。" }
      ],
      renderVisual: renderStep2SVG
    },
    {
      id: 3,
      shortTitle: "分支決策 #1",
      moduleTag: "Branching 決策",
      title: "3. 啟發式分支決策：大膽嘗試 x = 4",
      decisionLevel: "Decision Level: 1",
      visualTitle: "搜尋樹展開 (Decision Level 1)",
      desc: [
        "目前沒有任何約束能直接確定變數的值，搜尋進入<strong>分支決策（Branching）</strong>階段。",
        "由於目標是最大化 <strong>x + z</strong>，求解器的啟發式策略（Heuristic）決定優先往大數值探索：進入 <strong>Decision Level 1（DL 1）</strong>，假設 <strong>x = 4</strong>（在 SAT 中即令布林文字 <code>¬[x ≤ 3] = True</code>）。"
      ],
      insight: "CP-SAT 會根據目標函式方向、VSIDS（變數衝突活躍度）與 Phase Saving 等策略，優先挑選最可能快速找到好解或觸發衝突的分支。",
      objectiveStatus: { text: "探索中（假設 x=4）", variant: "decision" },
      constraints: [
        { id: "C1", expr: "x + y ≤ 5", status: "active", note: "收到 x=4 通知，準備傳播" },
        { id: "C2", expr: "y + z ≥ 5", status: "idle", note: "等待中" },
        { id: "C3", expr: "AllDifferent(x, y, z)", status: "idle", note: "等待中" }
      ],
      domains: {
        x: { 0: "pruned", 1: "pruned", 2: "pruned", 3: "pruned", 4: "decision" },
        y: { 0: "pruned", 1: "avail", 2: "avail", 3: "avail", 4: "avail" },
        z: { 0: "pruned", 1: "avail", 2: "avail", 3: "avail", 4: "avail" }
      },
      learnedCount: 0,
      logs: [
        { type: "decision", text: "[Branching] 進入 DL 1：啟發式選擇分支 x = 4 (¬[x ≤ 3] = True)" },
        { type: "info", text: "[Propagator Queue] 將 x 的新下界廣播給所有相關的 CP 傳播器..." }
      ],
      renderVisual: renderStep3SVG
    },
    {
      id: 4,
      shortTitle: "約束傳播與衝突",
      moduleTag: "Propagation 傳播",
      title: "4. 連鎖約束傳播 (Propagation) 與觸發衝突",
      decisionLevel: "Decision Level: 1 (Conflict)",
      visualTitle: "骨牌效應：約束傳播鏈與衝突爆發",
      desc: [
        "一旦設下 <strong>x = 4</strong>，CP 傳播器立刻像骨牌一樣連鎖推導：先由 <strong>C1 (x + y ≤ 5)</strong> 推得 <strong>y = 1</strong>，再由 <strong>C2 (y + z ≥ 5)</strong> 推得 <strong>z = 4</strong>。",
        "然而 <strong>C3 (AllDifferent)</strong> 馬上拉響警報：<strong>x = 4 且 z = 4 彼此重複！</strong> 此時每個傳播器透過 LCG 吐出自己的「推導解釋子句」，交給 SAT 引擎分析衝突。"
      ],
      insight: "CP-SAT 的強大在於「傳播器負責快速推導，SAT 引擎負責記錄推導因果」。每個變數變化背後都有一條精確的布林解釋子句作為證據。",
      objectiveStatus: { text: "偵測到衝突 ⊥", variant: "conflict" },
      constraints: [
        { id: "C1", expr: "x + y ≤ 5", status: "active", note: "由 x=4 推得 y=1" },
        { id: "C2", expr: "y + z ≥ 5", status: "active", note: "由 y=1 推得 z=4" },
        { id: "C3", expr: "AllDifferent(x, y, z)", status: "conflict", note: "衝突：x=4 且 z=4" }
      ],
      domains: {
        x: { 0: "pruned", 1: "pruned", 2: "pruned", 3: "pruned", 4: "conflict" },
        y: { 0: "pruned", 1: "propagated", 2: "pruned", 3: "pruned", 4: "pruned" },
        z: { 0: "pruned", 1: "pruned", 2: "pruned", 3: "pruned", 4: "conflict" }
      },
      learnedCount: 0,
      logs: [
        { type: "prop", text: "[C1 Linear] x ≥ 4 ➔ 推導 y ≤ 1 (鎖定 y = 1)；LCG 解釋：¬[x ≤ 3] → [y ≤ 1]" },
        { type: "prop", text: "[C2 Linear] y ≤ 1 ➔ 推導 z ≥ 4 (鎖定 z = 4)；LCG 解釋：[y ≤ 1] → ¬[z ≤ 3]" },
        { type: "conflict", text: "[C3 AllDiff] ⊥ 衝突！x = 4 與 z = 4 違規！移交 CDCL 衝突分析器。" }
      ],
      renderVisual: renderStep4SVG
    },
    {
      id: 5,
      shortTitle: "CDCL 衝突學習",
      moduleTag: "CDCL 學習與回跳",
      title: "5. CDCL 衝突分析：揪出元兇與學習新子句",
      decisionLevel: "Backjump: DL 1 ➔ DL 0",
      visualTitle: "蘊含圖 (Implication Graph) 與 UIP 衝突切割",
      desc: [
        "面對衝突，<strong>CDCL（Conflict-Driven Clause Learning）</strong>沿著 LCG 記錄的因果關係畫出<strong>蘊含圖（Implication Graph）</strong>並反向追溯。",
        "透過 <strong>UIP（唯一蘊含點）</strong>切割演算法，引擎精準找出整場衝突的唯一根源就是 <strong>x = 4</strong>，於是永久寫入學習子句 <code>¬(x = 4) ⟺ [x ≤ 3]</code>，並直接<strong>回跳（Backjump）至 DL 0</strong>，永遠剪掉 x = 4。"
      ],
      insight: "學習子句會寫入全局資料庫，確保求解器在未來的任何分支中，絕對不會再重複犯下「讓 x = 4」的同樣錯誤。",
      objectiveStatus: { text: "已學得新剪枝規則", variant: "learn" },
      constraints: [
        { id: "C1", expr: "x + y ≤ 5", status: "idle", note: "已回溯至 DL 0" },
        { id: "C2", expr: "y + z ≥ 5", status: "idle", note: "已回溯至 DL 0" },
        { id: "C3", expr: "AllDifferent(x, y, z)", status: "idle", note: "已回溯至 DL 0" }
      ],
      domains: {
        x: { 0: "avail", 1: "avail", 2: "avail", 3: "avail", 4: "pruned" },
        y: { 0: "pruned", 1: "avail", 2: "avail", 3: "avail", 4: "avail" },
        z: { 0: "pruned", 1: "avail", 2: "avail", 3: "avail", 4: "avail" }
      },
      learnedCount: 1,
      logs: [
        { type: "learn", text: "[CDCL] 沿蘊含圖解析：C3 衝突 ∧ (y≤1→z=4) ∧ (x=4→y≤1) ➔ 單一導火線為 x = 4" },
        { type: "learn", text: "[Clause DB] 新增學習子句 #1：[x ≤ 3] (永久禁止 x = 4)" },
        { type: "info", text: "[Backjump] 非時間序回跳至 DL 0，並立即將 x ∈ [0..3] 鎖定於根節點。" }
      ],
      renderVisual: renderStep5SVG
    },
    {
      id: 6,
      shortTitle: "找到可行解",
      moduleTag: "Incumbent 更新",
      title: "6. 重新分支並找到高品質可行解 (Obj = 7)",
      decisionLevel: "Decision Level: 2 (Feasible)",
      visualTitle: "剪枝後的搜尋樹與發現可行解",
      desc: [
        "回到 DL 0 後，由於學習子句已永久鎖定 <strong>x ≤ 3</strong>，分支器改為嘗試 <strong>x = 3</strong>（DL 1），經 C1 推導得出 y ∈ {1, 2}。",
        "接著在 DL 2 選擇 <strong>z = 4</strong> 並指派 <strong>y = 2</strong>。所有約束全部滿足，找到第一個<strong>可行解（Incumbent）</strong>，目標值 <strong>x + z = 7</strong>。"
      ],
      insight: "在最佳化問題中，每當找到目標值為 K 的可行解，CP-SAT 會立刻加入約束「目標 ≥ K + 1」（此處即 x + z ≥ 8），逼迫引擎尋找更好的解或證明已無更優解。",
      objectiveStatus: { text: "目前最佳解：7 (x=3, y=2, z=4)", variant: "feasible" },
      constraints: [
        { id: "C1", expr: "x + y ≤ 5", status: "satisfied", note: "3 + 2 = 5 ✓" },
        { id: "C2", expr: "y + z ≥ 5", status: "satisfied", note: "2 + 4 = 6 ✓" },
        { id: "C3", expr: "AllDifferent(x, y, z)", status: "satisfied", note: "{3, 2, 4} 互異 ✓" }
      ],
      domains: {
        x: { 0: "pruned", 1: "pruned", 2: "pruned", 3: "decision", 4: "pruned" },
        y: { 0: "pruned", 1: "avail", 2: "propagated", 3: "pruned", 4: "pruned" },
        z: { 0: "pruned", 1: "pruned", 2: "pruned", 3: "pruned", 4: "decision" }
      },
      learnedCount: 1,
      logs: [
        { type: "decision", text: "[Branching] DL 1: x = 3 ➔ C1 推導 y ∈ {1, 2}；DL 2: z = 4, y = 2" },
        { type: "success", text: "[Solution] 找到可行解 (Incumbent)：x=3, y=2, z=4，目標值 Obj = 7" },
        { type: "prop", text: "[Objective Cut] 加入新目標門檻約束：x + z ≥ 8，嘗試尋找更優解..." }
      ],
      renderVisual: renderStep6SVG
    },
    {
      id: 7,
      shortTitle: "LP 鬆弛證明最優",
      moduleTag: "LP Relaxation",
      title: "7. LP 線性鬆弛助攻：一秒證明全域最優",
      decisionLevel: "Status: OPTIMAL (Primal = Dual)",
      visualTitle: "LP 連續鬆弛與最優性證明",
      desc: [
        "CP-SAT 內建 <strong>LP（線性規劃）鬆弛求解器</strong>，將整數放寬為連續實數來計算理論天花板（Dual Bound）。",
        "結合 CDCL 學到的割平面 <strong>x ≤ 3</strong> 與上界 <strong>z ≤ 4</strong>，LP 瞬間算出連續最大值 <strong>3 + 4 = 7</strong>。由於「目前可行解 (7) = 理論上界 (7)」，演算法提早終止並宣告 <strong>OPTIMAL（全域最優）</strong>。"
      ],
      insight: "「SAT 幫 LP 切空間（學習割平面），LP 幫 SAT 證最優（收緊對偶上界）」的雙向協作，正是 CP-SAT 的核心優勢。",
      objectiveStatus: { text: "全域最優 OPTIMAL = 7", variant: "optimal" },
      constraints: [
        { id: "C1", expr: "x + y ≤ 5", status: "satisfied", note: "3 + 2 = 5 ✓" },
        { id: "C2", expr: "y + z ≥ 5", status: "satisfied", note: "2 + 4 = 6 ✓" },
        { id: "C3", expr: "AllDifferent(x, y, z)", status: "satisfied", note: "{3, 2, 4} 互異 ✓" }
      ],
      domains: {
        x: { 0: "pruned", 1: "pruned", 2: "pruned", 3: "propagated", 4: "pruned" },
        y: { 0: "pruned", 1: "pruned", 2: "propagated", 3: "pruned", 4: "pruned" },
        z: { 0: "pruned", 1: "pruned", 2: "pruned", 3: "pruned", 4: "propagated" }
      },
      learnedCount: 2,
      logs: [
        { type: "prop", text: "[LP Relaxation] 納入學習割平面 [x ≤ 3] 與 [z ≤ 4] 求解連續鬆弛..." },
        { type: "learn", text: "[LP Dual Bound] 計算得理論上界 Dual Bound = 7.0，與 x + z ≥ 8 矛盾" },
        { type: "success", text: "[Solver] Primal (7) == Dual (7)！求解結束，回傳 OPTIMAL：x=3, y=2, z=4" }
      ],
      renderVisual: renderStep7SVG
    },
    {
      id: 8,
      shortTitle: "多核心平行與 LNS",
      moduleTag: "Parallel Portfolio",
      title: "8. 真實戰場：多核心平行投資組合與 LNS",
      decisionLevel: "Multi-Threaded Portfolio (8+ Workers)",
      visualTitle: "CP-SAT 多執行緒協作與共享匯流排架構",
      desc: [
        "面對數十萬變數的排班或排程問題，CP-SAT 會啟動<strong>平行投資組合搜尋（Parallel Portfolio）</strong>，讓各核心執行不同專長策略：",
        "<strong>SAT Core / Linear Workers</strong> 執行 CDCL + LP 精確搜尋；<strong>LNS（大鄰域搜尋）Workers</strong> 鎖定部分解、隨機放鬆局部區域重新最佳化以極速刷新最佳解；<strong>Feasibility Pump</strong> 專攻尋找第一個可行解。",
        "所有執行緒透過中央<strong>共享匯流排</strong>即時交換短學習子句與最佳界線，達到「1 + 1 > 2」的加速效果。"
      ],
      insight: "在 Python 中只需設定 solver.parameters.num_workers = 8，CP-SAT 就會自動啟用多核心投資組合架構。",
      objectiveStatus: { text: "全域最優 OPTIMAL = 7", variant: "optimal" },
      constraints: [
        { id: "C1", expr: "x + y ≤ 5", status: "satisfied", note: "多核心共享驗證 ✓" },
        { id: "C2", expr: "y + z ≥ 5", status: "satisfied", note: "多核心共享驗證 ✓" },
        { id: "C3", expr: "AllDifferent(x, y, z)", status: "satisfied", note: "多核心共享驗證 ✓" }
      ],
      domains: {
        x: { 0: "pruned", 1: "pruned", 2: "pruned", 3: "propagated", 4: "pruned" },
        y: { 0: "pruned", 1: "pruned", 2: "propagated", 3: "pruned", 4: "pruned" },
        z: { 0: "pruned", 1: "pruned", 2: "pruned", 3: "pruned", 4: "propagated" }
      },
      learnedCount: 2,
      logs: [
        { type: "info", text: "[Portfolio] 啟動 8 Workers：SAT Core, LP-Guided, LNS (RINS/Local), Feasibility Pump" },
        { type: "prop", text: "[Shared Bus] Worker 1 廣播短學習子句 [x ≤ 3] ➔ 所有執行緒同步剪枝" },
        { type: "success", text: "[Shared Bus] Worker 3 (LNS) 與 Worker 2 (LP) 界線匯合 ➔ 提早終止並回傳最優解" }
      ],
      renderVisual: renderStep8SVG
    }
  ];

  let currentStepIndex = 0;
  let autoplayTimer = null;

  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnAutoplay = document.getElementById("btn-autoplay");
  const btnReset = document.getElementById("btn-reset");
  const autoplayText = document.getElementById("autoplay-text");

  const stepBadge = document.getElementById("step-badge");
  const stepModuleTag = document.getElementById("step-module-tag");
  const stepTitle = document.getElementById("step-title");
  const stepDesc = document.getElementById("step-desc");
  const stepInsight = document.getElementById("step-insight");
  const objectiveBadge = document.getElementById("objective-badge");
  const constraintsList = document.getElementById("constraints-list");
  const domainsContainer = document.getElementById("domains-container");
  const visualStageTitle = document.getElementById("visual-stage-title");
  const visualStageSubtitle = document.getElementById("visual-stage-subtitle");
  const svgStage = document.getElementById("svg-stage");
  const clauseCountBadge = document.getElementById("clause-count-badge");
  const solverLog = document.getElementById("solver-log");

  function buildStepper() {
    stepperContainer.innerHTML = "";
    STEPS.forEach((step, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.className = "cpsat-step-pill";
      btn.innerHTML = `
        <span class="cpsat-step-pill__num">${step.id}</span>
        <span>${step.shortTitle}</span>
      `;
      btn.addEventListener("click", () => {
        stopAutoplay();
        goToStep(idx);
      });
      stepperContainer.appendChild(btn);
    });
  }

  function goToStep(index) {
    if (index < 0 || index >= STEPS.length) return;
    currentStepIndex = index;
    const step = STEPS[index];

    const tabs = stepperContainer.querySelectorAll(".cpsat-step-pill");
    tabs.forEach((tab, idx) => {
      tab.classList.toggle("is-active", idx === index);
      tab.classList.toggle("is-done", idx < index);
      tab.setAttribute("aria-selected", String(idx === index));
    });

    btnPrev.disabled = index === 0;
    btnNext.disabled = index === STEPS.length - 1;

    stepBadge.textContent = `Step ${step.id} / ${STEPS.length}`;
    stepModuleTag.textContent = step.moduleTag;
    stepTitle.textContent = step.title;
    stepDesc.innerHTML = step.desc.map((p) => `<p>${p}</p>`).join("");
    stepInsight.textContent = step.insight;

    objectiveBadge.textContent = step.objectiveStatus.text;
    objectiveBadge.className = `cpsat-status-pill cpsat-status-pill--${step.objectiveStatus.variant}`;

    constraintsList.innerHTML = step.constraints
      .map(
        (c) => `
        <div class="cpsat-constraint cpsat-constraint--${c.status}">
          <span class="cpsat-constraint__left">
            <span class="cpsat-constraint__id">${c.id}</span>
            <span class="cpsat-constraint__expr">${c.expr}</span>
          </span>
          <span class="cpsat-constraint__note">${c.note}</span>
        </div>`
      )
      .join("");

    domainsContainer.innerHTML = ["x", "y", "z"]
      .map((varName) => {
        const vals = step.domains[varName];
        const chipsHtml = [0, 1, 2, 3, 4]
          .map((v) => `<span class="cpsat-chip cpsat-chip--${vals[v]}">${v}</span>`)
          .join("");
        return `
          <div class="cpsat-domain-box">
            <div class="cpsat-domain-box__head">
              <span class="cpsat-domain-box__name">變數 ${varName}</span>
              <span class="cpsat-domain-box__type">IntVar</span>
            </div>
            <div class="cpsat-chips">${chipsHtml}</div>
          </div>`;
      })
      .join("");

    visualStageTitle.textContent = step.visualTitle;
    visualStageSubtitle.textContent = step.decisionLevel;
    svgStage.innerHTML = step.renderVisual();

    clauseCountBadge.textContent = `Learned Clauses: ${step.learnedCount}`;
    solverLog.innerHTML = step.logs
      .map(
        (l) => `
        <div class="cpsat-log-line cpsat-log-line--${l.type}">
          <span aria-hidden="true">›</span>
          <span>${l.text}</span>
        </div>`
      )
      .join("");
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      window.clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
    autoplayText.textContent = "自動播放";
    btnAutoplay.classList.remove("is-playing");
  }

  function toggleAutoplay() {
    if (autoplayTimer) {
      stopAutoplay();
    } else {
      if (currentStepIndex === STEPS.length - 1) goToStep(0);
      autoplayText.textContent = "暫停播放";
      btnAutoplay.classList.add("is-playing");
      autoplayTimer = window.setInterval(() => {
        if (currentStepIndex < STEPS.length - 1) {
          goToStep(currentStepIndex + 1);
        } else {
          stopAutoplay();
        }
      }, 3800);
    }
  }

  btnPrev.addEventListener("click", () => {
    stopAutoplay();
    goToStep(currentStepIndex - 1);
  });

  btnNext.addEventListener("click", () => {
    stopAutoplay();
    goToStep(currentStepIndex + 1);
  });

  btnAutoplay.addEventListener("click", toggleAutoplay);

  btnReset.addEventListener("click", () => {
    stopAutoplay();
    goToStep(0);
  });

  document.addEventListener("keydown", (e) => {
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    if (e.key === "ArrowRight") {
      stopAutoplay();
      goToStep(currentStepIndex + 1);
    } else if (e.key === "ArrowLeft") {
      stopAutoplay();
      goToStep(currentStepIndex - 1);
    }
  });

  buildStepper();
  goToStep(0);
})();
