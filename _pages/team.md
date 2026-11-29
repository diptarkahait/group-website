---
layout: page
permalink: /team/
title: Team
description: People of the Hait Group in the Department of Chemistry at Columbia University.
nav: true
nav_order: 2
wide: true
---

{% assign pi = site.data.people.members | where: 'role', 'pi' | first %}
{% if pi %}
  <h2 class="people-role">Principal Investigator</h2>
  <div class="pi-feature" id="{{ pi.id }}">
    <figure class="pi-feature-media">
      <img
        class="pi-feature-photo"
        src="{{ pi.photo | prepend: '/assets/img/people/' | relative_url }}"
        alt="Portrait of {{ pi.name }}"
      >
      <figcaption class="portrait-credit">Photo: Ann Hermes/Simons Foundation</figcaption>
    </figure>
    <div>
      <h3 class="pi-feature-name">{{ pi.name }}</h3>
      <div class="pi-feature-title">{{ pi.title }}</div>
      <div class="pi-feature-meta">
        <span><i class="fa-solid fa-location-dot"></i> {{ pi.office }}</span>
        <span><i class="fa-solid fa-envelope"></i> <a href="mailto:{{ pi.email }}">{{ pi.email }}</a></span>
      </div>
      <div class="pi-feature-bio">{{ pi.blurb }}</div>
      <div class="pi-feature-links">
        <a class="chip" href="{{ '/assets/pdf/diptarka_hait_cv.pdf' | relative_url }}"><i class="fa-solid fa-file-pdf"></i> CV</a>
        <a class="chip" href="https://scholar.google.com/citations?hl=en&user={{ pi.links.scholar }}"><i class="ai ai-google-scholar"></i> Google Scholar</a>
        <a class="chip" href="{{ pi.links.profile }}"><i class="fa-solid fa-newspaper"></i> Angew. Chem. Profile</a>
      </div>
    </div>
  </div>
{% endif %}

{% for role in site.data.people.roles %}
  {%- assign people = site.data.people.members | where: 'role', role.key -%}
  {%- if people.size > 0 %}
    <h2 class="people-role">{{ role.title }}</h2>
    {% include people_grid.liquid role=role.key %}
  {%- endif %}
{% endfor %}

<h2 class="people-role" id="join">Joining the Group</h2>
<div class="join-spotlight">
  <figure class="join-spotlight-media">
    <img
      class="join-spotlight-photo"
      src="{{ '/assets/img/people/roaree.jpg' | relative_url }}"
      alt="Roar-ee the Columbia Lion mascot beside Alma Mater on Low Steps"
      loading="lazy"
    >
    <figcaption class="portrait-credit">Photo: Eileen Barroso/Columbia University</figcaption>
  </figure>
  <div class="join-spotlight-body">
    <h3>Interested in joining us?</h3>
    <p>
      We are actively building the Hait Group at Columbia University and welcome inquiries from motivated undergraduates, prospective Ph.D. students, and postdoctoral researchers interested in theoretical and computational chemistry, electronic structure theory, excited-state dynamics, and photocatalysis.
    </p>
    <p class="join-spotlight-sub">
      <em>Your photo could be here next!</em> See below for how to reach out or apply.
    </p>
  </div>
</div>

<div class="join-cards">
  <div class="join-card">
    <div class="join-card-icon"><i class="fa-solid fa-microscope"></i></div>
    <h3>Postdoctoral Researchers</h3>
    <p>
      Prospective postdocs should email Dip with a CV, a brief statement of research interests, and contact information for references. It is also possible to work with Dip through the <a href="https://www.simonsfoundation.org/flatiron/initiative-for-computational-catalysis/">Initiative for Computational Catalysis</a> at the Flatiron Institute (which has its own Fellowship program).
    </p>
  </div>
  <div class="join-card">
    <div class="join-card-icon"><i class="fa-solid fa-graduation-cap"></i></div>
    <h3>Prospective Ph.D. Students</h3>
    <p>
      Apply through the <a href="https://www.chem.columbia.edu/content/admissions">Columbia Chemistry graduate program</a> and mention your interest in the Hait Group in your application. Current Columbia graduate students are warmly invited to email Dip to discuss research opportunities.
    </p>
  </div>
  <div class="join-card">
    <div class="join-card-icon"><i class="fa-solid fa-atom"></i></div>
    <h3>Columbia Undergraduates</h3>
    <p>
      Columbia and Barnard undergraduates interested in research during the academic year or summer should reach out by email with a short note describing your coursework, background, and research interests.
    </p>
  </div>
</div>

<div class="join-contact-banner">
  <span><strong>Interested in working together?</strong> Reach out at <a href="mailto:diptarka.hait@columbia.edu">diptarka.hait@columbia.edu</a> or stop by <strong>609 Havemeyer Hall</strong>.</span>
</div>
