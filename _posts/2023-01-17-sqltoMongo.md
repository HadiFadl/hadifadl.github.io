---
layout: post
title: 'Migrate Data from SQL Server to MongoDB using SSIS'
published: true
date: '2023-01-17'
image: /assets/img/avatar-nosql.jpg
external_url: 'https://www.mssqltips.com/sqlservertip/7520/export-data-from-sql-server-to-mongodb-using-ssis/?utm_source=HadiFadlallah'
tags:
  - sql server
  - ssis
  - mongodb
subtitle: MSSQLTips.com
type: article
---
This tutorial demonstrates two ways to migrate relational data from SQL Server to MongoDB using SSIS. The first configures a C# Script Component as a destination, uses the official MongoDB driver to serialize rows as BSON documents, and illustrates individual and bulk insert operations using InsertOne and InsertMany.

The second exports SQL Server data to CSV and invokes mongoimport through an Execute Process Task with configurable connection and file parameters. The article also stresses the importance of document-oriented data modeling and explains why the read-only MongoDB BI Connector cannot serve as a destination.
