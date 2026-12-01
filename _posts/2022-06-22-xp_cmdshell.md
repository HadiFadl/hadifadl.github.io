---
layout: post
title: xp_cmdshell and sp_xp_cmdshell_proxy_account stored procedures in SQL Server
published: true
date: '2022-06-22'
image: /assets/img/avatar-sql.jpg
external_url: 'https://www.sqlshack.com/xp_cmdshell-and-sp_xp_cmdshell_proxy_account-stored-procedures-in-sql-server/'
tags:
  - sql server
subtitle: SQL Shack
type: article
---
This article explains the xp_cmdshell system procedure and the proxy-account mechanism available in SQL Server. It examines how operating-system commands can be invoked from T-SQL and how execution identity differs according to the caller's privileges.

The discussion describes the role of sp_xp_cmdshell_proxy_account in defining a restricted execution context for authorized non-administrative users. It emphasizes configuration, permissions and security implications when integrating database operations with external Windows processes.
