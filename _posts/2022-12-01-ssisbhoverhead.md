---
layout: post
title: 'SSIS Bad Habits: Decreasing SSIS Package Performance'
published: true
date: '2022-12-01'
image: /assets/img/avatar-performance.jpg
external_url: 'https://www.mssqltips.com/sqlservertip/7475/ssis-performance-tuning-design-etl-pipelines/?utm_source=HadiFadlallah'
tags:
  - sql server
  - ssis
subtitle: MSSQLTips.com
type: article
---
This tutorial examines three sources of avoidable overhead in SSIS packages: unnecessary components, unsuitable pipeline configuration and implicit data conversions. It discusses buffer sizing, AutoAdjustBufferSize, RunInOptimizedMode, MaxConcurrentExecutables and EngineThreads, emphasizing the need to tune these settings against the workload and available hardware.

Two experiments illustrate the effects of package design. Combining five Derived Column expressions into one component reduced validation time from 1.875 to 0.829 seconds. Assigning appropriate source column types when importing a 75 MB file reduced execution time from 18.109 to 15.539 seconds in the reported tests.
