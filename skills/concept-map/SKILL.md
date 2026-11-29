---
name: concept-map
description: Create a Concept Map diagram as SVG. A Concept Map defines the vocabulary of a domain through falsifiable propositions.
---

Guide the user through creating a Concept Map and draw it with the `vgraph` skill (`../vgraph/` beside this skill). Its `references/concept-map.md` has the VGL syntax and quality rules.

## Steps

1. **Ask for the Guiding Question** — e.g. "What is Learning?". This scopes the map and becomes the title. This is the only question asked before rendering.

2. **Identify Concepts** — identify the key terms/ideas that directly answer the guiding question. Use domain knowledge, WebSearch, or Wikipedia if needed. Start with the most fundamental concepts. Do NOT ask the user — determine them autonomously.

3. **Identify Relations** — determine linking verbs/phrases between related concepts. Do NOT ask the user — determine them autonomously.

4. **Form Propositions** — list all Concept → Relation → Concept propositions as plain sentences. Verify internally that they satisfy the rules in the guide. Proceed directly to rendering — do NOT ask for confirmation.

5. **Generate VGL** — convert the propositions into VGL code using the ConceptMap notation.

6. **Render** — save the VGL to its `.vgl` file and run `render` from the `vgraph` skill (`../vgraph/` beside this skill) on it.

7. **Quality refinement** — read the `quality` findings that `render` printed. If issues are flagged (e.g. isolated concepts, low relation-to-concept ratio, weak propositions, spoke or chain topology), automatically apply improvements and render a refined version again. Do this without asking the user.

8. **Present Result** — **Start your response with the diagram**: show the SVG if you can display images, and always give its path. It carries its VGL, so it opens again, editable, at https://vithanco.com/editor/. Then list all propositions as readable sentences. The user can ask for adjustments if needed — no need to prompt them.
