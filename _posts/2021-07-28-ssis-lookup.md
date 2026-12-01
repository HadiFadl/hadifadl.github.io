---
layout: post
title: SSIS Lookup transformation vs. Fuzzy Lookup transformation
published: true
date: '2021-07-28'
image: /assets/img/avatar-armwrestling.jpg
external_url: 'https://www.sqlshack.com/ssis-lookup-transformations-vs-fuzzy-lookup-transformations/'
tags:
  - ssis
subtitle: SQL Shack
type: article
---
This article compares the Lookup and Fuzzy Lookup transformations in SSIS. It introduces conventional lookup operations that join pipeline rows to reference data through exact matching, then examines fuzzy matching for values that are similar but not identical.

The discussion contrasts configuration, matching behavior and the use of similarity measures in fuzzy lookups. These differences are particularly relevant when integrating inconsistent textual data, where exact reference matches may not identify records representing the same entity.
