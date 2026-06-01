# social-trend-to-script-skill

An open-source Codex skill for turning current public trends into publishable social media content workflows.

## What it covers

- trend collection from public or user-provided sources
- deduplication and clustering
- shortlist scoring
- background brief generation
- script drafting
- asset planning
- publish-note packaging

## Repository structure

- `SKILL.md`: trigger conditions and top-level workflow
- `agents/openai.yaml`: UI metadata for Codex
- `references/`: workflow, scoring, script standards, output spec, and safety guidance
- `scripts/validate_skill_structure.js`: simple structure validator

## Intended use

Use this skill when the task is to:

- monitor public trends
- choose which trend is worth turning into content
- build a brief
- write a short-form script
- prepare a lightweight asset plan

The skill is domain-agnostic and can be adapted to entertainment, tech, finance, politics, consumer, or brand content.

## Validation

```bash
node scripts/validate_skill_structure.js .
```

## License

MIT
