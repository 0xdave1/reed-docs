---
title: Camera Studio
description: Legend for the REED camera studio.
---

# Camera Studio

Camera Studio records the performance while the teleprompter runs: script on top, camera controls below, recording state always visible.

<div class="screen-pair">
<figure class="phone-frame">
<img src="/img/screens/annotated/09-camera-studio-annotated.png" alt="Annotated REED camera studio" loading="lazy" />
<figcaption><img class="cap-logo" src="/img/reed-logo-design.svg" alt="" /> 09-camera-studio · annotated</figcaption>
</figure><figure class="phone-frame">
<img src="/img/screens/09-camera-studio.png" alt="Clean REED camera studio" loading="lazy" />
<figcaption><img class="cap-logo" src="/img/reed-logo-design.svg" alt="" /> 09-camera-studio · clean</figcaption>
</figure>
</div>

| # | Element | Description |
|---|---------|-------------|
| 1 | Close | The `close` control (aria: *Close Camera Studio*). |
| 2 | Timer | *00:42* — elapsed recording time. |
| 3 | Camera switch | The `cameraswitch` button (aria: *Switch front or rear camera*). |
| 4 | `Recording` chip | Current recording state. |
| 5 | Speed readout | *145 WPM* — the teleprompter's reading speed. |
| 6 | Pause scrolling | The `pause` button (aria: *Pause script scrolling*) — pauses the script without stopping the recording. |
| 7 | Stop & review | The large round shutter (aria: *Stop recording and review*) — ends the take and opens [Recording Review](./recording-review.md). |
| 8 | `Review` | Secondary action that opens the review screen for the take. |

:::note Verification needed
Naming note: the design file is labelled *iOS Camera Studio* and the reference describes an iOS flow, while the task documentation calls this screen **Camera Studio**. Confirm the shipping name before publishing. Also confirm available resolutions/frame rates, whether the countdown from setup runs before recording, and what `Review` does while a take is still recording.
:::
