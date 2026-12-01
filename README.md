# frodsan.github.io

My personal site: TIL notes and a page about me. Built with [Astro](https://astro.build) and deployed to GitHub Pages on every push to `main`.

## Write a note

Add a markdown file to `src/content/til/<category>/<slug>.md`. The folder is the URL, so `src/content/til/postgres/foo.md` is served at `/til/postgres/foo/`.

```markdown
---
title: "NOT IN returns no rows when its list has a NULL"
date: 2026-11-23
category: Postgres
topic: "NULL"
---

The note starts here. Use `##` for sections, the title is already the page heading.
```

- `category` is the label shown on the page. Use the same value for every note in a folder.
- `topic` is optional. The "By category" page groups notes by it.
- `updated: 2026-12-01` is optional. It shows an "Updated" date on the note.
- `draft: true` shows the note in `npm run dev` but leaves it out of the built site.

Quote values that YAML would read as something else, like `"null"`, `"true"` or `"2026"`.

## Add a bookmark

Add a markdown file to `src/content/bookmarks/<slug>.md`. It is served at `/bookmarks/<slug>/`.
The body is the summary, and `src/content.config.ts` lists the frontmatter fields.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the site to dist/
```
