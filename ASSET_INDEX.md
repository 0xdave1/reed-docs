# REED documentation asset index

Every visual asset produced for the REED V1 documentation, where it lives, and where it is meant to be used.

All screen exports are rendered from the authoritative design source at
`C:\Users\user\Downloads\reedv1\design\*.html`, captured at **3× scale** in a 412 px phone frame, so
the exports are crisp PNGs at 1236 px wide with the original 412×915 layout proportions preserved.

## Clean screen exports — `static/img/screens/`

Untouched screens. No markers, no overlays, no text changes. **PNG.**

| File | Dimensions | Source design file | Intended use |
|------|------------|--------------------|--------------|
| `01-splash.png` | 1236×2745 | `1._Splash.html` | Getting started / first launch |
| `02-onboarding.png` | 1236×2745 | `2._Onboarding.html` | Getting started / first launch |
| `03-home-dashboard.png` | 1236×2745 | `3._Home_Dashboard.html` | `docs/user-guide/dashboard.md` |
| `04-scripts-library.png` | 1236×2745 | `4._Scripts_Library.html` | `docs/user-guide/scripts-library.md` |
| `05-script-editor.png` | 1236×2745 | `5._Script_Editor.html` | `docs/user-guide/script-editor.md` |
| `06-teleprompter-setup.png` | 1236×3420 | `6._Teleprompter_Setup.html` | `docs/user-guide/teleprompter-setup.md` |
| `07-reading-studio.png` | 1236×2745 | `7._Reading_Studio.html` | `docs/user-guide/reading-studio.md` |
| `08-android-floating-teleprompter.png` | 1236×2745 | `8._Android_Floating_Teleprompter.html` | `docs/user-guide/floating-teleprompter.md` |
| `09-camera-studio.png` | 1236×2745 | `9._iOS_Camera_Studio.html` | `docs/user-guide/camera-studio.md` |
| `10-recording-review.png` | 1236×2745 | `10._Recording_Review.html` | `docs/user-guide/recording-review.md` |
| `11-settings.png` | 1236×3624 | `11._Settings.html` | `docs/user-guide/settings.md` |

Screens 06 and 11 are taller than the rest because their designs scroll (1140 px and 1208 px tall at 1×).

## Annotated screen exports — `static/img/screens/annotated/`

Identical pixels plus numbered marker badges (34 px circles, forest green `#07543F` with cream
`#F7F5EE` border) and leader lines drawn only when the badge sits more than 22 px from its target.
**PNG.** Marker numbers map to the legend tables in `docs/screens/*.md`.

| File | Dimensions | Legend page |
|------|------------|-------------|
| `01-splash-annotated.png` | 1236×2745 | `docs/screens/splash.md` |
| `02-onboarding-annotated.png` | 1236×2745 | `docs/screens/onboarding.md` |
| `03-home-dashboard-annotated.png` | 1236×2745 | `docs/screens/home-dashboard.md` |
| `04-scripts-library-annotated.png` | 1236×2745 | `docs/screens/scripts-library.md` |
| `05-script-editor-annotated.png` | 1236×2745 | `docs/screens/script-editor.md` |
| `06-teleprompter-setup-annotated.png` | 1236×3420 | `docs/screens/teleprompter-setup.md` |
| `07-reading-studio-annotated.png` | 1236×2745 | `docs/screens/reading-studio.md` |
| `08-android-floating-teleprompter-annotated.png` | 1236×2745 | `docs/screens/floating-teleprompter.md` |
| `09-camera-studio-annotated.png` | 1236×2745 | `docs/screens/camera-studio.md` |
| `10-recording-review-annotated.png` | 1236×2745 | `docs/screens/recording-review.md` |
| `11-settings-annotated.png` | 1236×3624 | `docs/screens/settings.md` |

Clean and annotated exports are kept in separate directories on purpose: pages that just need to show
the UI reference the clean file, pages that teach a flow reference the annotated one.

## Brand assets — `static/img/`

| File | Format | Notes |
|------|--------|-------|
| `reed-logo-design.svg` | SVG | **The REED logo as it appears in the design screenshots** (three stacked bars + amber dot on the forest-green tile), extracted verbatim from `1._Splash.html`. Used for the navbar logo, the screen-reference page header, and the caption chip under every phone-framed screenshot. |
| `reed-mark.svg` | SVG | The pre-existing repo logo. Left untouched and no longer referenced after switching to the design logo. |
| `favicon.svg` | SVG | Existing site favicon. |

No logo was redrawn; `reed-logo-design.svg` is a faithful vector copy of the mark shown in the design source.

## Presentation — phone frames (CSS, not baked into images)

Screenshots are displayed inside a phone bezel drawn with CSS (`figure.phone-frame` in
`src/css/custom.css`): dark bezel, notch, rounded screen corners, home-indicator bar, and a caption
chip carrying the design logo plus the asset name. Frames sit side by side in `.screen-pair`
containers, capped at **340 px wide** so the exports no longer render at full column width.

The bezel is styling only — the exported PNGs themselves remain unmodified clean/annotated captures,
and the frame lives in the site's stylesheet where it can be changed without re-exporting anything.

## Authored pages (Markdown, not images)

Explanatory text is kept as accessible Markdown rather than flattened into images:

- `docs/screens/index.md` + one legend page per screen (`docs/screens/*.md`) — 11 pages, each with
  an annotated export, a numbered legend table, and a clean-export link.
- `docs/walkthroughs/` — 7 walkthroughs:
  - `create-and-manage-script.md`
  - `import-script.md`
  - `configure-teleprompter.md`
  - `auto-and-manual-scrolling.md`
  - `floating-teleprompter.md`
  - `record-video.md`
  - `review-recording.md`
- `ASSET_INDEX.md` — this file.

## Provenance and caveats

1. **Dead hotlinks replaced.** The design HTML references two Google-hosted photos that now return
   403 Forbidden. Working copies of the design files were patched to use local copies from the React
   prototype (`android_camera_scene.jpg`, `creator_studio_portrait.jpg`) — the same file names the
   design's own `data-stitch-original-src` attributes point at. The original design files were not
   modified. Screens 08, 09, and 10 contain these photos.
2. **Camera Studio naming.** The design file is `9._iOS_Camera_Studio.html` and the in-screen flow is
   described as iOS, while the documentation task calls the screen **Camera Studio**. Filenames use
   `09-camera-studio`; the discrepancy is flagged in `docs/screens/camera-studio.md`.
3. **No invented UI.** Every labelled element in the exports is exactly as designed. Controls whose
   behaviour could not be confirmed from the design (overflow menus, sort order, confirmations) are
   marked *verify* in the docs rather than guessed.
4. **Format choices.** Screenshots are PNG (annotated and clean) because they are photographic UI
   captures; vector diagrams/icons would be exported as SVG if the design source contained any — the
   current design set contains none beyond `reed-mark.svg`.
