(function () {
  "use strict";

  const root = document.querySelector(".reading-page[data-videos-url][data-article-key]");
  if (!root) return;

  const ytCards = Array.from(root.querySelectorAll(".yt-embed-card[data-video-key]"));
  if (!ytCards.length) return;

  const videosUrl = root.dataset.videosUrl || "/youtube-videos.json";
  const articleKey = root.dataset.articleKey;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function extractYouTubeId(input) {
    if (!input) return "";
    const trimmed = String(input).trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
    const match = trimmed.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    return match ? match[1] : "";
  }

  function renderCard(container, catalog) {
    const key = container.dataset.videoKey;
    const entry = (catalog && catalog[key]) || {};
    const title = entry.title || container.dataset.videoTitle || `章節解說影片（${key}）`;
    const subtitle = entry.subtitle || container.dataset.videoSubtitle || "";
    const activeId = extractYouTubeId(entry.url || entry.videoId || "");

    const playerHtml = activeId
      ? `<div class="yt-frame">
           <iframe
             src="https://www.youtube-nocookie.com/embed/${activeId}?rel=0"
             title="${escapeHtml(title)}"
             loading="lazy"
             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
             allowfullscreen></iframe>
         </div>`
      : `<div class="yt-placeholder">
           <div class="yt-placeholder__play" aria-hidden="true">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
           </div>
           <div class="yt-placeholder__title">${escapeHtml(title)}</div>
           <p class="yt-placeholder__hint">
             本節解說影片尚未上架。完成錄製後，於根目錄 <code>youtube-videos.json</code> 的 <code>${escapeHtml(articleKey)}.${escapeHtml(key)}.url</code> 填入 YouTube 網址即可自動嵌入播放。
           </p>
         </div>`;

    container.innerHTML = `
      <div class="yt-card__head">
        <div class="yt-card__meta">
          <span class="yt-card__icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </span>
          <div>
            <div class="yt-card__title">${escapeHtml(title)}</div>
            ${subtitle ? `<div class="yt-card__sub">${escapeHtml(subtitle)}</div>` : ""}
          </div>
        </div>
      </div>
      ${playerHtml}
    `;
  }

  fetch(videosUrl)
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      const catalog = (data && data[articleKey]) || {};
      ytCards.forEach((card) => renderCard(card, catalog));
    })
    .catch(() => {
      ytCards.forEach((card) => renderCard(card, {}));
    });
})();
