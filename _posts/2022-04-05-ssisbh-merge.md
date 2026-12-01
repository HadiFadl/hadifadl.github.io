---
layout: post
title: 'SSIS Bad Habits: Using Sort and Merge Join Components'
published: true
date: '2022-04-05'
image: /assets/img/avatar-smoking.jpg
external_url: 'https://www.mssqltips.com/sqlservertip/7195/ssis-merge-join-ssis-sort-performance/?utm_source=HadiFadlallah'
tags:
  - sql server
  - ssis
subtitle: MSSQLTips.com
type: article
---
This article explains why combining SSIS Sort and Merge Join transformations can be expensive when processing large datasets. It examines blocking and semi-blocking transformations and compares three approaches: sorting and joining within SSIS, supplying ordered inputs through covering indexes, and performing the join in SQL Server.

Experiments using the StackOverflow2013 database demonstrate the impact of these choices. On the test machine, execution took approximately four days, one day and 17 minutes, respectively. The discussion also considers database resource availability and situations where some in-memory sorting remains necessary.
