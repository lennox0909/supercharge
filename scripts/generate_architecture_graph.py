#!/usr/bin/env python3
"""Generate the Supercharge site architecture graph (DOT + SVG) using Graphviz.

Scans the repository structure (_posts, _models, _layouts, assets, config, and
GitHub Actions workflow) and writes:
  - docs/architecture.dot
  - assets/images/architecture.svg (rendered via Graphviz `dot`)
"""

from __future__ import annotations

import argparse
import html
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS_DIR = ROOT / "docs"
IMAGES_DIR = ROOT / "assets" / "images"
DOT_PATH = DOCS_DIR / "architecture.dot"
SVG_PATH = IMAGES_DIR / "architecture.svg"


def list_files(directory: Path, suffixes: tuple[str, ...]) -> list[Path]:
    if not directory.exists():
        return []
    return sorted(
        p for p in directory.iterdir() if p.is_file() and p.suffix.lower() in suffixes
    )


def format_list(names: list[str], limit: int = 5) -> str:
    if not names:
        return "(none)"
    shown = names[:limit]
    lines = [html.escape(name) for name in shown]
    if len(names) > limit:
        lines.append(f"+ {len(names) - limit} more")
    return "<BR ALIGN=\"LEFT\"/>".join(lines) + "<BR ALIGN=\"LEFT\"/>"


