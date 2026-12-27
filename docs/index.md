---
layout: default
title: Horizon
---

<div class="home-intro">
  <div>
    <div class="eyebrow">AN INDEPENDENT TECHNOLOGY JOURNAL · 2026—</div>
    <h2>把重要的技术变化，<br>整理成值得阅读的记录。</h2>
    <p>Horizon 是一个个人维护的 AI 技术情报站。它持续追踪人工智能、软件工程、开源项目与前沿研究，从大量信息中筛选值得关注的内容，并将每日简报整理成可检索的长期档案。</p>
  </div>
  <aside class="home-intro-aside">
    <strong>01 / COLLECT</strong>
    从公开信息源持续采集。<br>
    <strong>02 / EDIT</strong>
    通过 AI 分析、筛选与去重。<br>
    <strong>03 / ARCHIVE</strong>
    以中文为主，逐日保存与回看。
    <span>Independent notes on a changing world.</span>
  </aside>
</div>

{% comment %}
  One section per language that has published posts, in the order of
  _data/languages.yml. Adding a language there adds its section text.
{% endcomment %}
{% assign groups = site.posts | group_by: "lang" %}
{% assign posted = site.posts | map: "lang" | compact | uniq %}
{% assign known = site.data.languages | map: "code" %}
{% for lang in site.data.languages %}
{% unless posted contains lang.code or posted.size == 0 and forloop.first %}{% continue %}{% endunless %}
{% assign group = groups | where: "name", lang.code | first %}
{% include home-section.html code=lang.code meta=lang posts=group.items %}
{% endfor %}
{% for group in groups %}
{% unless group.name == empty or known contains group.name %}
{% include home-section.html code=group.name posts=group.items %}
{% endunless %}
{% endfor %}
