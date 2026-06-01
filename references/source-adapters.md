# Source Adapters

This skill is source-agnostic. It should work with:

- news sites
- public social feeds
- search results
- newsletters
- RSS feeds
- user-provided CSV or markdown lists

## Source selection rules

- Prefer sources that are directly attributable and publicly accessible.
- Prefer sources with clear timestamps.
- Prefer sources with stable URLs.
- Avoid relying on a single aggregator when the topic is volatile.

## Collection notes

- If live collection fails, use a clearly labeled fallback source or cached examples.
- If using search results, cite the source pages rather than the search page where possible.
- If the user has a regional scope, bias source selection toward that region.

## Quality flags

Mark these conditions explicitly:

- `verified`: directly attributable reporting or official source
- `secondary`: summary or repost
- `unclear`: source exists but core claim is weakly supported
- `stale`: item is outside the requested freshness window
