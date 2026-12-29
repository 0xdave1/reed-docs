---
title: Recording Review
description: Legend for the REED recording review screen.
---

# Recording Review

Recording Review plays back the take that was just captured and offers the two possible outcomes: record again or keep it.

<div class="screen-pair">
<figure class="phone-frame">
<img src="/img/screens/annotated/10-recording-review-annotated.png" alt="Annotated REED recording review" loading="lazy" />
<figcaption><img class="cap-logo" src="/img/reed-logo-design.svg" alt="" /> 10-recording-review · annotated</figcaption>
</figure><figure class="phone-frame">
<img src="/img/screens/10-recording-review.png" alt="Clean REED recording review" loading="lazy" />
<figcaption><img class="cap-logo" src="/img/reed-logo-design.svg" alt="" /> 10-recording-review · clean</figcaption>
</figure>
</div>

| # | Element | Description |
|---|---------|-------------|
| 1 | `Studio` back link | Returns to the Studio (arrow_back + label). |
| 2 | Title | *Review take*. |
| 3 | Total duration | *01:24* — full length of the take. |
| 4 | Play / pause | Full-size overlay on the preview (aria: *Play or pause recording*). |
| 5 | Current position | *00:28* — the playhead position in the preview. |
| 6 | Take name | *Q4 Product Keynote · Take 1*. |
| 7 | `Retake` | Discards the take and returns to recording (with the `replay` glyph) — *verify* whether it discards immediately. |
| 8 | `Save to Photos` | Primary action (with the `save_alt` glyph) — keeps the take in the device gallery. |

:::note Verification needed
Confirm where `Save to Photos` writes on each platform, whether `Retake` asks for confirmation, whether the take is auto-saved elsewhere, and what happens on `Studio` back-navigation with an unsaved take.
:::
