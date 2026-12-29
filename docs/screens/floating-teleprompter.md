---
title: Android Floating Teleprompter
description: Legend for the REED Android floating teleprompter overlay.
---

# Android Floating Teleprompter

The floating teleprompter is a draggable overlay that keeps the script on screen while another app — typically the camera — is in use.

<div class="screen-pair">
<figure class="phone-frame">
<img src="/img/screens/annotated/08-android-floating-teleprompter-annotated.png" alt="Annotated REED Android floating teleprompter" loading="lazy" />
<figcaption><img class="cap-logo" src="/img/reed-logo-design.svg" alt="" /> 08-android-floating-teleprompter · annotated</figcaption>
</figure><figure class="phone-frame">
<img src="/img/screens/08-android-floating-teleprompter.png" alt="Clean REED Android floating teleprompter" loading="lazy" />
<figcaption><img class="cap-logo" src="/img/reed-logo-design.svg" alt="" /> 08-android-floating-teleprompter · clean</figcaption>
</figure>
</div>

| # | Element | Description |
|---|---------|-------------|
| 1 | Android badge | The `android` glyph marking this as the Android overlay variant. |
| 2 | `Expanded` chip | Shows the overlay's current size state; taps to collapse or expand (*verify* toggle behaviour). |
| 3 | Drag handle | The `drag_indicator` strip — press and drag to move the overlay. |
| 4 | Minimize | The `minimize` button (aria: *Minimize overlay*). |
| 5 | Close | The `close` control (aria: *Close overlay*) — dismisses the overlay. |
| 6 | `Pause` | Pauses or resumes script scrolling. |
| 7 | `Opacity 80%` | Current overlay opacity readout (changed in setup under *Background transparency*). |
| 8 | Underlying camera footer | The camera UI beneath the overlay: **PHOTO**, **VIDEO**, **PORTRAIT**, and the camera-switch control. This is the app the overlay floats over, not part of the overlay itself. |

:::note Verification needed
Confirm how the overlay is launched (system overlay permission?), whether `Expanded` is a button or a status label, and which settings — opacity, position, size — can be changed while it is open.
:::
