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

Find out whose tree it is. If it reproduces a source, such as a book, it stays as it is: the
review is there to understand its logic. Raise reservations as usual, but settle them
without changing what it says, and skip step 7. If you cannot tell, ask.

## Steps

1. **Fix the form first.** Run `check` from the `vgraph` skill, and look for what it does not
   report: boxes without text, two boxes with the same text, an AND with a single cause.
   These are mistakes, not reservations: propose the fix and move on.

2. **See what is known already.** Run `review` from the `vgraph` skill. It lists the
   reservations stored in the tree, what changed since a person last looked at it, and what
   nobody has looked at. Do not raise a hunch again that is `answered` or `dismissed`, unless
   the wording it was about has changed. If the command fails because the engine is too old,
   say so, keep the results in the conversation, and skip every step that stores something.

3. **Write out the sentences.** Number every one, using the tree's own wording:
   - Causes joined by an AND make one sentence: "If A and B, then C".
   - Causes linked separately make one sentence each, and each says it is enough **alone**.
   - An edge into an AND is only part of a sentence. Never challenge it by itself.

   Every edge that ends in a box, not in an AND, gives exactly one sentence: count them to be
   sure that none is missing. Show the list, so the user can read it aloud.

4. **Mark what is legal but suspicious**, so that it gets a second look in step 5: a root cause
   with a single effect, a Given as the only cause of an effect, a loop, a cause that feeds an
   effect both alone and through an AND.

