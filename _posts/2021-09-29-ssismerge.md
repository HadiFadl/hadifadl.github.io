---
layout: post
title: SSIS Merge Join vs. Merge Transformation
published: true
date: '2021-09-29'
image: /assets/img/avatar-armwrestling.jpg
external_url: 'https://www.sqlshack.com/ssis-merge-join-vs-merge-transformation/'
tags:
  - ssis
subtitle: SQL Shack
type: article
---
This article compares the SSIS Merge and Merge Join transformations, which combine two sorted inputs but perform different operations. Merge combines compatible rows into a single ordered stream, whereas Merge Join matches rows according to specified join keys.

Examples explain the input ordering requirements and the available join types. The comparison relates these transformations to union-like and join operations in SQL, clarifying when the desired output is a combined row stream or a result containing attributes from related records.
