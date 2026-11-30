---
layout: page
permalink: /publications/
title: Publications
description: Complete list of publications in reverse chronological order.
nav: true
nav_order: 3
---

{% include pub_legend.liquid variant="bar" %}

<div class="pub-controls">
  <div class="pub-filter" role="group" aria-label="Filter publications by category">
    <button type="button" class="chip active" data-topic="all">All</button>
    {% for topic in site.data.publications.topics %}
      <button type="button" class="chip" data-topic="{{ topic.slug }}">{{ topic.label }}</button>
    {% endfor %}
  </div>
  {% include bib_search.liquid %}
  <nav class="pub-year-jump" aria-label="Jump to publication year"></nav>
</div>

<div class="publications">
  {% bibliography %}
</div>

<script defer src="{{ '/assets/js/pub_filter.js' | relative_url }}"></script>
