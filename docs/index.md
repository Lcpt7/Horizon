---
layout: default
title: Horizon
---

<div class="home-intro">
  <div>
    <div class="eyebrow">SELECTED SIGNALS / 2026—</div>
    <h2>技术世界，值得关注的变化。</h2>
    <p>AI · 开源 · 软件工程 · 网络安全 · 前沿研究</p>
  </div>
  <aside class="home-intro-aside">
    <strong>AI / AGENTS</strong>
    <strong>OPEN SOURCE</strong>
    <strong>SECURITY</strong>
    <strong>RESEARCH</strong>
  </aside>
</div>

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
