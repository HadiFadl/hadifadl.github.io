---
layout: post
title: Installing Hadoop 3.2.1 Single node cluster on Windows 10
published: true
date: '2020-04-18'
image: /assets/img/avatar-elephant.jpg
external_url: 'https://medium.com/data-science/installing-hadoop-3-2-1-single-node-cluster-on-windows-10-ac258dd48aef'
tags:
  - big data
  - hadoop
  - hadoop 3
  - windows
  - windows 10
  - tds
subtitle: Towards Data Science
type: article
---
This tutorial describes setting up a single-node Hadoop 3.2.1 cluster on Windows 10 using Java 8 and Windows-native Hadoop libraries. It covers installation directories, environment variables, HDFS storage paths, a replication factor of one, and configuration of MapReduce and YARN.

The guide addresses two installation problems encountered in this environment: Java paths containing spaces and a Hadoop release defect affecting NameNode formatting on Windows. It explains the workarounds used at the time and demonstrates service startup and verification through process listings and Hadoop's web interfaces.
