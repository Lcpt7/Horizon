---
layout: home
title: Horizon
---

{% assign groups = site.posts | group_by: "lang" %}
{% assign known = site.data.languages | map: "code" %}
{% for lang in site.data.languages %}
  {% assign group = groups | where: "name", lang.code | first %}
  {% if group or site.posts.size == 0 and forloop.first %}
{% include home-section.html code=lang.code meta=lang posts=group.items %}
  {% endif %}
{% endfor %}
{% for group in groups %}
  {% unless group.name == empty or known contains group.name %}
{% include home-section.html code=group.name posts=group.items %}
  {% endunless %}
{% endfor %}
