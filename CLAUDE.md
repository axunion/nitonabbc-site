# CLAUDE.md

Static website for Nitonabbc Church (仁戸名聖書バプテスト教会), built with Astro and deployed to Cloudflare Pages on push to main.

## Conventions

- UI text is Japanese.
- One concern per file; split when a file exceeds ~300 lines.

## Content

Event articles live in `content/specials/{YEAR}/{event-slug}/`, outside `src/` on purpose: articles are long-lived and rarely change, while `src/` evolves freely.
Create new articles with the `/create-event {year} {slug}` skill.

## Theming

Sections with `data-scroll="theme-name"` swap the body's theme class as they scroll into view (`src/scripts/scroll.ts`, `src/styles/themes.css`).
