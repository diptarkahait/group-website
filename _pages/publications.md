---
layout: default
permalink: /publications/
title: Publications
nav: true
nav_order: 3
wide: true
---

<div class="post pub-page">
  <div class="pub-layout-3col">
    <aside class="pub-topics-rail" aria-label="Filter publications by topic">
      <div class="pub-rail-heading">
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
    </aside>

    <div class="pub-main">
      <header class="post-header pub-page-header">
        <h1 class="post-title">{{ page.title }}</h1>
      </header>
      {% include pub_legend.liquid variant="publications" %}
      <div class="publications">
        {% bibliography %}
      </div>
    </div>

    <aside class="pub-year-rail" aria-label="Filter publications by year">
      <div class="pub-rail-heading">
        <span>Year</span>
        <button type="button" class="pub-clear-btn pub-hidden" data-clear="year">Clear</button>
      </div>
      <nav class="pub-year-jump pub-year-filter" role="group" aria-label="Filter publications by year"></nav>
    </aside>
  </div>
</div>

<script defer src="{{ '/assets/js/pub_filter.js' | relative_url | bust_file_cache }}"></script>
