---
name: ibis
description: Create an IBIS (Issue-Based Information System) diagram as SVG. IBIS maps decisions and discussions using Questions, Answers, Pros, and Cons.
---

Guide the user through creating an IBIS diagram and draw it with the `vgraph` skill (`../vgraph/` beside this skill). Its `references/ibis.md` has the VGL syntax and quality rules.

## Steps

1. **Ask for the Root Question** — e.g. "Which database should we use?". This frames the entire diagram and becomes the title. This is the only question asked before rendering.

2. **Identify Answers** — brainstorm the key ideas or options that address the root question. Use domain knowledge, WebSearch, or Wikipedia if needed. Do NOT ask the user — determine them autonomously.

3. **Identify Pros & Cons** — for each answer, determine the main arguments for and against. Each answer should have at least one Pro or Con. Do NOT ask the user — determine them autonomously.

4. **Identify Drill-Down Questions** — look for pros, cons, or answers that deserve deeper exploration. Attach sub-questions to them and add their own answer/pro/con branches. Do NOT ask the user — determine them autonomously.

5. **Generate VGL** — convert the argument structure into VGL code using the IBIS notation. Use meaningful node IDs (e.g. `costPro`, `scalabilityCon`, not `n1`, `n2`).

6. **Render** — save the VGL to its `.vgl` file and run `render` from the `vgraph` skill (`../vgraph/` beside this skill) on it.

7. **Quality refinement** — read the `quality` findings that `render` printed. If issues are flagged (e.g. unanswered questions, tree structure violations), automatically apply improvements and render again. Do this without asking the user.

8. **Present Result** — **Start your response with the diagram**: show the SVG if you can display images, and always give its path. It carries its VGL, so it opens again, editable, at https://vithanco.com/editor/. Then list the argument structure as an indented tree:
   - Question → Answer → Pro / Con → sub-Question → …

9. **Suggest Next Steps** — offer the user concrete follow-up actions to hand off to `/change-ibis`:
   - Suggest 3–5 specific additions that would enrich the diagram, ordered by impact. Examples:
     - "Add a Con for answer X — it currently has only Pros"
     - "Drill into Pro Y with a sub-question: 'Is this advantage significant at our scale?'"
     - "Add alternative Answer Z to broaden the options"
   - Always include **"Correct something"** as a final option.
