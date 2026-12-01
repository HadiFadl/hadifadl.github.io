---
layout: portfolio
title: Workshops & Online Courses
permalink: /workshops/
---
<div class="page-head"><span class="eyebrow">Continuing professional development</span><h1>Workshops &amp; Online Courses</h1><p>Attended workshops, hackathons, training courses and completed online learning programs.</p></div>
<nav class="section-nav" aria-label="Achievements sections"><a href="#workshops">Workshops</a><a href="#online-courses">Online courses</a><a href="{{ '/certification/' | relative_url }}">Certifications &amp; skill assessments →</a><a href="{{ '/awards/' | relative_url }}">Awards &amp; recognition →</a></nav>
{% assign all_credentials = site.data.certifications | concat: site.data.coursera_professional %}
{% assign workshops = all_credentials | where: 'category', 'workshop' | sort: 'sort_date' | reverse %}
<section id="workshops" class="separated"><div class="section-head"><h2>Workshops</h2></div><div class="credential-grid">{% for cert in workshops %}{% include credential-card.html cert=cert %}{% endfor %}</div></section>
<section id="online-courses" class="separated"><div class="section-head"><h2>Online courses</h2></div><p class="course-intro">Completed courses, learning tracks and course-related badges, organized by provider. Select a provider to view its entries and credential links. Courses that form part of the certifications listed on the <a href="{{ '/certification/' | relative_url }}">certifications page</a> are not included here.</p>{% include online-courses.html %}</section>
