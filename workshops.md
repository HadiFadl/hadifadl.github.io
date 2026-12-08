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
<section id="workshops" class="separated"><div class="section-head"><h2>Workshops</h2></div><div class="credential-grid">{% for cert in workshops %}{% include credential-card.html cert=cert %}{% endfor %}</div></section>
<section id="online-courses" class="separated"><div class="section-head"><h2>Online courses</h2></div><p class="course-intro">Completed courses, learning tracks and course-related badges, organized by provider. Select a provider to view its entries and credential links. Courses included in a completed certificate program or learning track listed as a certification appear within that credential; exam-based certifications are listed separately on the <a href="{{ '/certification/' | relative_url }}">certifications page</a>.</p>{% include online-courses.html %}</section>
