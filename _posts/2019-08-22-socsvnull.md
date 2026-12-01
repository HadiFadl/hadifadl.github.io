---
layout: post
title: 'SSIS Flat file could not deal with NUL (\x00) value'
published: true
date: '2019-08-22'
image: /assets/img/avatar-stackoverflow.jpg
external_url: 'https://stackoverflow.com/questions/17337327/ssis-flat-file-could-not-deal-with-nul-x00-value/57616958#57616958'
tags:
  - ssis
  - csv
  - stack overflow
subtitle: Stack Overflow
type: article
---
This Stack Overflow answer investigates how embedded NUL characters can interfere with SSIS flat file processing. It distinguishes the presence of a null byte in the source file from an ordinary missing database value. The discussion addresses the need to handle such characters during file preparation or parsing so that the remaining record content can be processed correctly.