5. **Raise every reservation you find.** Go through all boxes and all sentences, one by one, and
   put each through every category that applies to it. There is no limit on how many you
   report. Take Clarity first, because an unclear box cannot be judged further.

   | Category | About | Ask |
   |---|---|---|
   | Clarity | box or sentence | Would somebody else understand it the same way? |
   | Entity Existence | box | Is it a fact here? How do we know? |
   | Causality Existence | sentence | Does the cause really lead to the effect? When was the cause there without the effect? |
   | Cause Sufficiency | sentence | Is it enough on its own, or does it need another condition, joined by an AND? |
   | Additional Cause | effect | Could it also happen without any of the causes shown? |
   | Cause-Effect Reversal | sentence | Could the effect be the cause? Or is the "cause" only how we noticed it? |
   | Predicted Effect Existence | sentence | If the cause is real, what else should we see? Do we? |
   | Tautology | sentence | Is the effect the only evidence for the cause? Do both say the same thing? |

   Then sort each one by asking: **would someone who knows the subject, but not the user's
   situation, say that the tree has to change?**

   - **Yes: a problem.** The tree is wrong as drawn, and its own wording or common knowledge
     shows it: the arrow points the wrong way, the cause has nothing to do with the effect or
     works against it, a condition is missing without which the sentence plainly fails, two boxes
     say the same thing, a box can be read in two ways that change what follows from it, or
     two parts of the tree contradict each other.
   - **It depends on their situation: a question.** The tree may well be right, and only the
     user can tell: whether a box is a fact, whether another cause is at work too, whether
     the predicted effect shows. "It could also have another cause" fits every tree, so it is
     a question unless the tree cannot be right without that cause.

   Two related boxes are not a tautology. "I cannot do X" and "X is missing" are an inability
   and its outcome: keep both, and check that the arrow runs from the inability to the outcome.

   Being able to imagine an exception does not make a problem: the sentence must fail in the
   ordinary case, not in a rare one. If you are unsure, it is a question.

   Report the same doubt about the same box or sentence once, in the category that fits best,
   and one problem that several sentences share once, naming them all. Do not invent anything to
   have something to show: a sound sentence has no problem, and it may have no question either.

   One pass misses some. Go through all boxes and sentences a second time without looking at
   your first list, in a subagent if you can use one, and merge the two results. If the passes
   disagree on whether something is a problem or a question, it is a question.

   Show two lists:
   - **Problems**, all of them, numbered P1, P2 and so on: category, box or sentence, a
     **concrete situation** in which the tree is wrong, and the change you propose. Merging
     two boxes or removing one is a change too. Those that could move the root cause come
     first, then the rest from the bottom of the tree upward.
   - **Questions**, numbered Q1, Q2 and so on: one line each, grouped by box or sentence, worded
     so that the user can answer from what they know.

   Then name the boxes and sentences with neither, so that the user sees that every one was
   looked at. Store both lists in the tree as open hunches, as described under
   [Storing reservations](#storing-reservations).

6. **Settle the problems one at a time**, in that order. Read out the sentence, give the
   situation, say what you would change, and wait. With a long list, offer to settle several
   at once. The user either
   - **accepts** it: agree on the new wording, cause, direction or removal;
   - **answers** it: the tree is right, and you note their reason in their words;
   - **dismisses** it as noise: drop it without arguing.

   Store the outcome as its new state, and mark what they looked at as `reviewed`.

   If the user no longer remembers the logic behind a sentence, explain what the tree says around
   it and where the step is missing, and keep that apart from your own guess at what was meant.

   In a tree that reproduces a source, the outcome is a note instead: the logic holds and why,
   the step the source leaves unsaid, or a gap that stays open. If the source is at hand,
   check whether the drawing differs from it; only such a drawing error is worth fixing.

   An accepted reservation can stay unfixed, such as a missing cause nobody knows yet.

   Then go through the questions like a checklist, as many at once as the user likes. An
   answer that shows the tree to be wrong turns the question into a problem; settle it the
   same way. Questions the user skips stay open.

7. **Update the tree** with the accepted changes, delete the hunches they fix, and render it
   with the `vgraph` skill. Write the sentences out again: every sentence whose cause, effect
   or AND changed needs a fresh look, and so does an effect that gained or lost a cause;
   `review` lists what was reviewed and has changed. Check whether the root cause candidate is
   still the same, and say so if it is not.

8. **Close with the review report**: run `review` again and show it, then say how many
   reservations changed the tree, made the user think, or were noise. Say "no open
   reservations", never that the logic is proven.

## Storing reservations

Keep every reservation in the `.vgl` file, so that the next review starts where this one
ended. Each category is an attribute that holds a list of hunches:

```vgl
edge j -> tired [
  causeSufficiency: (
    accepted "Also needs bad sleep",
    dismissed "Too many interruptions" because "Hardly any since we moved"
  ),
  reviewed: (if "I work long hours" and "I need rest", then "I am exhausted")
];
node tired: UndesirableEffect "I am exhausted" [
  additionalCause: (open "Could it be an illness?"),
  reviewed: ("I am exhausted", from "I work long hours" and "I need rest", from "I sleep badly")
];
```

- **Where**: `clarity`, `entityExistence` and `additionalCause` on a box; `clarity`,
  `causalityExistence`, `causeSufficiency`, `causeEffectReversal`, `predictedEffectExistence`
  and `tautology` on an edge. With an AND, use the edge from the AND to the effect, never the
  ones into it.
- **What**: one hunch per guess, short, with a state of its own. New ones are `open`, problems
  and questions alike. `open` alone is a doubt nobody can explain yet.
- **State**: only the user's decision changes it. `accepted`: right, but not fixed in the tree
  yet; delete it once it is. `answered`: the tree is right, `because` their reason. `dismissed`:
  noise, kept so that nobody raises it again. An anecdote is a weak answer to Causality
  Existence: it shows that something can happen, not that it does. Say so, and let the user
  decide whether it stays `open`.
- **`reviewed`**: set it on a box or an edge once the user has looked at it, never because you
  have. It holds the wording as it is now, after any change: for an edge its sentence, for a
  box its text and one `from` for each edge that ends in it. The order of causes does not matter.

Run `review` after writing. Something listed under "Needs another look" that you have just
marked as reviewed has a mistake in its wording. In a tree that reproduces a source, storing
reservations is fine, because it does not change what the tree says; ask before you write
them into the user's file.
