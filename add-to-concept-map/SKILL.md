---
name: add-to-concept-map
description: Add new concepts to an existing Concept Map, proposing concepts ordered by relationship richness, or integrating user-provided concepts.
---

Extend an existing Concept Map by adding one or more new concepts with meaningful relationships. This skill assumes a concept map already exists in the conversation context. See the `create_concept_map` MCP tool description for VGL syntax and quality rules.

## Steps

1. **Verify Existing Map** — confirm that there's an existing concept map in the conversation. Identify:
   - **The current guiding question** (CRITICAL: all new concepts must help answer this)
   - The existing concepts
   - The existing relationships/propositions

   If no map exists, inform the user they should use `/concept-map` first.

2. **Analyze User Intent** — understand what the user wants from their message. This is critical — the user's input determines what to add. There are three modes:

   **Mode A: User asks a question about an existing concept**
   - e.g., "What is a Job?", "How does Trigger work?", "elaborate on Connector"
   - The user is signaling that concept needs more context in the map
   - Analyze what's missing: what would make that concept's role clearer?
   - Determine which new concepts would answer the user's question *within the map*
   - Proceed directly — do NOT explain the answer in prose. Express the answer through new concepts and relationships in the map.

   **Mode B: User provides a specific concept to add**
   - e.g., "add Weight", "include Error Handling"
   - Proceed directly to step 3

   **Mode C: User asks for suggestions**
   - e.g., "what should we add next?", "suggest concepts"
   - Brainstorm 3-5 relevant concepts that could extend the map
   - **CRITICAL: Every suggested concept MUST be relevant to answering the guiding question**
   - For EACH suggested concept, identify how many NEW relationships it would create
   - **Order suggestions by relationship count** (most connections first)
   - Present suggestions and let the user choose

3. **Identify Relations for New Concept(s)** — for whatever concepts are being added:
   - Identify how each new concept relates to existing concepts
   - Consider both directions (new → existing AND existing → new)
   - Look for opportunities to reuse existing relations
   - Aim for at least 2-3 new relationships per added concept
   - Existing propositions may need to be modified or replaced if the new concepts refine them (e.g., a direct link A→B may be replaced by A→C→B when C is inserted between them)

4. **Form New Propositions** — list all propositions (existing + new) as plain sentences. Verify internally that they satisfy the rules in the tool description. Do NOT ask for confirmation — proceed directly to rendering.

5. **Update VGL** — regenerate the COMPLETE VGL code including:
   - All existing concepts and relations (with any modifications)
   - The new concept(s)
   - All existing edges (with any modifications)
   - The new edges

   Maintain the same graph ID and guiding question. See the `create_concept_map` MCP tool description for complete VGL syntax and rules.

6. **Render Updated Map** — call the `create_concept_map` MCP tool with the updated VGL code.

7. **Quality refinement** — check any quality indicators returned by the tool (via stdErr or output). If issues are flagged (e.g. isolated concepts, low relation-to-concept ratio, weak propositions, spoke or chain topology), automatically apply improvements and re-render a refined version by calling `create_concept_map` again. Do this without asking the user.

8. **Present Result** — **Display the PNG image returned by the MCP tool to the user as the first thing in your response** (the tool returns the rendered diagram as inline image content — surface it directly, do not just describe it). Then list the new propositions as readable sentences. Summarize:
   - The new concept(s) added
   - The new propositions created
   - What changed from the previous version (added, modified, or removed propositions)
   - Updated totals (e.g., "Now 7 concepts with 15 propositions")

   The user can ask for adjustments if needed — no need to prompt them.

## Guidelines for Suggesting Concepts (Mode C only)

When suggesting concepts to add:

1. **Relevance to Guiding Question** — CRITICAL: Every concept MUST help answer the guiding question. Always test: "Does this concept help answer [guiding question]?" If no, reject it.
2. **Relationship Richness** — prioritize concepts that connect to multiple existing concepts
3. **Diversity** — suggest concepts at different levels of abstraction or different aspects of the domain
4. **Non-redundancy** — avoid concepts too similar to existing ones

## Ordering by Relationship Count (Mode C only)

When presenting suggestions, calculate for each potential concept:
- How many existing concepts it could meaningfully relate to
- How many NEW relationships (edges) would be created
- Order from most connections to fewest

Example:
```
1. **Character** — abstract letter/symbol (5 new relationships)
   - Glyph → represents → Character
   - Character → composes → Text
   - Typeface → defines → Character
   - Character → has → Unicode value
   - Font → encodes → Character

2. **Size** — measurement of font height (3 new relationships)
   - Font → has → Size
   - Size → affects → Text
   - Size → is measured in → Points

3. **Designer** — creator of typeface (2 new relationships)
   - Designer → creates → Typeface
   - Typeface → is created by → Designer
```
