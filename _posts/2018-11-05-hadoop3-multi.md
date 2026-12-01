---
layout: post
title: Installing Hadoop 3.1.0 multi-node cluster on Ubuntu 16.04 Step by Step
published: true
date: '2018-11-05'
image: /assets/img/avatar-elephant.jpg
external_url: 'https://medium.com/data-science/installing-hadoop-3-1-0-multi-node-cluster-on-ubuntu-16-04-step-by-step-8d1954b31505'
tags:
  - big data
  - hadoop
  - hadoop 3
  - ubuntu
  - ubuntu 16
  - tds
subtitle: Towards Data Science
type: article
---
This guide walks through deploying Hadoop 3.1.0 across three Ubuntu 16.04 machines, with one machine hosting both the NameNode and a DataNode. It covers Java installation, dedicated user accounts, passwordless SSH, hostname resolution and shared environment settings before configuring HDFS, YARN and MapReduce on the master and worker nodes.

The tutorial demonstrates how to initialize the NameNode, configure three-way data replication, register workers and start the distributed services. Cluster operation is checked through Java process listings, the HDFS administrative report and the NameNode and ResourceManager web interfaces.
