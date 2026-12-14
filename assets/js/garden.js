(function () {
  "use strict";

  // 1. Digital Garden live filtering & `/` search shortcut
  const listEl = document.getElementById("garden-list");
  if (listEl) {
    const entries = Array.from(listEl.querySelectorAll(".catalog-entry"));
    const searchInput = document.getElementById("garden-search-input");
    const statusEl = document.getElementById("garden-status");
    const emptyEl = document.getElementById("garden-empty");
    const resetBtn = document.getElementById("garden-reset");
    const groups = Array.from(document.querySelectorAll("[data-filter-group]"));

    const state = { kind: "all", topic: "all", query: "" };

    function applyFilters() {
      const q = state.query.trim().toLowerCase();
      let visibleCount = 0;

      entries.forEach((entry) => {
        const matchKind = state.kind === "all" || entry.dataset.kind === state.kind;
        const matchTopic = state.topic === "all" || entry.dataset.topic === state.topic;
        const matchQuery = !q || (entry.dataset.search || "").toLowerCase().includes(q);
        const show = matchKind && matchTopic && matchQuery;
        entry.hidden = !show;
        if (show) visibleCount += 1;
      });

      if (emptyEl) emptyEl.hidden = visibleCount > 0;
      if (statusEl) {
        const active = state.kind !== "all" || state.topic !== "all" || q.length > 0;
        statusEl.textContent = active
          ? `顯示 ${visibleCount} / ${entries.length} 筆結果`
          : `共收錄 ${entries.length} 篇心智模型與文章`;
      }
    }

    groups.forEach((group) => {
      const key = group.dataset.filterGroup;
      const buttons = Array.from(group.querySelectorAll(".filter-pill"));
      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          state[key] = btn.dataset.filterValue || "all";
          buttons.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", String(active));
          });
          applyFilters();
        });
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.query = e.target.value;
        applyFilters();
      });

      document.addEventListener("keydown", (e) => {
        if (
          e.key === "/" &&
          document.activeElement !== searchInput &&
          !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)
        ) {
          e.preventDefault();
          searchInput.focus();
        } else if (e.key === "Escape" && document.activeElement === searchInput) {
          searchInput.value = "";
          state.query = "";
          applyFilters();
          searchInput.blur();
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.kind = "all";
        state.topic = "all";
        state.query = "";
        if (searchInput) searchInput.value = "";
        groups.forEach((group) => {
          const buttons = Array.from(group.querySelectorAll(".filter-pill"));
          buttons.forEach((b, i) => {
            const active = i === 0;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", String(active));
          });
        });
        applyFilters();
      });
    }

    applyFilters();
  }

  // 2. Reading progress ribbon on articles & mental models
  const progressBar = document.getElementById("reading-progress");
  if (progressBar) {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  // 3. Auto-generated Table of Contents with active heading tracking
  const contentEl = document.getElementById("article-content");
  const tocContainer = document.getElementById("toc-container");
  const tocList = document.getElementById("toc-list");

  if (contentEl && tocContainer && tocList) {
    const headings = Array.from(contentEl.querySelectorAll("h2, h3"));
    if (headings.length >= 2) {
      const links = [];
      headings.forEach((heading, idx) => {
        if (!heading.id) {
          heading.id = `section-${idx + 1}`;
        }
        const li = document.createElement("li");
        if (heading.tagName === "H3") li.className = "toc-list__sub";
        const a = document.createElement("a");
        a.href = `#${heading.id}`;
        a.textContent = heading.textContent;
        li.appendChild(a);
        tocList.appendChild(li);
        links.push({ id: heading.id, el: a });
      });
      tocContainer.hidden = false;

      if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                links.forEach((item) => {
                  item.el.classList.toggle("is-current", item.id === entry.target.id);
                });
              }
            });
          },
          { rootMargin: "-15% 0px -70% 0px" }
        );
        headings.forEach((h) => observer.observe(h));
      }
    }
  }
})();
