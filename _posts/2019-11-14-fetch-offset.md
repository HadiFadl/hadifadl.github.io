---
layout: post
title: 'SQL OFFSET FETCH Feature: Loading Large Volumes of Data Using Limited Resources with SSIS'
published: true
date: '2019-11-14'
image: /assets/img/avatar-ssis2.jpg
external_url: 'https://www.sqlshack.com/sql-offset-fetch-feature-loading-large-volumes-of-data-using-limited-resources-with-ssis/'
tags:
  - sql
  - sql server
  - ssis
subtitle: SQL Shack
type: article
---
This article demonstrates using SQL Server's OFFSET and FETCH clauses to load large datasets in manageable batches with SSIS. It explains how ordered pagination can retrieve successive subsets instead of placing an entire result set into a resource-constrained data flow.

The proposed package combines dynamic SQL, variables and iterative control flow to advance through the source records. The discussion connects batch sizing with available memory and emphasizes the importance of a consistent ordering when dividing extraction into multiple queries.
