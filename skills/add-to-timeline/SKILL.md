---
name: add-to-timeline
description: Add new events, time points, or tracks to an existing Timeline, proposing additions ordered by temporal coverage or influence connectivity.
---

Extend an existing Timeline by adding new events, time points, or tracks with meaningful relationships. This skill assumes a timeline already exists in the conversation context. The `vgraph` skill's `references/timeline.md` has the VGL syntax and rules.

## Steps

1. **Verify Existing Timeline** — confirm that there's an existing timeline in the conversation. Identify:
   - **The current scope** (CRITICAL: all new events must fall within or meaningfully extend this scope)
   - The existing time points and their chronological range
   - The existing events and their alignGroup assignments
   - The existing tracks (groups)
   - The existing influence edges

   If no timeline exists, inform the user they should use `/timeline` first.

2. **Analyze User Intent** — understand what the user wants from their message. This is critical — the user's input determines what to add. There are three modes:

   **Mode A: User asks about an existing event or period**
   - e.g., "What happened after the Treaty?", "elaborate on 1812", "what caused the Revolution?"
   - The user is signaling that a period or event needs more context
   - Analyze what's missing: what events or influences would clarify that part of the timeline?
   - Determine which new events would answer the user's question *within the timeline*
   - Proceed directly — do NOT explain the answer in prose. Express the answer through new events and influence edges.

   **Mode B: User provides a specific event or period to add**
   - e.g., "add the Battle of Waterloo", "include the 1990s", "add a Technology track"
   - Proceed directly to step 3

   **Mode C: User asks for suggestions**
   - e.g., "what should we add next?", "suggest events", "what's missing?"
   - Analyze the timeline for gaps and suggest 3-5 additions
   - **CRITICAL: Every suggestion MUST be relevant to the timeline's scope**
   - For EACH suggestion, identify its temporal coverage score and influence connectivity
   - **Order suggestions by impact** (gap-filling first, then connectivity)
   - Present suggestions and let the user choose

3. **Place New Events Temporally** — for whatever events are being added:
   - Assign `alignGroup` values matching existing time points, or create new time points if needed
   - If adding a new time period, insert new TimePoint(s) and update `sequence` edges
   - Determine which track (group) each event belongs to, or create a new track
   - Identify influence edges: new event to/from existing events, and among new events

4. **List Updated Structure** — list all events and influences (existing + new). Verify:
   - Chronological consistency (no anachronisms)
   - Every node has an `alignGroup`
   - New influence edges are meaningful, not just temporal adjacency
   Do NOT ask for confirmation — proceed directly to rendering.

5. **Update VGL** — regenerate the COMPLETE VGL code including:
   - All existing time points, events, groups, and edges (with any modifications)
   - New time points (if added) with updated sequence edges
   - New events with correct alignGroup and group placement
   - New influence edges

   Maintain the same graph ID and scope/title (unless the scope genuinely expanded).

6. **Render Updated Timeline** — save the updated VGL to its `.vgl` file and run `render` from the `vgraph` skill (`../vgraph/` beside this skill) on it.

7. **Quality refinement** — read the `quality` findings that `render` printed. Also verify alignment and temporal consistency. If issues are found, automatically fix and re-render without asking the user.

8. **Present Result** — **Start your response with the diagram**: show the SVG if you can display images, and always give its path. It carries its VGL, so it opens again, editable, at https://vithanco.com/editor/. Then summarise:
   - The new event(s) and time point(s) added
   - The new influence edges created
   - What changed from the previous version (added, modified, or removed elements)
   - Updated totals (e.g., "Now 12 events across 3 tracks spanning 1789-1815")

   The user can ask for adjustments if needed — no need to prompt them.

## Guidelines for Suggesting Additions (Mode C only)

When suggesting events or periods to add:

1. **Temporal Gap Analysis** — CRITICAL: identify periods in the timeline with no events. These are the highest-priority additions. A timeline spanning 1800-1900 with events only at 1800 and 1900 has a massive gap.
2. **Influence Connectivity** — prioritize events that connect to multiple existing events via influence edges
3. **Track Balance** — if one track has significantly fewer events than others, suggest events for it
4. **Scope Relevance** — every suggestion must fit the timeline's declared scope

## Ordering by Impact (Mode C only)

When presenting suggestions, calculate for each potential addition:
- **Gap score**: does it fill a temporal gap? (higher = better)
- **Connectivity**: how many NEW influence edges would it create?
- **Track balance**: does it balance an underrepresented track?
- Order from highest impact to lowest

Example:
```
1. **Congress of Vienna (1815)** — fills gap between 1812 and 1871 (3 new influences)
   - Napoleon's defeat → led to → Congress of Vienna
   - Congress of Vienna → reshaped → German Confederation
   - Congress of Vienna → influenced → Balance of Power

2. **Revolutions of 1848** — fills mid-century gap (2 new influences)
   - Industrial Revolution → triggered → Revolutions of 1848
   - Revolutions of 1848 → preceded → German Unification

3. **Crimean War (1853-1856)** — adds to England track (1 new influence)
   - Industrial Revolution peaks → enabled → Crimean War
```
