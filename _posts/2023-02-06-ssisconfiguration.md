---
layout: post
title: 'Getting started with SSIS External Configuration File'
published: true
date: '2023-02-06'
image: /assets/img/avatar-processes.jpg
external_url: 'https://www.mssqltips.com/sqlservertip/7544/ssis-external-configuration-file-to-dynamically-update-package/?utm_source=HadiFadlallah'
tags:
  - sql server
  - ssis
subtitle: MSSQLTips.com
type: article
---
This tutorial explains how an external XML configuration file can update SSIS package properties at runtime. It introduces the Package Configurations Organizer, describes available configuration types and demonstrates creating a .dtsconfig file containing data flow buffer settings.

An experiment changes AutoAdjustBufferSize, DefaultBufferSize and DefaultBufferMaxRows in the XML file and verifies that package execution applies the revised values. The guide also shows how a Windows environment variable can supply the configuration file location indirectly and discusses package behavior when the file is unavailable.
