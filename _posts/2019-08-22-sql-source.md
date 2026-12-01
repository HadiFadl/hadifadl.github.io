---
layout: post
title: 'SSIS OLE DB Source: SQL Command vs Table or View'
published: true
date: '2019-08-22'
image: /assets/img/avatar-compare.jpg
external_url: 'https://www.sqlshack.com/ssis-ole-db-source-sql-command-vs-table-or-view/'
tags:
  - ssis
  - ole db
  - sql
subtitle: SQL Shack
type: article
---
This article compares the SQL Command and Table or View access modes of the SSIS OLE DB Source. An experiment uses SQL Server Profiler to inspect the statements sent to the database when only selected columns are enabled in the source editor.

The results show that Table or View mode can retrieve every column before SSIS filters the output, while an explicit SELECT statement projects the required columns at the database. The discussion explains why source queries can reduce unnecessary data transfer.
