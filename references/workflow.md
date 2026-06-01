# Workflow

This skill follows a six-stage pipeline.

## 1. Collect

Build a trend pool from user-provided sources or public sources that match the target domain.

For each raw item, capture:

- title
- source
- url
- published date if available
- why it appears to be trending

## 2. Normalize

Clean titles, remove duplicates, and cluster overlapping items into one content candidate.

Normalization rules:

- merge obvious reposts of the same event
- keep the clearest public-facing title
- preserve multiple sources as evidence, not as separate candidates

## 3. Score

Score each candidate using the rubric in `scoring.md`.

The outcome of this stage is a ranked shortlist, not a final script.

## 4. Expand

For each shortlisted candidate, build a background brief with:

- event summary
- parties involved
- timeline
- public context
- open questions
- source confidence

## 5. Write

Generate content angles and one script draft per chosen candidate.

The script should be platform-aware:

- short-form vertical video: hook first, fast context, one core point, close with prompt or turn
- text post/thread: lead claim, evidence, takeaway, discussion prompt

## 6. Package

Produce final outputs in the structures defined in `output-spec.md`:

- trend pool
- shortlist
- background brief
- script draft
- asset list
- publish note
