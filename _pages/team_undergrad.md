---
layout: page
permalink: /team/undergraduate-students/
title: Undergraduate Students
nav: false
wide: true
---

<nav class="page-breadcrumb" aria-label="Breadcrumb">
  <a href="{{ '/team/' | relative_url }}">Team</a>
  <span aria-hidden="true">/</span>
  <span>Undergraduate Students</span>
</nav>

{%- assign undergrads = site.data.people.members | where: 'role', 'undergrad' -%}

{% if undergrads.size > 0 %}
{% include people_grid.liquid role="undergrad" %}
<div class="join-contact-banner grad-join-note">
  <span>
    <strong>Columbia or Barnard undergraduate?</strong> Learn how to get involved on our
    <a href="{{ '/team/' | relative_url }}#join">Joining the Group</a> page.
  </span>
</div>
{% else %}
{% include join_section.liquid %}
{% endif %}
