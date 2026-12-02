---
layout: portfolio
permalink: /series/
title: Published Article Series
description: Published technical article series across different blogs.
---
<div class="page-head"><span class="eyebrow">Technical writing</span><h1>Published article series</h1><p>Explore collections of related technical articles published across different blogs. Select a series to view its description and articles.</p><a class="button" href="{{ '/articles/' | relative_url }}">← Back to articles</a></div>
{% include writing-authorship.html %}
<section id="published-series" aria-label="Published article series">
<div class="course-providers series-providers">
{% for series in site.data.published_series %}
<details class="course-provider">
  <summary><span class="course-provider-name">{% if series.logo %}<span class="course-logo"><img decoding="async" src="{% include thumbnail-url.html image=series.logo size=400 %}" data-original-image="{{ series.logo | relative_url | escape }}" alt="" loading="lazy"></span>{% endif %}<strong>{{ series.title | escape }}</strong></span><span class="course-count">{{ series.items.size }} articles</span><span class="course-chevron" aria-hidden="true">+</span></summary>
  <div class="course-provider-body">
    <p class="series-description">{{ series.description | escape }}</p>
    <ul class="course-list">
      {% for article in series.items %}<li><span>{{ article.title | escape }}</span><a href="{{ article.url | escape }}" aria-label="Read {{ article.title | escape }}">Read article ↗</a></li>{% endfor %}
    </ul>
  </div>
</details>
{% endfor %}
</div>
</section>
