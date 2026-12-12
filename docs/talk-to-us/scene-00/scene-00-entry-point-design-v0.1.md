# iREPS TalkToUs — Scene 00 entry-point design

**Version:** 0.1  
**Date:** 12 December 2026 (Africa/Johannesburg)  
**Status:** Working visual review; paid generation and production integration remain on hold.

## Owner direction

The owner asked to implement the entry point first after agreeing an architectural entrance integrated into the existing dark hero. The latest glass-door reference governs the entrance materials: glass, brushed metal and teal architectural lighting. The earlier timber door diagram illustrates the action only. It does not specify entrance materials. The main lounge's feature wall remains governed by unchanged Movie Script v0.3.

Use the actual official metallic cube logo supplied in the repository. The building-style signs in the concept images are not production logo assets. Replicate, using the established `wan-video/wan-2.2-i2v-fast` browser workflow, remains the primary generation route. No generation, credit consumption, purchase, new subscription, API integration or software installation is authorised by this review.

## Review artifact

Open [entry-point-review-v0.1.html](entry-point-review-v0.1.html). It is a standalone design artifact with local assets, requiring no account or backend. Its desktop placement uses the owner's screenshot of the current hero, with browser chrome clipped from view. Existing hero controls in that screenshot are reference pixels; they are not newly implemented controls.

| Item | Implemented review behaviour |
| --- | --- |
| Desktop placement | Top right, above the three carousel controls. Initial width 26% of hero; right inset 3.8%; top inset 3.5%; 16:10 composition. At 1,917 px hero width this is approximately 498 × 311 px. |
| Inspection | Entire entrance is one keyboard-accessible button named **Talk to Us**. It opens an enlarged composition for review, with Escape, close control and focus restoration. |
| Brand | Direct copies of `public/images/04_triangle_with_ireps.png` and `01_triangle_black.png`, composited as website layers over the supplied reference. No logo was generated or redrawn. |
| Motion | Subtle CSS teal glow only. Pause/resume and operating-system reduced-motion handling are present. No visitor or door animation is claimed. |
| Comparison | Entrance size slider and show/hide control. |
| Phone | A proposed stacked entrance above the carousel. The reference-based phone layout is a proposal, not a replacement of the live mobile hero. Small review viewports select this preview initially. |
| Scope | No production route, application code, backend, Firestore, analytics, notification, form or private management UI changes. |

The glass entrance and lounge images are supplied references, not an accepted first frame. The official-logo web layers illustrate brand placement. Final movie composites must match wall perspective, reflections, occlusion and lighting; these prototype layers are not finished tracked movie branding.

## Three production slots

| Slot | Edited target | Action and continuity |
| --- | --- | --- |
| 00-A — Approach | About 0–2 s | Closed glass door, stable frame and visible **Talk to Us** sign. The same male visitor approaches from a short distance and ends ready to knock. |
| 00-B — Knock | About 2–4 s | Start from the accepted A continuity frame. A gentle, anatomically credible knock; door stays closed. |
| 00-C — Door opens | About 4–7 s | Start from accepted B. Hand reaches handle, one believable door leaf opens, and the approved lounge is glimpsed. Visitor stays at the threshold; host remains seated. Scene 01 owns the full entrance. |

The prototype contains labelled blocking diagrams for these beats. They illustrate action, not final architecture, casting or generated footage. Do not reverse the visitor's motion to reset the loop. Propose a short transition between compatible architectural frames and review it before final assembly. Approximately seven seconds is an edited target, not a model generation setting.

## Character continuity

The authoritative lounge image provides the male visitor's identity: dark curly hair, glasses, beige jacket, navy trousers and professional appearance. Keep face, proportions, wardrobe and glasses consistent in Scene 00 and Scenes 01–07. The host remains the female iREPS representative in her separate reference armchair.

The seated reference establishes identity and lounge appearance. It is not a valid image-to-video starting frame for a standing approach. Prepare and review a closed-door, standing-visitor reference before any paid Slot 00-A test. Record how the doorway connects to the approved lounge; the supplied entrance image alone does not establish that geometry.

## Slot 00-A — prepared prompt

Use only with the reviewed starting plate. The wording below does not authorise a run:

> Locked cinematic camera, premium photorealistic corporate entrance. Preserve the exact architecture, closed glass doors, brushed-metal frame, fixed handles, teal edge lighting, reflections and evening city light in the starting image. The same male visitor, with dark curly hair, glasses, beige jacket and navy trousers, notices the Talk to Us entrance and takes one or two natural steps towards it. He stops comfortably beside the handle, ready to knock. His attention stays on the entrance. Keep his face, glasses, clothing, body proportions and hands consistent. The doors remain fully closed throughout this shot. No knock, no handle turn, no opening and no entering yet. No other people appear outside. Preserve the interior room and its separate empty visitor chair. No new objects, furniture changes, camera orbit, zoom, text animation, warped glass or changing logos. Smooth believable walking and a settled ending suitable for the next shot.

Final exact sign lettering and official logo must be protected using controlled compositing when the generated plate cannot preserve them. The prompt is not a substitute for an approved starting image or for inspecting the actual result.

## Proposed test settings and expenditure

Reuse the seven recovered successful inputs: `resolution=720p`, `num_frames=81`, `frames_per_second=16`, `go_fast=true`, `interpolate_output=false`, `sample_shift=12`, and both recorded `lora_scale_transformer` values of `1`. Use the accepted starting image as `image` and this shot's approved prompt as `prompt`. No seed or exact model-version hash was exposed in the recovered records; do not invent one or promise exact reproduction. Numeric LoRA scales alone do not establish a custom LoRA.

The recovered raw files contain 81 H.264 frames at 16 fps: **5.0625 seconds each, without audio**. Six are 1,280 × 720 and one is 1,264 × 720. Preserve real-time duration when conforming to any 24 fps master. Select a natural approach edit; do not accelerate walking merely to force a two-second target.

On 12 December 2026, the signed-in [model pricing table](https://replicate.com/wan-video/wan-2.2-i2v-fast#pricing) lists **US$0.11 per output video** for the **base / 720p** variant, matching the recovered non-interpolated configuration. The proposed first test is therefore **US$0.11** at the observed price. Three first attempts would total US$0.33 if each were separately authorised; retries cost extra and are not assumed. Reconfirm pricing immediately before a run. The historical dashboard also showed approximately US$0.11 for each successful generation and **US$9.23 credit remaining** after recovery. Neither the balance nor this estimate authorises spending. Do not batch the three shots. Purchases and auto-reload changes remain unauthorised.

## Production handoff

After visual placement review: settle the standing reference, opening mechanism and doorway-to-lounge relationship; present the reference, prompt, actual settings and current cost; obtain explicit authority for **one** 00-A test; show its actual output; record acceptance/correction; archive the original and exact continuity frame. Then prepare 00-B under the same process, followed by 00-C and the loop transition.

The eventual website control must navigate to `/talk-to-us` at any point in the silent entry loop, stop its playback and start Scene 01. Use a genuine link with accessible name **Talk to Us**, visible focus, poster/playback-failure fallback and reduced-motion behaviour. These are production requirements; the review button currently opens inspection rather than a fictitious movie route.

Read [Movie Implementation Plan v0.2](../talk-to-us-movie-implementation-plan-v0.2.md) for the eight-scene register and continuous 360-degree orbit approach. The main scene order, dialogue and separate seating remain exactly those in [Script v0.3](../talk-to-us-movie-script-v0.3.md).
