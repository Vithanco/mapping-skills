---
name: concept-map
description: Create a Concept Map diagram as PNG. A Concept Map defines the vocabulary of a domain through falsifiable propositions.
---

Guide the user through creating a Concept Map and render it using the `create_concept_map` MCP tool. See the tool description for VGL syntax and quality rules.

## Steps

1. **Ask for the Guiding Question** — e.g. "What is Learning?". This scopes the map and becomes the title. This is the only question asked before rendering.

2. **Identify Concepts** — identify the key terms/ideas that directly answer the guiding question. Use domain knowledge, WebSearch, or Wikipedia if needed. Start with the most fundamental concepts. Do NOT ask the user — determine them autonomously.

3. **Identify Relations** — determine linking verbs/phrases between related concepts. Do NOT ask the user — determine them autonomously.

4. **Form Propositions** — list all Concept → Relation → Concept propositions as plain sentences. Verify internally that they satisfy the rules in the tool description. Proceed directly to rendering — do NOT ask for confirmation.

5. **Generate VGL** — convert the propositions into VGL code using the ConceptMap notation.

6. **Render** — call the `create_concept_map` MCP tool with the VGL code.

7. **Quality refinement** — check any quality indicators returned by the tool (via stdErr or output). If issues are flagged (e.g. isolated concepts, low relation-to-concept ratio, weak propositions, spoke or chain topology), automatically apply improvements and re-render a refined version by calling `create_concept_map` again. Do this without asking the user.

8. **Present Result** — **Display the PNG image returned by the MCP tool to the user as the first thing in your response** (the tool returns the rendered diagram as inline image content — surface it directly, do not just describe it). Then list all propositions as readable sentences. The user can ask for adjustments if needed — no need to prompt them.
