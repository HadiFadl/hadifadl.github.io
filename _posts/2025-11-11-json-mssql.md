---
layout: post
title: Load JSON into SQL Server Table
published: true
date: '2025-11-11'
image: /assets/img/avatar-json.jpg
external_url: 'https://www.mssqltips.com/sqlservertip/11542/load-json-into-sql-server-table/?utm_source=HadiFadlallah'
tags:
  - sql server
  - json
subtitle: MSSQLTips.com
type: article
---
This article demonstrates how to convert semi-structured JSON into relational SQL Server records using the OPENJSON function introduced in SQL Server 2016. It develops reusable stored procedures for three structures: flat arrays of objects, nested objects, and hybrid documents combining parent attributes with child arrays.

The examples use explicit column mappings and JSON paths, CROSS APPLY to flatten nested objects, and a cursor to process department-level arrays while retaining their associated employee records. The discussion also addresses input validation, missing properties, and performance considerations when loading larger JSON documents.
