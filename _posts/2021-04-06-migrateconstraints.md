---
layout: post
title: 'Export indexes and constraints from SQL Server graph databases to Neo4j'
published: true
date: '2021-04-06'
image: /assets/img/avatar-graph.jpg
external_url: 'https://www.sqlshack.com/export-indexes-and-constraints-from-sql-server-graph-databases-to-neo4j/'
tags:
  - sql server
  - graph database
  - neo4j
subtitle: SQL Shack
type: article
---
This article extends the SQL Server-to-Neo4j graph migration tutorial by examining indexes and constraints. It queries SQL Server system catalog views to retrieve metadata for supported indexes and constraints on node and edge tables.

The example uses this information to generate corresponding Neo4j definitions, while accounting for differences between the two database engines and excluding unsupported or system-generated structures. The approach addresses schema migration as well as transferring graph records and relationships.
