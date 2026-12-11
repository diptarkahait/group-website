---
layout: page
permalink: /team/
title: Team
description: People of the Hait Group in the Department of Chemistry at Columbia University.
nav: true
nav_order: 2
wide: true
---

<h2 class="people-role">Principal Investigator</h2>
{% include pi_feature.liquid %}

{%- for role in site.data.people.roles -%}
{%- assign people = site.data.people.members | where: 'role', role.key -%}
{%- if people.size > 0 -%}
<h2 class="people-role">{{ role.title }}</h2>
{%- if role.description -%}
<p class="people-role-desc">{{ role.description }}</p>
{%- endif -%}
{% include people_grid.liquid role=role.key layout="grid" %}
{%- endif -%}
{%- endfor -%}

<h2 class="people-role" id="join">Joining the Group</h2>
{% include join_section.liquid %}
