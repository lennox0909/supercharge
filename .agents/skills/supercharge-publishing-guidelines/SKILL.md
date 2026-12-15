---
name: supercharge-publishing-guidelines
description: Publishing and frontend copy rules for the Supercharge Jekyll digital garden (lennox0909/supercharge). Use whenever creating or editing essays, guides, mental models, layouts, or frontend JS/CSS in this repository.
---

# Supercharge Publishing Guidelines

## 1. Frontend Copy Hygiene (Strict Rule)
- **Never expose internal repository or maintenance details on the frontend** (in `_posts/`, `_models/`, pages, `_layouts/`, or user-visible strings in `assets/js/`).
- Forbidden in reader-facing copy and UI placeholders:
  - Internal config/data filenames such as `youtube-videos.json`, `_config.yml`, `Gemfile`, `Gemfile.lock`, `_posts/`, `_models/`, `.github/workflows/jekyll.yml`.
  - Maintainer instructions such as「統一由根目錄 `youtube-videos.json` 控管」or「於 `youtube-videos.json` 填入網址即可播放」.
- Keep all repository operation and maintenance notes strictly in `README.md` or source code comments.
- For unpublished YouTube video placeholders, display only concise reader-facing copy (e.g. `本節解說影片尚未上架。`).

## 2. Embedded YouTube Videos
- Manage all embedded YouTube video links centrally in root `youtube-videos.json` under the article's `video_group` key.
- In Markdown essays (`layout: post`), enable embeds via Frontmatter:
  - `video_group: <key>`
  - `extra_css: /assets/css/guide.css`
  - `extra_js: /assets/js/yt-embeds.js`
- Insert `<div class="yt-embed-card" data-video-key="secN"></div>` under each section heading.

## 3. LaTeX Math & Mermaid Diagrams
- Enable KaTeX via `enable_math: true` and Mermaid v11 via `enable_mermaid: true` in Frontmatter.
- When importing from Google Docs Markdown exports, always restore escaped LaTeX (`\$...\$`, `\$\$...\$\$`, `\\frac`, `\_`, `\=`), restore unfenced/escaped Python code blocks, and convert CSV-like tables to GFM pipe tables.
- Use Kramdown-safe `$$...$$` for inline and display math so underscores inside formulas are never corrupted into `<em>`.

## 4. Jekyll Post Date (Avoid Future-Dated Posts)
- Jekyll defaults to `future: false` and silently skips any `_posts/` file whose `date` is later than the GitHub Actions UTC build timestamp.
- Always set `date` in Frontmatter to the current or an earlier timestamp in `+0800` (never ahead of current time) so the post publishes immediately on merge.
