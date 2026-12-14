---
layout: page
title: 心智模型手冊
subtitle: Mental Models — 跨領域可重複套用的思考框架，依成熟度持續迭代修訂。
permalink: /models/
---

心智模型是幫我們壓縮世界複雜度的結構化工具。這裡收錄的每一篇模型都遵循一致的結構：**核心概念**、**工程與工作實戰場景**、以及**常見誤用與邊界條件**。

<div class="catalog-list">
{% assign sorted_models = site.models | sort: 'order' %}
{% for item in sorted_models %}
  <article class="catalog-entry">
    <div class="catalog-entry__meta">
      <span class="entry-kind entry-kind--model">心智模型</span>
      <span class="stage-badge stage-badge--{{ item.stage | default: 'evergreen' }}">
        {% case item.stage %}
          {% when 'seed' %}發芽 Seed
          {% when 'budding' %}成長 Budding
          {% else %}常青 Evergreen
        {% endcase %}
      </span>
      {% if item.topic_label %}<span class="entry-topic">{{ item.topic_label }}</span>{% endif %}
    </div>
    <div class="catalog-entry__body">
      <h2 class="catalog-entry__title" style="margin-top:0;border:0;padding:0;">
        <a href="{{ item.url | relative_url }}">{{ item.title }}{% if item.en_title %} <span class="en-sub">{{ item.en_title }}</span>{% endif %}</a>
      </h2>
      {% if item.summary %}<p class="catalog-entry__summary">{{ item.summary }}</p>{% endif %}
    </div>
    <div class="catalog-entry__date tabular">{{ item.updated | default: '2026-12' }}</div>
  </article>
{% endfor %}
</div>
