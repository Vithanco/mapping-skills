---
name: change-ibis
description: Change an existing IBIS diagram — add arguments, correct labels, restructure branches, or remove nodes based on user input.
---

Modify an existing IBIS diagram based on user input. This skill assumes an IBIS diagram already exists in the conversation context. See the `create_ibis` MCP tool description for VGL syntax and quality rules.

## Steps

1. **Verify Existing Diagram** — confirm that there's an existing IBIS diagram in the conversation. Identify:
   - **The root question** (CRITICAL: all changes must remain relevant to this)
   - The full argument tree: Questions → Answers → Pros/Cons → sub-Questions
   - The current VGL code

   If no diagram exists, inform the user they should use `/ibis` first.

2. **Analyze User Intent** — understand what the user wants changed. There are four modes:

   **Adding** — user wants new nodes (answers, pros, cons, sub-questions):
   - Identify where the new nodes attach in the existing tree
   - Build out sub-structure: a new Answer should get at least one Pro or Con; a new sub-Question should get at least one Answer
   - Proceed directly — do NOT ask for confirmation

   **Correcting** — user points out something wrong (wrong label, misplaced argument, incorrect structure):
   - Identify the specific nodes and/or edges that need fixing
   - Fix labels, move nodes to the correct parent, or rewire edges
   - Proceed directly

   **Restructuring** — user wants to reorganize (move an argument to a different answer, split a question, merge answers):
   - Plan the structural change: which nodes move, which edges are rewired
   - Ensure no orphan nodes result
   - Proceed directly

   **Removing** — user wants to drop a branch or node:
   - Identify the node(s) and all descendant nodes that would be removed
   - Check whether removal creates orphans — if so, remove or reconnect them
   - Proceed directly

3. **Apply Changes** — modify the argument structure based on intent. Ensure the result still forms a valid IBIS tree rooted at the original question.

4. **Update VGL** — regenerate the COMPLETE VGL code including all existing nodes/edges with the changes applied. Maintain the same graph ID and root question (unless the user explicitly changed it).

5. **Render** — call the `create_ibis` MCP tool with the updated VGL code.

6. **Quality refinement** — check any quality indicators returned by the tool (via stdErr or output). If issues are flagged (e.g. unanswered questions, tree structure violations), automatically apply improvements and re-render by calling `create_ibis` again. Do this without asking the user.

7. **Present Result** — **Display the PNG image returned by the MCP tool to the user as the first thing in your response** (the tool returns the rendered diagram as inline image content — surface it directly, do not just describe it). Summarize:
   - What changed (added, modified, removed nodes/edges)
   - Updated totals (e.g., "Now 4 Questions, 6 Answers, 8 Pros, 5 Cons")

8. **Suggest Next Steps** — offer the user concrete follow-up actions, ordered by impact:
   - Suggest 3–5 specific additions that would enrich the diagram. Examples:
     - "Add a Con for answer X — it currently has only Pros"
     - "Drill into Pro Y with a sub-question: 'Is this advantage significant at our scale?'"
     - "Add alternative Answer Z to broaden the options"
   - Always include **"Correct something"** as a final option.
