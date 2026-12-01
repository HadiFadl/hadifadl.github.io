---
layout: post
title: 'SQL Script for SQL Server Table and Column Properties'
published: true
date: '2023-09-29'
image: /assets/img/avatar-data.jpg
external_url: 'https://www.mssqltips.com/sqlservertip/7803/table-column-properties-sql-server-database/?utm_source=HadiFadlallah'
tags:
  - sql server
  - sql
  - data profiling
  - data quality
subtitle: MSSQLTips.com
type: article
---
This article develops a reusable T-SQL script for profiling SQL Server database tables and columns. It combines system metadata with dynamically generated queries to collect information about column definitions, keys, indexes, partitions, row counts, storage, missing values and observed string lengths.

The script also checks whether certain values suggest alternative temporal data types or contain unexpected dates. Results are consolidated into a global temporary statistics table for further analysis. The resulting database profile helps identify potential design and data quality concerns and provides a foundation for reporting and more targeted investigation.
