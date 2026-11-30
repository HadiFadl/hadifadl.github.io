# Portfolio publishing guide

This redesign uses the same GitHub Pages/Jekyll workflow: add a Markdown file to `_posts/` and commit it to the publishing branch. No database, server, Python or Node.js is required for routine updates. GitHub Pages performs the Jekyll build.

## Content types

All posts appear in News unless `show_in_news: false` is set. Specify `type` to route the post to the appropriate page. If omitted, the post remains an announcement in the feed. Use `featured: true` to mark publications or articles for the homepage. The homepage shows up to three featured publications and three featured articles (latest first); if none are featured, it shows the latest three. Academic service shows the latest two once entries exist.

| type | Dedicated page |
| --- | --- |
| `publication` | Research > Publications |
| `academic_service` | Research > Academic service |
| `article` | Articles |
| `certification` | Certifications & Awards > Certifications |
| `award` | Certifications & Awards > Awards |
| `recognition` | Certifications & Awards > Other recognition |
| `announcement` | News only |

### Publication example

Save as `_posts/YYYY-MM-DD-short-title.md`. Replace placeholders with real values.

```yaml
---
layout: post
title: "Publication title"
type: publication
publication_type: Journal # or Conference, Book chapter, Preprint, etc.
date: YYYY-MM-DD
published: true
subtitle: "Journal or conference name"
image: /assets/img/avatar-research.jpg
external_url: "https://doi.org/your-doi"
doi: "your-doi"
featured: true
tags:
  - research
  - data quality
---
Write the abstract or announcement here in Markdown.
```

### Academic service example

```yaml
---
layout: post
title: "Conference or journal name"
type: academic_service
role: "TPC member" # Reviewer, Editorial board member, Guest editor, etc.
status: "Invited" # Accepted, Active, Completed, Declined, etc.
subtitle: "Conference or journal name"
date: YYYY-MM-DD
image: /assets/img/avatar-research.jpg
external_url: "https://example.org"
show_in_news: true
---
Describe the service or invitation accurately. Do not disclose confidential reviewing details.
```

Use a single entry per appointment and update its status in place if it changes; use distinct posts when you intend to announce a new event. Older activities can be added without affecting the news feed by setting `show_in_news: false`.

### Article example

```yaml
---
layout: post
title: "Article title"
type: article
subtitle: "Publishing platform"
date: YYYY-MM-DD
image: /assets/img/avatar-sql.jpg
external_url: "https://example.org/article"
featured: false
tags: [sql server, data engineering]
---
Short summary of the article.
```

### Certification or award example

```yaml
---
layout: post
title: "Credential or award name"
type: certification # or award / recognition
issuer: "Issuing organization"
date: YYYY-MM-DD
image: /assets/img/avatar-certificate.jpg
credential_image: /assets/certificate/your-certificate.jpg
credential_url: "https://example.org/verify"
show_in_news: true
---
Relevant credential details (issue date, expiry, passing score, etc.).
```

The nine historical certifications without dates in the old page are stored in `_data/certifications.yml` to avoid manufacturing dates. You can add historical undated certifications there; use `_posts` for new dated credentials and awards. The original certificate images remain in `assets/certificate/`.

## Images and links

Use the existing `image` field exactly as before. Original `avatar-*` images are retained under `assets/img/`. Use `credential_image` for a separate full-size certificate or award. `external_url` links to the original external source; titles lead to the local post and preserve its historical permalink. `doi` enables DOI copying. `subtitle` is the source/platform filter value. Update `_data/profile_links.yml` for profile links. The original About page, series, courses, workshops, tag index, RSS and assets remain; courses and workshops are no longer in the navigation. Historical `/page2/` through `/page7/` forward to News. Comments and existing Google Analytics settings are retained.

## Deployment (safe trial)

1. Back up the live repository or create a branch from its latest master commit.
2. Unzip the redesigned repository. Compare its contents with the latest repository; this source snapshot is from May 12, 2026, with the last post dated February 26, 2026. **Do not overwrite newer posts or assets.** Preserve any content added since the snapshot. New posts should use the metadata above.
3. Commit the changes to a trial branch or a separate test repository. For a project test repository, configure its `baseurl` if necessary; original legacy posts contain root-relative image links, so a test at a root domain is preferred for complete fidelity.
4. In GitHub Pages Settings use Deploy from a branch, root folder, on your intended test/publishing branch. Check the Pages build log. Inspect all pages and test post links, image links, filters and mobile layout before merging.
5. Once verified, merge into the live publishing branch. No live site changes were made when generating this ZIP.

