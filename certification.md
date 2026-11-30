---
layout: portfolio
title: Certifications & Awards
permalink: /certification/
---
<div class="page-head"><span class="eyebrow">Professional development &amp; recognition</span><h1>Certifications &amp; awards</h1><p>Professional credentials, workshops, skill assessments, online courses, awards and community contributions.</p></div>
<nav class="section-nav" aria-label="Achievements sections"><a href="#awards">Awards</a><a href="#certifications">Certifications</a><a href="#workshops">Workshops</a><a href="#skill-assessments">Skill assessments</a><a href="#online-courses">Online courses</a><a href="#recognition">Other recognition</a></nav>
{% assign all_credentials = site.data.certifications | concat: site.data.coursera_professional %}
{% assign certs = all_credentials | where: 'category', 'certification' | sort: 'sort_date' | reverse %}
{% assign workshops = all_credentials | where: 'category', 'workshop' | sort: 'sort_date' | reverse %}
{% assign assessments = all_credentials | where: 'category', 'skill_assessment' | sort: 'sort_date' | reverse %}
<section id="awards" class="separated"><div class="section-head"><h2>Awards</h2></div><div class="stack">{% assign awards = site.posts | where: 'type', 'award' %}{% for post in awards %}{% include portfolio-card.html post=post %}{% endfor %}</div></section>
<section id="certifications" class="separated"><div class="section-head"><h2>Certifications</h2></div><p id="coursera-professional">Professional certifications and certificate programs, including Coursera professional certificates.</p><div class="credential-grid">{% for cert in certs %}{% include credential-card.html cert=cert %}{% endfor %}</div>{% assign cert_posts = site.posts | where: 'type', 'certification' %}{% if cert_posts.size > 0 %}<div class="stack separated">{% for post in cert_posts %}{% include portfolio-card.html post=post %}{% endfor %}</div>{% endif %}</section>
<section id="workshops" class="separated"><div class="section-head"><h2>Workshops</h2></div><div class="credential-grid">{% for cert in workshops %}{% include credential-card.html cert=cert %}{% endfor %}</div></section>
<section id="skill-assessments" class="separated"><div class="section-head"><h2>Skill assessments</h2></div><p class="course-intro">Skill assessment results organized by provider. Select a provider to view assessment details and credentials.</p>{% include skill-assessments.html assessments=assessments %}</section>
<section id="online-courses" class="separated"><div class="section-head"><h2>Online courses</h2></div><p class="course-intro">Completed courses, learning tracks and course-related badges, organized by provider. Select a provider to view its entries and credential links. Courses that form part of the certifications listed above are not included here.</p>{% include online-courses.html %}</section>
<section id="recognition" class="separated"><div class="section-head"><h2>Other recognition</h2></div><div class="stack">{% assign recognition = site.posts | where: 'type', 'recognition' %}{% for post in recognition %}{% include portfolio-card.html post=post %}{% endfor %}{% for entry in site.data.undated_recognition %}{% include portfolio-card.html post=entry %}{% endfor %}</div></section>
