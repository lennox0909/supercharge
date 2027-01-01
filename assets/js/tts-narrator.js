(function () {
  "use strict";

  // =========================================================================
  // 1. Procedural Paper Page-Flip SFX (Web Audio API, zero external assets)
  // =========================================================================
  class WebAudioSFX {
    constructor() {
      this.enabled = true;
      this.ctx = null;
    }

    _ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      return this.ctx;
    }

    playPageFlip({ duration = 0.18, startFreq = 900, endFreq = 2400, q = 1.6, volume = 0.18 } = {}) {
      if (!this.enabled) return;
      try {
        const ctx = this._ensureContext();
        if (!ctx) return;

        const bufferSize = Math.floor(ctx.sampleRate * duration);
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(startFreq, ctx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + duration);
        filter.Q.value = q;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.01, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + Math.min(0.04, duration * 0.3));
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start();
      } catch (_) {
        // Ignore autoplay restriction errors
      }
    }

    toggle() {
      this.enabled = !this.enabled;
      return this.enabled;
    }
  }

  // =========================================================================
  // 2. Paragraph-by-Paragraph Web Speech Narrator
  // =========================================================================
  class ParagraphSpeechNarrator {
    constructor({ containerEl, sfx }) {
      this.containerEl = containerEl;
      this.sfx = sfx;
      this.lang = "zh-TW";
      this.voices = [];
      this.rate = 1.0;
      this.autoAdvance = true;

      this.blocks = [];
      this.currentBlockIndex = 0;
      this.currentSentences = [];
      this.currentSentenceIndex = 0;
      this.activeBlockEl = null;
      this.activeBlockOriginalNodes = null;

      this.isSpeaking = false;
      this.isPaused = false;
      this.currentUtterance = null; // Prevent Chrome GC dropping onend

      this.barEl = null;
      this.playBtn = null;
      this.stopBtn = null;
      this.prevBtn = null;
      this.nextBtn = null;
      this.sfxBtn = null;
      this.voiceSelectEl = null;
      this.statusEl = null;
      this.autoCheckEl = null;
    }

    static isSupported() {
      return "speechSynthesis" in window;
    }

    static isAndroid() {
      return /Android/i.test(navigator.userAgent);
    }

    static isInAppBrowser() {
      return /(Line|FBAN|FBAV|Instagram|MicroMessenger)/i.test(navigator.userAgent);
    }

    init() {
      if (!this.containerEl) return;
      this._collectReadableBlocks();
      if (!this.blocks.length) return;

      this._injectToolbar();
      this._attachParagraphButtons();
      this._bindKeyboardShortcuts();

      if (ParagraphSpeechNarrator.isSupported()) {
        this._loadVoices();
        window.speechSynthesis.onvoiceschanged = () => this._loadVoices();
        window.addEventListener("beforeunload", () => this.stop());
      }
    }

    _extractCleanText(el) {
      const clone = el.cloneNode(true);
      clone.querySelectorAll(".tts-para-btn, .katex-mathml, script, style, svg").forEach((n) => n.remove());
      return (clone.textContent || "").replace(/\s+/g, " ").trim();
    }

    _isElementVisible(el) {
      if (!el || !el.isConnected) return false;
      if (el.closest("[hidden], .mh-hidden, .hidden, .glossary-modal")) return false;
      const style = window.getComputedStyle(el);
      return style.display !== "none" && style.visibility !== "hidden";
    }

    _collectReadableBlocks() {
      const candidates = Array.from(
        this.containerEl.querySelectorAll("h2, h3, h4, h5, p, li, blockquote, td")
      );

      this.blocks = candidates.filter((el) => {
        if (
          el.closest(
            ".yt-embed-card, .tts-bar, .tts-webview-banner, .glossary-modal, .guide-toast, pre, .mermaid, nav, button, [role='tablist'], [hidden], .mh-hidden"
          )
        ) {
          return false;
        }
        // Avoid duplicating <p> inside <blockquote>, <li>, or <td>, or <li> inside <td>
        if (el.tagName === "P" && el.closest("blockquote, li, td, th")) {
          return false;
        }
        if (el.tagName === "LI" && el.closest("td, th")) {
          return false;
        }
        // Avoid nested <li> containers that already hold child <li> paragraphs when they have no own text
        if (el.tagName === "LI" && el.querySelector("li")) {
          const ownClone = el.cloneNode(true);
          ownClone.querySelectorAll("ul, ol").forEach((list) => list.remove());
          if (!this._extractCleanText(ownClone)) return false;
        }
        // Skip dynamic containers whose innerHTML is replaced by tab switches if empty at init
        const text = this._extractCleanText(el);
        return text.length >= 2;
      });
    }

    _injectToolbar() {
      const wrapper = document.createDocumentFragment();

      if (ParagraphSpeechNarrator.isInAppBrowser()) {
        const banner = document.createElement("div");
        banner.className = "tts-webview-banner";
        banner.setAttribute("role", "status");
        banner.innerHTML = `
          <span>偵測到您正在使用應用程式內建瀏覽器，語音朗讀可能受限；建議點選右上角以 <strong>Safari 或 Chrome</strong> 開啟。</span>
          <button type="button" class="tts-webview-banner__close">關閉</button>
        `;
        banner.querySelector(".tts-webview-banner__close").addEventListener("click", () => {
          banner.hidden = true;
        });
        wrapper.appendChild(banner);
      }

      const bar = document.createElement("div");
      bar.className = "tts-bar";
      bar.setAttribute("role", "region");
      bar.setAttribute("aria-label", "分段落語音朗讀控制列");

      if (!ParagraphSpeechNarrator.isSupported()) {
        bar.innerHTML = `
          <div class="tts-bar__row">
            <span class="tts-bar__title">分段落語音朗讀</span>
            <p class="tts-unsupported">目前瀏覽器不支援 Web Speech API 語音合成，建議改用 Chrome、Edge 或 Safari 閱讀。</p>
          </div>
        `;
        wrapper.appendChild(bar);
        this.containerEl.prepend(wrapper);
        this.barEl = bar;
        return;
      }

      bar.innerHTML = `
        <div class="tts-bar__row">
          <div class="tts-bar__group">
            <span class="tts-bar__title">
              <span class="tts-wave" aria-hidden="true">
                <span class="wave-bar"></span>
                <span class="wave-bar"></span>
                <span class="wave-bar"></span>
                <span class="wave-bar"></span>
              </span>
              <span>分段落語音朗讀</span>
            </span>
            <span class="tts-bar__status" id="tts-status">共 ${this.blocks.length} 段 · 點擊任一段落按鈕開始</span>
          </div>
          <div class="tts-bar__group">
            <button type="button" class="tts-btn tts-btn--primary" id="tts-play-btn">▶ 開始朗讀</button>
            <button type="button" class="tts-btn" id="tts-stop-btn" disabled>■ 停止</button>
            <button type="button" class="tts-btn" id="tts-prev-btn" title="上一段 (←)">← 上段</button>
            <button type="button" class="tts-btn" id="tts-next-btn" title="下一段 (→)">下段 →</button>
          </div>
        </div>
        <div class="tts-bar__row">
          <div class="tts-bar__group">
            <div class="tts-rate-group" role="group" aria-label="語速切換">
              <button type="button" class="tts-rate-btn" data-rate="0.85">0.85x</button>
              <button type="button" class="tts-rate-btn is-active" data-rate="1.0">1.0x</button>
              <button type="button" class="tts-rate-btn" data-rate="1.2">1.2x</button>
              <button type="button" class="tts-rate-btn" data-rate="1.5">1.5x</button>
              <button type="button" class="tts-rate-btn" data-rate="2.0">2.0x</button>
              <button type="button" class="tts-rate-btn" data-rate="2.5">2.5x</button>
              <button type="button" class="tts-rate-btn" data-rate="3.0">3.0x</button>
            </div>
            <select id="tts-voice-select" class="tts-voice-select" aria-label="選擇朗讀語音">
              <option value="">系統預設中文語音</option>
            </select>
          </div>
          <div class="tts-bar__group">
            <label class="tts-auto-label">
              <input type="checkbox" id="tts-auto-advance" checked>
              <span>自動續讀下段</span>
            </label>
            <button type="button" class="tts-btn is-active" id="tts-sfx-btn" aria-pressed="true" title="切換換段翻頁音效">翻頁音效：開</button>
          </div>
        </div>
      `;

      wrapper.appendChild(bar);
      this.containerEl.prepend(wrapper);

      this.barEl = bar;
      this.playBtn = bar.querySelector("#tts-play-btn");
      this.stopBtn = bar.querySelector("#tts-stop-btn");
      this.prevBtn = bar.querySelector("#tts-prev-btn");
      this.nextBtn = bar.querySelector("#tts-next-btn");
      this.sfxBtn = bar.querySelector("#tts-sfx-btn");
      this.voiceSelectEl = bar.querySelector("#tts-voice-select");
      this.statusEl = bar.querySelector("#tts-status");
      this.autoCheckEl = bar.querySelector("#tts-auto-advance");

      this.playBtn.addEventListener("click", () => this.togglePlayPause());
      this.stopBtn.addEventListener("click", () => this.stop());
      this.prevBtn.addEventListener("click", () => this.jumpRelative(-1));
      this.nextBtn.addEventListener("click", () => this.jumpRelative(1));

      this.autoCheckEl.addEventListener("change", () => {
        this.autoAdvance = this.autoCheckEl.checked;
      });

      this.sfxBtn.addEventListener("click", () => {
        const on = this.sfx.toggle();
        this.sfxBtn.classList.toggle("is-active", on);
        this.sfxBtn.setAttribute("aria-pressed", on ? "true" : "false");
        this.sfxBtn.textContent = on ? "翻頁音效：開" : "翻頁音效：關";
        if (on) this.sfx.playPageFlip();
      });

      bar.querySelectorAll(".tts-rate-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          bar.querySelectorAll(".tts-rate-btn").forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          this.setRate(btn.dataset.rate);
        });
      });

      this.voiceSelectEl.addEventListener("change", () => {
        if (this.isSpeaking) {
          this.speakBlock(this.currentBlockIndex, this.currentSentenceIndex, { playSfx: false, scroll: false });
        }
      });
    }

    _attachParagraphButtons() {
      if (!ParagraphSpeechNarrator.isSupported()) return;

      this.blocks.forEach((el, idx) => {
        el.classList.add("tts-block");
        el.dataset.ttsIdx = String(idx);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tts-para-btn";
        btn.setAttribute("aria-label", `朗讀第 ${idx + 1} 段`);
        btn.title = `從第 ${idx + 1} 段開始朗讀`;
        btn.innerHTML = `<span aria-hidden="true">▶</span><span>朗讀</span>`;

        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (this.isSpeaking && !this.isPaused && this.currentBlockIndex === idx) {
            this.togglePlayPause();
          } else {
            this.speakBlock(idx, 0, { playSfx: true, scroll: false });
          }
        });

        el.prepend(btn);
      });
    }

    _bindKeyboardShortcuts() {
      if (!ParagraphSpeechNarrator.isSupported()) return;
      document.addEventListener("keydown", (e) => {
        const tag = e.target && e.target.tagName;
        if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || (e.target && e.target.isContentEditable)) {
          return;
        }
        if (e.code === "Space" && (this.isSpeaking || (this.barEl && this.barEl.contains(e.target)))) {
          e.preventDefault();
          this.togglePlayPause();
        } else if (e.key === "ArrowLeft" && this.isSpeaking) {
          e.preventDefault();
          this.jumpRelative(-1);
        } else if (e.key === "ArrowRight" && this.isSpeaking) {
          e.preventDefault();
          this.jumpRelative(1);
        }
      });
    }

    _loadVoices() {
      this.voices = window.speechSynthesis.getVoices();
      if (!this.voiceSelectEl) return;

      const prevValue = this.voiceSelectEl.value;
      const zhVoices = this.voices.filter((v) =>
        /zh|cmn|yue|chinese|taiwan|hong kong/i.test(`${v.lang} ${v.name}`)
      );
      const list = zhVoices.length > 0 ? zhVoices : this.voices;

      this.voiceSelectEl.innerHTML = '<option value="">系統預設中文語音</option>';
      list.forEach((v) => {
        const opt = document.createElement("option");
        opt.value = v.name;
        opt.textContent = `${v.name} (${v.lang})`;
        this.voiceSelectEl.appendChild(opt);
      });

      if (prevValue && list.some((v) => v.name === prevValue)) {
        this.voiceSelectEl.value = prevValue;
      } else {
        const twVoice = zhVoices.find((v) => /zh[-_]TW/i.test(v.lang));
        if (twVoice) this.voiceSelectEl.value = twVoice.name;
      }
    }

    _splitSentences(rawText) {
      return (rawText.match(/[^。！？.!?\n]+[。！？.!?]?/g) || [rawText])
        .map((s) => s.trim())
        .filter(Boolean);
    }

    _unwrapActiveBlock() {
      if (!this.activeBlockEl) return;
      this.activeBlockEl.classList.remove("tts-block-active");
      const btn = this.activeBlockEl.querySelector(":scope > .tts-para-btn");
      if (btn) {
        btn.classList.remove("is-playing");
        btn.innerHTML = `<span aria-hidden="true">▶</span><span>朗讀</span>`;
      }
      this.activeBlockEl.querySelectorAll("span.sentence-span").forEach((span) => {
        const parent = span.parentNode;
        if (!parent) return;
        while (span.firstChild) {
          parent.insertBefore(span.firstChild, span);
        }
        parent.removeChild(span);
      });
      this.activeBlockEl.normalize();
      this.activeBlockEl = null;
    }

    _wrapSentencesInBlock(blockEl) {
      // Walk text nodes (skipping .tts-para-btn, .katex, svg, nested lists) and wrap sentences
      const sentences = [];
      const walker = document.createTreeWalker(blockEl, NodeFilter.SHOW_TEXT, {
        acceptNode: (node) => {
          if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          if (parent.closest(".tts-para-btn, .katex, svg")) return NodeFilter.FILTER_REJECT;
          if (blockEl.tagName === "LI") {
            const listAncestor = parent.closest("ul, ol");
            if (listAncestor && blockEl.contains(listAncestor)) return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });

      const textNodes = [];
      let current;
      while ((current = walker.nextNode())) {
        textNodes.push(current);
      }

      let sidx = 0;
      textNodes.forEach((node) => {
        const parts = node.nodeValue.match(/[^。！？.!?\n]+[。！？.!?]?/g) || [node.nodeValue];
        const frag = document.createDocumentFragment();
        parts.forEach((part) => {
          const trimmed = part.trim();
          if (!trimmed) {
            frag.appendChild(document.createTextNode(part));
            return;
          }
          const span = document.createElement("span");
          span.className = "sentence-span";
          span.dataset.sidx = String(sidx);
          span.textContent = part;
          const capturedIdx = sidx;
          span.addEventListener("click", (e) => {
            if (e.target.closest("a")) return;
            this.speakBlock(this.currentBlockIndex, capturedIdx, { playSfx: false, scroll: false });
          });
          frag.appendChild(span);
          sentences.push(trimmed);
          sidx += 1;
        });
        if (node.parentNode) {
          node.parentNode.replaceChild(frag, node);
        }
      });

      if (!sentences.length) {
        return this._splitSentences(this._extractCleanText(blockEl));
      }
      return sentences;
    }

    _highlightSentence(sidx) {
      if (!this.activeBlockEl) return;
      this.activeBlockEl.querySelectorAll(".sentence-span").forEach((el) => {
        el.classList.toggle("sentence-active", Number(el.dataset.sidx) === sidx);
      });
    }

    _updateUI() {
      if (!this.barEl) return;
      this.barEl.classList.toggle("is-speaking", this.isSpeaking && !this.isPaused);
      this.barEl.classList.toggle("is-paused", this.isSpeaking && this.isPaused);

      if (this.playBtn) {
        if (!this.isSpeaking) {
          this.playBtn.textContent = "▶ 開始朗讀";
        } else if (this.isPaused) {
          this.playBtn.textContent = "▶ 繼續朗讀";
        } else {
          this.playBtn.textContent = "❚❚ 暫停";
        }
      }
      if (this.stopBtn) {
        this.stopBtn.disabled = !this.isSpeaking;
      }
      if (this.statusEl) {
        if (this.isSpeaking) {
          const stateText = this.isPaused ? "已暫停" : "朗讀中";
          this.statusEl.textContent = `${stateText} · 第 ${this.currentBlockIndex + 1} / ${this.blocks.length} 段`;
        } else {
          this.statusEl.textContent = `共 ${this.blocks.length} 段 · 點擊任一段落按鈕開始`;
        }
      }
      if (this.activeBlockEl) {
        const btn = this.activeBlockEl.querySelector(":scope > .tts-para-btn");
        if (btn) {
          btn.classList.toggle("is-playing", this.isSpeaking && !this.isPaused);
          btn.innerHTML =
            this.isSpeaking && !this.isPaused
              ? `<span aria-hidden="true">❚❚</span><span>暫停</span>`
              : `<span aria-hidden="true">▶</span><span>朗讀</span>`;
        }
      }
    }

    speakBlock(blockIndex, sentenceIndex = 0, { playSfx = false, scroll = true } = {}) {
      if (!ParagraphSpeechNarrator.isSupported()) return;
      let targetIdx = blockIndex;
      while (targetIdx >= 0 && targetIdx < this.blocks.length && !this._isElementVisible(this.blocks[targetIdx])) {
        targetIdx += 1;
      }
      if (targetIdx < 0 || targetIdx >= this.blocks.length) {
        this.stop();
        return;
      }

      window.speechSynthesis.cancel();

      const blockChanged = this.activeBlockEl !== this.blocks[targetIdx];
      if (blockChanged) {
        this._unwrapActiveBlock();
        this.currentBlockIndex = targetIdx;
        this.activeBlockEl = this.blocks[targetIdx];
        this.activeBlockEl.classList.add("tts-block-active");
        this.currentSentences = this._wrapSentencesInBlock(this.activeBlockEl);
        if (playSfx) this.sfx.playPageFlip();
        if (scroll) {
          this.activeBlockEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }

      this.isSpeaking = true;
      this.isPaused = false;
      this.currentSentenceIndex = Math.min(sentenceIndex, Math.max(0, this.currentSentences.length - 1));
      this._updateUI();
      this._speakSentence(this.currentSentenceIndex);
    }

    _speakSentence(sidx) {
      if (!this.isSpeaking) return;

      if (sidx >= this.currentSentences.length) {
        if (this.autoAdvance && this.currentBlockIndex + 1 < this.blocks.length) {
          this.speakBlock(this.currentBlockIndex + 1, 0, { playSfx: true, scroll: true });
        } else {
          this.stop();
        }
        return;
      }

      this.currentSentenceIndex = sidx;
      this._highlightSentence(sidx);

      const utter = new SpeechSynthesisUtterance(this.currentSentences[sidx]);
      utter.lang = this.lang;
      utter.rate = this.rate;
      utter.pitch = 1.0;

      const selectedName = this.voiceSelectEl && this.voiceSelectEl.value;
      if (selectedName) {
        const chosen = this.voices.find((v) => v.name === selectedName);
        if (chosen) utter.voice = chosen;
      }

      utter.onend = () => {
        if (this.isSpeaking && !this.isPaused) {
          this._speakSentence(sidx + 1);
        }
      };

      utter.onerror = (e) => {
        if (e.error !== "interrupted" && e.error !== "canceled") {
          this.stop();
        }
      };

      this.currentUtterance = utter;
      window.speechSynthesis.speak(utter);
    }

    togglePlayPause() {
      if (!this.isSpeaking) {
        this.speakBlock(this.currentBlockIndex, 0, { playSfx: true, scroll: true });
      } else if (!this.isPaused) {
        if (ParagraphSpeechNarrator.isAndroid()) {
          window.speechSynthesis.cancel();
        } else {
          window.speechSynthesis.pause();
        }
        this.isPaused = true;
        this._updateUI();
      } else {
        this.isPaused = false;
        if (ParagraphSpeechNarrator.isAndroid()) {
          this.speakBlock(this.currentBlockIndex, this.currentSentenceIndex, { playSfx: false, scroll: false });
        } else {
          window.speechSynthesis.resume();
          this._updateUI();
        }
      }
    }

    jumpRelative(delta) {
      const target = Math.max(0, Math.min(this.blocks.length - 1, this.currentBlockIndex + delta));
      this.speakBlock(target, 0, { playSfx: true, scroll: true });
    }

    setRate(newRate) {
      this.rate = parseFloat(newRate);
      if (this.isSpeaking && !this.isPaused) {
        this.speakBlock(this.currentBlockIndex, this.currentSentenceIndex, { playSfx: false, scroll: false });
      }
    }

    stop() {
      if (ParagraphSpeechNarrator.isSupported()) {
        window.speechSynthesis.cancel();
      }
      this.isSpeaking = false;
      this.isPaused = false;
      this.currentUtterance = null;
      this._unwrapActiveBlock();
      this._updateUI();
    }
  }

  function initNarrator() {
    const contentEl = document.getElementById("article-content");
    if (!contentEl) return;
    const sfx = new WebAudioSFX();
    const narrator = new ParagraphSpeechNarrator({ containerEl: contentEl, sfx });
    narrator.init();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNarrator);
  } else {
    initNarrator();
  }
})();
