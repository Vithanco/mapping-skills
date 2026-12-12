---
name: bbs
description: Create a Benefit Breakdown Structure (BBS) as SVG, the plan at the heart of a business case, by interviewing the user from their Investment Objectives through the Benefits and Business Changes they need to the Enablers a project delivers.
---

Interview the user about the plan behind their business case and draw it with the `vgraph` skill (`../vgraph/` beside this skill). Run `describe BBS` there first: it gives the node types, the edges, an example in VGL and what Vithanco checks.

The plan is the user's: their objectives, the Benefits their stakeholders agree to, the changes their organisation will make. Ask rather than decide for them. At every level, ask two kinds of question:

- **Open**: "What are your investment objectives?"
- **Suggestive**: "Could ‹something that follows from what they said› be a meaningful objective?" Draw suggestions from what the user has told you, the material they gave you, and what you know of similar initiatives. Each one the user accepts, corrects or rejects is then theirs.

Ask a few questions per message, one level at a time. Before moving down a level, say back what you heard.

## Steps

1. **Find out what the business case is.** Read what the user already gave you: the request, attached documents, a business case or project proposal in their working directory. Ask for what is missing: which business case, for whom, and what is being invested. The diagram is titled "BBS for the ‹…› business case".

2. **Investment Objectives**: why invest at all? Ask, then suggest. Aim for one to three, measurable where possible and linked to the organisation's strategy.

3. **Benefits**: for each objective, which advantages would achieve it, and who gains them? A Benefit is agreed when a stakeholder would sign up for it, so ask who that is. Suggest Benefits the user has not named. Ask which objective each Benefit serves; one that serves none does not belong.

4. **Business Changes**: for each Benefit, what will the organisation do differently to realise it, in its processes, its people or its technology? Ask for specifics, and suggest changes. One change may serve several Benefits.

5. **Enablers**: for each Business Change, what will the project deliver to make it possible? A change rarely rests on a single Enabler, so ask what else it needs. Break an Enabler down into the Enablers it needs only where the project itself works on them.

   If the user starts from the bottom, with a system, a product or a reorganisation they already want, take it as an Enabler and ask upwards: which change would it make possible, and which Benefit would that bring? Say so plainly when an Enabler leads to no Benefit.

   The user may stop at any level: a BBS is never complete.

6. **Generate VGL**: write the plan so far in the BBS notation. Edges need no type. Every edge points toward the objectives, one level up (Enabler → Business Change → Benefit → Investment Objective) or within a level, where it means the second needs the first. The engine reports an edge that skips a level or points away from the objectives as an error.

7. **Render**: save the VGL to its `.vgl` file and run `render` from the `vgraph` skill (`../vgraph/` beside this skill) on it. Fix the errors and warnings in `quality` and render again. Draw after each level, not only at the end: seeing the plan helps the user spot what is missing.

8. **Ask about the gaps**: show the diagram and ask about each gap you see: an Enabler that leads to no Investment Objective, a Benefit with no Business Change behind it, a Business Change with no Enabler. The user decides whether to fill it or leave it open.

9. **Present the result**: **Start your response with the diagram**: show the SVG if you can display images, and always give its path. It carries its VGL, so it opens again, editable, at https://vithanco.com/editor/. Then summarise:
   - Each Investment Objective and the Benefits that serve it, with who signed up for them
   - The Business Changes the organisation must make: the project delivers only the Enablers, and the Benefits come only once the organisation changes how it works
   - What is still open
