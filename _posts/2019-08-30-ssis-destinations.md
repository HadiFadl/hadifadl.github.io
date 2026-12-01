---
layout: post
title: SSIS OLE DB Destination vs SQL Server Destination
published: true
date: '2019-08-30'
image: /assets/img/avatar-compare.jpg
external_url: 'https://www.sqlshack.com/ssis-ole-db-destination-vs-sql-server-destination/'
tags:
  - ssis
  - ole db
  - sql server
subtitle: SQL Shack
type: article
---
This article compares the OLE DB Destination and SQL Server Destination components in SSIS, including their loading options, permissions and deployment restrictions. It discusses fast-load settings, transaction batch sizes and the differences in error handling between bulk and individual row insertion.

Drawing on documentation and practical experience, the article recommends OLE DB Destination for most workloads because it supports remote databases, configurable commit sizes and greater flexibility. It weighs these benefits against the potential performance advantage of the local-only SQL Server Destination.
