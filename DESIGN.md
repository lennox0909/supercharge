# Design System — Supercharge

<!-- impeccable:design-schema 1 -->

## Visual World

**East Asian Modernist Book Jacket** (`seed:ef4d72254f7af49f`) — A deep indigo cloth frame (`#162447`) and ochre-gold bookmark ribbon (`#F59E0B` / `#B45309`) enclosing a calm matte-paper reading column (`#FAFAF8`). Designed for bilingual (Traditional Chinese + English) long-form comprehension and fast mental-model lookup.

## Color Tokens

| Token | Hex | Role |
| --- | --- | --- |
| `--indigo-cloth` | `#162447` | Masthead, book-jacket opening band, article header, colophon footer |
| `--indigo-deep` | `#0F1A34` | Folio summary panel, code block surface, primary button ink |
| `--indigo-border` | `#253864` | Structural borders inside indigo cloth regions |
| `--indigo-text` | `#F4F6FA` | Primary text on indigo cloth |
| `--indigo-muted` | `#B8C5DF` | Secondary text and metadata on indigo cloth |
| `--paper` | `#FAFAF8` | Primary reading canvas |
| `--paper-subtle` | `#F1F3F7` | TOC rail boxes, blockquotes, table headers, inline code ground |
| `--ink` | `#172033` | Primary reading body and headings on paper |
| `--ink-secondary` | `#43506B` | Summaries, blockquotes, secondary prose |
| `--ink-muted` | `#5A6782` | Dates, topic labels, search placeholder |
| `--ochre` | `#B45309` | Hover accent, model kind label, caret & focus ring on paper |
| `--ochre-light` | `#F59E0B` | Active nav underline, reading progress ribbon, primary CTA on cloth |
| `--rule` | `#DCE1EB` | Catalog row dividers and heading underlines |

### Garden Stage Tokens

- **Evergreen (`常青`)**: `#E6F4EE` background / `#14533C` text
- **Budding (`成長`)**: `#FEF3C7` background / `#854D0E` text
- **Seed (`發芽`)**: `#E8EEF9` background / `#1E3A8A` text

## Typography

- **Display & Headings (`--font-display`)**: `"Source Serif 4", "Noto Serif TC", "Songti TC", Georgia, serif`
- **Body & UI (`--font-body`)**: `"Source Sans 3", "Noto Sans TC", -apple-system, BlinkMacSystemFont, sans-serif` — base `17px` (`1.0625rem`), line-height `1.8`–`1.85`, reading measure `66ch`
- **Code & Technical Data (`--font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — used strictly for code blocks and keyboard shortcuts, never as decorative labels
- **Numerals**: `font-variant-numeric: tabular-nums` on all dates and index counts

## Layout & Components

- **Masthead (`.masthead`)**: Sticky indigo-cloth bar with SVG bookmark emblem, bilingual navigation (`總覽 Index`, `心智模型 Models`, `文章 Essays`, `關於 About`), and ochre-gold active indicator.
- **Book-Jacket Opening (`.jacket-band`)**: Two-column indigo-cloth band pairing the bilingual thesis and actions with a structured Folio catalog summary.
- **Ruled Digital Garden Index (`.catalog-list`)**: Horizontal ruled index rows with kind/stage metadata, bilingual title, summary, and tabular date — paired with instant topic/kind pill filtering and `/` keyboard search.
- **Reading Grid (`.reading-grid`)**: Calm `66ch` prose column paired with a sticky right-hand Table of Contents (auto-generated from `h2`/`h3` with IntersectionObserver active state) and related mental models rail.
- **Reading Progress Ribbon (`.reading-ribbon`)**: 3px ochre-gold progress bar along the top edge of essays and mental models.

## Accessibility & Browser Surfaces

- Skip-to-content link, semantic landmarks (`banner`, `main`, `navigation`, `contentinfo`), `aria-pressed` filter controls, and `aria-live="polite"` result announcements.
- Custom themed `::selection`, `caret-color`, `:focus-visible`, scrollbars, and `prefers-reduced-motion` support.
