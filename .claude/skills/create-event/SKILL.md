---
name: create-event
description: Create a new event article
argument-hint: "[year] [event-slug]"
allowed-tools: Read, Write, Bash(mkdir *)
---

Create `src/content/specials/$0/$1/index.md` based on `template.md`.

1. Create directory `src/content/specials/$0/$1/`
2. Read `template.md` from this skill and write it to `src/content/specials/$0/$1/index.md`
3. Ask the user for the event title and date (YYYY-MM-DD)
4. Update frontmatter:
   - `date`: user-specified date
   - `title`: user-specified title
   - `tags`: `["$0"]`
   - `cover`: `"./brochure.webp"` (no change needed)
5. Replace `イベントタイトル` in the body with the user-specified title
6. After completion, remind the user to place `brochure.webp` in `src/content/specials/$0/$1/`
