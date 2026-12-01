---
layout: post
title: SQL Server functions for converting a String to a Date
published: true
date: '2020-02-06'
image: /assets/img/avatar-dates.jpg
external_url: 'https://www.sqlshack.com/sql-server-functions-for-converting-string-to-date/'
tags:
  - sql
  - data types
  - sql server
subtitle: SQL Shack
type: article
---
This article compares implicit and explicit conversion of text to date values in SQL Server. It demonstrates CAST, CONVERT, TRY_CAST, TRY_CONVERT and TRY_PARSE, examining how conversion behavior depends on input formats, language settings and available style or culture arguments.

Examples distinguish functions that raise conversion errors from alternatives that return NULL for unsuccessful conversions. The discussion helps developers handle inconsistent date representations in textual data.
