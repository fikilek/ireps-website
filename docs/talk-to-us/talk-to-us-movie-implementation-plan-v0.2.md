# iREPS TalkToUs — Movie Implementation Plan

**Version:** 0.2  
**Date:** 12 December 2026 (Africa/Johannesburg)  
**Status:** Owner-selected production strategy; Scene 00 visual review implemented. Generation and production integration are not authorised.  
**Creative authority:** [Movie Script v0.3](talk-to-us-movie-script-v0.3.md) and the [primary lounge reference](iREPS%20TalkToUs_%20Futuristic%20Lounge%20Connection.png).

## 1. Owner decisions and scope

This version incorporates the owner's Replicate production decision, recovery of seven existing successful generations, and Scene 00 animated website entrance brief. The owner subsequently prioritised discussion/agreement of the entrance, selected glass/brushed-metal/teal rather than the illustrative timber door, required the actual official iREPS logo, and asked to implement the entry point first.

The first implementation is the [Scene 00 visual review](scene-00/entry-point-review-v0.1.html): placement, supplied entrance still, direct official-logo layers, three-beat blocking diagrams and character continuity reference. It is not generated walking footage, a production website integration or a working TalkToUs movie page. The [design and first-shot handoff](scene-00/scene-00-entry-point-design-v0.1.md) records the exact boundary and prepared 00-A prompt/settings.

| Tool / platform | Owner-directed role |
| --- | --- |
| Replicate | Primary AI video generation through the established browser workflow, model `wan-video/wan-2.2-i2v-fast`. Existing signed-in access, prior predictions and remaining credit were verified. A new API integration is not required. |
| Blender | Precise room geometry, controlled camera paths, branding, reflections, occlusion and compositing where required. Particularly necessary to prove a genuine continuous 360-degree room orbit. |
| FFmpeg | Loss-aware trimming/conforming, continuity-frame extraction, editing, audio/caption assembly and final exports. Preserve raw generations. |
| Higgsfield | Reserve alternative only, if a demonstrated production requirement arises. |
| fal / local ComfyUI / local Wan | Parked. Do not install, connect, subscribe or replace the proven route. |

No generation, credit consumption or purchases are authorised. Existing balance is not a budget approval. No new subscription, API integration or hardware purchase is planned. This update changes the production approach; it preserves v0.1 unchanged as historical evidence. It does not change Script v0.3, form rules/designs, the approved management UI, roles, schema or analytics architecture.

## 2. Creative continuity contract

The primary lounge image governs glamour, lighting, panoramic city glazing, central miniature-city table, architectural finishes and **separate** host and visitor seats opposite one another. `room-layout.png` is an illustration; it does not prescribe same-couch seating, social-wall placement or camera clearance.

Use the same professional female host and the same male visitor throughout all three movies. Establish approved standing, walking, greeting, sitting and seated reference positions before tests of those actions. A seated reference image does not supply a standing approach frame or unseen geometry.

The entrance uses the owner's latest supplied glass/brushed-metal/teal architectural reference. Its building-style logo artwork is superseded by the actual official cube identity. The no-timber entrance correction does not remove the main lounge timber feature wall specified in Script v0.3. Fit the entrance into this lounge consistently and review the relationship from both sides before producing the handoff.

The feature wall must play the existing official space-logo movie `public/videos/06_complete_animation_space_travel_v2.mp4`, preserving its artwork and proportions. Do not regenerate the logo. Headings, form invitations, recorder, social links and audio controls remain independent sharp website elements above the movie. Both form invitations open the same initially closed form; neither becomes an editable form baked into footage.

## 3. Eight scenes, three movie deliverables

| Movie | Scene | Edited timing / duration | Production approach and acceptance |
| --- | --- | --- | --- |
| A — website entry | 00 — Animated entrance | About 7 s, silent repeat | Three sequential Replicate slots: approach (~2 s), knock (~2 s), door opens (~3 s). Use accepted end frames as subsequent references. Controlled sign/logo composite; believable door mechanism; visitor ends at threshold. Review a smooth reset without reverse walking or black frames. |
| B — opening | 01 — Door opens | 00:00–00:05 | Start immediately with the same doorway opening and visitor entering. Host is already seated; visitor is not seated. Replicate controlled short entrance shot from the approved room/character plate; Blender correction/composite if stable geometry requires it. No preceding title. |
| B — opening | 02 — Welcome | 00:05–00:10 | Host rises and approaches the visitor; both remain standing. Break rise/walk/greeting into reviewed shots if one generation cannot maintain anatomy and identity. Use the exact greeting below; spoken performance/lip sync require their own proof. |
| B — opening | 03 — City alive | 00:10–00:15 | Visitor notices the panoramic view while still standing. Use a controlled reveal and city plate consistent with the lounge; visitor's exact line accompanies the view. Do not sit early. |
| B — opening | 04 — iREPS story | 00:15–00:30 | Hold the functioning city, then return towards the standing pair. Several continuity-controlled city/cutaway shots may cover the natural dialogue read. Do not stretch a five-second generation into fifteen seconds or add advertising narration. |
| B — opening | 05 — Please, have a seat | 00:30–00:36 | Host gestures; both move to their own reference seats across the table. Prove walk/turn/sit continuity with separate controlled shots if necessary. No shared couch. |
| B — opening | 06 — Talk to us | 00:36–00:40 | Both seated. Exact invitation below; settle into the first orbit composition. Contact controls have been available from entry; subtle emphasis is an overlay cue. |
| C — lounge loop | 07 — Living lounge | Proposed 60 s, continuous repeat | Genuine 360-degree camera orbit around the table and separate seating. Use a single controlled room/camera source in Blender, integrating Replicate plates/motion where technically suitable. Arrival, greeting, dialogue and sitting never repeat. |

