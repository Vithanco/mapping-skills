---
name: bbs
description: Create a Benefit Breakdown Structure (BBS) as SVG, the plan at the heart of a business case. It traces the Investment Objectives back through the Benefits and Business Changes they need to the Enablers a project delivers.
---

Guide the user through the plan behind a business case and draw it with the `vgraph` skill (`../vgraph/` beside this skill). Run `describe BBS` there first: it gives the node types, the edges, an example in VGL and what Vithanco checks.

## Steps

1. **Ask which business case this is for**, e.g. "Self-service customer portal" or "Moving to a four-day week". The diagram is titled "BBS for the ‹…› business case". This is the only question asked before rendering.

2. **Identify the Investment Objectives**: the one to three outcomes the investment is for, measurable where possible. Do NOT ask the user — determine them autonomously.

3. **Identify the Benefits**: for each objective, the advantages stakeholders gain that achieve it. A Benefit is agreed when a stakeholder would sign up for it; one that serves no objective does not belong. Do NOT ask the user.

4. **Identify the Business Changes**: for each Benefit, what the organisation will do differently to realise it, in its processes, its people or its technology. Be specific. One change may serve several Benefits. Do NOT ask the user.

5. **Identify the Enablers**: for each Business Change, what the project delivers to make it possible. A change rarely rests on a single Enabler. Break an Enabler down into the Enablers it needs only where the project itself works on them. Do NOT ask the user.

6. **Generate VGL**: write the structure in the BBS notation. Edges need no type. Every edge points toward the objectives, one level up (Enabler → Business Change → Benefit → Investment Objective) or within a level, where it means the second needs the first. The engine reports an edge that skips a level or points away from the objectives as an error.

7. **Render**: save the VGL to its `.vgl` file and run `render` from the `vgraph` skill (`../vgraph/` beside this skill) on it.

8. **Quality refinement**: read the `quality` findings that `render` printed. Also verify:
   - Every Enabler leads to an Investment Objective. One that does not is a deliverable without value.
   - Every Benefit serves an Investment Objective and has a Business Change behind it.
   - Every Business Change has an Enabler behind it.
   If issues are found, automatically fix and re-render without asking the user.

9. **Present Result**: **Start your response with the diagram**: show the SVG if you can display images, and always give its path. It carries its VGL, so it opens again, editable, at https://vithanco.com/editor/. Then summarise:
   - Each Investment Objective and the Benefits that serve it
   - The Business Changes the organisation must make: the project delivers only the Enablers, and the Benefits come only once the organisation changes how it works
   - Any gaps: Benefits with no change behind them, Enablers that lead nowhere
   The user can ask for adjustments if needed — no need to prompt them.
