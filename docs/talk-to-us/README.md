# iREPS Talk to Us documentation

## Movie script

- **Current draft:** [Movie Script v0.3](talk-to-us-movie-script-v0.3.md).
- **Preserved previous versions:** [Movie Script v0.2](talk-to-us-movie-script-v0.2.md) and [Movie Script v0.1](talk-to-us-movie-script-v0.1.md), unchanged.

Version 0.3 incorporates the owner's visual-reference and interaction corrections. The host and visitor use separate seats matching the primary lounge image. The opening story and dialogue remain as in v0.2.

## Movie implementation plan

The owner returned to movie planning after approving the private management UI. The current proposal is [Movie Implementation Plan v0.1](talk-to-us-movie-implementation-plan-v0.1.md), guided by script v0.3.

It proposes one editable room rendered into an approximately 40-second opening and a separate 60-second, 24 fps lounge orbit, with independent website controls. It covers storyboarding, room/camera and character proofs, the official wall-logo source, sound/captions, portrait framing, measurement and shared-service handoffs. Camera mode and the remaining production choices are presented for review.

| Plan version | First content Git revision | Position |
| --- | --- | --- |
| [v0.1](talk-to-us-movie-implementation-plan-v0.1.md) | dcdae37 | Current proposed implementation plan; owner review pending. |

Full content revision: **dcdae37c944f646bdb99456d431f98928602977e**. Plan SHA-256: **575BB710724E09EE02DB0E9B5E4A782E603FB4D28780298F2863A3F0123A388F**.

After plan review, the next proposed output is a six-scene storyboard and full-room camera blockout, followed by low-resolution motion, loop and browser-delivery proofs before final production. This plan does not start movie generation, application/backend changes or deployment. Plan, script, form and private UI versions remain independent; historical files stay preserved.

## Visual references and agreed behaviour

- **Authoritative room appearance and furniture arrangement:** [iREPS TalkToUs — Futuristic Lounge Connection](iREPS%20TalkToUs_%20Futuristic%20Lounge%20Connection.png).
- **Illustration only:** [Room layout](room-layout.png). Its same-couch seating, wall positions and dashed camera route do not override the primary lounge image.
- **Two buttons, one form:** Open Form and the floating glass invitation button both open the same Talk to Us form. The floating invitation is one clickable button, with no editable fields; the actual form opens only after either button is selected.
- **Brand wall:** the existing official iREPS space-logo video plays continuously in the feature-wall logo position shown in the primary image.
- **Video and interface:** the automatic slow room orbit provides the cinematic background; sharp website overlays provide form, voice, social and audio interactions.

The current script remains a draft for owner review. Production timings and assets remain subject to review; this documentation update does not authorise movie production, application implementation or deployment.

## Form rules and public form design

The [form documentation register](talk-to-us-form/README.md) identifies the current versioned rules and preserved public form designs.

## Private management UI

The owner approved the [interactive management UI v0.2](talk-to-us-management-ui/talk-to-us-management-ui-mockup-v0.2.html) on 12 December 2026, confirming **“im happy with the UI”**. It covers the five agreed views with fictional data, following Form Rules v0.7 and existing Web standards. The [approval record](talk-to-us-management-ui/talk-to-us-management-ui-approval-v0.2.md) preserves the decision and exact artifact hash.

See the [UI version/review register](talk-to-us-management-ui/README.md), [design note](talk-to-us-management-ui/talk-to-us-management-ui-design-v0.2.md) and [verification report](talk-to-us-management-ui/talk-to-us-management-ui-verification-v0.2.md). The supplied v0.1 remains preserved. This is the approved UI design baseline. The remaining integration/recorder decisions and production prerequisites retain their previous status.
