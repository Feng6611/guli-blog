---
title: 开始使用
date: 2026-04-03
description: 了解首页文章列表与详情页路由如何工作。
tags:
  - nextjs
  - design
---

本站使用 **Next.js App Router**：

- 首页 `/` 展示 `blog/` 目录下所有文章的列表
- 详情页路径为 `/blog/[slug]`，其中 `slug` 对应 `blog/` 下的文件名（不含 `.md`）

例如本文件的文件名为 `getting-started.md`，则访问路径为 `/blog/getting-started`。
