---
name: ibis
description: Create an IBIS (Issue-Based Information System) diagram as PNG. IBIS maps decisions and discussions using Questions, Answers, Pros, and Cons.
---

Guide the user through creating an IBIS diagram and render it using the `create_ibis` MCP tool. See the tool description for VGL syntax and quality rules.

## Steps

1. **Ask for the Root Question** — e.g. "Which database should we use?". This frames the entire diagram and becomes the title. This is the only question asked before rendering.

2. **Identify Answers** — brainstorm the key ideas or options that address the root question. Use domain knowledge, WebSearch, or Wikipedia if needed. Do NOT ask the user — determine them autonomously.

3. **Identify Pros & Cons** — for each answer, determine the main arguments for and against. Each answer should have at least one Pro or Con. Do NOT ask the user — determine them autonomously.

4. **Identify Drill-Down Questions** — look for pros, cons, or answers that deserve deeper exploration. Attach sub-questions to them and add their own answer/pro/con branches. Do NOT ask the user — determine them autonomously.

5. **Generate VGL** — convert the argument structure into VGL code using the IBIS notation. Use meaningful node IDs (e.g. `costPro`, `scalabilityCon`, not `n1`, `n2`).

6. **Render** — call the `create_ibis` MCP tool with the VGL code.

7. **Quality refinement** — check any quality indicators returned by the tool (via stdErr or output). If issues are flagged (e.g. unanswered questions, tree structure violations), automatically apply improvements and re-render by calling `create_ibis` again. Do this without asking the user.

8. **Present Result** — **Display the PNG image returned by the MCP tool to the user as the first thing in your response** (the tool returns the rendered diagram as inline image content — surface it directly, do not just describe it). Then list the argument structure as an indented tree:
   - Question → Answer → Pro / Con → sub-Question → …

9. **Suggest Next Steps** — offer the user concrete follow-up actions to hand off to `/change-ibis`:
   - Suggest 3–5 specific additions that would enrich the diagram, ordered by impact. Examples:
     - "Add a Con for answer X — it currently has only Pros"
     - "Drill into Pro Y with a sub-question: 'Is this advantage significant at our scale?'"
     - "Add alternative Answer Z to broaden the options"
   - Always include **"Correct something"** as a final option.
