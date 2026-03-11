---
name: core-concept-map
description: Create a core Concept Map with 3-5 foundational concepts that are richly interconnected through diverse, multi-directional relationships.
---

Guide the user to create a foundational Concept Map with 3-5 core concepts that form a rich network of relationships. The goal is to establish the essential vocabulary of a domain with meaningful, non-trivial connections.

## Steps

1. **Determine the Topic** — identify what domain or subject the concept map should cover. This can come from:
   - User's direct instruction (e.g., "create a core concept map about Fonts")
   - An article or document the user provides
   - A topic the user wants to explore

   If the user provides an article or external content, use WebSearch or WebFetch to gather information about the topic.

2. **Ask for the Guiding Question** — based on the topic, propose a guiding question (e.g., "What is Learning?", "What are Fonts?"). This scopes the map and becomes the title. **This is the only confirmation step** — get user approval before proceeding.

3. **Identify 3-5 Core Concepts** — these should be the most fundamental terms/ideas that **directly answer the guiding question**.
   - CRITICAL: Every concept must be relevant to answering the guiding question
   - Use WebSearch or search Wikipedia if you need more information about the domain
   - Ensure concepts are distinct but related
   - Test each concept: "Does this concept help answer [guiding question]?"
   - Do NOT ask for confirmation — use your best judgment and proceed.

4. **Identify Rich, Multi-directional Relations** — this is critical. Create relationships that:
   - Go in different directions (not just A→B, B→A simple opposites like "father of" / "son of")
   - Use diverse relationship types (e.g., "defines", "requires", "creates", "modifies", "contains")
   - Form a network, not just a tree or chain
   - Reuse relations when multiple concepts share the same relationship
   - Do NOT ask the user for each relationship — determine them yourself.

5. **Form Propositions** — list all Concept → Relation → Concept propositions as plain sentences. Verify internally:
   - Every concept appears in at least 2-3 propositions (richly connected)
   - Propositions are readable and falsifiable
   - Relationships are diverse and meaningful
   - NO simple opposite pairs (avoid: Paul → "is father of" → Peter, Peter → "is son of" → Paul)

   Do NOT ask for confirmation — proceed directly to rendering.

6. **Generate VGL** — convert the propositions into VGL code using the ConceptMap notation. See the `create_concept_map` MCP tool description for complete VGL syntax and rules. Ensure RICH connectivity: each concept should connect to multiple others.

7. **Render** — call the `create_concept_map` MCP tool with the VGL code. The tool should return a PNG image.

8. **Present Result** — show the rendered concept map and list all propositions as readable sentences. Summarize:
   - The number of concepts (3-5)
   - The number of propositions created
   - The diversity of relationships

   The user can ask for adjustments if needed — no need to prompt them.

## Quality Criteria

A good core concept map has:
- 3-5 foundational concepts that **all directly answer the guiding question**
- 6-12 propositions forming a rich network
- Diverse relationship types (not all "is a" or "has")
- Multi-directional connections (concepts relate in different ways)
- NO simple opposite relationship pairs
- Every concept connected to at least 2-3 others
- CRITICAL: All concepts must be relevant to the guiding question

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
