# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static website for Nitonabbc Church (仁戸名聖書バプテスト教会), built with Astro 5.

- **Site URL:** https://nitonabbc.org
- **Deployment:** Cloudflare Pages (auto-deployed on push to main)
- **Language:** Japanese UI / English code

## Commands

```bash
pnpm dev     # Start dev server
pnpm build   # Type check + production build
pnpm preview # Preview production build
pnpm check   # biome lint/format + astro typecheck
pnpm fix     # biome lint/format auto-fix
```

## Architecture

### Content Collections

Event articles live in `src/content/specials/{YEAR}/{event-slug}/`:

```
src/content/specials/2025/summer-evangelistic/
├── index.md       # frontmatter + body
└── brochure.webp  # cover image
```

**Frontmatter:**
```yaml
date: "2025-08-10"
title: "夏期伝道集会"
tags: ["2025"]
cover: "./brochure.webp"
```

Create new articles with the `/create-event {year} {slug}` skill.

### Theming System

Dynamic theme switching on scroll:
- Set `data-scroll="theme-name"` attribute on sections
- `src/scripts/scroll.ts` detects intersections via IntersectionObserver
- Swaps body class among `theme-light`, `theme-dark`, `theme-blue`, etc.
- Theme definitions in `src/styles/themes.css`

### Path Aliases

`@/*` → `src/*` (tsconfig.json)

```typescript
import Layout from "@/layouts/Layout.astro";
```

## Key Files

| File | Description |
|------|-------------|
| `src/content/config.ts` | Content collection schema definitions |
| `src/pages/specials/[...slug].astro` | Dynamic route for event articles |
| `src/styles/themes.css` | Theme color definitions |
| `src/scripts/scroll.ts` | Scroll-based theme switching |
| `src/consts.ts` | Environment variables and constants |

## Environment Variables

```
PUBLIC_RECAPTCHA_SITE_KEY  # reCAPTCHA v3 site key
PUBLIC_CONTACT_ENDPOINT    # Contact form submission endpoint
```
