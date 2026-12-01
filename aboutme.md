---
layout: portfolio
permalink: /aboutme/
title: About me
description: Hadi Fadlallah — Assistant Professor and Data Professional.
---
{% assign scholar = site.data.profile_links | where: 'name', 'Google Scholar' | first %}
{% assign linkedin = site.data.profile_links | where: 'name', 'LinkedIn' | first %}
<section class="about-profile" aria-labelledby="about-name">
  <div class="about-portrait-column">
  <div class="about-photo">
    <img decoding="async" src="{% include thumbnail-url.html image='/assets/img/aboutme/profile.jpg' size=800 %}" data-original-image="{{ '/assets/img/aboutme/profile.jpg' | relative_url | escape }}" alt="Portrait of Hadi Fadlallah" width="280">
  </div>
    <nav class="about-profile-icons" aria-label="Academic and professional profiles">
      <a class="about-profile-icon about-icon-scholar" aria-label="Google Scholar" title="Google Scholar" href="{{ scholar.url | escape }}"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5-10-5z"/><path d="M6 11v6c3 3 9 3 12 0v-6M22 9v7"/></svg></a>
      <a class="about-profile-icon about-icon-linkedin" aria-label="LinkedIn" title="LinkedIn" href="{{ linkedin.url | escape }}"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.3 8.5H2V22h3.3V8.5zM3.7 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM22 14c0-3.7-1.9-5.7-4.6-5.7-2 0-3 1.1-3.5 1.9V8.5h-3.3V22H14v-7.5c0-2 1-3.1 2.5-3.1 1.5 0 2.3 1.1 2.3 3.1V22H22z"/></svg></a>
    </nav>
  </div>
  <div class="about-copy">
    <span class="eyebrow">About me</span>
    <h1 id="about-name">Hadi Fadlallah<span>, Ph.D.</span></h1>
    <p class="about-role">Assistant Professor and Data Professional</p>
    <div class="about-highlights" aria-label="Professional and academic highlights">
      <div class="about-highlight"><div class="about-fact-heading"><span class="highlight-kicker">Teaching</span><strong>University Lecturer</strong></div><span>Since September 2021</span></div>
      <div class="about-highlight"><div class="about-fact-heading"><span class="highlight-kicker">Industry</span><strong>Data Engineer</strong></div><span>10+ years of experience</span></div>
      <div class="about-highlight"><div class="about-fact-heading"><span class="highlight-kicker">Technical writing</span><strong>Writer &amp; Editor</strong></div><span>Since 2018</span></div>
      <div class="about-highlight"><div class="about-fact-heading"><span class="highlight-kicker">Doctorate</span><strong>Joint Ph.D.</strong></div><span>Computer Science &amp; Data Science</span></div>
      <div class="about-highlight"><div class="about-fact-heading"><span class="highlight-kicker">Graduate education</span><strong>Two master's degrees</strong></div><span>Computer Science &amp; Business Computing</span></div>
    </div>
    <div class="about-bio">
      <p>I am an assistant professor and data engineer with more than a decade of experience in data integration and engineering. I teach data science and related topics, conduct research, and write technical articles. I am also the co-founder and main editor of <a href="https://medium.com/munchy-bytes">Tech Blog</a>.</p>
      <p>My research focuses on context-aware big data quality, intelligent data governance and artificial intelligence.</p>
    </div>
  </div>
</section>

<link rel="stylesheet" href="{{ '/assets/css/career.css' | relative_url }}">
{% include career-timelines.html %}
