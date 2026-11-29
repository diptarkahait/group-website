---
layout: page
permalink: /publications/
title: Publications
description: Complete list of publications in reverse chronological order.
nav: true
nav_order: 3
---

<div class="pub-legend-bar">
  <div class="pub-legend-items">
    <span><em class="legend-self">D. Hait</em> Group PI</span>
    <span><sup class="cofirst-mark">*</sup> Equal contribution</span>
    <span><sup class="corr-mark"><i class="fa-regular fa-envelope"></i></sup> Corresponding author</span>
  </div>
  <a class="pub-scholar-link" href="https://scholar.google.com/citations?hl=en&user=R2WrGKMAAAAJ&view_op=list_works&sortby=pubdate">
    <i class="ai ai-google-scholar"></i> Google Scholar
  </a>
</div>

<div class="pub-controls">
  <div class="pub-filter" role="group" aria-label="Filter publications by category">
    <button type="button" class="chip active" data-topic="all">All</button>
    <button type="button" class="chip" data-topic="wavefunction-theory">Wavefunction Theory</button>
    <button type="button" class="chip" data-topic="dft">DFT</button>
    <button type="button" class="chip" data-topic="excited-state">Excited State</button>
    <button type="button" class="chip" data-topic="quantum-computing">Quantum Computing</button>
    <button type="button" class="chip" data-topic="machine-learning">Machine Learning</button>
    <button type="button" class="chip" data-topic="synthetic-chemistry">Synthetic Chemistry</button>
  </div>
  {% include bib_search.liquid %}
  <nav class="pub-year-jump" aria-label="Jump to publication year"></nav>
</div>

<div class="publications">
  {% bibliography %}
</div>

<script defer src="{{ '/assets/js/pub_filter.js' | relative_url }}"></script>
