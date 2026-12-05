---
layout: "post"
title: "Tech Tip: Handling the “Exception has been thrown by the target of an invocation” error in SSIS"
type: "article"
subtitle: "Tech Blog"
date: "2023-02-26T22:07:27+02:00"
external_url: "https://medium.com/munchy-bytes/exception-has-been-thrown-by-the-target-of-an-invocation-error-in-the-ssis-script-task-25a39d279ab3"
medium_id: "25a39d279ab3"
image: "/assets/img/avatar-articles.jpg"
featured: false
show_in_news: true
tags: ["etl", "tech-tips", "script-task", "sql-server", "ssi"]
---
<p>When executing the SSIS package the Script Task throws the following exception: Which is meaningless. How can i read the real error message? Is a general exception that is thrown by Script Task when an error occurred. To read the main error message you can add a try catch clause into your code and use Dts.FireError() method to throw the real exception. Tech Tip: Handling the “Exception has been thrown…</p>
