---
layout: portfolio
permalink: /series/
title: Published Article Series
description: Published technical article series across different blogs.
---
<link rel="stylesheet" href="{{ '/assets/css/series.css' | relative_url }}?v={{ site.time | date: '%s' }}">
<div class="page-head"><span class="eyebrow">Technical writing</span><h1>Published article series</h1><p>Explore technical collections across data integration, big data and database technologies.</p><a class="button" href="{{ '/articles/' | relative_url }}">← Back to articles</a></div>
{% include writing-authorship.html %}
{% assign all_series = site.data.published_series %}
{% assign article_total = 0 %}
{% for series in all_series %}{% assign article_total = article_total | plus: series.items.size %}{% endfor %}
{% assign platforms = all_series | map: 'publisher' | uniq %}
<section id="published-series" class="series-library" aria-label="Published article series">
  <div id="series-catalog">
    <div class="learning-stat-grid series-overview" aria-label="Published series at a glance">
      <div class="learning-stat"><div class="learning-stat-value"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="7" height="16" rx="1"/><rect x="11" y="4" width="4" height="16" rx="1"/><path d="m17 5 4 15M5 8h3M5 16h3"/></svg><strong>{{ all_series.size }}</strong></div><span>Article series</span></div>
      <div class="learning-stat"><div class="learning-stat-value"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6zM15 3v5h4M9 12h7m-7 4h7"/></svg><strong>{{ article_total }}</strong></div><span>Articles</span></div>
      <div class="learning-stat"><div class="learning-stat-value"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a16 16 0 0 1 0 18 16 16 0 0 1 0-18Z"/></svg><strong>{{ platforms.size }}</strong></div><span>Publishing platforms</span></div>
    </div>
    <div class="series-toolbar" data-series-controls hidden>
      <div class="series-toolbar-top">
        <div class="series-topics" role="group" aria-label="Filter series by topic">
          <button type="button" data-series-topic="all" aria-pressed="true" aria-controls="series-results">All series</button>
          <button type="button" data-series-topic="ssis-etl" aria-pressed="false" aria-controls="series-results">SSIS &amp; ETL</button>
          <button type="button" data-series-topic="big-data" aria-pressed="false" aria-controls="series-results">Big Data</button>
          <button type="button" data-series-topic="nosql-search" aria-pressed="false" aria-controls="series-results">NoSQL &amp; Search</button>
        </div>
        <div class="view-switch series-view-switch" role="group" aria-label="Series display layout">
          <button type="button" data-series-view="grid" aria-controls="series-results" aria-pressed="true"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg> Grid</button>
          <button type="button" data-series-view="list" aria-controls="series-results" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1"/></svg> List</button>
        </div>
      </div>
      <div class="series-search-wrap">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg>
        <input id="series-search" type="search" aria-label="Search series or article titles" aria-controls="series-results" placeholder="Search series or articles…" autocomplete="off">
        <button type="button" class="series-search-clear" data-series-clear aria-label="Clear search" hidden>×</button>
      </div>
      <p class="series-results-status" data-series-status role="status" aria-live="polite" aria-atomic="true"></p>
    </div>
    <div class="article-grid series-results is-grid" id="series-results">
      {% for series in all_series %}
      <article class="entry standard series-card" data-series-card="{{ series.id | escape }}" data-topics="{{ series.topics | join: ' ' | escape }}" data-title="{{ series.title | escape }}" data-search-text="{{ series.title | append: ' ' | append: series.description | append: ' ' | append: series.summary | append: ' ' | append: series.publisher | escape }}">
        <a class="entry-photo" href="#series-{{ series.id | escape }}" tabindex="-1" aria-hidden="true"><img src="{% include thumbnail-url.html image=series.logo size=400 %}" data-original-image="{{ series.logo | relative_url | escape }}" width="76" height="76" alt="" loading="lazy" decoding="async"></a>
        <div class="entry-body">
          <div class="entry-meta"><span class="kind kind-article">{{ series.items.size }} articles</span></div>
          <h3><a data-series-open="{{ series.id | escape }}" href="#series-{{ series.id | escape }}">{{ series.title | escape }}</a></h3>
          <p class="source series-publisher"><img src="{{ series.publisher_logo | relative_url | escape }}" alt="" width="18" height="18" loading="lazy">{{ series.publisher | escape }}</p>
          <p class="excerpt">{{ series.summary | escape }}</p>
          <div class="entry-actions"><a class="series-open" data-series-open="{{ series.id | escape }}" href="#series-{{ series.id | escape }}" aria-label="Explore {{ series.title | escape }}">Explore series →</a></div>
          <div class="tags series-tags">{% for tag in series.tags %}<span>{{ tag | escape }}</span>{% endfor %}</div>
          <div class="series-match-preview" data-series-matches hidden></div>
        </div>
      </article>
      {% endfor %}
    </div>
    <div class="series-empty" data-series-empty hidden><p>No series or articles match your search.</p><button class="button" type="button" data-series-reset>Clear filters</button></div>
  </div>
  <div id="series-reader">
    {% for series in all_series %}
    <article id="series-{{ series.id | escape }}" class="series-reading" data-series-reading="{{ series.id | escape }}" aria-labelledby="series-title-{{ series.id | escape }}">
      <a class="series-back" data-series-back href="#published-series"><span aria-hidden="true">←</span> All series</a>
      <header class="series-reading-header">
        <div class="series-artwork"><img src="{% include thumbnail-url.html image=series.logo size=400 %}" data-original-image="{{ series.logo | relative_url | escape }}" width="112" height="112" alt="" loading="lazy" decoding="async"></div>
        <div>
          <div class="series-card-meta"><span class="series-publisher"><img src="{{ series.publisher_logo | relative_url | escape }}" alt="" width="18" height="18" loading="lazy">{{ series.publisher | escape }}</span><span class="series-count">{{ series.items.size }} articles</span></div>
          <h2 id="series-title-{{ series.id | escape }}" tabindex="-1">{{ series.title | escape }}</h2>
          <p>{{ series.description | escape }}</p>
          <div class="tags series-tags">{% for tag in series.tags %}<span>{{ tag | escape }}</span>{% endfor %}</div>
        </div>
      </header>
      <div class="series-reading-body">
        <div class="series-reading-heading"><h3>Articles in this series</h3><span>{{ series.items.size }} articles</span></div>
        <p class="series-reading-match" data-reading-match hidden></p>
        {% if series.sequential %}<ol class="series-article-list is-sequential">{% else %}<ul class="series-article-list">{% endif %}
          {% for article in series.items %}
          <li data-series-article><a href="{{ article.url | escape }}">
            {% if series.sequential %}<span class="series-step" aria-hidden="true">{{ forloop.index }}</span>{% else %}<svg class="series-article-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6zM15 3v5h4M9 12h7m-7 4h7"/></svg>{% endif %}
            <span data-article-title>{{ article.title | escape }}</span><svg class="series-external" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>
          </a></li>
          {% endfor %}
        {% if series.sequential %}</ol>{% else %}</ul>{% endif %}
        {% if series.related.size > 0 %}
        <nav class="series-related" aria-label="Related article series">
          <h3>Related series</h3>
          <div>
            {% for related_id in series.related %}
            {% assign related = all_series | where: 'id', related_id | first %}
            {% if related %}<a href="#series-{{ related.id | escape }}" data-series-open="{{ related.id | escape }}"><img src="{% include thumbnail-url.html image=related.logo size=400 %}" alt="" width="36" height="36" loading="lazy" decoding="async"><span><strong>{{ related.title | escape }}</strong><small>{{ related.items.size }} articles</small></span><span aria-hidden="true">→</span></a>{% endif %}
            {% endfor %}
          </div>
        </nav>
        {% endif %}
      </div>
    </article>
    {% endfor %}
  </div>
</section>
<script defer src="{{ '/assets/js/series.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
