---
layout: portfolio
permalink: /aboutme/
title: About me
description: Hadi Fadlallah — researcher and data professional.
---
{% assign scholar = site.data.profile_links | where: 'name', 'Google Scholar' | first %}
{% assign linkedin = site.data.profile_links | where: 'name', 'LinkedIn' | first %}
<section class="about-profile" aria-labelledby="about-name">
  <div class="about-photo">
    <img src="{{ '/assets/img/aboutme/profile.jpg' | relative_url }}" alt="Portrait of Hadi Fadlallah" width="280">
  </div>
  <div class="about-copy">
    <span class="eyebrow">About me</span>
    <h1 id="about-name">Hadi Fadlallah<span>, Ph.D.</span></h1>
    <p class="about-role">Researcher &amp; data professional</p>
    <div class="about-bio">
      <p>I am a data professional with over a decade of experience, mainly in data integration and engineering. I also teach data science and related topics, conduct research, and write technical articles.</p>
      <p>I hold a Ph.D. in data science, with a research focus on context-aware big data quality, and two master's degrees in computer science and business computing. My research interests include data quality, context awareness and artificial intelligence.</p>
    </div>
    <nav class="about-links" aria-label="Academic and professional profiles">
      <a class="button primary" href="{{ scholar.url | escape }}"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5-10-5z"/><path d="M6 11v6c3 3 9 3 12 0v-6M22 9v7"/></svg>Google Scholar <span aria-hidden="true">↗</span></a>
      <a class="button" href="{{ linkedin.url | escape }}"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.3 8.5H2V22h3.3V8.5zM3.7 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM22 14c0-3.7-1.9-5.7-4.6-5.7-2 0-3 1.1-3.5 1.9V8.5h-3.3V22H14v-7.5c0-2 1-3.1 2.5-3.1 1.5 0 2.3 1.1 2.3 3.1V22H22z"/></svg>LinkedIn <span aria-hidden="true">↗</span></a>
    </nav>
  </div>
</section>
