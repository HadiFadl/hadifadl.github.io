---
layout: post
title: 'SSIS Data types: Change from the Advanced Editor vs Data Conversion Transformations'
published: true
date: '2019-10-04'
image: /assets/img/avatar-compare.jpg
external_url: 'https://www.sqlshack.com/ssis-data-types-change-from-the-advanced-editor-vs-data-conversion-transformations/'
tags:
  - ssis
  - data types
subtitle: SQL Shack
type: article
---
This article compares changing column data types in the SSIS source Advanced Editor with adding a Data Conversion transformation. It introduces pipeline data types and explains the distinction between the metadata exposed by a source and the types required downstream.

Changing source output metadata can force conversion during extraction, while the dedicated transformation produces explicitly converted output columns. The discussion examines compatibility, conversion errors and the implications of performing conversions at different points in a data flow.