def build_dot() -> str:
    posts_md = list_files(ROOT / "_posts", (".md", ".markdown"))
    posts_html = list_files(ROOT / "_posts", (".html",))
    models = list_files(ROOT / "_models", (".md", ".markdown"))
    layouts = list_files(ROOT / "_layouts", (".html",))
    css_files = list_files(ROOT / "assets" / "css", (".css", ".scss"))
    js_files = list_files(ROOT / "assets" / "js", (".js",))

    root_pages = [
        name
        for name in ("index.md", "essays.md", "models.md", "about.md")
        if (ROOT / name).exists()
    ]
    cname = (
        (ROOT / "CNAME").read_text(encoding="utf-8").strip()
        if (ROOT / "CNAME").exists()
        else "GitHub Pages"
    )

    posts_label = (
        f'<B>_posts/ ({len(posts_md) + len(posts_html)})</B><BR ALIGN="LEFT"/>'
        f'<FONT POINT-SIZE="9" COLOR="#43506B">'
        f'Essays (.md): {len(posts_md)}<BR ALIGN="LEFT"/>'
        f'Interactive Guides (.html): {len(posts_html)}<BR ALIGN="LEFT"/>'
        f"</FONT>"
    )
    models_label = (
        f'<B>_models/ ({len(models)})</B><BR ALIGN="LEFT"/>'
        f'<FONT POINT-SIZE="9" COLOR="#43506B">'
        f"{format_list([p.stem for p in models], limit=4)}"
        f"</FONT>"
    )
    pages_label = (
        f'<B>Root Pages ({len(root_pages)})</B><BR ALIGN="LEFT"/>'
        f'<FONT POINT-SIZE="9" COLOR="#43506B">'
        f"{format_list(root_pages, limit=4)}"
        f"</FONT>"
    )
    media_label = (
        '<B>youtube-videos.json</B><BR ALIGN="LEFT"/>'
        '<FONT POINT-SIZE="9" COLOR="#43506B">'
        'Centralized YouTube embeds<BR ALIGN="LEFT"/>'
        "</FONT>"
    )

    layouts_label = (
        f'<B>_layouts/ ({len(layouts)})</B><BR ALIGN="LEFT"/>'
        f'<FONT POINT-SIZE="9" COLOR="#43506B">'
        f"{format_list([p.stem for p in layouts], limit=6)}"
        f"</FONT>"
    )
    css_label = (
        f'<B>assets/css/ ({len(css_files)})</B><BR ALIGN="LEFT"/>'
        f'<FONT POINT-SIZE="9" COLOR="#43506B">'
        f"{format_list([p.name for p in css_files], limit=5)}"
        f"</FONT>"
    )
    js_label = (
        f'<B>assets/js/ ({len(js_files)})</B><BR ALIGN="LEFT"/>'
        f'<FONT POINT-SIZE="9" COLOR="#43506B">'
        f"{format_list([p.name for p in js_files], limit=5)}"
        f"</FONT>"
    )

    config_label = (
        '<B>Config &amp; Gems</B><BR ALIGN="LEFT"/>'
        '<FONT POINT-SIZE="9" COLOR="#43506B">'
        '_config.yml (collections, defaults)<BR ALIGN="LEFT"/>'
        'Gemfile / Gemfile.lock (jekyll-feed)<BR ALIGN="LEFT"/>'
        "</FONT>"
    )

    jekyll_label = (
        '<B><FONT COLOR="#F4F6FA">Jekyll Build Engine</FONT></B><BR/>'
        '<FONT POINT-SIZE="9" COLOR="#B8C5DF">'
        "Kramdown GFM + Rouge + Liquid<BR/>"
        "JEKYLL_ENV=production"
        "</FONT>"
    )

    workflow_label = (
        '<B><FONT COLOR="#F4F6FA">GitHub Actions CI/CD</FONT></B><BR/>'
        '<FONT POINT-SIZE="9" COLOR="#B8C5DF">'
        ".github/workflows/jekyll.yml<BR/>"
        "1. Graphviz Architecture Graph<BR/>"
        "2. bundle exec jekyll build<BR/>"
        "3. Upload &amp; Deploy Pages"
        "</FONT>"
    )

    site_label = (
        '<B>_site/ Artifact</B><BR/>'
        '<FONT POINT-SIZE="9" COLOR="#43506B">'
        "Static HTML, CSS, JS<BR/>"
        "feed.xml + /models/* + posts"
        "</FONT>"
    )

    pages_host_label = (
        '<B><FONT COLOR="#162447">GitHub Pages</FONT></B><BR/>'
        f'<FONT POINT-SIZE="9" COLOR="#854D0E">'
        f"https://{html.escape(cname)}/<BR/>"
        "CNAME + Enforced HTTPS"
        "</FONT>"
    )

    return f"""digraph SuperchargeArchitecture {{
  graph [
    rankdir=LR,
    bgcolor="#FAFAF8",
    pad="0.35",
    nodesep="0.38",
    ranksep="0.65",
    splines=polyline,
    fontname="Helvetica, Arial, sans-serif",
    labelloc="t",
    label=<<B><FONT POINT-SIZE="15" COLOR="#162447">Supercharge — Site &amp; CI/CD Architecture</FONT></B><BR/><FONT POINT-SIZE="10" COLOR="#5A6782">Jekyll Digital Garden · Auto-generated via Graphviz</FONT>>
  ];

  node [
    shape=box,
    style="rounded,filled",
    fontname="Helvetica, Arial, sans-serif",
    fontsize=10.5,
    margin="0.16,0.10",
    penwidth=1.2
  ];

  edge [
    color="#5A6782",
    penwidth=1.2,
    arrowsize=0.75,
    fontname="Helvetica, Arial, sans-serif",
    fontsize=9,
    fontcolor="#5A6782"
  ];

  subgraph cluster_content {{
    label=<<B><FONT POINT-SIZE="11" COLOR="#14533C">Content Sources</FONT></B>>;
    style="rounded,filled";
    fillcolor="#F3F8F5";
    color="#B7DEC9";
    margin=14;

    posts  [label=<{posts_label}>, fillcolor="#E6F4EE", color="#14533C", fontcolor="#172033"];
    models [label=<{models_label}>, fillcolor="#E6F4EE", color="#14533C", fontcolor="#172033"];
    pages  [label=<{pages_label}>, fillcolor="#E6F4EE", color="#14533C", fontcolor="#172033"];
    media  [label=<{media_label}>, fillcolor="#FEF3C7", color="#B45309", fontcolor="#172033"];
  }}

  subgraph cluster_theme {{
    label=<<B><FONT POINT-SIZE="11" COLOR="#1E3A8A">Layouts &amp; Assets</FONT></B>>;
    style="rounded,filled";
    fillcolor="#F1F4FA";
    color="#C3D2EE";
    margin=14;

    layouts [label=<{layouts_label}>, fillcolor="#E8EEF9", color="#1E3A8A", fontcolor="#172033"];
    css     [label=<{css_label}>, fillcolor="#E8EEF9", color="#1E3A8A", fontcolor="#172033"];
    js      [label=<{js_label}>, fillcolor="#E8EEF9", color="#1E3A8A", fontcolor="#172033"];
    config  [label=<{config_label}>, fillcolor="#FFFFFF", color="#DCE1EB", fontcolor="#172033"];
  }}

  subgraph cluster_pipeline {{
    label=<<B><FONT POINT-SIZE="11" COLOR="#162447">Build &amp; Deployment Pipeline</FONT></B>>;
    style="rounded,filled";
    fillcolor="#F1F3F7";
    color="#253864";
    margin=14;

    workflow [label=<{workflow_label}>, fillcolor="#0F1A34", color="#253864"];
    jekyll   [label=<{jekyll_label}>, fillcolor="#162447", color="#253864"];
    site     [label=<{site_label}>, fillcolor="#FFFFFF", color="#43506B", fontcolor="#172033"];
    hosting  [label=<{pages_host_label}>, fillcolor="#FEF3C7", color="#F59E0B", penwidth=1.8];
  }}

  posts   -> layouts;
  models  -> layouts;
  pages   -> layouts;
  media   -> js [style=dashed, label="fetch"];

  layouts -> jekyll;
  css     -> jekyll;
  js      -> jekyll;
  config  -> jekyll;

  workflow -> jekyll [label="triggers"];
  jekyll   -> site   [label="generates"];
  site     -> hosting [label="deploys"];
}}
"""


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Generate Graphviz DOT and SVG architecture diagram."
    )
    parser.add_argument(
        "--dot-only",
        action="store_true",
        help="Only write docs/architecture.dot without invoking Graphviz dot.",
    )
    args = parser.parse_args()

    DOCS_DIR.mkdir(parents=True, exist_ok=True)
    dot_source = build_dot()
    DOT_PATH.write_text(dot_source, encoding="utf-8")
    print(f"Wrote {DOT_PATH.relative_to(ROOT)}")

    if args.dot_only:
        return 0

    dot_bin = shutil.which("dot")
    if not dot_bin:
        print(
            "Error: Graphviz `dot` executable not found on PATH. Install Graphviz first.",
            file=sys.stderr,
        )
        return 1

    IMAGES_DIR.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [dot_bin, "-Tsvg", str(DOT_PATH), "-o", str(SVG_PATH)],
        check=True,
    )
    print(f"Rendered {SVG_PATH.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
