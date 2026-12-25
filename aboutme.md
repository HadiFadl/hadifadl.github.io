---
layout: portfolio
permalink: /aboutme/
title: About me
description: Hadi Fadlallah — Assistant Professor and Data Professional.
---
{% assign profile_image = '/assets/img/aboutme/profile-v2.webp' %}
{% assign scholar = site.data.profile_links | where: 'name', 'Google Scholar' | first %}
{% assign linkedin = site.data.profile_links | where: 'name', 'LinkedIn' | first %}
<section class="about-profile" aria-labelledby="about-name">
  <div class="about-portrait-column">
    <div class="about-photo">
      <img decoding="async" src="{% include thumbnail-url.html image=profile_image size=800 %}" data-original-image="{{ profile_image | relative_url | escape }}" alt="Portrait of Hadi Fadlallah" width="280">
    </div>
    <nav class="about-profile-icons" aria-label="Academic and professional profiles">
      <a class="about-profile-icon about-icon-scholar" aria-label="Google Scholar" title="Google Scholar" href="{{ scholar.url | escape }}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5-10-5z"/><path d="M6 11v6c3 3 9 3 12 0v-6M22 9v7"/></svg></a>
      <a class="about-profile-icon about-icon-linkedin" aria-label="LinkedIn" title="LinkedIn" href="{{ linkedin.url | escape }}"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.67 2 3.5v17c0 .83.69 1.5 1.55 1.5h16.9c.86 0 1.55-.67 1.55-1.5v-17c0-.83-.69-1.5-1.55-1.5ZM7.93 19H4.97V9.5h2.96V19ZM6.45 8.2a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42ZM19 19h-2.96v-4.62c0-1.1-.02-2.53-1.54-2.53-1.54 0-1.77 1.2-1.77 2.45V19H9.77V9.5h2.84v1.3h.04a3.11 3.11 0 0 1 2.8-1.54c2.99 0 3.55 1.97 3.55 4.53V19Z"/></svg></a>
    </nav>
    <div class="about-memorial-signature"><a href="https://munchy-bytes.github.io/memorial.html" target="_blank" rel="noopener noreferrer" title="Remembering Ahmad Traboulsi"><img src="{{ '/assets/img/aboutme/ahmad-traboulsi-memorial-signature.svg' | relative_url }}" width="244" height="64" alt="In loving memory of Ahmad Traboulsi" loading="eager" decoding="async"></a></div>
  </div>
  <div class="about-copy">
    <span class="eyebrow">About me</span>
    <h1 id="about-name">Hadi Fadlallah<span>, Ph.D.</span></h1>
    <p class="about-role">Assistant Professor and Data Professional</p>
    <div class="about-bio">
      <p>I am an assistant professor and data engineer with over a decade of industry experience, mainly in data integration. Alongside my industry work, I teach data science and related courses at the university and conduct research on context-aware data quality and artificial intelligence.</p>
      <p>My technical writing journey began in 2016 through contributions to <a href="{{ '/articles/' | relative_url }}#book-contributions">Stack Overflow Documentation</a>, followed by writing technical articles on Data Developers and Medium in 2017. I started publishing with Towards Data Science in 2018. I am the co-founder and main editor of <a href="https://medium.com/munchy-bytes">Tech Blog</a>. I also enjoy sharing my experience through workshops and mentoring student projects.</p>
      <p>I hold a joint Ph.D. in Computer Science and Data Science, as well as two master’s degrees in Computer Science and Business Computing.</p>
    </div>
  </div>
</section>

{% include experience-metrics.html %}

<link rel="stylesheet" href="{{ '/assets/css/career.css' | relative_url }}?v={{ site.time | date: '%s' }}">
<nav class="section-nav about-section-nav" aria-label="About page sections"><a href="#career-experience">Career experience</a><a href="#professional-endorsements">Professional endorsements</a><a href="#academic-recommendations">Academic recommendations</a></nav>
{% include career-timelines.html %}