The original theme's files are retained where not replaced. The new site uses native Jekyll Liquid, CSS and plain JavaScript. The local environment could not install Jekyll, so the actual GitHub Pages build must be confirmed before switching the production site.

## Academic dates
Keep `date` as the website announcement date (and keep existing URLs). Set `academic_date` to the verified display date or range, `academic_date_label` to its meaning (e.g. Published online, Conference dates, Review completed, Invited), `academic_year` to the year, and `academic_sort` to an ISO date used only for ordering. For year/month-only dates, use a representative sort date, never display it as an exact date. Do not use conference dates as invitation or review dates.

Coursera professional certificate programs are in `_data/coursera_professional.yml`. Add credential links and dates when verified.

Use a bibliographic publication year for `academic_year`; service entries may instead use conference edition year. For unknown review years use `Not specified` and an internal sort key of `0000-01-01`. Do not display internal sort keys. Historical CV imports are hidden from news.

## Discovery and publication details

Homepage contribution counts are derived from posts and credential data. Research and article topic filters use titles and tags; optionally set `topics: [context, quality]` for research or `topics: [sql, etl]` for articles to add explicit topic matches. Research topic keys: context, bigdata, quality, ai, governance. Article keys: sql, etl, bigdata, ai, bi, quality. A post may match more than one. Keep titles and tags accurate.

For publication pages use `authors` as a semicolon-separated list in publication order, `citation_venue` for the full venue, and optional `volume`, `issue`, `pages` and `doi`. BibTeX and citation copying use these fields. Omit information that is not available. Use `credential_image` for academic-service certificates; the website displays a preview with a full-image link. Service grouping uses the role and journal/conference description.

## Teaching projects and dated invitation news

Add projects to `_data/teaching_projects.yml` with title, kind, description, image, image_alt, url, source, action and topics. The Teaching page renders the cards automatically.

For invitation news, create a separate dated announcement post using the actual invitation date, with a title such as “Invited to serve as a TPC member for [conference]” or “Invited to serve as a Reviewer for [conference]”. Set `type: announcement` and link the relevant existing academic-service entry using `external_url` or a Markdown link. Keep the original service post and its historical URL unchanged; the announcement should not inflate academic-service counts. Do not substitute conference or certificate dates for invitation dates.

## Credential categories

Use `category: certification`, `category: workshop`, or `category: skill_assessment` in `_data/certifications.yml`. Coursera professional certificates use `category: certification` in `_data/coursera_professional.yml` and appear in the same Certifications grid. Awards and other recognition remain separate. Do not duplicate a workshop or bootcamp in multiple categories.

For each credential, set `sort_date` to its actual issue date in ISO `YYYY-MM-DD` format, or just `YYYY` if the month/day is unknown. Sections sort newest first; skill assessments are grouped by issuer in expandable provider lists, with pinned entries first within each provider (currently HackerRank SQL Advanced). Year-only entries appear after dated entries from the same year; dates shown to visitors remain unchanged.

## Online courses

Manage course credentials in `_data/online_courses.yml`, grouped by provider. Each item has a `title`, credential `url`, and `group` (e.g. Courses, Skills Tracks, Badges). Both the Certifications page and legacy `/onlinecourses/` page render from the same data file. Do not duplicate professional certificates already listed in the Certifications section.

For Coursera, list only individual courses that are not components of any professional certificate already listed on the site. Check the course title and provider against those programs before adding a course; retain the professional certificate instead of duplicating its component courses. Do not add unidentified verification links, and check for existing credential URLs before adding courses from any provider.

Exclude DataCamp individual courses and skills tracks from the online-course archive because the DataCamp career-track credentials are already listed under Certifications.

Exclude individual MongoDB University, Neo4j GraphAcademy, and Redis University courses from the online-course archive because the corresponding certifications are already listed under Certifications.

## Published article series

Manage the series in `_data/published_series.yml`. Each group has a title, description, logo (a local image path), and ordered list of article titles and URLs. The `/series/` page derives its counts from the data and uses the same expandable layout as Online courses. The homepage and Articles page link to this archive.

## Undated recognition

For achievements with no known issue date, use `_data/undated_recognition.yml` and a standalone detail page rather than a dated post. These entries appear after dated recognition entries; do not invent dates. Set `credential_url` to the public verification link.
