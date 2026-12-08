---
layout: portfolio
title: Certifications & Skill Assessments
permalink: /certification/
---
<div class="page-head"><span class="eyebrow">Professional credentials</span><h1>Certifications &amp; Skill Assessments</h1><p>Professional certifications, certificate programs and skill assessment results.</p></div>
{% include achievements-nav.html %}
{% assign all_credentials = site.data.certifications | concat: site.data.coursera_professional %}
{% assign certs = all_credentials | where: 'category', 'certification' | sort: 'sort_date' | reverse %}
{% assign assessments = all_credentials | where: 'category', 'skill_assessment' | sort: 'sort_date' | reverse %}
<section id="certifications" class="separated filter-area"><div class="section-head"><h2>Certifications</h2><a class="button credly-profile-button" href="https://www.credly.com/users/hadi-fadlullah/badges/credly"><img src="{{ '/assets/img/tag-icons/credly.svg' | relative_url }}" alt="" aria-hidden="true" width="30" height="19">Credly profile ↗</a></div><p id="coursera-professional">Professional certifications and course-based certificate programs, including Coursera professional certificates.</p>
{% include portfolio-filters.html filter="provider" label="Provider" second="subtype" second_label="Type" id="certification-search" %}
{% include certification-type-filters.html certs=certs %}
<div class="credential-grid" id="certification-results">{% for cert in certs %}{% include credential-card.html cert=cert %}{% endfor %}</div><p class="empty" data-empty hidden>No matching certifications or certificate programs.</p>{% assign cert_posts = site.posts | where: 'type', 'certification' %}{% if cert_posts.size > 0 %}<div class="stack separated">{% for post in cert_posts %}{% include portfolio-card.html post=post %}{% endfor %}</div>{% endif %}</section>
<section id="skill-assessments" class="separated"><div class="section-head"><h2>Skill assessments</h2></div><p class="course-intro">Skill assessment results organized by provider. Select a provider to view assessment details and credentials.</p>{% include skill-assessments.html assessments=assessments %}</section>
