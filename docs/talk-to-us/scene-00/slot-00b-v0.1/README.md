# Scene 00-B — Visitor approaches — visual production references

**Package:** v0.1  
**Date:** 12 December 2026 (Africa/Johannesburg)  
**Status:** Proposed still references, prompt and settings for owner review. No Replicate generation is authorised or submitted.

## Owner-approved direction

The [owner approval](../scene-00-owner-approval-2026-12-12.md) fixes a roughly 12-second cycle: fade-in 00:00–00:02; approach 00:02–00:05; automatic double sliding doors and entry 00:05–00:10; fade-out 00:10–00:12. The camera remains fixed. The left glass leaf slides left and the right leaf slides right in 00-C. The earlier knock, handle action and swinging-door proposal are superseded in the active design. This package prepares **00-B only**; its doors stay closed.

The approved picture/placement remain the visual authority. The new branding composite, standing visitor and reference placements below are proposals awaiting review, not newly accepted production assets.

## 1. Clean entrance reference

![Clean entrance, without a visitor](assets/entrance-clean-official-v0.1.png)

[Full-resolution clean reference](assets/entrance-clean-official-v0.1.png), 1,672 × 941. It derives from the existing approved entrance image; the official cube artwork replaces the two concept building-style logos. The original source remains unchanged in [the preserved entrance asset](../assets/glass-entrance-reference.png).

Only two tightly bounded logo-removal patches are sampled from the native edited still; that edited image is never substituted wholesale for the room. The actual official artwork is then composited directly from [official-logo.png](../assets/official-logo.png), using screen blending. Plants, architecture, furniture, city, table, lighting and perspective outside the branding footprints retain the original pixels.

## 2. Proposed visitor character

![Original lounge visitor and proposed approach visitor](assets/visitor-continuity-board-v0.1.png)

The left crop comes directly from the authoritative lounge image. The right is a proposed full-body interpretation of that visitor's short curly dark hair, glasses, beige jacket and navy trousers, generated with the built-in image tool. The unseen shoes and standing proportions are proposals, not facts recovered from the seated picture. This review needs to establish continuity before the video test.

The selected [transparent visitor](assets/visitor-cutout-proposed-v0.1.png) is shared by both composition references. A targeted still edit corrected the forward foot to a planted walking position. Native originals and all still prompts are preserved in generated/ and [prompts-and-settings.json](prompts-and-settings.json). A derived alpha matte suppresses exterior haze; contact-shadow layers are separate. These stills do not demonstrate a finished walk cycle or final moving reflections.

## 3. Starting and intended ending compositions

![Proposed start and intended ending composition](assets/slot-00b-start-end-board-v0.1.png)

| Reference | What the owner is reviewing |
| --- | --- |
| [Starting composition](assets/slot-00b-start-proposed-v0.1.png) | The visitor is beginning to enter from the left edge in the foreground, directed towards the entrance. Both doors are closed. This edge-entry position deliberately allows the character to appear progressively. |
| [Intended ending composition](assets/slot-00b-end-proposed-v0.1.png) | The same visitor approaches the central join, remains outside and leaves the doors closed for 00-C. His hands stay clear of the handles. |
| [720p starting input](assets/slot-00b-start-720p.png) | Proposed first test image, 1,280 × 720. |
| [720p ending input](assets/slot-00b-end-720p.png) | Proposed last_image conditioning target, 1,280 × 720. |

Both native compositions use the identical clean entrance master, camera crop and lighting. The visitor naturally obscures a small part of the sign in the ending pose; the underlying sign remains unchanged. These are planning compositions created from one consistent cutout, not extracted frames from a video. The exact accepted continuity frame for 00-C can only come from the owner's accepted 00-B output.

## 4. Exact proposed Replicate prompt

> Fixed locked camera. Preserve the exact entrance composition in the starting image and the intended ending image: the same closed double sliding glass doors, metal frame, handles, illuminated Talk to Us sign, official iREPS logo, plants, reflections, evening lighting, furniture, city view and miniature-city table. The same male visitor with short curly dark hair, glasses, a light beige business jacket and navy trousers walks into the composition from the left foreground and approaches the centre of the entrance, moving away from the camera. Keep his identity, clothing and proportions consistent. Natural moderate walking with a planted foot on each step, relaxed arms and hands clear of the doors. He finishes a short distance OUTSIDE the closed doors, near the central join, facing into the lounge. Keep BOTH doors completely closed for this entire clip. No knocking, reaching for handles, manual opening, sliding or entering yet. No camera movement, pan, zoom, background motion, architectural transformation, extra people, text changes, added objects or lighting changes. End in a stable position suitable for the following automatic-opening shot. The ending reference is a composition target, not a request to jump or teleport.

