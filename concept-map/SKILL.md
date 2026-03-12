---
name: concept-map
description: Create a Concept Map diagram as PNG. A Concept Map defines the vocabulary of a domain through falsifiable propositions.
---

Guide the user through creating a Concept Map and render it using the `create_concept_map` MCP tool.

## Steps

1. **Ask for the Guiding Question** — e.g. "What is Learning?". This scopes the map and becomes the title. This is the only question asked before rendering.

2. **Identify Concepts** — identify the key terms/ideas that directly answer the guiding question. Use domain knowledge, WebSearch, or Wikipedia if needed. Start with the most fundamental concepts. Do NOT ask the user — determine them autonomously.

3. **Identify Relations** — determine linking verbs/phrases between related concepts (e.g. "requires", "leads to", "defines", "creates"). Relations must:
   - Use diverse types (not all "is a" or "has")
   - Form a network, not a tree or chain — go in multiple directions
   - Be reused when multiple concepts share the same relationship
   - Avoid simple opposite pairs (e.g. "is parent of" / "is child of")
   Do NOT ask the user — determine them autonomously.

4. **Form Propositions** — list all Concept → Relation → Concept propositions as plain sentences. Verify internally:
   - Every concept appears in at least 2–3 propositions (richly connected)
   - Propositions are readable and falsifiable
   - When a relation has both multiple inbound and outbound edges, all n × m combinations are valid
   - Verb agreement is correct (singular/plural subjects)
   Proceed directly to rendering — do NOT ask for confirmation.

5. **Generate VGL** — convert the propositions into VGL code using the ConceptMap notation. See the `create_concept_map` MCP tool description for complete VGL syntax and rules (node types, edge patterns, relation reuse, verb agreement, etc.).

6. **Render** — call the `create_concept_map` MCP tool with the VGL code.

7. **Present Result** — show the rendered map and list all propositions as readable sentences. The user can ask for adjustments if needed — no need to prompt them.

## Quality Criteria

A good concept map has:
- Concepts that all directly answer the guiding question
- Diverse relationship types (not all "is a" or "has")
- Multi-directional connections forming a network, not a chain or spoke
- Every concept connected to at least 2 others
- No simple opposite relationship pairs
- All propositions readable as natural, falsifiable sentences

## Example of Good vs. Bad Relationships

**BAD (simple opposites to avoid):**
- Paul → "is father of" → Peter
- Peter → "is son of" → Paul
(This is just the same relationship reversed)

**GOOD (diverse, multi-directional):**
- Font → "is a variant of" → Typeface
- Typeface → "defines" → Glyph
- Font → "renders" → Text
- Glyph → "composes" → Text
(Multiple different relationships creating a network)
