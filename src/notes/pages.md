---
title: 一篇笔记是怎么变成网页的？
date: "2026-12-17"
tag: 建站笔记
summary: 顺着 Markdown 文件走一遍，认识 Node.js 和 Marked 和 GitHub Pages。
---
写下 `## 今天的收获` 时，两个井号表示二级标题。浏览器最终收到的是 HTML，标题会变成 `<h2>今天的收获</h2>`。

## 谁负责转换？

Node.js 和 Marked 在构建网站时读取 Markdown，把转换后的内容放进模板。这个博客还会读取文章开头的日期和标签，用来生成目录。

## 谁把它送到读者面前？

配置好自动发布后，提交到主分支会触发 GitHub Actions。它运行构建命令，再把生成的文件交给 GitHub Pages。读者打开网址，就可以看到更新。

