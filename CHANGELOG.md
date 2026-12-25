# Changelog

What changes for people who use the plugin. Versions up to 1.1.0 are
[tags on GitHub](https://github.com/Vithanco/mapping-skills/tags).

## Unreleased

- `clr-review` reports every problem it finds instead of the seven strongest, and lists separately the questions that only you can answer.
- `clr-review` goes through the tree twice, and leaves a tree that reproduces a source, such as a book, unchanged.
- `clr-review` keeps its reservations in the tree itself, each with your decision, and the next review starts from there. The `vgraph` skill has a new `review` command that prints them as a report.

## 1.2.0

- New `bbs` skill: interviews you about a business case, from its investment objectives down to what the project delivers, and draws the Benefit Breakdown Structure behind it.
- New `clr-review` skill: challenges the logic of a Current Reality Tree with Goldratt's eight Categories of Legitimate Reservation, and settles each reservation with you.
- The checks also report edges that could not be routed, nodes drawn on top of each other, and views that name something the diagram does not have (engine 1.4.1).
