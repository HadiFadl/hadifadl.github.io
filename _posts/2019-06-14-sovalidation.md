---
layout: post
title: Fast load error output doesn't redirect entire batch
published: true
date: '2019-06-14'
image: /assets/img/avatar-stackoverflow.jpg
external_url: 'https://stackoverflow.com/questions/56596650/fast-load-error-output-doesnt-redirect-entire-batch/56599883#56599883'
tags:
  - ssis
  - sql server
  - stack overflow
  - tds
subtitle: Stack Overflow
type: article
---
This Stack Overflow answer examines the behavior of error redirection in an SSIS OLE DB Destination configured for fast loading. It distinguishes errors detected during SSIS validation and data conversion from errors raised by SQL Server when inserting a batch. This distinction helps explain why individual rows may be redirected in some cases while batch-level failures behave differently.
