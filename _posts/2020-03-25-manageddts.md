---
layout: post
title: 'Biml alternatives: Building SSIS packages programmatically using ManagedDTS'
published: true
date: '2020-03-25'
image: /assets/img/avatar-ssis.jpg
external_url: 'https://www.sqlshack.com/biml-alternatives-building-ssis-packages-programmatically-using-manageddts/'
tags:
  - biml
  - manageddts
  - c#
  - ssis
  - sql server
subtitle: SQL Shack
type: article
---
This tutorial demonstrates building, saving and executing SSIS packages programmatically using the ManagedDTS .NET API. A C# example creates a package, configures an OLE DB connection and adds a data flow that reads and writes relational data.

The code initializes component metadata, maps columns and connects pipeline components before saving the package. The resulting design is compared with its Biml representation to illustrate the difference between imperative API-based development and declarative package generation.
