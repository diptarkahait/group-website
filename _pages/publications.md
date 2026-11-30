---
layout: page
permalink: /publications/
title: Publications
nav: true
nav_order: 3
wide: true
---

<div class="pub-layout">
  <div class="pub-main">
    {% include pub_legend.liquid variant="publications" %}
    <div class="publications">
      {% bibliography %}
    </div>
  </div>

  <aside class="pub-sidebar" aria-label="Filter publications">
    <div class="pub-sidebar-section">
      <div class="pub-sidebar-heading">
        <span>Topics</span>
        <button type="button" class="pub-clear-btn pub-hidden" data-clear="topic">Clear</button>
      </div>
      <div class="pub-filter" role="group" aria-label="Filter publications by topic">
        {% for topic in site.data.publications.topics %}
          <button type="button" class="pub-side-btn" data-topic="{{ topic.slug }}">
            <span class="pub-side-label">{{ topic.label }}</span>
            <span class="pub-side-count"></span>
          </button>
        {% endfor %}
      </div>
    </div>

    <div class="pub-sidebar-section">
      <div class="pub-sidebar-heading">
        <span>Year</span>
        <button type="button" class="pub-clear-btn pub-hidden" data-clear="year">Clear</button>
      </div>
      <div class="pub-year-filter" role="group" aria-label="Filter publications by year"></div>
    </div>
  </aside>
</div>

<script defer src="{{ '/assets/js/pub_filter.js' | relative_url | bust_file_cache }}"></script>
