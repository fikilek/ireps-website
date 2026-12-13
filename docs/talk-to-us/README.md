# iREPS Talk to Us documentation

## Movie script

- **Current script:** [Movie Script v0.8, upright lettering on the glass plane](talk-to-us-movie-script-v0.8.md).
- **Preserved previous versions:** [Movie Script v0.7](talk-to-us-movie-script-v0.7.md), [Movie Script v0.6](talk-to-us-movie-script-v0.6.md), [Movie Script v0.5](talk-to-us-movie-script-v0.5.md), [Movie Script v0.4](talk-to-us-movie-script-v0.4.md), [Movie Script v0.3](talk-to-us-movie-script-v0.3.md), [Movie Script v0.2](talk-to-us-movie-script-v0.2.md) and [Movie Script v0.1](talk-to-us-movie-script-v0.1.md), unchanged.

Version 0.8 aligns the upright title and introduction with the near edge and vanishing point of the glass invitation. The full mint stroke continues its left rim. [Approved picture](https://github.com/fikilek/ireps-rules/blob/7a09bb48f0df1eca41e140f94500e21dfdfda07b/ui-rules/references/talk-to-us-upright-glass-v0.10.png) · [Canonical overlay rules](https://github.com/fikilek/ireps-rules/blob/7a09bb48f0df1eca41e140f94500e21dfdfda07b/ui-rules/talk-to-us-lounge-overlay-v0.10.md)

Version 0.7 moves the complete glass invitation beneath the introduction and reverses its angle. The optional voice attachment is inside the form. The Revenue Protection play/pause, volume and full-sound controls sit at bottom right. [Canonical overlay rules](https://github.com/fikilek/ireps-rules/blob/cecfeb5af8e42b39814cd542bd3949719ba0ae44/ui-rules/talk-to-us-lounge-overlay-v0.9.md)

Version 0.3 incorporates the owner's visual-reference and interaction corrections. The host and visitor use separate seats matching the primary lounge image. The opening story and dialogue remain as in v0.2.

## Hosted Scene 06 review

One projected HTML div holds the full left overlay from **Talk to us** through LinkedIn. The heading, introduction, glass button and social row have equal vertical spacing. Their visible left edges share the approved line-to-form inset. The first lounge visit in a tab displays **Turn sound on** on the existing player. [Current overlay rules v0.14](https://github.com/fikilek/ireps-rules/blob/e8ece7cbf63e554a516955b2fd3c9ca98f1572e7/ui-rules/talk-to-us-lounge-overlay-v0.14.md)

Build the marketing preview with `npm run build -- --mode lounge-review`. In this build the hero door opens the 40-second film at `/talk-to-us`. Use `/talk-to-us#scene-06` to review the seated exchange from 00:36. The opening plays once. The later continuous orbit has its own production scene.

The single glass button opens the approved v0.2 form design and its current-visit draft. The optional voice attachment is inside that form. The form identifies simulated outcomes explicitly. The regular website build retains the interim contact page.

## Movie implementation plan

**Current:** [Movie Implementation Plan v0.3](talk-to-us-movie-implementation-plan-v0.3.md). The [owner's Scene 00 approval](scene-00/scene-00-owner-approval-2026-12-12.md) accepts the entrance picture/placement and a roughly 12-second fixed-camera cycle with **automatic double sliding glass doors**. Left panel slides left; right panel slides right. Active Scene 00 uses fade-in → approach → automatic opening/walk-in → fade-out, replacing the historical knock/manual-opening teaser.

The current delivery is exclusively the [Slot 00-B visual production-reference packet v0.1](scene-00/slot-00b-v0.1/README.md): clean entrance, proposed visitor, starting/intended ending compositions, exact prompt, proposed settings/source duration, current cost and preservation method. **Stop after presentation; no Replicate generation, website implementation or deployment is authorised.**

| Plan version | First content Git revision | Position |
| --- | --- | --- |
| [v0.3](talk-to-us-movie-implementation-plan-v0.3.md) | f1077a3f07a46549b58016bbf9f99a15add83110 | Current owner-approved creative direction; B references pending review and explicit one-test authority. |
| [v0.2](talk-to-us-movie-implementation-plan-v0.2.md) | 486c082669c759e8e6c320a20bdb8dde2b772803 | Preserved historical production plan / initial Scene 00 teaser, unchanged. |
| [v0.1](talk-to-us-movie-implementation-plan-v0.1.md) | dcdae37c944f646bdb99456d431f98928602977e | Preserved first proposal, unchanged. |

SHA-256: v0.3 **26B3421C25586FBC6D19963251E4E8E5031443A89ECC49AF2955E261B4B49CEF**; v0.2 **32292C35056F6467FEBB369B0AF71E44612313E53E933A0F5D40E8ABF99B6DA2**; v0.1 **575BB710724E09EE02DB0E9B5E4A782E603FB4D28780298F2863A3F0123A388F**. This later register commit records first-content revisions/hashes without circular self-references.

Replicate / wan-video/wan-2.2-i2v-fast remains primary, Blender supplies precise geometry/camera/compositing where needed, and FFmpeg supplies assembly. Higgsfield remains reserve; fal/local ComfyUI/Wan remain parked. Script v0.3 and its main scene order, exact dialogue, separate seating and official space-logo wall are unchanged. Scene 00 remains separate from the main opening and continuous 360-degree lounge orbit.

### Scene 00 — active design and review references

The [active entry design v0.2](scene-00/scene-00-entry-point-design-v0.2.md) records A fade-in 0–2 s, B approach 2–5 s, C sliding opening and entry 5–10 s, D fade-out 10–12 s. The [placement mockup v0.1](scene-00/entry-point-review-v0.1.html) is the accepted view/placement and stays byte-for-byte unchanged; its older knock storyboard and [design v0.1](scene-00/scene-00-entry-point-design-v0.1.md) remain historical. Mockup first content **486c082669c759e8e6c320a20bdb8dde2b772803**; HTML SHA-256 **17E82FA367180EF68BD94EEDFD2CAAEA4AC564D5A315A6BB49B61B02B179744A**.

The B packet's [clean plate](scene-00/slot-00b-v0.1/assets/entrance-clean-official-v0.1.png), [visitor continuity board](scene-00/slot-00b-v0.1/assets/visitor-continuity-board-v0.1.png), [start/end board](scene-00/slot-00b-v0.1/assets/slot-00b-start-end-board-v0.1.png), [exact prompts/settings](scene-00/slot-00b-v0.1/prompts-and-settings.json) and [preservation evidence](scene-00/slot-00b-v0.1/composition-verification.json) are ready for owner review. These new assets are proposals, not accepted video frames. Still preparation used the built-in image tool and controlled FFmpeg compositing; no Replicate job was submitted.

Packet first content: **f1077a3f07a46549b58016bbf9f99a15add83110**. Its 21 files have a [SHA-256 package ledger](scene-00/slot-00b-v0.1/DIGESTS.sha256), ledger SHA-256 **92E024423A7549B2A5F4584BF68B0BD5CC8FB4EF9DECC17AFD2ECB7CA7A77F2F**. This is content integrity, not digital-signature authentication.

The proposed test is 720p / 81 frames / 16 fps, approximately 5.0625 seconds raw for a reviewed three-second edit, quoted at US$0.11 per base / 720p output on 12 December 2026. The optional ending-image conditioning is clearly marked as new to the recovered recipe and unproven for this shot. Reference/prompt/settings/cost approval and explicit generation authority must precede one B test; no automatic retry or dependent C generation. Website work remains a later authorised exercise.

### Recovered proven workflow

All [seven original Replicate outputs and exact recipes](production-reference/replicate-recovery-v0.1/README.md) remain preserved with ffprobe metadata and verified SHA-256 ledger. They are 81 H.264 frames at 16 fps, 5.0625 seconds, no audio; six 1280 × 720 and one 1264 × 720. The existing browser route requires no new API integration. This recovery does not by itself establish dialogue/lip sync or full-orbit capability.

Plan, script, form and UI versions remain independent. All prior versioned assets remain unchanged. No backend, schema, notification, analytics, private UI or public form implementation is included.

## Visual references and agreed behaviour

- **Authoritative room appearance and furniture arrangement:** [iREPS TalkToUs — Futuristic Lounge Connection](iREPS%20TalkToUs_%20Futuristic%20Lounge%20Connection.png).
- **Illustration only:** [Room layout](room-layout.png). Its same-couch seating, wall positions and dashed camera route do not override the primary lounge image.
- **One glass form button:** The slanted glass face below the introduction opens the shared enquiry form, including its optional voice attachment.
- **Brand wall:** the existing official iREPS space-logo video plays continuously in the feature-wall logo position shown in the primary image.
- **Video and interface:** the automatic slow room orbit provides the cinematic background; sharp website overlays provide form, voice, social and audio interactions.

The exact website overlay is owner-approved. Individual movie takes remain subject to production review. Production timings and assets remain subject to review; this documentation update does not authorise movie production, application implementation or deployment.

## Form rules and public form design

The [form documentation register](talk-to-us-form/README.md) identifies the current versioned rules and preserved public form designs.

## Private management UI

The owner approved the [interactive management UI v0.2](talk-to-us-management-ui/talk-to-us-management-ui-mockup-v0.2.html) on 12 December 2026, confirming **“im happy with the UI”**. It covers the five agreed views with fictional data, following Form Rules v0.7 and existing Web standards. The [approval record](talk-to-us-management-ui/talk-to-us-management-ui-approval-v0.2.md) preserves the decision and exact artifact hash.

See the [UI version/review register](talk-to-us-management-ui/README.md), [design note](talk-to-us-management-ui/talk-to-us-management-ui-design-v0.2.md) and [verification report](talk-to-us-management-ui/talk-to-us-management-ui-verification-v0.2.md). The supplied v0.1 remains preserved. This is the approved UI design baseline. The remaining integration/recorder decisions and production prerequisites retain their previous status.
