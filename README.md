# Supercharge

Supercharge your mind — 個人思維與知識分享數位花園（https://supercharge.leno-1.com/）。

本站使用 [Jekyll](https://jekyllrb.com/) 靜態網站產生器建置，並透過 GitHub Actions 自動部署至 GitHub Pages。

---

## Architecture Graph

![Supercharge Architecture Graph](https://supercharge.leno-1.com/assets/images/architecture.svg)

每次推送至 `main` 分支時，`.github/workflows/jekyll.yml` 中的 **Install Graphviz & Generate Architecture Graph** 步驟會自動掃描專案內容並重新產生架構圖（輸出至 `assets/images/architecture.svg`，隨 Jekyll 建置一併發布至 GitHub Pages）。

本機重新產生架構圖（需先安裝 [Graphviz](https://graphviz.org/download/)）：

```bash
python3 scripts/generate_architecture_graph.py
```

原始 Graphviz DOT 檔位於 [`docs/architecture.dot`](./docs/architecture.dot)。

---

## 網頁維運方式

### 1. 本機開發與預覽

```bash
bundle install
bundle exec jekyll serve
```

啟動後開啟 `http://localhost:4000/` 即可即時預覽變更。

驗證正式環境建置：

```bash
JEKYLL_ENV=production bundle exec jekyll build
```

---

### 2. 新增文章（Essays）

在 `_posts/` 目錄下建立 `YYYY-MM-DD-文章代稱.md`（或 `.html`），加入 YAML Frontmatter 後推送至 `main` 分支即會自動上線，並同步出現在首頁數位花園索引、`/essays/` 列表與 RSS Feed。

```yaml
---
title: 文章標題
en_title: Optional English Subtitle
date: 2026-12-14 09:00:00 +0800
topic: engineering          # thinking | systems | learning | engineering
topic_label: 工程 Engineering
stage: evergreen            # evergreen | budding | seed
summary: 顯示於首頁與列表頁的簡短摘要。
tags: [tag-1, tag-2]
---
```

---

### 3. 新增心智模型（Mental Models）

在 `_models/` 目錄下建立 `模型代稱.md`，會自動生成 `/models/模型代稱/` 頁面並納入首頁索引與 `/models/` 手冊頁。

```yaml
---
title: 心智模型名稱
en_title: Mental Model Name
order: 4
topic: thinking             # thinking | systems | learning | engineering
topic_label: 思維 Thinking
stage: evergreen            # evergreen | budding | seed
updated: "2026-12"
summary: 一句話說明此模型的用途。
tags: [mental-model]
---
```

---

### 4. 統一管理嵌入式 YouTube 影片連結

所有互動式指南或文章的嵌入式 YouTube 影片連結，皆集中於根目錄的 [`youtube-videos.json`](./youtube-videos.json) 控管：

```json
{
  "ai-agent-architecture-guide": {
    "sec1": {
      "title": "01｜章節影片標題",
      "subtitle": "章節影片副標題",
      "url": "https://youtu.be/你的影片ID"
    }
  }
}
```

- `"url"` 可直接填入完整 YouTube 網址（`https://youtu.be/...`、`https://www.youtube.com/watch?v=...`）或 11 碼影片 ID。
- 若為互動式指南文章，於 Frontmatter 設定 `layout: guide`、`video_group: <json中的文章key>`、`extra_css: /assets/css/guide.css`、`extra_js: /assets/js/ai-agent-guide.js`，並在文章內容放置 `<div class="yt-embed-card" data-video-key="sec1"></div>` 即可自動載入對應影片。

---

### 5. 部署與自訂網域（CNAME）

- **自動部署**：推送或合併 PR 至 `main` 分支後，`.github/workflows/jekyll.yml` 會自動執行 `bundle exec jekyll build` 並部署至 GitHub Pages。
- **GitHub Pages 設定**：**Settings → Pages → Build and deployment → Source** 維持為 **GitHub Actions**。
- **自訂網域**：由根目錄 [`CNAME`](./CNAME)（`supercharge.leno-1.com`）與 `_config.yml`（`url: "https://supercharge.leno-1.com"`、`baseurl: ""`）共同控制。
- **DNS 記錄**：於 `leno-1.com` DNS 設定 `CNAME` 記錄將 `supercharge` 指向 `lennox0909.github.io`，並於 GitHub Pages 啟用 **Enforce HTTPS**。

---

### 6. 專案目錄速查

| 路徑 | 用途 |
| --- | --- |
| `_posts/` | 長篇文章與互動式指南 |
| `_models/` | 心智模型 collection |
| `_layouts/` | 網站版型（`default` / `home` / `post` / `model` / `guide` / `page`） |
| `assets/css/` | 全站樣式（`main.css`）與互動指南樣式（`guide.css`） |
| `assets/js/` | 首頁篩選與目錄追蹤（`garden.js`）、互動指南腳本（`ai-agent-guide.js`） |
| `youtube-videos.json` | 嵌入式 YouTube 影片連結集中設定檔 |
| `scripts/generate_architecture_graph.py` | 掃描專案結構並以 Graphviz 產生架構圖（DOT / SVG） |
| `docs/architecture.dot` | 自動產生的 Graphviz 架構圖原始檔 |
| `CNAME` | GitHub Pages 自訂網域設定 |
| `_config.yml` | Jekyll 網站設定與建置排除清單 |
| `.github/workflows/jekyll.yml` | GitHub Actions 建置、產圖與部署流程 |
