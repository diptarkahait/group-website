---
layout: page
permalink: /research/
title: Research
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
    <a class="chip" href="#{{ area.slug }}">{{ area.short_title | default: area.title }}</a>
  {% endfor %}
  <a class="chip" href="#methods">Methods</a>
</div>

<h2 class="research-section-heading" id="objectives">Objectives</h2>

{% for area in areas %}
  <section class="research-area" id="{{ area.slug }}">
    <div class="research-area-grid">
      <div class="research-area-text">
        <h3 class="research-area-title">{{ area.title }}</h3>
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

<section class="research-methods-section" id="methods">
  <h2 class="research-section-heading">Methods</h2>
  {% include research_methods.liquid %}
</section>
