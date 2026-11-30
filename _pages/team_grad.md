---
layout: page
permalink: /team/graduate-students/
title: Graduate Students
nav: false
wide: true
---

<nav class="page-breadcrumb" aria-label="Breadcrumb">
  <a href="{{ '/team/' | relative_url }}">Team</a>
  <span aria-hidden="true">/</span>
  <span>Graduate Students</span>
</nav>

{%- assign phds = site.data.people.members | where: 'role', 'phd' -%}
{%- assign masters = site.data.people.members | where: 'role', 'masters' -%}

{% if phds.size > 0 %}
  {% include people_grid.liquid role="phd" %}
{% endif %}

{% if masters.size > 0 %}
  <h2 class="people-role">Master's Students</h2>
  {% include people_grid.liquid role="masters" %}
{% endif %}

{% if phds.size == 0 and masters.size == 0 %}
  {% include join_section.liquid %}
{% else %}
  <h2 class="people-role" id="join">Prospective Graduate Students</h2>
  {% include join_section.liquid %}
{% endif %}
