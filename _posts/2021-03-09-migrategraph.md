---
layout: post
title: 'Migrating SQL Server graph databases to Neo4j'
published: true
date: '2021-03-09'
image: /assets/img/avatar-graph.jpg
external_url: 'https://www.sqlshack.com/migrating-sql-server-graph-databases-to-neo4j/'
tags:
  - sql server
  - graph database
  - neo4j
subtitle: SQL Shack
type: article
---
This article demonstrates migrating SQL Server graph data to Neo4j using C#. It discusses why a dedicated graph database might be appropriate and examines how SQL Server node and edge tables can be mapped to Neo4j nodes and relationships.

The example reads graph records from SQL Server and generates corresponding operations against Neo4j, preserving the connections between entities. The discussion also considers alternative migration approaches, including exporting data to files for later import.
