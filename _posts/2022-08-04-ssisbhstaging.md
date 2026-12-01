---
layout: post
title: 'SSIS Bad Habits: Inefficient Data Staging Strategies - Part 2'
published: true
date: '2022-08-04'
image: /assets/img/avatar-old-car.jpg
external_url: 'https://www.mssqltips.com/sqlservertip/7336/text-excel-xml-json-ssis-data-file-imports/?utm_source=HadiFadlallah'
tags:
  - sql server
  - ssis
subtitle: MSSQLTips.com
type: article
---
This article explores file-based data staging in SSIS when storing intermediate results in SQL Server is unsuitable. It surveys flat files, XML and JSON, describing the native components and custom scripting approaches available for processing these formats.

The discussion distinguishes data intended for consumption by external applications from intermediate results exchanged exclusively between SSIS packages. For the latter, it recommends binary Raw Files, which avoid text parsing and support parallel loading strategies. CSV, XML and JSON remain appropriate when interoperability or downstream consumer requirements determine the staging format.
