---
layout: post
title: Using external C# script files within Biml
published: true
date: '2020-03-18'
image: /assets/img/avatar-biml.jpg
external_url: 'https://www.sqlshack.com/using-external-c-script-files-within-biml/'
tags:
  - biml
  - c#
  - ssis
subtitle: SQL Shack
type: article
---
This article demonstrates organizing BimlScript logic in external C# or Visual Basic files rather than embedding every method directly in the markup. It shows how helper classes and methods can be included and invoked during package generation.

The examples also explain converting helper methods into C# extension methods and using their results inside Biml expressions. Separating reusable logic from package definitions makes larger Biml projects easier to maintain and extend.
