---
layout: page
permalink: /publications/
title: Publications
nav: true
nav_order: 3
wide: true
---
{%- assign s = site.data.site -%}

<div class="pub-controls">
  <div class="pub-filter" role="group" aria-label="Filter publications by category">
    <button type="button" class="chip active" data-topic="all">All</button>
    {% for topic in site.data.publications.topics %}
      <button type="button" class="chip" data-topic="{{ topic.slug }}">{{ topic.label }}</button>
    {% endfor %}
  </div>
  <div class="pub-search-row">
    {% include bib_search.liquid %}
    <a class="pub-scholar-link" href="{{ s.links.scholar_by_date }}">
      <i class="ai ai-google-scholar"></i> Google Scholar
    </a>
  </div>
</div>

<div class="pub-layout">
  <div class="pub-main">
    {% include pub_legend.liquid variant="publications" %}
    <div class="publications">
      {% bibliography %}
    </div>
  </div>
  <aside class="pub-year-rail" aria-label="Jump to publication year">
    <nav class="pub-year-jump"></nav>
  </aside>
</div>

<script defer src="{{ '/assets/js/pub_filter.js' | relative_url | bust_file_cache }}"></script>
