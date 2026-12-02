---
title: "How Anthropic builds software in 2026 with Katelyn Lesse"
url: https://www.youtube.com/watch?v=9oNvKMd7xJo
source: The Pragmatic Engineer
type: video
duration: 1h 50m
date: 2026-12-01
---

Katelyn Lesse runs platform engineering at Anthropic. In this long interview, she describes what engineering work looks like when agents write most of the code. These are the points I found most interesting.

- **Rust rewrite.** [10:23](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=623s), [41:33](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=2493s)
  - Traffic growth and a Super Bowl ad used all the CPU of the Python monolith that runs the API.
  - Instead of migrating one part at a time, a small team rewrote the whole API layer in Rust in 5 to 6 months.
  - Python kept answering every request and also sent a copy to Rust as shadow traffic. The team fixed differences every day until almost all results matched.
  - Privacy rules kept them from reading customer data, so they compared requests up to inference and token counts on the way back.
  - Engineers didn't read about 80% of the agents' PRs closely, because the shadow comparison already showed whether the Rust code matched Python.
  - Linting and static analysis stopped other teams from releasing a feature in Python without also building it in Rust.
- **Onboarding.** [31:11](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=1871s)
  - Every internal system has an MCP server, so new hires ask Claude how a system works and get the answer in the format they want, sometimes as an interactive app.
- **How teams work.** [54:00](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=3240s)
  - Teams are still 5 to 10 people but more senior, because everyone designs and coordinates while Claude builds.
  - Engineers do most of their work by messaging one Claude bot in Slack.
  - The bot posts updates as it works, for example offering to message another team whose code looks related.
  - When a flaky test turns CI red, a background agent fixes it with no one watching.
- **Code reviews.** [1:04:47](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=3887s)
  - A Claude classifier runs on every change and decides whether a human needs to look, how many people and which teams, or whether the change can merge with no human.
- **Incident management.** [1:06:41](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4001s)
  - After months of shadowing the API team's on-call engineers, Claude is starting to get alerts first and only wakes a human for real problems. By the time that person is at a laptop, Claude has diagnosed the problem and often has a fix ready.
- **Non-engineers writing code.** [1:09:43](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4183s)
  - A technical PM built and released the prompt caching dashboard with Claude in Slack.
  - The team that owns the system still gets alerted when it breaks.
- **Software factory.** [1:16:35](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=4595s)
  - They don't use the term, but they work that way.
  - Agents write, verify, review, deploy and monitor changes.
  - QA agents run all the time, test against a spec that humans wrote and open PRs when something breaks.
- **Hiring.** [1:24:15](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=5055s)
  - Product and platform teams removed the coding interview.
  - Candidates failed it but did well in every other interview.
  - They are testing replacements built around agents: review code or a design that an agent wrote, or build something with a coding agent.
- **Promotions.** [1:28:28](https://www.youtube.com/watch?v=9oNvKMd7xJo&t=5308s)
  - They hire mostly senior engineers, whose work is harder to compare.
  - Project length no longer shows how hard the work was, because a two-year project now takes six months, so they judge it by impact, like CPU saved or incidents avoided.
