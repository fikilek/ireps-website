# iREPS TalkToUs — Scene 00 entry-point design

**Version:** 0.2  
**Date:** 12 December 2026 (Africa/Johannesburg)  
**Status:** Owner-approved creative direction; Slot 00-B production references pending review. No video-generation or deployment authority.

## Authority and preserved history

The [owner's approval](scene-00-owner-approval-2026-12-12.md) accepts the entrance placement and futuristic glass-door picture, fixes automatic **double sliding** doors, and instructs preparation of Slot 00-B only. It supersedes the older knocking/manual-opening/threshold-only teaser in [design v0.1](scene-00-entry-point-design-v0.1.md) and plan v0.2. The assistant's inward-swing suggestion is not active: the left panel slides left and the right panel slides right.

The original image, official cube logo, frame, blue-green lighting, plants, finishes, panoramic city, glamorous lounge, furniture, miniature-city table and camera perspective remain the visual authority. The accepted [placement mockup v0.1](entry-point-review-v0.1.html) is preserved unchanged; its old blocking storyboard is historical. Its acceptance covers the view/placement, not the superseded animation beats.

## Approved 12-second cycle

| Slot | Edited timeline | Required action |
| --- | --- | --- |
| 00-A — Fade in | 00:00–00:02 | Entrance initially invisible against the dark hero; gradually reveal the clean entrance. Both doors closed; visitor not visible. Use controlled compositing/FFmpeg, with no Replicate generation for the fade. |
| 00-B — Visitor approaches | 00:02–00:05 | Same male visitor enters the composition and walks towards the centre of the closed doors. Fixed camera, relaxed hands clear of handles. Replicate supplies natural human movement. |
| 00-C — Automatic opening and entry | 00:05–00:10 | Left panel slides left, right panel slides right. Clear the visitor's route before he crosses the threshold. He continues into the same lounge. Replicate movement plus Blender/compositing for precise doors/background as needed. |
| 00-D — Fade out | 00:10–00:12 | Fade only the entrance scene into the existing dark hero as the visitor walks inside. Reset hidden visitor/door positions. Begin the next fade-in. Use controlled compositing/FFmpeg. |

Approximately 12 seconds is the working edit. Adjust only where natural movement requires it, subject to owner review. The final entrance movie is silent, the whole area stays one clickable TalkToUs entrance including fades, and the central logo/headings/carousel remain unaffected. Scene 00 stays separate from the main Script v0.3 opening and subsequent continuous lounge orbit.

## Immediate deliverable and strict stop

The [Slot 00-B reference package v0.1](slot-00b-v0.1/README.md) presents the clean entrance, proposed visitor, starting composition, intended ending composition, exact video prompt, proposed settings/source duration/current quoted cost, and controlled preservation method. Still-generation preparation and static compositing do not authorise a Replicate prediction.

Review the reference images, prompt, settings and cost before explicitly authorising one test. Present its actual output, record acceptance/correction, then extract the accepted continuity frame before any dependent 00-C generation. Do not batch dependent slots or automatically retry a rejected generation.

After B and C acceptance, prepare the fades and final loop; test at least five consecutive repetitions for invisible reset, correct branding and natural blending. This is future work, not an instruction to start it now.

No complete animation, website implementation or deployment is authorised. Do not alter forms, management UI, analytics, Cloud Functions or Firestore. Preserve all earlier versioned documents and unchanged main Movie Script v0.3.
