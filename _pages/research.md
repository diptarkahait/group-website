---
layout: page
permalink: /research/
title: Research
description: Developing quantum mechanics–based methods and applying them to excited-state chemistry, photocatalysis, and nonlocal electron correlation.
nav: true
nav_order: 1
wide: true
---

<p class="research-intro">
  We are a theoretical and computational research group applying quantum mechanics to study chemical phenomena at the level of individual atoms. Our work combines novel electronic structure method development with mechanistic studies that uncover general design principles for better catalysts, next-generation lighting devices, and novel materials. We frequently collaborate with experimental groups to solve complex chemical problems together.
</p>

{%- assign areas = site.research | sort: 'order' -%}
<div class="research-jump-chips">
  {% for area in areas %}
    <a class="chip" href="#{{ area.slug }}">{{ area.title }}</a>
  {% endfor %}
</div>

{% for area in areas %}
  <section class="research-area" id="{{ area.slug }}">
    <div class="research-area-grid">
      <div class="research-area-text">
        <h2 class="research-area-title">{{ area.title }}</h2>
        <p class="research-area-summary">{{ area.summary }}</p>
        {{ area.content }}
        {% if area.pub_topic %}
          <p class="research-area-cta">
            <a class="btn-pill btn-pill-outline btn-pill-sm" href="{{ '/publications/' | relative_url }}?topic={{ area.pub_topic }}">
              Browse {{ area.pub_topic_label }} publications &rarr;
            </a>
          </p>
        {% endif %}
      </div>
      <div class="research-area-side">
        <figure class="research-area-figure">
          <img src="{{ area.img | relative_url }}" alt="{{ area.title }}" loading="lazy">
          {% if area.img_caption %}
            <figcaption class="caption">{{ area.img_caption }}</figcaption>
          {% endif %}
        </figure>
      </div>
    </div>
  </section>
{% endfor %}
