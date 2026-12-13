# TalkToUs form documentation and rule versions

## Current rules

**Current rules [v0.8 — Lounge form entry](talk-to-us-form-rules-v0.8.md).**

The [current entry point](talk-to-us-form-rules.md) is byte-for-byte identical to v0.8. The owner confirmed one left-hand glass entry and the optional voice attachment inside the form. See the [overlay rules](https://github.com/fikilek/ireps-rules/blob/cecfeb5af8e42b39814cd542bd3949719ba0ae44/ui-rules/talk-to-us-lounge-overlay-v0.9.md).

## Rules version register

| Version | Source commit | Position |
| --- | --- | --- |
| [v0.8](talk-to-us-form-rules-v0.8.md) | `6e44684e847f47ad38bd3175225aef04706030a4` | Current. Single glass entry and in-form voice attachment. |
| [v0.7](talk-to-us-form-rules-v0.7.md) | `62162fb` | Historical: FORM RULES, CLOUD FUNCTION RULES and UI RULES; shared business contract, stable document-scoped IDs, acceptance criteria and traceability; owner review pending. |
| [v0.6](talk-to-us-form-rules-v0.6.md) | `dbfb8ef` | Historical completed business baseline: approved form requirements/submission combinations and public design/prototype v0.2; preserved unchanged. |
| [v0.5](talk-to-us-form-rules-v0.5.md) | `a5fda9d` | Historical: day-one notification channels and private statistics/activity/analytics UI. |
| [v0.4](talk-to-us-form-rules-v0.4.md) | `ee0af16` | Historical: owner-confirmed iREPS office address. |
| [v0.3](talk-to-us-form-rules-v0.3.md) | `04910d9` | Historical: office address corrected to company contact information. |
| [v0.2](talk-to-us-form-rules-v0.2.md) | `7c9f6cf` | Historical: visitor-address interpretation, subsequently corrected in v0.3. |
| [v0.1](talk-to-us-form-rules-v0.1.md) | `69bf33f` | Historical: first form-rules register. |

The Source commit column records the first revision containing that rules version. The v0.7 content revision is **62162fbce9478c33d4e16038d7b21c56f59e04c9**; the register is committed subsequently to avoid a self-referential commit hash. The completed v0.6 content revision is `dbfb8ef0a6bc4c326930aa258e51da81c7f47ce9`, with publication `9fa78bb26dd7d942b45bf888ac782fe9f88e1d1a`. Historical v0.1–v0.5 snapshots were recovered from their original Git blobs; all v0.1–v0.6 files remain unchanged.

## v0.7 rule register and review

| Component | Stable document-scoped IDs | Coverage |
| --- | --- | --- |
| FORM RULES | FORM-001–FORM-016 | Common entry, fields/reasons/Other, matching immediate validation, optional text/voice, drafts, safe send/receipt/retry, accessibility, office details, privacy and events. |
| CLOUD FUNCTION RULES | CF-001–CF-020 | Authoritative validation/abuse control, persistence/private audio, idempotency/recovery, durable day-one notifications, security/isolation and protected reporting. |
| UI RULES | UI-001–UI-012 | The five private views (UI-01–UI-05), existing Web patterns, authorised streams, SAST periods, truthful metrics/freshness, display conditions and privacy. |

All **48 rules** contain their basis, responsible component, requirement, expected behaviour, measurable acceptance criteria and dependencies. Shared business-contract anchors prevent client/backend drift. Rules section 10 maps all 12 v0.6 sections to v0.7 responsibilities and future acceptance checks; section 7 records canonical dependencies/conflicts and section 8 lists unresolved decisions. These document-scoped IDs do not replace existing global iREPS rule identifiers.

See the [v0.7 verification and completion report](talk-to-us-form-verification-v0.7.md) for checksums, preserved-file ledger, scope and review prerequisites.

## Current documentation roadmap

The owner approved the [private TalkToUs UI v0.2](../talk-to-us-management-ui/talk-to-us-management-ui-mockup-v0.2.html) on 12 December 2026: **“im happy with the UI”**. See the [approval record](../talk-to-us-management-ui/talk-to-us-management-ui-approval-v0.2.md) and [UI design register](../talk-to-us-management-ui/README.md).

1. **Completed UI review:** Overview, Enquiry Register, Activity, Website Analytics and Notification Delivery, including the demonstrated details, filters, table controls and mobile presentation.
2. **Remaining design work:** resolve the relevant backend/data, permissions, notification, validation/audio, reporting/privacy and staff-handling decisions under their separate instructions. The UI approval does not settle those open choices or change the rules' previous approval status.
3. **Future implementation:** follow the owner design agreement and canonical rules/schema sequence once the relevant prerequisites are settled. The separate recorder exercise retains its own scope.

The [website roadmap v1.4](../../IREPS_3D_WEBSITE_DEVELOPMENT_ROADMAP.md) records this position. Historical rules, public designs and reports remain unchanged; the new UI approval is recorded separately. This status update performs no application/backend, schema/security, provider, analytics, movie or deployment work.

## Preserved public design and review artifacts

The current public form design remains **v0.2**, based on the completed v0.6 business requirements. Its independent design version has not changed:

- [Form design v0.2](talk-to-us-form-design-v0.2.md).
- [Interactive local preview v0.2](talk-to-us-form-preview-v0.2.html).
- [Desktop screenshot](talk-to-us-form-desktop-check-v0.2.png).
- [Mobile initial view](talk-to-us-form-mobile-check-v0.2.png).
- [Mobile lower view and office address](talk-to-us-form-mobile-footer-check-v0.2.png).
- [Historical v0.2 verification report](talk-to-us-form-verification-v0.2.md).

The preview is local-only. It uses synthetic outcome/attachment simulations and does not send enquiries, record audio, access Firestore, activate analytics or deliver notifications. Open the HTML from this folder; the original lounge image is its relative visual reference.

[Design v0.1](talk-to-us-form-design-v0.1.md), [preview v0.1](talk-to-us-form-preview-v0.1.html) and the [original mobile screenshot](talk-to-us-form-mobile-check.png) remain unchanged as historical design context.

## Integrity

Historical snapshots and all existing designs, HTML, screenshots and reports were checked with SHA-256 against the pre-task primary copies and the Git baseline, preserving each byte representation. The [v0.7 report](talk-to-us-form-verification-v0.7.md) records the two pre-existing parent reference-file line-ending variants and the complete ledger. Current equivalence is checked by both byte comparison and SHA-256.

| File | SHA-256 |
| --- | --- |
| talk-to-us-form-rules-v0.7.md | 52FC76D68FA6EE75B169FC5D539A0EB20C95F7D69AD959D17F22F37353CED780 |
| talk-to-us-form-rules-v0.8.md (Git bytes) | 62701C6D996C3A8825B36B24A6D35E1B25E1FC416D2D4463CC4B61A6E5CBC0A2 |
| talk-to-us-form-rules.md (Git bytes) | 62701C6D996C3A8825B36B24A6D35E1B25E1FC416D2D4463CC4B61A6E5CBC0A2 |
| Preserved talk-to-us-form-rules-v0.6.md | CAFEDAD7802665DEC1B3EAB759D21439AFCFE512B1C6BEDE1DB03F72A0783039 |

## Versioning rule

1. Each rules revision has its own `talk-to-us-form-rules-vX.Y.md` file with a matching internal version.
2. Preserve historical files unchanged; never reuse a version or overwrite a historical snapshot.
3. Create the new version, copy its exact bytes to the unversioned current entry point, and update this register with its first source revision.
4. Rules versioning is not approval of unconfirmed fields, constraints, recorder behaviour, UI workflows or implementation. Distinguish confirmed requirements, engineering proposals and unresolved decisions.
5. Preserve design documents, previews, screenshots and old verification reports independently; do not rewrite historical evidence to change the current roadmap.
6. Verify historical integrity and current equivalence with SHA-256 for every update. SHA-256 is content integrity, not an authenticated digital signature.
