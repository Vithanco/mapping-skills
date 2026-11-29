---
name: timeline
description: Create a Timeline diagram as SVG. A Timeline visualises events over time, optionally across parallel tracks, showing temporal order and causal influences.
---

Guide the user through creating a Timeline and draw it with the `vgraph` skill (`../vgraph/` beside this skill). Its `references/timeline.md` has the VGL syntax and rules.

## Steps

1. **Ask for the Scope** — e.g. "The French Revolution 1789-1799" or "Agile methodology evolution". This defines the topic, time period, and perspective. It becomes the title. This is the only question asked before rendering.

2. **Identify Time Points** — determine the key dates, phases, or milestones that structure the timeline. These become TimePoint nodes forming the time axis. Use domain knowledge, WebSearch, or Wikipedia if needed. Aim for 3-8 time points that divide the period meaningfully. Do NOT ask the user — determine them autonomously.

3. **Identify Events** — for each time period, identify the significant events. Assign each event an `alignGroup` matching its time point. Consider whether the events naturally fall into parallel tracks (e.g. countries, teams, domains). If so, plan groups. Do NOT ask the user — determine them autonomously.

4. **Identify Influences** — determine causal or contextual links between events. These become `influence` edges. Only add influences that represent meaningful cause-effect or context relationships — not every temporal adjacency is an influence. Consider cross-track influences especially. Do NOT ask the user — determine them autonomously.

5. **Determine Structure** — decide:
   - Whether to use `vnotation extends Timeline` for custom event types (use when events fall into clear categories like Battle/Treaty, Release/Deprecation)
   - Whether to use groups (use when there are 2+ parallel tracks)
   - Whether to change layout direction (default left-to-right is usually best for timelines)
   List the planned structure: time points, events per time point, tracks, influence links.

6. **Generate VGL** — convert the structure into VGL code using the Timeline notation. Ensure every node has an `alignGroup` attribute.

7. **Render** — save the VGL to its `.vgl` file and run `render` from the `vgraph` skill (`../vgraph/` beside this skill) on it.

8. **Quality refinement** — read the `quality` findings that `render` printed. Also verify:
   - Every node has an `alignGroup` (if not, alignment will be wrong)
   - TimePoints are connected by `sequence` edges in chronological order
   - No orphan events (events not aligned to any time point)
   - Influence edges have meaningful labels where the causation isn't obvious
   If issues are found, automatically fix and re-render without asking the user.

9. **Present Result** — **Start your response with the diagram**: show the SVG if you can display images, and always give its path. It carries its VGL, so it opens again, editable, at https://vithanco.com/editor/. Then summarise:
   - The time span covered
   - Number of events and tracks
   - Key influence chains (A caused B which led to C)
   The user can ask for adjustments if needed — no need to prompt them.
