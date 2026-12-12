# TalkToUs movie — Implementation Plan v0.1

| Document control | Value |
| --- | --- |
| Version | 0.1 |
| Date | 12 December 2026, Africa/Johannesburg |
| Status | Proposed implementation plan for owner review |
| Governing creative script | [Movie Script v0.3](talk-to-us-movie-script-v0.3.md), preserved unchanged |
| Visual authority | [Primary futuristic lounge image](iREPS%20TalkToUs_%20Futuristic%20Lounge%20Connection.png) |
| Related requirements | [Form Rules v0.7](talk-to-us-form/talk-to-us-form-rules-v0.7.md) |
| Accepted adjacent design | [Private management UI v0.2 approval](talk-to-us-management-ui/talk-to-us-management-ui-approval-v0.2.md) |
| Inspected repository baseline | ireps-website GitHub main 60986ff9ee8a5bcc5f0bcf9a11e7d05c4dcf4a59 |

## 1. Intended result and authority

Create a dedicated public TalkToUs reception page: a realistic iREPS lounge, an opening conversation played once, and a slow continuous room orbit. Readable website controls let the visitor open the common enquiry form, choose the shared voice feature or follow official social links at any point.

The owner requested this plan using script v0.3 as its guide. Its scene order and primary-image corrections remain the working basis. Exact dialogue, casting, final timings, camera mode and production assets still require their appropriate review; using the script for planning does not change its recorded draft status.

This plan adds TalkToUs within the public website journey and preserves the existing logo entrance, Revenue Protection v6 film, temporary hero and operational-app link. The approved private management UI remains a separate app.ireps.co.za feature.

This deliverable is the plan and documentation links. It starts no rendering, paid generation, recording, application/backend implementation, analytics activation or deployment.

## 2. Recommended construction

**Proposed production route:** establish one consistent, editable 3D room and camera rig, then render an opening film and a separate seamless lounge loop. Deliver those movies to an ordinary responsive web page with independent HTML controls. This keeps room geometry, seating, character continuity and wall-logo timing under production control.

