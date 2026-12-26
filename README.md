# ryancyoung.com

My portfolio and blog. Built with [Eleventy](https://www.11ty.dev/) and Sass, deployed on Cloudflare Pages.

## Run it locally

```bash
npm install
npm start        # rebuilds as you edit, preview at http://localhost:8080
npm run build    # one-off build into _site/
```

## Where things live

| Path | What's there |
| --- | --- |
| `src/*.liquid` | Pages and case studies |
| `src/posts/` | Blog posts, named `YY-MM-DD.md` |
| `src/_data/` | Projects, testimonials, podcasts and strengths (JSON) |
| `src/_includes/` | Layouts and partials |
| `src/sass/` | Styles |
| `src/images/` | Images |
| `eleventy.config.js` | Build settings and files copied as-is |

## Add a post

Create `src/posts/YY-MM-DD.md` with this front matter:

```yaml
---
layout: layouts/blog.liquid
seoTitle: Title for search and social
metaDescription: One or two sentences for search and the feed.
primaryTitle: Title on the page
permalink: /posts/url-slug/
date: 2026-01-01
volume: 3
issue: 1
tags: post
---
```

Posts with a future date still publish right away. Don't push one until you want it live.

## Deploy

Push to `master`. Cloudflare Pages builds and publishes the site.

## RSS feed

The feed is at `/feed.xml`. Its template is `src/_includes/partials/rss.liquid`, and its browser styling is `src/pretty-feed-v3.xsl`.

Chrome no longer supports XSLT, so the feed loads [xslt-polyfill](https://github.com/mfreed7/xslt_polyfill) to apply that styling.
