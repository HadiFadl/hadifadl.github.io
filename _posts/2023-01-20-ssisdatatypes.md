---
layout: post
title: 'Fixing Cannot Convert Between Unicode and Non-Unicode String Data Types in SSIS'
published: true
date: '2023-01-20'
image: /assets/img/avatar-convert.jpg
external_url: 'https://www.mssqltips.com/sqlservertip/7526/cannot-convert-between-unicode-and-non-unicode-string-data-types-ssis-error/?utm_source=HadiFadlallah'
tags:
  - sql server
  - ssis
subtitle: MSSQLTips.com
type: article
---
This tutorial reproduces an SSIS validation error by mapping a Unicode text-file column to a VARCHAR destination in SQL Server. It demonstrates five ways to resolve the mismatch: Data Conversion, a Derived Column expression, changing source metadata, custom scripting, and explicit SQL casting at the source.

The examples explain how to configure the DT_WSTR and DT_STR data types, select a code page and refresh column metadata. The article also considers cases where characters cannot be represented in the destination encoding, discussing script-based character removal and staging in Unicode columns before conversion.
