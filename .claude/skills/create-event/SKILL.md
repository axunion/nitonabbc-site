---
name: create-event
description: Create a new event article
argument-hint: "[year]"
allowed-tools: Read, Write, Edit, AskUserQuestion, Bash(date *), Bash(ls *), Bash(grep *), Bash(mkdir *), Bash(cwebp *), Bash(rm *)
---

Create `content/specials/{year}/{slug}/index.md` based on `template.md`, then convert the images the user places there to WebP.

1. Determine `{year}`: `$0` if given, otherwise the current year (`date +%Y`)
2. Determine `{slug}`:
   - Events recur every year in this order, January to December:
     1. `easter`
     2. `summer-evangelistic`
     3. `summer-camp`
     4. `autumn-evangelistic`
     5. `christmas-concert`
     6. `christmas-kids`
     7. `christmas-worship`
   - List the slugs that already exist under `content/specials/{year}/` (`ls -d content/specials/{year}/*/`)
   - Find the last of them in the order above (ignore slugs not in the list); the candidates are the slugs after it that do not exist yet, in order. If none exist yet, start from the top of the list
   - Offer the first 3 candidates with `AskUserQuestion`; the automatic "Other" option covers a slug skipped earlier in the order or a new one typed by the user
   - If fewer than 2 candidates remain, `AskUserQuestion` is not usable: ask for the slug in plain chat instead
   - A typed slug must be lowercase kebab-case
3. If `content/specials/{year}/{slug}/` already exists, stop and tell the user; never overwrite an existing article
4. Ask for the event title and date (YYYY-MM-DD):
   - Date: ask in plain chat, since there is no meaningful default to offer
   - Title: if earlier articles share the slug, offer their titles with `AskUserQuestion` (the automatic "Other" covers a new title); otherwise ask in plain chat
5. Create directory `content/specials/{year}/{slug}/`
6. Read `template.md` from this skill and write it to `content/specials/{year}/{slug}/index.md` with:
   - `date`: user-specified date
   - `title`: user-specified title
   - `tags`: `["{year}"]`
   - `cover`: `"./brochure.webp"` (no change needed)
   - `イベントタイトル` in the body replaced with the user-specified title
7. Ask with `AskUserQuestion` for the user to place the images in `content/specials/{year}/{slug}/` (the cover must be named `brochure`), with the options "配置した" and "画像なしで終了"; wait for the answer
8. Convert images:
   - List the directory and pick `.png`, `.jpg`, `.jpeg` and `.tiff` files, matching extensions case-insensitively (cameras and phones produce `.JPG`, `.PNG`)
   - Convert every such file, including companions such as `brochure-back`, not just `brochure`
   - For each, run `cwebp -q 80 -resize 800 0 {file} -o {name}.webp` (width 800px, aspect ratio kept); skip the file and report it if `{name}.webp` already exists, and delete the original only after the conversion succeeded
   - Report any other image-like file (e.g. `.heic`) as unsupported instead of ignoring it
   - If `cwebp` is missing, tell the user to run `brew install webp`
   - If there are no convertible images, say so and stop
9. If `brochure-back.webp` exists, add `![](./brochure-back.webp)` on the line after `![](./brochure.webp)` in `index.md`
10. Fill in the schedule from the brochure:
    - Read `brochure.webp` and extract the meeting dates and times; skip this step if it is absent
    - Replace the placeholder table (`詳細` / `日時・場所など`) in `index.md` with one table per meeting, numbered `第1回`, `第2回`, ... in chronological order, each row formatted like `2026年6月26日（金）10:30 - 12:00`
    - Use the `{year}` from step 1 for the year, since brochures usually omit it
    - If the schedule cannot be read reliably, keep the placeholder and say so
    - The frontmatter `date` stays as the user specified it; do not overwrite it with the meeting date
11. Report the created files, the converted images and the extracted schedule so the user can verify it. Warn if `brochure.webp` is absent, since the frontmatter `cover` references it