Timings are indicative edit targets, not model minimum durations. Record a natural read first; extend timing for the unchanged dialogue if needed. Scene 00's website teaser and Scene 01's in-room arrival are separate deliverables, with consistent doorway and character identity rather than a mandatory frame-exact cut from the teaser's current arbitrary loop position.

### Exact dialogue retained from Script v0.3

1. **HOST:** Welcome to iREPS! It's good to meet you.
2. **VISITOR:** Wow! What a beautiful city view!
3. **HOST:** Yes. And we help keep that city alive. Through intelligent data management, we help municipalities close the gap between services delivered and revenue collected. We help protect revenue, minimise losses and support better service delivery.
4. **HOST:** Please, have a seat.
5. **HOST:** So, how can we help you today?

There is no further spoken dialogue during the orbit. The web visitor is not asked for a camera feed, photograph or avatar to participate.

## 4. Scene 00 — current entry-point work

Place the large entrance above the existing top-right carousel controls. Keep the central logo, loading heading, glimpse heading, ribbon, controls, operational app link, movie access and dark identity intact. The review proposes a 16:10 composition at 26% hero width, with an adjustable 20–31% comparison range. Phone stacking is a separate visible proposal.

Use a closed door and standing male visitor for 00-A; the supplied empty glass entrance plus seated lounge image are reference inputs, not an accepted production starting plate. The detailed [handoff](scene-00/scene-00-entry-point-design-v0.1.md) supplies the prepared prompt, inherited settings and acceptance sequence. Final door opening mechanism, tracked official logo/sign treatment, doorway geometry and loop reset still need visual proof.

Each slot proceeds independently: reference review → prompt/settings/current cost → explicit owner generation authority → **one test** → actual output review → acceptance/correction → archive original plus exact continuity frame → next slot. Never batch all three paid jobs. Maintain a per-test record of model, visible version information, source image checksum, prompt, every setting, prediction ID, actual cost, raw duration, output hash, accepted edit range and owner outcome.

## 5. Recovered Replicate workflow and outputs

All seven previous successful Web-source predictions were read from their signed-in Output JSON tabs. All seven raw MP4s are available locally and are archived with exact inputs/prompts, output URLs, metadata and SHA-256 checksums in [production-reference/replicate-recovery-v0.1](production-reference/replicate-recovery-v0.1/README.md). Reading records and downloading existing outputs did not generate media or consume credits.

| Prediction | Recovered action | Raw dimensions |
| --- | --- | --- |
| `an9yf0qhbnrmt0d2adq8ncemzc` | Restoration worker stands and closes kiosk door | 1,280 × 720 |
| `c57v5qn8hnrmw0d2acnvdc0pp0` | Rear worker completes restoration action | 1,280 × 720 |
| `fpfrtv1x49rmw0d2abx8wkw1h0` | Crouched restoration action and illuminated home | 1,280 × 720 |
| `26bqp5v9vxrmy0d2aa18vkq5bc` | Receipt handback | 1,280 × 720 |
| `vn92gpxze1rmw0d2a93azmd3m0` | Notice/cash-counter handover | 1,280 × 720 |
| `28sxqdp37hrmw0d2973b6mr67g` | Notice delivery and photograph | 1,264 × 720 |
| `bnrh52fetnrmr0d296wte7nmhw` | Letterbox delivery | 1,280 × 720 |

Common actual saved inputs: `frames_per_second=16`, `go_fast=true`, `interpolate_output=false`, `lora_scale_transformer=1`, `lora_scale_transformer_2=1`, `num_frames=81`, `resolution=720p`, `sample_shift=12`, plus the individual image URL and exact prompt. Every recovered raw file is H.264, 81 frames, **5.0625 s**, without an audio stream. No seed or exact immutable model-version hash was exposed (`version: hidden`); exact replay is not guaranteed. Numeric LoRA settings do not establish a custom trained asset.

These records prove the established browser production path, short image-to-video output and reusable settings. They do not by themselves prove dialogue/lip sync, the proposed lounge, a full camera orbit, character consistency across new shots or owner acceptance of every recovered take. Preserve source dimensions; explicitly crop/pad the narrower clip when needed. Conform 16 fps to a 24 fps timeline while preserving real-time duration; reinterpreting 16 fps as 24 fps would incorrectly speed up motion.

