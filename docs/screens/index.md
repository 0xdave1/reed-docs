---
title: Screen reference
description: Annotated legends for all 11 REED V1 interface screens.
---

# Screen reference

<img class="doc-logo" src="/img/reed-logo-design.svg" alt="REED logo" />

This section documents the 11 REED V1 interface screens. Every screen has two exports:

- **Clean export** — the untouched screen, `static/img/screens/NN-name.png`.
- **Annotated export** — the same screen with numbered markers, `static/img/screens/annotated/NN-name-annotated.png`.

Each page shows the annotated export first, followed by a numbered legend table. The marker numbers are the only thing added to the annotated images; the underlying pixels, labels, and proportions are identical to the clean export.

## Screens

| # | Screen | Legend |
|---|--------|--------|
| 01 | Splash | [Splash](./splash.md) |
| 02 | Onboarding | [Onboarding](./onboarding.md) |
| 03 | Home Dashboard | [Home Dashboard](./home-dashboard.md) |
| 04 | Scripts Library | [Scripts Library](./scripts-library.md) |
| 05 | Script Editor | [Script Editor](./script-editor.md) |
| 06 | Teleprompter Setup | [Teleprompter Setup](./teleprompter-setup.md) |
| 07 | Reading Studio | [Reading Studio](./reading-studio.md) |
| 08 | Android Floating Teleprompter | [Android Floating Teleprompter](./floating-teleprompter.md) |
| 09 | Camera Studio | [Camera Studio](./camera-studio.md) |
| 10 | Recording Review | [Recording Review](./recording-review.md) |
| 11 | Settings | [Settings](./settings.md) |

## Conventions

- Marker badges are 34 px circles in REED forest green (`#07543F`) with a warm cream border (`#F7F5EE`).
- A leader line is drawn only when the badge sits more than 22 px away from the element it points at.
- All on-screen text in the exports is reproduced exactly as designed. Nothing was relabelled, added, or removed.
- Every legend row describes something that is genuinely present in the design. Controls whose exact behaviour could not be confirmed from the design reference are marked **verify** and called out again in the page notes.

:::note Verification needed
These screens come from the V1 design reference, not from a running build. Behaviour marked *verify* (menu contents, sorting, empty states, confirmations) must be checked against the current app before it is documented as fact.
:::
