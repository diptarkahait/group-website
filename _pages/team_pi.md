---
layout: page
permalink: /team/pi/
title: Principal Investigator
nav: false
wide: true
---
{%- assign s = site.data.site -%}

<nav class="page-breadcrumb" aria-label="Breadcrumb">
  <a href="{{ '/team/' | relative_url }}">Team</a>
  <span aria-hidden="true">/</span>
  <span>Principal Investigator</span>
</nav>

<!-- Standalone PI page: edit freely without affecting the Team overview card (/team/) or Home page -->
<div class="pi-feature pi-feature--full" id="hait">
  <figure class="pi-feature-media">
    <img
      class="pi-feature-photo"
      src="{{ '/assets/img/people/diptarka_hait.jpg' | relative_url }}"
      alt="Portrait of Diptarka Hait"
    >
    <figcaption class="portrait-credit">Photo: Ann Hermes<br>Simons Foundation</figcaption>
  </figure>
  <div>
    <h3 class="pi-feature-name">Diptarka Hait</h3>
    <div class="pi-feature-title">
      <span class="pi-affil-line">Assistant Professor of Chemistry, Columbia University</span>
      <span class="pi-affil-line">Associate Research Scientist, Flatiron Institute</span>
    </div>
    <div class="pi-feature-meta">
      <span><i class="fa-solid fa-location-dot"></i> {{ s.office }}</span>
      <span><i class="fa-solid fa-envelope"></i> <a href="mailto:{{ s.email }}">{{ s.email }}</a></span>
    </div>
    <div class="pi-feature-bio">
      <p>
        Dip is an Assistant Professor in the <a href="{{ s.links.columbia_profile }}">Department of Chemistry at Columbia University</a>,
        and an Associate Research Scientist at the <a href="{{ s.links.flatiron_profile }}">Initiative for Computational Catalysis at the Flatiron Institute</a>.
        Dip obtained his S.B. degree in chemistry and physics from MIT (with Prof. Troy Van Voorhis) and received his Ph.D. in chemistry from UC Berkeley (with Prof. Martin Head-Gordon).
        He was subsequently a <a href="https://stanfordsciencefellows.stanford.edu/people/diptarka-hait">Stanford Science Fellow</a> (hosted by Prof. Todd Martínez) before starting in his current role.
      </p>
    </div>
    <div class="pi-feature-links">
      <a class="chip" href="{{ s.cv_pdf | relative_url | bust_file_cache }}"><i class="fa-solid fa-file-pdf"></i> CV</a>
      <a class="chip" href="{{ s.links.scholar }}"><i class="ai ai-google-scholar"></i> Google Scholar</a>
      {% if s.links.orcid and s.links.orcid != '' %}
        <a class="chip" href="{{ s.links.orcid }}"><i class="ai ai-orcid"></i> ORCID</a>
      {% endif %}
      {% if s.links.linkedin and s.links.linkedin != '' %}
        <a class="chip" href="{{ s.links.linkedin }}"><i class="fa-brands fa-linkedin"></i> LinkedIn</a>
      {% endif %}
      <a class="chip" href="{{ s.links.angew_profile }}"><i class="fa-solid fa-newspaper"></i> Angew. Chem. Profile</a>
    </div>
  </div>
</div>

<!-- Add additional PI sections (e.g., Biography, Research Interests, Mentorship Philosophy, Fun Facts) below -->