The historical dashboard showed seven approximate US$0.11 runs and US$9.23 remaining. On 12 December 2026 the signed-in [model pricing table](https://replicate.com/wan-video/wan-2.2-i2v-fast#pricing) also lists **US$0.11 per output video** for base / 720p, the proposed non-interpolated test. Reconfirm the configuration and price immediately before requesting one-test authorisation. Neither the price nor existing balance authorises spending. No new API token/integration or paid service is needed merely to recover this workflow.

## 6. Genuine continuous 360-degree orbit

Independent generated views cannot be assumed to share exact room geometry or back-facing character identity. A repeated five-second clip, crop, pan, zoom or boomerang does not deliver the required orbit. Blender supplies deterministic room geometry and camera control where that requirement demonstrates the need; Replicate remains primary for suitable generated footage and plates.

Prepare a reference-matched blockout with the separate seats, table, city glazing, logo wall and entrance. Extend the unseen surfaces consistently. Review a top view, four cardinal camera views and camera clearance before detailed animation. A Blender scene cannot be inferred in full from one image; character meshes/rigs, unseen appearance and city depth remain assets to prepare and prove.

Propose one 60-second orbit at 24 fps: 1,440 frames and approximately six degrees per second. Match the final opening composition to the first orbit frame. Camera position, target, focal length and velocity must wrap continuously; avoid a duplicated endpoint frame. Validate clearance against furniture, people, plants, door and walls through the entire path.

The official space-logo source is H.264, **1,534 × 1,278, 24 fps, 20 seconds / 480 frames**, without audio. SHA-256: `D3F6960CB8A8D7D6924EEF90A4E2AEF3AE8FE4F27CB081F99D9063689B5A0318`. Preserve aspect and logo phase from the opening. A 60-second loop allows three exact source cycles. Character idle motions, miniature city, exterior activity, reflections, lighting and music also require wrap-aware design. The wall display plays as part of the room whenever visible; it must not pop into a screen-fixed overlay.

Render a low-resolution continuous camera proof before final-quality footage. Review the opening-to-loop join and at least three consecutive orbit wraps. Reject new unseen geometry, character drift, a switched seating arrangement, obstructed viewpoints or a visible reset. If compositing moving people/AI plates into the camera move, demonstrate parallax, masks, occlusion and reflections at all angles before committing to that technique; flat cut-outs are not sufficient evidence.

## 7. Sound, website delivery and monitoring handoff

The recovered Wan files are silent. They do not prove a dialogue, lip-sync or music solution. Prepare owner-reviewed performances of the exact lines, properly licensed soft music, captions and a transcript. Prove any visible speaking shot before production; use the prescribed city view for the long story line rather than introducing extra narration. Additional paid voice/lip-sync services require a demonstrated need and separate authority.

Movie A is silent by default. Main movie sound follows browser autoplay rules and explicit audio controls. Suppress film sound during microphone recording. Pause/static mode must provide a comfortable, useful contact experience. Real-time mouse look is an optional later decision in Script v0.3; a flat MP4 does not provide new viewpoints. Do not introduce a browser 3D or panoramic viewer without a reviewed requirement.

Inspect landscape, tablet and portrait compositions before final export. Preserve important faces, city/story action, official logo and usable overlay clearance. Provide posters, playback-error and reduced-motion fallbacks; do not make contact controls dependent on completing a movie.

The eventual full-area entrance link stops Movie A and navigates to the dedicated proposed `/talk-to-us` route, starting Movie B followed by Movie C. Current clean-main routing has `/hero-design` and the existing landing/film/hero journey; the new route is not yet implemented. Preserve operational `https://app.ireps.co.za/` and the marketing project's domain allocation. No operational app deployment is implied by this design package.

Retain Script v0.3's analytics distinction: page/session metrics count visits; door playback is a movie milestone, not proof of a unique visitor. No identifying enquiry content, names, contact details or recordings enter analytics. Enquiries, role-restricted register, notifications and reporting remain separate work governed by current form rules v0.7 and the approved management UI v0.2. Do not invent backend/schema or staff lifecycle from the film plan.

## 8. Review sequence and preservation

1. Review the implemented Scene 00 placement/material/brand proposal.
2. Prepare and review its standing visitor/closed-door reference, including the doorway-to-lounge relationship.
3. Present 00-A prompt, actual settings and current cost; obtain one-test generation authority.
4. Generate/review/archive only that test, then proceed through B, C and the loop edit under the same process.
5. Prove the unchanged main opening actions and natural dialogue timing shot by shot.
6. Prove the continuous reference-matched 360-degree orbit and all loop phases.
7. Assemble approved masters, sound, captions and responsive exports; then design/implement the production route and relevant shared integrations under the workspace rules-first/schema-second workflow.

Publication follows the separate owner release authority and domain architecture. This package introduces no application state machine, data contract, schema, backend, notification, analytics collection or production route. Visual review delivery is not production movie acceptance.

Historical plan v0.1 remains byte-for-byte unchanged: SHA-256 `575BB710724E09EE02DB0E9B5E4A782E603FB4D28780298F2863A3F0123A388F`, first content revision `dcdae37c944f646bdb99456d431f98928602977e`. Preserve all prior scripts, form rules/designs and management UI artifacts. The documentation register records this version's first content Git revision and checksum in a subsequent register commit, avoiding a circular self-hash.
