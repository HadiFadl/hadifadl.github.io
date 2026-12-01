---
layout: post
title: SSIS Script task vs. Script Component
published: true
date: '2021-11-19'
image: /assets/img/avatar-armwrestling.jpg
external_url: 'https://www.sqlshack.com/ssis-script-task-vs-script-component/'
tags:
  - ssis
subtitle: SQL Shack
type: article
---
This article compares the Script Task and Script Component, the two main scripting facilities in SSIS. It explains how the Script Task executes custom .NET logic within the control flow, while the Script Component operates as a data flow source, transformation or destination.

The discussion examines their different interfaces, access to variables and handling of pipeline records. It illustrates how the choice depends on whether the custom operation controls package execution or processes data moving through a pipeline.
