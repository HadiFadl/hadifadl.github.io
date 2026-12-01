---
layout: portfolio
title: Certifications & Skill Assessments
permalink: /certification/
---
<div class="page-head"><span class="eyebrow">Professional credentials</span><h1>Certifications &amp; Skill Assessments</h1><p>Professional certifications, certificate programs and skill assessment results.</p></div>
<nav class="section-nav" aria-label="Achievements sections"><a href="#certifications">Certifications</a><a href="#skill-assessments">Skill assessments</a><a id="awards" data-legacy-section href="{{ '/awards/' | relative_url }}#awards">Awards</a><a id="recognition" data-legacy-section href="{{ '/awards/' | relative_url }}#recognition">Other recognition</a><a id="workshops" data-legacy-section href="{{ '/workshops/' | relative_url }}#workshops">Workshops</a><a id="online-courses" data-legacy-section href="{{ '/workshops/' | relative_url }}#online-courses">Online courses</a></nav>
{% assign all_credentials = site.data.certifications | concat: site.data.coursera_professional %}
{% assign certs = all_credentials | where: 'category', 'certification' | sort: 'sort_date' | reverse %}
{% assign assessments = all_credentials | where: 'category', 'skill_assessment' | sort: 'sort_date' | reverse %}
<section id="certifications" class="separated"><div class="section-head"><h2>Certifications</h2></div><p id="coursera-professional">Professional certifications and certificate programs, including Coursera professional certificates.</p><div class="credential-grid">{% for cert in certs %}{% include credential-card.html cert=cert %}{% endfor %}</div>{% assign cert_posts = site.posts | where: 'type', 'certification' %}{% if cert_posts.size > 0 %}<div class="stack separated">{% for post in cert_posts %}{% include portfolio-card.html post=post %}{% endfor %}</div>{% endif %}</section>
<section id="skill-assessments" class="separated"><div class="section-head"><h2>Skill assessments</h2></div><p class="course-intro">Skill assessment results organized by provider. Select a provider to view assessment details and credentials.</p>{% include skill-assessments.html assessments=assessments %}</section>
