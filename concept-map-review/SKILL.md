---
name: concept-map-review
description: Review a Concept Map's propositions for readability, correctness, and completeness.
---

Review an existing Concept Map by examining every proposition against the quality rules in the `create_concept_map` MCP tool description. The input can be VGL code, a file path to a `.vgl` file, or a previously rendered map from this conversation.

## Steps

1. **Parse the Map** — read the VGL and extract all propositions (every Concept → Relation → Concept chain). List them as plain sentences (Concept Relation Concept)

2. **Check Readability** — for each proposition, ask:
   - Does it read as a natural sentence or statement?
   - Is the relation label a clear, concise verb or phrase?
   - **Does the verb agree with the subject?** (Plural concepts need plural verbs: "LLMs prevent" not "LLMs prevents"; singular concepts need singular verbs: "Learning enables" not "Learning enable")
   - Would someone unfamiliar with the domain understand it?
   - **Are abbreviations introduced properly?** The first use of an abbreviation must spell out the full term: e.g. `Gross National Product (GNP)`, not just `GNP`.
   - **Are concept labels nouns?** Concept labels should be nouns or noun phrases (things, ideas, entities), not actions, sentences, or verb phrases. Flag labels like "How we understand things" — suggest "Understanding" instead.
   Flag any that sound awkward or unclear and suggest improvements.

3. **Check Correctness** — for each proposition, ask:
   - Is it factually accurate (or at least defensible)?
   - Is it falsifiable — could someone disagree with it in a meaningful way?
   - Is it too vague to be useful?
   - Does the guiding question adequately scope the map?
   If the domain allows, search the web to verify claims. Flag any that seem wrong or too vague.

4. **Check Completeness** — look at the map as a whole:
   - Are there obvious missing concepts given the guiding question?
   - Are there missing relationships between existing concepts?
   - Are any concepts not connected? They need to be either connected via relationships or deleted.
   Suggest additions if gaps are found.

5. **Check Structure** — look for structural issues:
   - Are relations reused where they should be? (e.g. if "Dog is a Mammal" and "Cat is a Mammal" exist, they should share one "is a" Relation node)
   - When relations are reused, are there duplicate edges? Remember: no duplicate edges when reusing — one edge from relation to target when sharing a target, one edge from source to relation when sharing a source
   - **CRITICAL — Validate complex relation reuse:**
     - For each Relation node with BOTH multiple inbound AND multiple outbound edges:
       - List all inbound concepts (concepts with edges TO the relation)
       - List all outbound concepts (concepts the relation points TO)
       - Enumerate ALL combinations: inbound[i] → relation → outbound[j]
       - With n inbound and m outbound, you get n × m propositions — verify ALL are valid and meaningful
       - Flag any circular (inbound = outbound) or nonsensical propositions
       - If invalid propositions exist, suggest: (A) splitting into specific relations, or (B) restructuring the graph
   - Are there redundant or near-duplicate concepts? Duplicates should be clearly stated as as (e.g. via an also known as ("aka") relationship).
   - Are EmphasizedConcepts used sparingly and only for the most relevant concepts?

6. **Check Topology** — use the quality indicators returned by the `create_concept_map` MCP tool (via stdErr or output) as primary evidence, then assess the overall map structure against three known typologies (Kinchin et al.):
   - **Spoke**: One central concept connects to all others, but peripheral concepts have no relationships with each other. This is a list disguised as a map — it indicates superficial understanding. Look for a concept where most/all other concepts connect ONLY through it.
   - **Chain**: A linear sequence where each concept connects to at most one predecessor and one successor. Only one path through the map. Fragile and indicates sequential thinking.
   - **Network**: Multiple paths between concepts, most concepts connect to 2+ others. This is the goal.
   - Use the relation-to-concept ratio from the tool's quality metrics as supporting evidence: ratios below 1.0 suggest chain or spoke patterns; ratios above 1.2 suggest a network.
   - If the map is a spoke, suggest: "How do the outer concepts relate to each other?"
   - If the map is a chain, suggest: "Are there shortcuts or alternative paths between concepts?"

7. **Present Findings** — summarise the review as:
   - What reads well and looks correct
   - Issues found (readability, correctness, completeness, structure, topology)
   - Suggested changes (concrete, actionable)

8. **Apply Fixes** — if the user agrees to changes, update the VGL, re-render with the `create_concept_map` MCP tool, and show the result.
