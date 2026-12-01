---
layout: post
title: 'Implicit Conversion Concerns for SQL Server Performance'
published: true
date: '2023-07-19'
image: /assets/img/avatar-convert.jpg
external_url: 'https://www.mssqltips.com/sqlservertip/7732/implicit-conversions-in-sql-affect-query-performance/?utm_source=HadiFadlallah'
tags:
  - sql server
  - sql
subtitle: MSSQLTips.com
type: article
---
This article investigates how implicit data type conversions can affect SQL Server query execution plans. Experiments using the StackOverflow2010 database compare predicates on indexed VARCHAR and NVARCHAR columns with different literal types, illustrating how conversion of an indexed column may prevent an index seek and lead to an index scan.

The examples examine execution plan warnings related to cardinality estimates and seek selection. They demonstrate how explicitly converting the comparison value to the column's data type can restore an index seek in the tested cases, highlighting the importance of type compatibility in query predicates.
