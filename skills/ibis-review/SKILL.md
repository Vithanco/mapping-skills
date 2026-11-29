---
name: ibis-review
description: Review an IBIS diagram's argument completeness, balance, depth, label quality, and structure.
---

Review an existing IBIS diagram by examining its argument structure against quality criteria. The input can be VGL code, a file path to a `.vgl` file, or a previously rendered diagram from this conversation. The `vgraph` skill's `references/ibis.md` has the VGL syntax and rules.

## Steps

1. **Parse the Diagram** — read the VGL and extract the full argument tree. Present as an indented structure:
   - Question → Answer → Pro / Con → sub-Question → …
   List counts: total Questions, Answers, Pros, Cons.

2. **Check Argument Completeness** — for each node:
   - Does every Question have at least one Answer? Flag unanswered questions.
   - Does every Answer have at least one Pro or Con? Flag unargued answers — an answer without arguments is just an assertion.
   - Are there orphan nodes (not connected to the tree)?

3. **Check Balance** — for each Answer:
   - Count its Pros vs Cons. Flag one-sided arguments (e.g., 4 Pros and 0 Cons, or vice versa).
   - Suggest missing perspectives: "Answer X has 3 Pros but no Cons — what could go wrong?"
   - Check across Answers: is one answer explored much more deeply than others? This may indicate bias.

4. **Check Depth** — look for opportunities to drill deeper:
   - Are there complex Pros or Cons that deserve their own sub-question? (e.g., "Expensive" → "How expensive compared to alternatives?")
   - Are there Answers that make implicit assumptions worth questioning?
   - Is the diagram too shallow (mostly one level of Pro/Con) or appropriately explored?

5. **Check Label Quality** — for each node:
   - Questions should be phrased as actual questions (ending with "?")
   - Answers should be concise noun phrases or short statements (not full sentences)
   - Pros should clearly state the advantage
   - Cons should clearly state the disadvantage
   - Node IDs should be meaningful (`costCon`, `scalabilityQ` — not `n1`, `n2`)
   Flag labels that are vague, too long, or incorrectly phrased.

6. **Check Structure** — verify the tree is valid:
   - All edges follow valid IBIS connections (Question→Answer, Answer→Pro/Con, any→Question)
   - No multi-parent nodes (each node should have exactly one incoming edge, except the root)
   - No disconnected subgraphs — everything connects back to the root question
   - No circular references

7. **Check Scope** — look at the diagram as a whole:
   - Does it adequately explore the root question?
   - Are there obvious missing alternatives (Answers) that should be considered?
   - Are important counter-arguments missing?
   - Is the scope too narrow (only one perspective) or too broad (tangential branches)?

8. **Present Findings** — summarise the review as:
   - What works well (strong arguments, good balance, appropriate depth)
   - Issues found (completeness, balance, depth, labels, structure, scope)
   - Suggested changes (concrete, actionable — with specific nodes to add, fix, or remove)

9. **Apply Fixes** — if the user agrees to changes, update the VGL, render it again with the `vgraph` skill, and show the result.
