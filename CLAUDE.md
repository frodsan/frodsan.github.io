# frodsan.github.io

Personal site built with Astro and deployed to GitHub Pages on every push to `main`.

## Bookmarks

Each bookmark is a markdown file at `src/content/bookmarks/<slug>.md`, served at `/bookmarks/<slug>/`. `src/content.config.ts` lists the frontmatter fields.

Write the body as notes:

- Start with one or two sentences that say who the speaker or author is and what the piece covers.
- Then group the notes under bold section headings, one bullet per heading.
- Put one fact per nested bullet, one sentence each.

```markdown
Katelyn Lesse runs platform engineering at Anthropic. She describes what engineering work looks like when agents write most of the code.

- **Rust rewrite.**
  - A Super Bowl ad drove a traffic spike that left the Python monolith short on CPU.
  - A small team rewrote the whole API layer in Rust in 5 to 6 months, all at once.
```
