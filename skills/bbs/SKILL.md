---
name: bbs
description: Create a Benefit Breakdown Structure (BBS) as SVG, the plan at the heart of a business case, by interviewing the user backwards from their Investment Objectives through the Benefits and Business Changes they need to the Enablers a project delivers.
---

Interview the user about the plan behind their business case and draw it with the `vgraph` skill (`../vgraph/` beside this skill). Run `describe BBS` there first: it gives the node types, the edges, an example in VGL and what Vithanco checks.

Think backwards, with the end in mind. Start at what the investment is for and, at every level, ask what is needed to get there: the Benefits each objective needs, the Business Changes each Benefit needs, the Enablers each change needs. The project delivers only the Enablers; the Benefits arrive once the organisation works differently.

The plan is the user's: their objectives, the Benefits their stakeholders agree to, the changes their organisation will make. Ask rather than decide for them. At every level, ask two kinds of question:

- **Open**: "What are your investment objectives?"
- **Suggestive**: "Could ‹something that follows from what they said› be a meaningful objective?" Draw suggestions from what the user has told you, the material they gave you, and what you know of similar initiatives. Each one the user accepts, corrects or rejects is then theirs.

Ask a few questions per message, one level at a time. Before moving down a level, say back what you heard.

## Steps

1. **Find out what the business case is.** Read what the user already gave you: the request, attached documents, a business case or project proposal in their working directory. Ask for what is missing: which business case, for whom, what is being invested, and what drives it: the problems or pressures, inside or outside the organisation, that the investment answers. The diagram is titled "BBS for the ‹…› business case".

2. **Investment Objectives**: what should the investment achieve, and which of those drivers does each objective address? Ask, then suggest. Aim for one to three, measurable where possible and linked to the organisation's strategy.

3. **Benefits**: for each objective, which Benefits are needed to achieve it, and who gains them? Suggest Benefits the user has not named by asking what the organisation will be able to do that it cannot do now, what it will do better, and what it can stop doing; and whether a Benefit increases revenue, protects it, reduces costs or avoids them. For each Benefit ask:
   - **Who owns it**: the stakeholder who would sign up for it. A Benefit nobody owns is not yet agreed.
   - **How its arrival would show**: can it be measured today, can its size be estimated, can money be put on it?
   - **Which objective it serves**: one that serves none does not belong.

4. **Business Changes**: for each Benefit, what is needed to realise it: what must the organisation do differently, in its processes, its people or its technology, and who makes each change happen? Ask for specifics, and suggest changes. One change may serve several Benefits.

5. **Enablers**: for each Business Change, what is needed before it can happen: what the project delivers, such as a system, and the one-off changes, such as training, new roles or new rules. A change rarely rests on a single Enabler, so ask what else it needs. Break an Enabler down into the Enablers it needs only where the project itself works on them.

   If the user starts from the bottom, with a system, a product or a reorganisation they already want, take it as an Enabler and ask upwards until you reach the end it serves: which change would it make possible, and which Benefit would that bring? Then think backwards from that Benefit: what else does it need? Say so plainly when an Enabler leads to no Benefit.

   The user may stop at any level: a BBS is never complete.

6. **Generate VGL**: write the plan so far in the BBS notation. Edges need no type. Every edge points toward the objectives, one level up (Enabler → Business Change → Benefit → Investment Objective) or within a level, where it means the second needs the first. The engine reports an edge that skips a level or points away from the objectives as an error.

7. **Render**: save the VGL to its `.vgl` file and run `render` from the `vgraph` skill (`../vgraph/` beside this skill) on it. Fix the errors and warnings in `quality` and render again. Draw after each level, not only at the end: seeing the plan helps the user spot what is missing.

8. **Ask about the gaps**: show the diagram and ask about each gap you see: an Enabler that leads to no Investment Objective, a Benefit with no Business Change behind it, a Business Change with no Enabler. The user decides whether to fill it or leave it open. Ask too whether a Business Change harms anyone, a dis-benefit, and how to keep it small.

9. **Present the result**: **Start your response with the diagram**: show the SVG if you can display images, and always give its path. It carries its VGL, so it opens again, editable, at https://vithanco.com/editor/. Then summarise:
   - Each Investment Objective, the drivers it addresses and the Benefits that serve it, with each Benefit's owner and how it will show
   - Who makes each Business Change happen
   - The Business Changes the organisation must make: the project delivers only the Enablers, and the Benefits come only once the organisation changes how it works
   - The dis-benefits named
   - What is still open
