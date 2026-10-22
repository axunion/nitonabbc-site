---
name: create-event
description: Create a new event article
argument-hint: "[year]"
allowed-tools: Read, Write, AskUserQuestion, Bash(date *), Bash(ls *), Bash(mkdir *), Bash(cwebp *), Bash(rm *)
---

Create `content/specials/{year}/{slug}/index.md` based on `template.md`, then convert the images the user places there to WebP.

1. Determine `{year}`: `$0` if given, otherwise the current year (`date +%Y`)
2. Determine `{slug}`:
   - List existing slugs with `ls -d content/specials/*/*/` and dedupe them across years
   - Exclude slugs that already exist under `content/specials/{year}/`
   - Rank by number of years they appear in (ties: most recent first) and offer the top 3 with `AskUserQuestion`; the automatic "Other" option covers a new slug typed by the user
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
   - For each, run `cwebp -q 80 {file} -o {name}.webp`; skip the file and report it if `{name}.webp` already exists, and delete the original only after the conversion succeeded
   - Report any other image-like file (e.g. `.heic`) as unsupported instead of ignoring it
   - If `cwebp` is missing, tell the user to run `brew install webp`
   - If there are no convertible images, say so and stop
9. Report the created files and the converted images. Warn if `brochure.webp` is absent, since the frontmatter `cover` references it
