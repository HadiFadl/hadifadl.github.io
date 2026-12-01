---
layout: post
title: Working with parameters in the sp_executesql stored procedure
published: true
date: '2021-04-16'
image: /assets/img/avatar-db.jpg
external_url: 'https://www.sqlshack.com/working-with-parameters-in-the-sp_executesql-stored-procedure/'
tags:
  - dynamic sql
  - sp_executesql
  - sql server
subtitle: SQL Shack
type: article
---
This article demonstrates executing SQL statements with the sp_executesql system stored procedure. It explains how to construct a statement, declare its parameter definitions and pass input or output values separately from the SQL text.

Examples illustrate executing static and dynamically assembled queries and retrieving scalar results through output parameters. The discussion compares sp_executesql with EXEC and highlights the benefits of parameterized execution for reusable SQL statements, rather than concatenating every input into the query string.
