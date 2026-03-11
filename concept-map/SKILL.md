---
name: concept-map
description: Create a Concept Map diagram as SVG. A Concept Map defines the vocabulary of a domain through falsifiable propositions.
---

Guide the user step-by-step through creating a Concept Map, and render the current map after each step using the `create_concept_map` MCP tool.

## Steps

1. **Ask for the Guiding Question** — e.g. "What is Learning?". This scopes the map and becomes the title.

2. **Identify Concepts** — ask the user to list the key terms/ideas that answer the guiding question. Help them brainstorm, search on Wikipedia and/or search in the internet if needed.

3. **Identify Relations** — for each pair of concepts that are related, ask "how does X relate to Y?" to find linking verbs/phrases (e.g. "requires", "leads to", "is a"). Encourage reusing relations when multiple concepts share the same relationship.

4. **Form Propositions** — list all Concept → Relation → Concept propositions as plain sentences. Ask the user to confirm they are correct and falsifiable. Every concept MUST appear in at least one proposition.

5. **Generate VGL** — convert the confirmed propositions into VGL code using the ConceptMap notation. See the `create_concept_map` MCP tool description for complete VGL syntax and rules (node types, edge patterns, relation reuse, verb agreement, etc.).

6. **Render** — call the `create_concept_map` MCP tool with the VGL code.

7. **Iterate** — show the result and ask if the user wants to adjust anything. If so, go back to the relevant step.
