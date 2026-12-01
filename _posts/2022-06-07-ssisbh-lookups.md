---
layout: post
title: 'SSIS Bad Habits: Slow lookup transformations'
published: true
date: '2022-06-07'
image: /assets/img/avatar-slug.jpg
external_url: 'https://www.mssqltips.com/sqlservertip/7271/slow-lookup-transformation-in-ssis/?utm_source=HadiFadlallah'
tags:
  - sql server
  - ssis
subtitle: MSSQLTips.com
type: article
---
This article examines the circumstances in which SSIS Lookup transformations become performance bottlenecks. It explains full, partial and no-cache modes, then discusses memory consumption, large reference datasets and repeated loading of the same lookup table.

Alternatives include joining records within the database engine, combining cached and database-backed lookups, sharing reference data through a Cache Connection Manager, and persisting reusable caches across packages. For suitable external reference datasets, the Cache Transform can avoid unnecessary staging tables. The article also cautions that prebuilt caches do not invariably outperform direct OLE DB access.
