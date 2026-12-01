---
layout: post
title: 'SSIS Bad Habits: Wrong OLE DB components configuration'
published: true
date: '2022-05-04'
image: /assets/img/avatar-choices.jpg
external_url: 'https://www.mssqltips.com/sqlservertip/7239/best-practices-ssis-ole-db-components/?utm_source=HadiFadlallah'
tags:
  - sql server
  - ssis
subtitle: MSSQLTips.com
type: article
---
This tutorial examines configuration mistakes involving the SSIS OLE DB Source, Destination and Command components. It explains why deselecting source columns does not prevent their retrieval from the database and recommends projecting required columns through queries or views. It also shows how using a SQL command as a destination can prevent efficient batch insertion.

The discussion covers Fast Load settings, including constraints, locking, ordering and batch sizes, emphasizing the trade-offs between throughput and data quality. For large updates, it recommends staging records before executing a set-based SQL update instead of issuing individual commands for every row.
