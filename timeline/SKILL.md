---
name: timeline
description: Create a Timeline diagram as PNG. A Timeline visualises events over time, optionally across parallel tracks, showing temporal order and causal influences.
---

Guide the user through creating a Timeline and render it using the `create_timeline` MCP tool. See the tool description for VGL syntax and rules.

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

7. **Render** — call the `create_timeline` MCP tool with the VGL code.

8. **Quality refinement** — check any quality indicators returned by the tool (via stdErr or output). Also verify:
   - Every node has an `alignGroup` (if not, alignment will be wrong)
   - TimePoints are connected by `sequence` edges in chronological order
   - No orphan events (events not aligned to any time point)
   - Influence edges have meaningful labels where the causation isn't obvious
   If issues are found, automatically fix and re-render without asking the user.

9. **Present Result** — **Display the PNG image returned by the MCP tool to the user as the first thing in your response** (the tool returns the rendered diagram as inline image content — surface it directly, do not just describe it). Then summarise:
   - The time span covered
   - Number of events and tracks
   - Key influence chains (A caused B which led to C)
   The user can ask for adjustments if needed — no need to prompt them.