Blender is one candidate authoring package: its documented [camera-path constraints](https://docs.blender.org/manual/en/5.0/animation/constraints/relationship/follow_path.html) and [movie textures](https://docs.blender.org/manual/en/5.0/render/shader_nodes/textures/image.html) illustrate the required capabilities. The actual package, character-production method and tool/vendor budget are decisions at the first milestone, rather than assumptions that a tool or asset is already available.

A small continuity proof must establish that the selected character method can deliver convincing entrance, greeting, walking, sitting and seated motion. AI-assisted material may be considered within that reviewed pipeline; a reference picture alone does not establish unseen room geometry or consistent characters around an entire orbit.

```mermaid
flowchart LR
  A["Script, casting and timing review"] --> B["Room and camera blockout"]
  B --> C["Opening film"]
  B --> D["Seamless lounge orbit"]
  C --> E["Responsive TalkToUs page"]
  D --> E
  F["Shared form and recorder work"] --> E
  G["Approved analytics configuration"] --> E
  E --> H["End-to-end review and authorised release"]
```

### Automatic orbit and optional mouse control

| Route | What it delivers | Planning position |
| --- | --- | --- |
| Rendered opening plus orbit | The camera follows a designed route around the room; the user operates sharp website controls. | Recommended initial route, subject to owner review. |
| 360-degree panoramic video | A suitable panoramic render can add viewer-controlled looking while the authored camera journey continues. Requires different media/viewer production and validation. | Evaluate before final production if genuine look-around control is required. |
| Real-time browser 3D | Interactive viewpoints require a scene, runtime, character animation and device-performance design. | Separate scope decision with its own proof and fallback plan. |

A flat MP4 does not create new viewpoints when the mouse moves. Cosmetic parallax must not be presented as a fully controllable room. Script v0.3 leaves mouse-controlled viewing optional; settle that choice before commissioning the final masters.

## 3. Script-to-production shot plan

Timings below retain the script's approximately 40-second opening as a working edit. Record a natural read-through first and adjust staging/timing with the owner; do not rush the dialogue to meet provisional timecodes.

| Script scene | Draft timing | Production action and required continuity |
| --- | --- | --- |
| 01 — Door opens | 00:00–00:05 | First moving action is the door opening and visitor entering. Host begins seated in the reference host armchair. Space-logo wall is active. No preceding title sequence. |
| 02 — Welcome | 00:05–00:10 | Host rises, walks to the visitor and greets them. Both remain standing; maintain identity, clothing, room geography and natural contact/gestures. |
| 03 — City alive | 00:10–00:15 | Visitor notices the view; camera reveals the active city while the visitor's city-view line is heard. Neither person sits yet. |
| 04 — iREPS story | 00:15–00:30 | Hold the functioning city while the host delivers the script's service-delivery/revenue story. Return towards the characters near the end. |
| 05 — Please, have a seat | 00:30–00:36 | Host invites the visitor to the separate visitor seat; host returns to the host armchair. They face one another across the miniature-city table. |
| 06 — Talk to us | 00:36–00:40 | Host asks how iREPS can help; settle into the first orbit composition. Website invitations receive restrained emphasis but have been available throughout. |

Use the dialogue in script v0.3 section 5 for the recording session. Produce no extra advertising narration. The film visitor is a prerecorded/rendered character; the web visitor is not required to supply an avatar, camera feed or photograph.

## 4. Room, characters and continuous loop

### Room design

Match the primary image's separate upholstered seating, table relationship, city glazing, warm timber, architectural lighting, blue-green accents and restrained holographic municipality. The source picture remains the visual reference, not a finished film plate containing usable web controls.

Design the unseen walls and doorway as extensions of that room, showing the owner a top view and four viewing directions before animation. The illustrative room-layout.png does not determine furniture placement, a social wall or the production camera path.

The camera route must complete 360 degrees around the central table with clearance from chairs, people, plants, walls and the doorway. Validate every direction. Keep Facebook, Instagram and LinkedIn as bottom-left website links below Connect with iREPS.

### Loop proposal and proof

- Start with a **60-second orbit proposal**, within the script's 40–60-second review range: approximately six degrees of travel per second. Use a low-resolution blockout to settle comfort, framing and pace.
- Propose a **24 fps master** to match the existing official logo source. The verified logo is 20 seconds / 480 frames; a 60-second orbit is 1,440 frames and three complete logo cycles.
- Carry the logo's phase forward from the actual end of the opening into the loop. Preserve its aspect ratio and original artwork; do not stretch, redraw or regenerate it. The derived hero-logo loop is not an automatic replacement.
- The wall display must be visible as part of the room whenever the camera faces it, playing throughout normal motion-enabled playback. User-requested pause/static mode also stops its rendered motion.
- The camera, lighting, characters' idle poses, table hologram, city activity, reflections and logo phase must all return coherently at the wrap. Do not include arrival, greeting, dialogue or sitting down in the repeat.
- Render a continuous source segment across the planned handoff, then derive compatible opening/loop exports. Avoid a duplicated endpoint frame that causes a hitch.
- Check at least three consecutive loop wraps in the target browser, plus the opening-to-loop join, before final-quality rendering.

If a different master frame rate is chosen, preserve the logo's real-time 20-second duration explicitly. Blender's [movie-texture timing guidance](https://docs.blender.org/manual/en/5.0/render/shader_nodes/textures/image.html) explains why a scene/source rate mismatch needs deliberate handling.

## 5. Existing assets and gaps

Inventory was checked in the clean main-based worktree using file hashes and ffprobe. The primary checkout has unrelated work on an older design branch; it is not the source for current main's application architecture.

| Asset | Verified state | Intended use |
| --- | --- | --- |
| Primary lounge PNG | 1,672 × 941; SHA-256 1F6280B5A8468A249FE2DA4FDA47B72138028CD9DEBD2FCA407E84D9B41E28D8 | Visual authority and storyboard reference. |
| room-layout.png | 707 × 645; SHA-256 DEE1FE021702A679B9A9A6FAE6956CEF29B27B9860DEFD3200C37A61AF405CFB | Concept illustration only. |
| public/videos/06_complete_animation_space_travel_v2.mp4 | Committed main asset; H.264, 1,534 × 1,278, 24 fps, 20.000 s, 12,661,088 bytes; no audio stream | Existing official space-logo source for the proposed wall treatment; show an in-room proof. |
| public/videos/ireps-hero-logo-loop.mp4 | Committed derivative; 540 × 628, 24 fps, 20.916667 s | Existing hero asset; retain its existing role. |
| public/videos/ireps-revenue-protection-v6.mp4 | Existing 139.666667 s, 1,920 × 1,080, 24 fps H.264/AAC marketing film | Preserve the current website film and entry flow. |
| Public form design v0.2 / rules v0.7 | Existing local design and requirements | Shared enquiry/voice integration dependency. |
| Private management UI v0.2 | Owner-approved design; fictional-data prototype | Future protected reporting/register handoff, not a live enquiry backend. |

Official space-logo source SHA-256: **D3F6960CB8A8D7D6924EEF90A4E2AEF3AE8FE4F27CB081F99D9063689B5A0318**.

No TalkToUs movie, editable room/character scene, production dialogue/music files or caption tracks were found in the inspected TalkToUs media locations. The synthetic audio embedded in the private UI mockup is a demonstration asset, not a film performance.

Acquire or produce: editable room/camera source, approved characters/wardrobe and movement, city/table animation, recorded dialogue, licensed music/effects, captions/transcript, posters and responsive encodes. Record rights/provenance for models, textures, likenesses, voices, music and sound effects.

## 6. Milestones, dependencies and review outputs

These are proposed work packages, not instructions to start all of them now. The owner reviews the concrete output of each design stage before its dependent production work.

| Milestone | Work and deliverable | Depends on / exit condition |
| --- | --- | --- |
| P0 — Lock the production brief | Review this plan, exact dialogue, character method, camera mode, source logo and production roles/tools. Locate the active film-governance source; agree the first proof's scope/cost. | Owner accepts the working direction; unresolved items are recorded. |
| P1 — Storyboard and audio timing | Six-scene storyboard, four room directions, top-view blocking/camera route, overlay/caption safe areas, scratch read-through and timed animatic. | P0; scene order/separate seating/city emphasis confirmed before detailed animation. |
| P2 — Motion and delivery proof | Low-resolution entrance/greeting/walk/sit samples, one full orbit, official logo on the wall, draft portrait framing and browser handoff test using proxy media. | P1; convincing continuity, camera clearance, three clean wraps and usable mobile framing. |
| P3 — Final media production | Final dialogue/casting, characters, room/city/table detail, final-quality opening/loop renders, sound mix, captions, posters and web encodes. | P2 accepted; rights and production cost ceiling agreed. |
| P4 — Public page integration | Agree route/return behaviour and playback/audio interactions; implement the responsive shell and persistent real website controls using approved proxy/final media. | P1/P2 and owner agreement on the web design; can progress alongside final rendering after those choices are settled. |
| P5 — Shared service handoffs | Connect the common form/shared recorder and consent-aware measurement adapter to their separately designed services. Verify the protected register and all three new-enquiry notification channels for a complete release. | Relevant v0.7 decisions resolved; canonical rules first, schemas second, then agreed code/tests. |
| P6 — Acceptance and release preparation | Complete the media, accessibility, navigation, analytics and enquiry tests below; present the exact version and evidence to the owner. | P3–P5; no false success or unresolved release-blocking failure. |
| P7 — Authorised publication | Reconcile/push GitHub main, verify the named marketing review/Hosting target and follow the applicable release/publication approvals, readback and records. | Confirmed target and owner/workspace authority; no feature-branch deployment. |

The first concrete creative deliverable after plan review is **P1: a six-scene storyboard and full-room camera blockout**. Final-quality renders should follow the P2 proof, rather than precede it.

Dates, labour allocation, render capacity and expenditure are estimated after the initial production route is validated. This plan commits no generation credits, stock purchases or external production bookings.

## 7. Media delivery package

| Deliverable | Production requirement |
| --- | --- |
| Editable production source | Room, characters, camera animation, screen-texture setup, lights, city/table effects and reproducible render settings, with source/licence records. |
| Opening master | Scene 01 through Scene 06; no baked web heading, forms, social buttons or audio controls. Dialogue/effects mix and clean stems retained. |
| Orbit master | One complete repeatable seated-room orbit; no spoken dialogue or arrival sequence. |
| Responsive web encodes | Proposed landscape 16:9 and portrait 9:16 compositions from the same approved scene/timeline. Select actual web resolutions/bitrates after P2 quality and transfer tests. MP4/H.264 is an initial compatibility candidate, to be verified on the device matrix. |
| Posters / static alternative | Clean composition from the door-opening starting situation, with host initially seated and visitor not already seated. Avoid a black loading frame or a story-spoiling seated-arrival poster. |
| Music and effects | Properly licensed soft instrumental bed; a separate music loop with a clean audio seam. Do not reuse the existing Revenue Protection film's mixed narration as this film's dialogue. |
| Captions / transcript | Accurate speaker-labelled English WebVTT and a readable transcript covering dialogue and meaningful scene/sound information. |
| Versioned cue / delivery sheet | Approved paths, SHA-256 hashes, actual durations/frame rate, crop/safe areas, opening-to-loop boundary and final milestone timestamps. This is media metadata, not a Firestore schema. |

The camera framing must protect both people, the greeting and the city reveal in portrait. Do not rely on an unchecked centre crop of the landscape picture. Reserve caption and fixed-control safe areas before rendering.

Measure encoded transfer size, startup, buffering and repeated loops on the agreed device/network fixtures. Agree numerical quality/transfer budgets at P2 before final export; none is being represented as already approved. Prepare web-optimised delivery, poster-first rendering and deferred loop loading without preventing the next clip from being ready for the join.

Use generic/approved demonstration city and hologram content. Keep municipal/customer records and operational account information outside the public film. Final delivery locations and cache/versioning must preserve a matching opening, loop, captions and cue sheet; do not mix revisions.

## 8. Playback, audio and interruption design

The following table proposes behaviour for review before application state-machine changes. It does not allocate new enquiry states or final control wording.

| Situation | Proposed behaviour |
| --- | --- |
| Public page entry | Render poster, captions/transcript access and all contact controls immediately. Start the opening at the door when motion/playback is permitted. Do not wait for the whole media download to make contact usable. |
| Quiet or blocked playback | Respect explicit sound preferences; otherwise start quietly with captions. Handle denied playback and provide a user-initiated start option while retaining the usable static page. |
| Opening completes | Start the preloaded orbit at the matched pose/camera/logo phase. Retain the previous visible frame until the next stream can display its frame; prove the actual browser handoff with proxy media. |
| Lounge repeats | Loop only the orbit. Music may use its independent clean loop; there is no repeated greeting, story or invitation dialogue. |
| User pauses motion | Hold the room frame and pause room-related audio in the initial proposal. Resume deliberately; reflect actual playback rather than assuming a play request succeeded. |
| Common form opens | Proposed default: pause/dim the scene, retain its position and sound preference, move keyboard focus into the stable panel. Both invitations use that same panel/draft. |
| Form closes | Restore its entry focus. Resume only if it was previously playing and current conditions permit it; do not replay the door/greeting or automatically enable sound. |
| Explicit voice recording | Suppress all page music/dialogue before microphone capture. Only the deliberate recording action asks for microphone permission. Attach to the shared enquiry draft; do not submit automatically. Recorder details remain separate. |
| Tab hidden / page left | Suspend hidden media as appropriate; leaving the page stops its video/audio and releases listeners. Return/history behaviour is agreed and tested with navigation design. |
| Reduced-motion / media failure | Provide a stable poster and textual story with contact controls; motion can be explicitly requested. Still/failure modes do not fabricate playback milestones. |

Audible autoplay cannot be guaranteed: [MDN's autoplay guide](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay) describes the browser restrictions. Playback UI must follow the actual result of the [media play request](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/play), including rejection, rather than claiming a film is playing because a button was pressed.

Music stays below intelligible speech. Keep one owner for the room audio so opening, orbit and navigation cannot start competing tracks. An independent invitation-replay control, if the owner retains it from the concept image, needs an explicit interaction decision; unmuting must not silently restart the arrival.

The accessibility design must include synchronized [prerecorded captions](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html), an effective [motion pause mechanism](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide) and accessible [audio control](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html). These references inform the design; this plan is not a claim of tested WCAG conformance.

## 9. Website and shared-service integration

### Public page

The clean main currently uses React/Vite, a small path dispatcher in src/WebsiteRoutes.jsx and the existing entrance/film/hero controllers. /hero-design is the current standalone route; no TalkToUs route was found. Assess the [main route source](https://github.com/fikilek/ireps-website/blob/60986ff9ee8a5bcc5f0bcf9a11e7d05c4dcf4a59/src/WebsiteRoutes.jsx) and [main application](https://github.com/fikilek/ireps-website/blob/60986ff9ee8a5bcc5f0bcf9a11e7d05c4dcf4a59/src/App.jsx), rather than the primary checkout's unrelated dirty legacy files.

Propose /talk-to-us as the dedicated URL, with a clear temporary-hero entry. Review placement and return/Back behaviour before changing those controllers. Direct navigation, reload and history must reach the intended page without competing film audio or an unintended repeat of the global entrance. Do not introduce a routing dependency or reproduce the concept image's entire future-site navigation without that design work.

The public page has four responsibilities: responsive shell and navigation; media/caption/audio orchestration; stable accessible overlays; and narrow handoffs to the shared form/recorder and measurement systems.

### Website overlays

- Keep the heading, descriptive copy, Open Form, the floating glass invitation, voice action, social links and audio/motion controls as genuine HTML controls above the movie.
- The floating glass feature is **one button** labelled Leave Feedback or Request a Discussion. Its pictured dropdown, text area and submit arrow do not become a second form.
- The page voice label follows the later form baseline: **Send Voice Clip**. Script v0.3's Record Voice Note describes that same entry; **Record** belongs inside the future shared recording interaction. Preserve the script and existing voice_note_clicked event name.
- Keep controls in stable screen safe areas, readable while the camera moves. The floating invitation must not travel out of reach with the actor or wall.
- Preserve form state, focus and input accessibility using the shared form design. Verify official Facebook/Instagram/LinkedIn destinations before wiring live links; do not publish dummy destinations.

### Service handoff

The movie never owns form validation, private storage, notification delivery or staff authorisation. It opens the one shared enquiry flow. Required contact/reason/organisation fields, conditional Other, independently optional message/voice and the 60-second voice maximum remain governed by v0.7.

Accepted enquiries, private audio linkage, idempotency, new-enquiry-only email/WhatsApp/in-app notifications, authorised streams and protected reporting must be implemented and proved in their separate agreed work. The accepted private UI is a design baseline; its local simulation is not those services.

Film production and service design can progress in parallel once their own prerequisites are agreed. A complete public TalkToUs release requires working enquiry/voice handoffs and the agreed day-one channels; a visual preview remains clearly labelled and cannot claim that real correspondence was saved.

## 10. Measurement handoff

Final cue times come from the accepted edit, not the draft timecodes. Retain the existing vocabulary; no new analytics event contract or activation is approved here.

| Event / interaction | Owning component and meaning |
| --- | --- |
| talk_to_us_page_viewed | Page measurement adapter; independent of playback. |
| door_opened_sequence_played | Opening-player cue when the door moment is actually reached. |
| city_view_sequence_played | Opening-player cue for the accepted city reveal. |
| storyline_completed | Accepted opening completion cue; normal handoff into the orbit. |
| open_form_clicked | Overlay action; primary_button or floating_button is the non-personal source. |
| voice_note_clicked | Shared voice-entry interaction, not a submission. |
| social_link_clicked | Approved platform-link interaction. |
| contact_form_started / contact_form_closed | Shared form interactions from the established form vocabulary. |
| message_submitted | Confirmed accepted enquiry under the later v0.7 meaning, covering all permitted text/voice combinations. |
| voice_note_submitted | Confirmed attached-voice outcome, included within that accepted enquiry count. |
| message_submission_failed | Shared submission path, only according to its agreed confirmed-failure semantics. |

The script's written-versus-voice wording is reconciled through the later v0.7 business rules: one enquiry remains one enquiry, including text plus voice or neither. Movie playback cannot emit success on behalf of the backend.

Opening milestones must not repeat at orbit wraps, buffering recovery, panel close or tab foregrounding. Test seek/replay/development-remount handling; settle deduplication scope in the measurement contract before coding it. Loading a source or displaying a poster does not prove a milestone was played.

The door sequence is an engagement measurement, not a unique-person counter. GA4 supplies measured website users/sessions; Firestore supplies accepted-enquiry totals. Respect the approved consent/measurement configuration, exclude development/testing traffic and keep identifying correspondence, audio/file references and enquiry IDs out of public analytics.

The protected management UI can later display these measurements with their source, period, SAST boundaries, coverage and freshness. Its approval does not select the GA4 property, credentials, collection policy or ingestion architecture.

## 11. Acceptance evidence required before release

These are future tests, not results from this planning exercise.

| Check | Measurable acceptance evidence |
| --- | --- |
| Story order | All six beats occur in order; host rises to greet; city observation prompts the story; both sit afterward in separate seats. No pre-door title. |
| Room and identities | Four-direction review matches the approved room; doorway/camera have clearance; people, wardrobe, props, signs and miniature city remain consistent. |
| Brand wall | Exact approved logo source, undistorted, correctly timed in both opening and orbit; no new logo artwork or unintended sound. |
| Loop / join | Review at least three wraps and the initial handoff with no black flash, duplicated-frame hitch, visible camera/pose/lighting/logo jump or repeated spoken story. |
| Contact availability | Both form buttons work before the opening ends and open the same draft; closing/reopening preserves it. Every agreed text/voice combination remains usable. |
| Audio and recording | Sound preference and pause/mute work; dialogue is intelligible; no competing page audio during explicit recording; no microphone request from page/form load alone. |
| Fallbacks | Exercise denied playback, failed media request, delayed loop readiness, interrupted load and reduced motion. A readable poster/contact interface remains available with truthful playback feedback. |
| Responsive composition | Desktop, tablet, portrait phone and landscape phone retain key actions/faces and usable controls/captions. Orientation handling preserves the agreed timeline behaviour. |
| Keyboard / assistive use | Reach every control, operate and close the form, restore focus, read captions/transcript and pause motion/audio. Verify real device/browser behaviour. |
| Event correctness | No opening cue repeats through three lounge loops or panel interruptions; no success on click/failure; voice does not inflate enquiry totals; no private values appear in event payloads. |
| Complete service path | Valid enquiry and optional audio persist completely; accepted retry does not duplicate it; all three channel records exist; authorised staff receive streamed records; forbidden reads/audio access fail. Apply the separate v0.7 tests. |
| Existing-journey regression | Logo entrance, v6 film, Enter Website, temporary hero, film-return and ireps-app link keep their agreed behaviour. Direct TalkToUs navigation/reload/Back and page-exit audio cleanup pass. |

Agree the named browser/device/network fixtures at P2/P4; include actual Safari/iOS and Android validation where targeted. Do not certify those platforms solely from desktop viewport emulation.

## 12. Deployment and governance

The public marketing site and operational application have separate approved domain roles. Current website main identifies the Firebase Hosting project as **ireps-website**; the operational app's LIVE project is **ireps-5c3e9**, reached at app.ireps.co.za. The current [website roadmap](../IREPS_3D_WEBSITE_DEVELOPMENT_ROADMAP.md) and workspace release records govern that separation.

Before application work is released, confirm the exact hosted marketing development/review and publication targets. Reconcile the generic operational DEV flow with that named website target; do not infer permission to overwrite operational ireps2 Hosting with marketing assets or create new cloud environments.

Local previews support design/technical work and are not hosted DEV deployments. Website publication and any coupled backend release use confirmed GitHub main and their applicable owner authority. Follow release-record/readback requirements; keep TEST and LIVE promotion gates separate. No FREEZE number, deployment or DNS change is allocated by this plan.

If a future deployment/readback fails partially, halt, inspect actual target state and record the failure under the workspace workflow. Preserve the previous accepted media version and sealed records; act on owner direction for recovery.

The website roadmap references **MFP-R001 — iREPS Movie and Film Production Rules**. Searches of the available workspace Markdown and current rules tree found that reference but did not locate a standalone authoritative rule document. Locate/read the active source before film execution; its contents are not invented or certified by this plan. This documentation dependency does not prevent completing the present plan.

## 13. Decisions to settle at the appropriate milestone

These are local planning references, not new canonical rule IDs or product states.

| Ref | Decision | Needed by |
| --- | --- | --- |
| D01 | Automatic rendered orbit as initial scope, or genuinely mouse-controlled viewing with a different media/runtime approach. | P0, before final asset commissioning. |
| D02 | Exact script lines, host/visitor appearance, performance/casting method, voices, pronunciation and natural timing. | P1; final casting before P3. |
| D03 | Unseen room directions/doorway, camera clearance, orbit pace and portrait/overlay framing. | P1–P2. |
| D04 | Feature-wall proof using the identified official space-logo source, preserved aspect and continuous phase. | P1–P2. |
| D05 | Sound default/preference, final pause/resume behaviour and whether a separate invitation replay is wanted. | P1/P4. |
| D06 | Public route, hero-entry placement, return/history behaviour and actual control wording/placement. | P4 design review, before controller changes. |
| D07 | Authoring pipeline, production roles/assets/rights, exact delivery formats and quality/transfer budgets after the first proof. | P0/P2; spending approval before paid production. |
| D08 | Official social destinations and the separately open form/recorder/backend/role/notification/GA4/privacy contracts. | P4/P5 and complete-release acceptance. |
| D09 | Named hosted marketing review/publication targets and coordination with any operational backend work. | Before future deployment. |
| D10 | Locate the authoritative MFP-R001 production-governance source referenced by the roadmap. | Before film execution. |

## 14. Source traceability, versions and integrity

| Script v0.3 section | Plan coverage |
| --- | --- |
| 1–2 — Intention, reference and characters | Sections 1–5; primary-image precedence, realistic lounge and consistent two-character staging. |
| 3 — Opening scenes 01–06 | Section 3; P1 storyboard/read-through and P2 motion proof. |
| 4 — Continuous orbit | Section 4; one full camera route, repeating seated activity and phase-matched logo. |
| 5 — Recording script | Sections 3, 6–8; retain the script's dialogue as the recording basis, final wording/timing review. |
| 6 — Audio and interaction | Sections 7–9; independent controls, equivalent invitations, shared voice entry, captions and pause handling. |
| 7 — Monitoring | Section 10; existing vocabulary, later form-rule meanings and private-data boundaries. |
| 8–9 — Review/version history | Sections 1, 6, 12–14; proposed plan, independent approval gates and preserved historical scripts. |

Script v0.3 is unchanged. Its pre-existing primary-checkout SHA-256 is **E186D2683E115CBBE1B4E450744696A18A7262464D1E4551654245292AA39952**; the Git blob SHA-256 is **BE01295C03831D2051A53EA235CCB77F1C7FCB9D9A0E4D93F4B3E1CC4ECFD150**. Their text matches after CRLF/LF normalisation; preserve both original byte representations.

The form rules, approved private UI, source images, existing movies and historical reports remain unchanged. The README records this plan's first content revision and current version separately from script/form/UI version numbers. A plan revision gets a new versioned file; it does not overwrite the governing script or earlier plan.

This planning exercise inspected sources/assets, measured the existing video metadata, researched the cited browser/accessibility/authoring references and checked documentation integrity/links. It did not run the future film, browser or backend acceptance tests above.

**Review handoff:** settle the proposed production route and plan, then prepare P1's storyboard, room directions and timed camera blockout as the next separately authorised creative output.
