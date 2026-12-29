---
title: Use the floating teleprompter
description: Run the script as a draggable overlay on Android while another app is open.
---

# Use the floating teleprompter

The floating teleprompter keeps your script on screen while you use another app — most often the camera.

## 1. Start the overlay

On [Teleprompter Setup](../screens/teleprompter-setup.md), configure the script and speed as usual, then tap **Android Overlay** (marker 10).

<div class="screen-pair">
<figure class="phone-frame">
<img src="/img/screens/annotated/06-teleprompter-setup-annotated.png" alt="Teleprompter setup with Android Overlay marked" loading="lazy" />
<figcaption><img class="cap-logo" src="/img/reed-logo-design.svg" alt="" /> 06-teleprompter-setup · annotated</figcaption>
</figure>
</div>

## 2. Move it where you need it

The overlay appears over the current app:

<div class="screen-pair">
<figure class="phone-frame">
<img src="/img/screens/annotated/08-android-floating-teleprompter-annotated.png" alt="Floating teleprompter overlay with controls marked" loading="lazy" />
<figcaption><img class="cap-logo" src="/img/reed-logo-design.svg" alt="" /> 08-android-floating-teleprompter · annotated</figcaption>
</figure>
</div>

- **Drag handle** (marker 3): press and drag to reposition the overlay.
- **`Expanded` chip** (marker 2): shows the current size state; tap to collapse or expand.
- **Minimize** (marker 4, aria *Minimize overlay*) shrinks the overlay to a smaller form.
- **Close** (marker 5, aria *Close overlay*) dismisses it entirely.

## 3. Control playback

- **Pause** (marker 6) stops and resumes the script's scrolling without closing the overlay.
- **Opacity 80%** (marker 7) shows the current transparency — adjust it under *Background transparency* in [Settings](../screens/settings.md) or setup.

## 4. Work underneath

The overlay floats above the other app's own controls (marker 8 shows the camera footer — **PHOTO**, **VIDEO**, **PORTRAIT**, and camera switch — visible beneath it). Position the overlay so it does not cover the controls you need.

:::note Verification needed
Confirm the Android permission flow that enables the overlay, whether `Expanded` is a tap target or a status label, and exactly which settings can be changed while the overlay is open.
:::

## Next steps

- [Record a video](./record-video.md) with the overlay running.
