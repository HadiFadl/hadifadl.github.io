---
layout: post
title: 'Why is the SSIS variable not passing the milliseconds part into the query?'
published: true
date: '2021-12-30'
image: /assets/img/avatar-stackoverflow.jpg
external_url: 'https://stackoverflow.com/questions/70528019/why-is-ssis-variable-not-passing-the-millisecond-part-into-the-query/70536921#70536921'
tags:
  - ssis
  - data types
  - sql server
  - stack overflow
subtitle: Stack Overflow
type: article
---
This Stack Overflow answer investigates the loss of fractional seconds when a datetime value is passed from SSIS to an OLE DB Source query. It examines the data types used by SSIS variables and the SQL Server provider, and proposes preserving the timestamp as text before explicitly converting it inside the SQL statement.