## 5. Proposed settings, source duration and quoted cost

| Setting | Proposed value |
| --- | --- |
| Route / model | Existing Replicate browser workflow / wan-video/wan-2.2-i2v-fast |
| image | assets/slot-00b-start-720p.png |
| last_image | assets/slot-00b-end-720p.png — proposed conditioning addition, review required |
| Resolution | 720p; reference inputs 1,280 × 720 |
| num_frames / frames_per_second | 81 / 16 |
| Expected source duration | 5.0625 seconds, based on the seven recovered outputs; inspect actual metadata after a run |
| Intended edited slot | Approximately 3 seconds, within 00:02–00:05; choose a natural contiguous edit after review |
| go_fast / interpolate_output | true / false |
| sample_shift | 12 |
| lora_scale_transformer / lora_scale_transformer_2 | 1 / 1; no custom LoRA weight URLs |
| Seed | Leave blank for the first proposed test; record any returned seed; do not invent a recovered seed |
| Current quoted cost | US$0.11 for one base / 720p output, checked read-only on 12 December 2026 |
| Run authority | None. Owner review of images, prompt, settings and cost is required first. |

The current browser form exposes last_image. Using the intended ending image is recommended here because the visitor begins partly outside the starting composition; it supplies a clear view of the proposed identity and target position. **This field was not present in the seven recovered recipes and has not been proven for this shot.** It is a proposed addition for explicit review, not a claim of proven reproducibility or guaranteed matching. Exact model-version hash was not exposed by the recovered records.

The [provider pricing table](https://replicate.com/wan-video/wan-2.2-i2v-fast#pricing) lists base / 720p at US$0.11 per output. The [read-only observation](current-price-observation.txt) preserves that quote. Interpolated 720p is a different priced variant and is not proposed. Recheck immediately before any later authorised submission. No retries, second slot or credit purchase is included in this quote.

Do not speed up the visitor merely to force a three-second slot. Review natural speed, the fade-in-to-approach join and the approach-to-opening handoff from the actual source. Keep motion handles when choosing the edit. If the required action cannot fit naturally, present the issue to the owner before changing the approved timing or starting another test.

## 6. Preserving the exact environment in production

1. Freeze the approved clean background, original camera view and canvas dimensions. Retain checksums and work non-destructively.
2. Generate the natural visitor movement with Replicate from the reviewed inputs, rather than accepting a newly invented entrance.
3. Isolate the accepted moving visitor using reviewed frame masks/rotoscoping. Composite him over the fixed clean plate; restore architecture and signage from the plate wherever the actor does not occlude them. Do not adopt any generated camera, lighting, plant, logo or background drift.
4. Keep physically consistent foreground/background occlusion, contact, shadows and moving floor reflections. These need their own actual-clip check; the still references are not proof of finished effects.
5. For this slot both door leaves remain static and closed. Automatic sliding geometry belongs to 00-C after 00-B is reviewed and accepted. Its controlled movement may use Blender with separate leaves, correct masks and clearance; do not ask the present clip to open them.
6. Preserve the actual official logo artwork and exact illuminated sign. Natural actor occlusion is allowed; re-spelling, warping or repositioning the sign is not.

The fixed-camera approach makes clean-plate restoration practical. It does not make masking, foot contact or identity quality automatic. Reject/stop on visible defects and obtain owner direction; no automatic regeneration.

## 7. Verified installed tools

- Blender **5.3.0**, build **02f0899d78e3**: C:/Program Files/Blender Foundation/Blender 5.3/blender.exe.
- FFmpeg and ffprobe **9.0.1-full_build-www.gyan.dev**: installed WinGet package Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe, ffmpeg-9.0.1-full_build/bin/ffmpeg.exe and ffprobe.exe.
- Native still tool: image_gen.imagegen. No image-generation API integration or external paid still provider was added.

## 8. Verification, preservation and stop point

The [composition verification](composition-verification.json) tests 1,434,331 source pixels outside the two branding footprints: **zero changed**. Both reference compositions use that same master. The helper source in source/ reproduces the controlled compositing and boards using installed Node/FFmpeg. This proves the static plate preservation only; it does not prove future generated video stability.

[Package SHA-256 ledger](DIGESTS.sha256) covers the selected and original stills, prompts/settings, quote observation, composition evidence and reproducible source, excluding the ledger itself. It proves content integrity, not a digital signature.

This delivery creates no movie, fade video, door-opening clip, website implementation, hosting deployment, Firestore, Cloud Function, form, analytics, notification or management-UI change. Movie Script v0.3 and earlier plan/design versions remain unchanged. Stop here for review. A later explicit owner instruction must authorise one 00-B generation before Run is selected. Do not prepare or generate dependent 00-C footage first.

