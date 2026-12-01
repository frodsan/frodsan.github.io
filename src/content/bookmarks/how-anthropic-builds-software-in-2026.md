---
title: "How Anthropic builds software in 2026 with Katelyn Lesse"
url: https://www.youtube.com/watch?v=9oNvKMd7xJo
source: The Pragmatic Engineer
type: video
duration: 1h 50m
date: 2026-12-01
---

Katelyn Lesse runs platform engineering at Anthropic. She describes what engineering work looks like when agents write most of the code.

- **Rust rewrite.**
  - A Super Bowl ad drove a traffic spike that left the Python monolith short on CPU.
  - A small team rewrote the whole API layer in Rust in 5 to 6 months, all at once.
  - Shadow traffic sent each request through both systems.
  - Privacy rules kept them from reading outputs, so they compared requests up to inference and token counts on the way back.
  - About 80% of the PRs that agents opened were not read closely.
  - Linting and static analysis blocked any feature that a team added to the Python system but not to the Rust one.
- **Onboarding.**
  - Every internal system has an MCP server.
  - New hires ask Claude how a system works and get the answer in the format they want, sometimes as an interactive app.
- **Teams.**
  - Teams have 5 to 10 people and are more senior than before.
  - Most work runs through one Claude in Slack.
  - The agents talk a lot, for example offering to ping another team whose code looks related.
  - Agents fix CI when a flaky test turns it red.
- **Code reviews.**
  - A Claude classifier runs on every change.
  - It decides whether a human needs to look, how many people and which teams, or whether the change can merge with no human.
  - Mechanical changes like SDK version bumps skip humans today.
  - Risky changes still get human review.
- **Incident management.**
  - Claude has shadowed the API on-call for months.
  - Pages now start going to Claude first, and it filters out noise so nobody gets woken up.
  - For real pages, it diagnoses the problem while the human gets to a laptop, and often has a fix ready.
- **Software factory and PMs.**
  - They don't use the term, but they work that way.
  - Agents write, verify, review, deploy and monitor changes.
  - Ambient QA agents test against a spec that humans wrote and open PRs when something breaks.
  - A technical PM built and shipped the prompt caching dashboard with Claude in Slack.
  - The team that owns the system still gets paged when it breaks.
- **Hiring and levels.**
  - Product and platform teams dropped the coding interview.
  - Candidates failed it but did well in every other interview.
  - They are testing replacements built around agents: review code or a design that an agent wrote, or build something with a coding agent.
  - Hiring skews senior.
  - Project length no longer shows complexity, because a two-year project now takes six months, so promotion decisions rest on impact.
