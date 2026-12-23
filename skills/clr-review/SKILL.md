---
name: clr-review
description: Challenge the logic of a Current Reality Tree with Goldratt's eight Categories of Legitimate Reservation, and settle each reservation with the user.
---

Review a Current Reality Tree (CRT) by raising reservations about it, then settle them with
the user one at a time. The input can be VGL code, a `.vgl` file, or a tree drawn earlier in
this conversation. `describe CRT` from the `vgraph` skill lists its types and links.

You question the tree; the user decides what is true. You know their words, not their
situation, so never settle a reservation yourself. For other Theory of Constraints
diagrams, say that this skill does not cover them yet.

## Steps

1. **Fix the form first.** Run `check` from the `vgraph` skill, and look for what it does not
   report: boxes without text, two boxes with the same text, an AND with a single cause.
   These are mistakes, not reservations: propose the fix and move on.

2. **Write out the claims.** Number every claim as a sentence, using the tree's own wording:
   - Causes joined by an AND make one claim: "If A and B, then C".
   - Causes linked separately make one claim each, and each says it is enough **alone**.
   - An edge into an AND is only part of a claim. Never challenge it by itself.

   Every edge that ends in a box, not in an AND, gives exactly one claim: count them to be
   sure that none is missing. Show the list, so the user can read it aloud.

3. **Look where it matters most.** Start with the root cause candidate that `check` names and
   the claims leading up from it: if one of those fails, the leverage point may be wrong.
   Then look at what is legal but suspicious: a root cause with a single effect, a Given as
   the only cause of an effect, a loop, a cause that feeds an effect both alone and through
   an AND.

4. **Raise reservations**, Clarity first, because an unclear box cannot be judged further.

   | Category | About | Ask |
   |---|---|---|
   | Clarity | box or claim | Would somebody else understand it the same way? |
   | Entity Existence | box | Is it a fact here? How do we know? |
   | Causality Existence | claim | Does the cause really lead to the effect? When was the cause there without the effect? |
   | Cause Sufficiency | claim | Is it enough on its own, or does it need another condition, joined by an AND? |
   | Additional Cause | effect | Could it also happen without any of the causes shown? |
   | Cause-Effect Reversal | claim | Could the effect be the cause? Or is the "cause" only how we noticed it? |
   | Predicted Effect Existence | claim | If the cause is real, what else should we see? Do we? |
   | Tautology | claim | Is the effect the only evidence for the cause? Do both say the same thing? |

   Each reservation names its category, the box or claim, and a **concrete situation** in
   which the tree would be wrong. Drop it if:
   - you cannot describe such a situation;
   - neither answer would change the tree;
   - it only asks for more detail, or for a cause nobody could act on or would dispute;
   - it repeats another one. Keep the category that fits best.

   Keep the strongest, seven at most, and say how many claims you looked at. A few that hit
   are worth more than a complete list. If the tree stands up, say so and raise none.

5. **Settle them one at a time**, strongest first. Read out the claim, give the situation,
   say what you would change, and wait. The user either
   - **accepts** it: agree on the new wording, cause, direction or removal;
   - **answers** it: the tree is right, and you note their reason in their words;
   - **dismisses** it as noise: drop it without arguing.

   An accepted reservation can stay unfixed, such as a missing cause nobody knows yet.

6. **Update the tree** with the accepted changes, and render it with the `vgraph` skill. Write
   the claims out again: every claim whose cause, effect or AND changed needs a fresh look,
   and so does an effect that gained or lost a cause. Check whether the root cause candidate
   is still the same, and say so if it is not.

7. **Close with a review sheet**: a table of the reservations with category, claim or box,
   outcome and reason, then how many changed the tree, made the user think, or were noise.
   Say "no open reservations", never that the logic is proven, and name what you did not
   look at.
