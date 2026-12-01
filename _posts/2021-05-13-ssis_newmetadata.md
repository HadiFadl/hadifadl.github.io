---
layout: post
title: An overview of the VS_NEEDSNEWMETADATA SSIS exception
published: true
date: '2021-05-13'
image: /assets/img/avatar-error.jpg
external_url: 'https://www.sqlshack.com/an-overview-of-the-vs_needsnewmetadata-ssis-exception/'
tags:
  - ssis
subtitle: SQL Shack
type: article
---
This article investigates the VS_NEEDSNEWMETADATA validation status encountered when an SSIS data flow component's metadata no longer matches its external data source or destination. It explains the status in the Integration Services validation model and reproduces a metadata-related failure.

The demonstration examines changes to the underlying schema and shows how refreshing the affected component metadata can restore validation. The discussion clarifies why schema changes require attention to both external and internal pipeline column definitions.
