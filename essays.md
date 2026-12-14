---
layout: page
title: 文章
subtitle: Essays — 關於系統思考、學習設計與軟體工程實踐的長篇筆記。
permalink: /essays/
---

<div class="catalog-list">
{% for post in site.posts %}
  <article class="catalog-entry">
    <div class="catalog-entry__meta">
      <span class="entry-kind entry-kind--essay">文章</span>
      <span class="stage-badge stage-badge--{{ post.stage | default: 'evergreen' }}">
        {% case post.stage %}
          {% when 'seed' %}發芽 Seed
          {% when 'budding' %}成長 Budding
          {% else %}常青 Evergreen
        {% endcase %}
      </span>
      {% if post.topic_label %}<span class="entry-topic">{{ post.topic_label }}</span>{% endif %}
    </div>
    <div class="catalog-entry__body">
      <h2 class="catalog-entry__title" style="margin-top:0;border:0;padding:0;">
        <a href="{{ post.url | relative_url }}">{{ post.title }}{% if post.en_title %} <span class="en-sub">{{ post.en_title }}</span>{% endif %}</a>
      </h2>
      {% if post.summary %}<p class="catalog-entry__summary">{{ post.summary }}</p>{% endif %}
    </div>
    <div class="catalog-entry__date tabular">
      <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%Y-%m-%d" }}</time>
    </div>
  </article>
{% endfor %}
</div>
