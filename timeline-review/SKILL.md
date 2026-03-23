---
name: timeline-review
description: Review a Timeline's temporal consistency, alignment, track organization, and influence quality.
---

Review an existing Timeline by examining its structure against timeline-specific quality criteria. The input can be VGL code, a file path to a `.vgl` file, or a previously rendered timeline from this conversation. See the `create_timeline` MCP tool description for VGL syntax and rules.

## Steps

1. **Parse the Timeline** — read the VGL and extract:
   - All time points in chronological order
   - All events with their alignGroup assignments
   - All tracks (groups) and their contents
   - All sequence edges (time axis)
   - All influence edges with labels
   List the structure as a table: Time | Track | Event | Influences

2. **Check Temporal Consistency** — for the time axis and event placement:
   - Are time points in chronological order? (sequence edges should respect chronology)
   - Does every node have an `alignGroup` attribute? Missing alignGroup means misaligned nodes.
   - Are `alignGroup` values consistent? (all nodes at "1800" should share the same alignGroup value)
   - Are events placed at historically/logically correct time points? (no anachronisms)
   - Is the time granularity appropriate? (not too coarse, not too fine for the scope)
   Flag any temporal inconsistencies.

3. **Check Alignment Correctness** — verify the technical alignment mechanism:
   - Every node MUST have an `alignGroup` — flag any without
   - TimePoints and their associated Events should share `alignGroup` values
   - Sequence edges should connect TimePoints in chronological order with no gaps or loops
   - No duplicate alignGroup values that represent different times (e.g., "1800" used for both 1800 and 1800 BCE without distinction)

4. **Check Event Quality** — for each event:
   - Is the label descriptive enough? ("War" is too vague; "Franco-Prussian War" is clear)
   - Are Event node IDs meaningful? (prefer `battleOfWaterloo` over `e5`)
   - If `vnotation extends Timeline` is used, are custom event types applied correctly? (a peace treaty should not be typed as Battle)
   - Are TimePoint labels concise? (dates or short phase names, not full sentences)
   Flag events that need better labels or typing.

5. **Check Influence Quality** — for each influence edge:
   - Does it represent a genuine causal or contextual relationship?
   - Is the direction correct? (cause → effect, not the reverse)
   - Does it have a label when the causation is not obvious?
   - Are there redundant influences? (A→B and A→C→B where C→B makes A→B redundant)
   - Are there missing obvious influences between events?
   Flag questionable or missing influences.

6. **Check Track Organization** — if groups are used:
   - Does each track represent a coherent category (country, team, domain)?
   - Are events in the right tracks?
   - Are tracks reasonably balanced in event count? (one track with 8 events and another with 1 suggests restructuring)
   - Are cross-track influences used to show inter-track relationships?
   If no groups are used but events naturally cluster into categories, suggest adding tracks.

7. **Check Coverage** — look at the timeline as a whole:
   - Are there large temporal gaps with no events? (e.g., a 1800-1900 timeline with nothing between 1810 and 1870)
   - Is the event density appropriate for the scope? (too few events = superficial; too many = cluttered)
   - Are all major events for the scope included?
   - Is the scope (title) accurately reflected by the content?
   Suggest additions if gaps are found.

8. **Present Findings** — summarise the review as:
   - What works well (good temporal flow, meaningful influences, balanced tracks)
   - Issues found (temporal inconsistencies, missing alignGroups, weak events, questionable influences, coverage gaps)
   - Suggested changes (concrete, actionable — with specific VGL modifications where possible)

9. **Apply Fixes** — if the user agrees to changes, update the VGL, re-render with the `create_timeline` MCP tool, and show the result.
