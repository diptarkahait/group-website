---
layout: page
permalink: /team/
title: Team
description: People of the Hait Group in the Department of Chemistry at Columbia University.
nav: true
nav_order: 2
wide: true
---
{%- assign s = site.data.site -%}
{%- assign pi = site.data.people.members | where: 'role', 'pi' | first -%}

{% if pi %}
  <h2 class="people-role">Principal Investigator</h2>
  <div class="pi-feature" id="{{ pi.id }}">
    <figure class="pi-feature-media">
      <img
        class="pi-feature-photo"
        src="{{ pi.photo | prepend: '/assets/img/people/' | relative_url }}"
        alt="Portrait of {{ pi.name }}"
      >
      {% if pi.photo_credit %}
        <figcaption class="portrait-credit">{{ pi.photo_credit }}</figcaption>
      {% endif %}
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
        <a class="chip" href="{{ s.cv_pdf | relative_url }}"><i class="fa-solid fa-file-pdf"></i> CV</a>
        <a class="chip" href="{{ s.links.scholar }}"><i class="ai ai-google-scholar"></i> Google Scholar</a>
        <a class="chip" href="{{ s.links.angew_profile }}"><i class="fa-solid fa-newspaper"></i> Angew. Chem. Profile</a>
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

{%- assign join = s.joining -%}
<h2 class="people-role" id="join">Joining the Group</h2>
<div class="join-spotlight">
  <figure class="join-spotlight-media">
    <img
      class="join-spotlight-photo"
      src="{{ join.spotlight.photo | relative_url }}"
      alt="{{ join.spotlight.photo_alt }}"
      loading="lazy"
    >
    {% if join.spotlight.photo_credit %}
      <figcaption class="portrait-credit">{{ join.spotlight.photo_credit }}</figcaption>
    {% endif %}
  </figure>
  <div class="join-spotlight-body">
    <h3>{{ join.spotlight.heading }}</h3>
    <p>{{ join.spotlight.body }}</p>
    <p class="join-spotlight-sub">{{ join.spotlight.sub }}</p>
  </div>
</div>

<div class="join-cards">
  {% for card in join.cards %}
    <div class="join-card">
      <div class="join-card-icon"><i class="{{ card.icon }}"></i></div>
      <h3>{{ card.title }}</h3>
      <p>{{ card.body }}</p>
    </div>
  {% endfor %}
</div>

<div class="join-contact-banner">
  <span>
    <strong>Interested in working together?</strong> Reach out at
    <a href="mailto:{{ s.email }}">{{ s.email }}</a> or stop by <strong>{{ s.office }}</strong>.
  </span>
</div>
