---
name: social-trend-to-script
description: Use when the user wants to turn current trends, news, or social discussion into publishable social media content. Covers source selection, trend clustering, shortlist scoring, background synthesis, hook extraction, script drafting, asset planning, and output packaging for short-form content teams.
---

# Social Trend To Script

Use this skill when the task is to go from trend discovery to content planning and script output.

## What this skill does

- Collect trend candidates from public sources or user-provided source lists.
- Clean and cluster overlapping items into distinct content opportunities.
- Score items for relevance, clarity, freshness, and content potential.
- Build a shortlist with the strongest candidates.
- Expand each shortlisted item into background notes, angle options, a script draft, and an asset list.

## Inputs to gather

- Topic domain: entertainment, tech, finance, consumer, politics, or mixed.
- Geography or language scope, if any.
- Target platform: TikTok, Reels, Shorts, X, LinkedIn, or mixed.
- Target audience and tone.
- Output language.
- Whether the user wants only ideas, or full script drafts and asset plans.

If the user does not specify these, make conservative assumptions and state them in the output.

## Workflow

1. Read [workflow.md](references/workflow.md) for the end-to-end sequence.
2. Read [source-adapters.md](references/source-adapters.md) when selecting or evaluating sources.
3. Read [scoring.md](references/scoring.md) when ranking candidates and building a shortlist.
4. Read [script-standards.md](references/script-standards.md) before writing titles, hooks, or scripts.
5. Read [output-spec.md](references/output-spec.md) to format deliverables.
6. Read [safety.md](references/safety.md) when the topic includes rumor, accusation, health, minors, or other elevated risk.

## Operating rules

- Prefer primary or directly attributable public sources over reposts.
- Mark confidence and freshness when source quality is uneven.
- Remove near-duplicate trend items before scoring.
- Keep one core claim per script.
- Separate verified facts from inference.
- When source coverage is weak, stop at shortlist and background notes instead of overstating certainty.

## Standard deliverables

- Trend pool
- Shortlist
- Background brief
- Script draft
- Asset list
- Publish note

Use the exact field shapes in [output-spec.md](references/output-spec.md).
