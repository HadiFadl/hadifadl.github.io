---
layout: post
title: Using parameterized queries to avoid SQL injection
published: true
date: '2022-11-18'
image: /assets/img/avatar-cyringe.jpg
external_url: 'https://www.sqlshack.com/using-parameterized-queries-to-avoid-sql-injection/'
tags:
  - sql server
  - sql injection
  - sql parameters
subtitle: SQL Shack
type: article
---
This article explains SQL injection risks arising when untrusted input is concatenated into database query strings. It illustrates how parameterized queries separate SQL statements from user-supplied values and discusses their role in preventing unintended interpretation of input as executable SQL.

The discussion compares dynamic statement construction with parameter binding, including implications for query plan reuse. It also considers supporting tools and practices for identifying vulnerable code and improving the security of database applications.
