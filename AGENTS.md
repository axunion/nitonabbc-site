# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

> **Sync note:** This file is kept in sync with `CLAUDE.md`. If you edit one, update the other.

## Project Overview

Static website for Nitonabbc Church (仁戸名聖書バプテスト教会), built with Astro 7.

- **Site URL:** https://nitonabbc.org
- **Deployment:** Cloudflare Pages (auto-deployed on push to main)

## Development Philosophy

Bias toward caution over speed; on trivial tasks, use judgment.

- **Think before coding.** State assumptions; if uncertain, ask. When multiple
  interpretations exist, surface them rather than silently picking one. If a simpler path
  exists, say so and push back when warranted.
- **Simplest thing that works.** Write the minimum code that solves the stated problem —
  nothing speculative. No unasked-for abstractions, flexibility, or error handling for
  impossible cases. If 200 lines could be 50, rewrite it.
- **Surgical changes.** Every changed line should trace to the request. Don't refactor,
  reformat, or "improve" adjacent code that isn't broken; match the surrounding style.
  Remove only the imports and symbols your change orphaned; leave unrelated dead code alone
  and mention it.
- **Goal-driven.** Turn each task into a verifiable outcome ("fix the bug" → "write a
  failing test that reproduces it, then make it pass"). For multi-step work, state a brief
  plan with a verification check per step, then loop until it passes.

## Conventions

### Language

- **UI:** Japanese
- **Code:** English (identifiers, in-code comments, console output, error/log messages)
- **AI-readable config files** (CLAUDE.md, AGENT.md, etc.): English only

### Code Structure

- Name variables, functions, and files to communicate intent.
- One concern per file; split when a file exceeds ~300 lines.
- Extract a helper only when used in 3+ places; otherwise inline it.
- Delete dead code you create; never comment it out.

### Testing

- Write tests before or alongside implementation — they are your success criteria.
- Test observable outcomes and edge cases, not implementation details.
- Each test is fully self-contained; no shared mutable state between tests.

### Commits

Format:

```
<one-line summary>

<Why: one sentence — motivation or problem>

- <change 1>
- <change 2>
```

- Summary: imperative mood, ≤70 chars, no trailing period, no prefix tags (`feat:`, `fix:`, etc.).
- Why line: include only when motivation is not evident from the diff alone.
- Bullets: include only for 2+ distinct changes.
- Never commit secrets (`*.key`, `*.pem`, `credentials*`).
- Never use `--no-verify` or `--amend`; always create a new commit.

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

Event articles live in `content/specials/{YEAR}/{event-slug}/` (schema: `src/content.config.ts`).
Content is kept outside `src/` on purpose: articles are long-lived and rarely change, while `src/` (pages, styles, scripts) evolves freely.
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
| `src/content.config.ts` | Content collection schema definitions |
| `src/pages/specials/[...slug].astro` | Dynamic route for event articles |
| `src/styles/themes.css` | Theme color definitions |
| `src/scripts/scroll.ts` | Scroll-based theme switching |
| `src/consts.ts` | Environment variables and constants |

## Environment Variables

```
PUBLIC_RECAPTCHA_SITE_KEY  # reCAPTCHA v3 site key
PUBLIC_CONTACT_ENDPOINT    # Contact form submission endpoint
```
