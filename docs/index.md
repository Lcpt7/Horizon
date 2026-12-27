---
layout: default
title: Horizon
---

<div class="home-intro">
  <div>
    <div class="eyebrow">A PERSONAL SIGNAL DESK · SINCE 2026</div>
    <h2>把噪声留在远处，<br>把值得读的留下。</h2>
    <p>一个持续运行的个人技术情报站。追踪 AI、软件工程、开源与研究动态，把分散的信息整理成可回看的每日简报。</p>
  </div>
  <aside class="home-intro-aside">
    <strong>COLLECT → FILTER → UNDERSTAND</strong>
    由 Lcpt7 独立维护。每日更新，长期归档。<br>
    <span>Not everything. Just what matters.</span>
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
