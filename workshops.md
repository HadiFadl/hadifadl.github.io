---
layout: portfolio
title: Workshops & Online Courses
permalink: /workshops/
---
<div class="page-head"><span class="eyebrow">Continuing professional development</span><h1>Workshops &amp; Online Courses</h1><p>Attended workshops, hackathons, training courses and completed online learning programs.</p></div>
{% include achievements-nav.html %}
{% assign all_credentials = site.data.certifications | concat: site.data.coursera_professional %}
{% assign workshops = all_credentials | where: 'category', 'workshop' | sort: 'sort_date' | reverse %}
{% include learning-statistics.html workshops=workshops credentials=all_credentials %}
<section id="workshops" class="separated"><div class="section-head"><h2>Workshops</h2><div class="view-switch research-view-switch" role="group" aria-label="Workshop display layout" data-view-target="workshop-results" data-default-view="grid" hidden><button type="button" data-research-view="list" aria-controls="workshop-results" aria-pressed="false">☰ List</button><button type="button" data-research-view="grid" aria-controls="workshop-results" aria-pressed="true">▦ Grid</button></div></div>
{% include workshop-type-filters.html workshops=workshops %}
<div class="credential-grid workshop-results is-grid" id="workshop-results">{% for cert in workshops %}{% include credential-card.html cert=cert %}{% endfor %}</div></section>
<section id="online-courses" class="separated"><div class="section-head"><h2>Online courses</h2></div><p class="course-intro">Completed courses, learning tracks and course-related badges, organized by provider. Select a provider to view its entries and credential links. Courses included in a completed certificate program or learning track listed as a certification appear within that credential; exam-based certifications are listed separately on the <a href="{{ '/certification/' | relative_url }}">certifications page</a>.</p>{% include online-courses.html %}</section>

<link rel="stylesheet" href="{{ '/assets/css/conference-media.css' | relative_url }}?v={{ site.time | date: '%s' }}">
<script defer src="{{ '/assets/js/conference-media.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
