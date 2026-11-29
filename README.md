# 纸上漫游

一个无需主题依赖、可直接部署到 GitHub Pages 的 Jekyll 博客起点。文章用 Markdown 编写，GitHub Pages 会在推送后自动构建。

## 发布到 GitHub Pages

1. 在 GitHub 新建仓库，并把本项目推送到仓库的 `main` 分支。
2. 打开仓库 **Settings → Pages**，在 **Build and deployment → Source** 中选择 **GitHub Actions**。
3. `.github/workflows/deploy.yml` 中的工作流会在推送到 `main` 时自动构建 Jekyll 站点并发布；也可以从仓库的 **Actions** 页面手动运行 `Deploy Jekyll to GitHub Pages`。
4. 确认 `_config.yml` 中的 `url` 和 `baseurl` 与站点地址匹配。用户站点（仓库名为 `用户名.github.io`）使用：

   ```yaml
   url: "https://用户名.github.io"
   baseurl: ""
   ```

   普通项目仓库使用相同的 `url`，并将 `baseurl` 设为仓库名，例如：

   ```yaml
   url: "https://用户名.github.io"
   baseurl: "/仓库名"
   ```

5. 等待 Actions 工作流成功；部署后的网站地址会显示在 **Settings → Pages**。

## 本地预览

安装 Ruby 和 Jekyll 后，在项目目录运行：

```sh
gem install jekyll
jekyll serve
```

然后打开终端显示的本地地址。GitHub Pages 使用受支持的 Jekyll 构建能力；本项目不需要额外主题或插件。

## 写文章

在 `_posts/` 新建 `YYYY-MM-DD-title.md` 文件，并添加 front matter：

```yaml
---
layout: post
title: 文章标题
date: 2026-12-01 09:00:00 +0800
categories: [随笔]
tags: [记录]
---
```

正文使用 Markdown。站点名称、描述和导航在 `_config.yml` 中配置；关于页在 `about.md`。
