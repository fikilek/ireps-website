# TalkToUs form documentation and rule versions

## Current rules

**Current rules: [v0.6](talk-to-us-form-rules-v0.6.md).**

The unversioned [talk-to-us-form-rules.md](talk-to-us-form-rules.md) remains the current-rules entry point and contains the same text as the current versioned rules file.

## Rules version register

| Version | Source commit | Position |
| --- | --- | --- |
| [v0.6](talk-to-us-form-rules-v0.6.md) | `dbfb8ef` | Current: approved form requirements and submission combinations; design/prototype v0.2. |
| [v0.5](talk-to-us-form-rules-v0.5.md) | `a5fda9d` | Historical: day-one notification channels and private statistics/activity/analytics UI. |
| [v0.4](talk-to-us-form-rules-v0.4.md) | `ee0af16` | Historical: owner-confirmed iREPS office address. |
| [v0.3](talk-to-us-form-rules-v0.3.md) | `04910d9` | Historical: office address corrected to company contact information. |
| [v0.2](talk-to-us-form-rules-v0.2.md) | `7c9f6cf` | Historical: visitor-address interpretation, subsequently corrected in v0.3. |
| [v0.1](talk-to-us-form-rules-v0.1.md) | `69bf33f` | Historical: first form-rules register. |

Historical v0.1–v0.5 snapshots were recovered from their original Git blobs and remain unchanged. Their original version headers and metadata are preserved. The Source commit column identifies the first revision containing each rules version; the v0.6 content revision is dbfb8ef0a6bc4c326930aa258e51da81c7f47ce9.

## Current design and review artifacts

- [Form design v0.2](talk-to-us-form-design-v0.2.md).
- [Interactive local preview v0.2](talk-to-us-form-preview-v0.2.html).
- [Desktop screenshot](talk-to-us-form-desktop-check-v0.2.png).
- [Mobile initial view](talk-to-us-form-mobile-check-v0.2.png).
- [Mobile lower view and office address](talk-to-us-form-mobile-footer-check-v0.2.png).
- [Verification, SHA-256 checks and completion report](talk-to-us-form-verification-v0.2.md).

The preview is local-only. It uses synthetic outcome/attachment simulations and does not send enquiries, record audio, access Firestore, activate analytics or deliver notifications. Open the HTML from this folder; the original lounge image is its relative visual reference.

## Preserved design artifacts

[Design v0.1](talk-to-us-form-design-v0.1.md), [preview v0.1](talk-to-us-form-preview-v0.1.html) and the [original mobile screenshot](talk-to-us-form-mobile-check.png) remain unchanged. They are historical design context, not the current form requirements.

## Integrity

Historical rules v0.1–v0.5 and the v0.1 design artifacts were checked against their pre-task SHA-256 values. Current-rule equivalence is verified using SHA-256, not inferred from matching filenames or version headers.

| Current file | SHA-256 |
| --- | --- |
| talk-to-us-form-rules-v0.6.md | CAFEDAD7802665DEC1B3EAB759D21439AFCFE512B1C6BEDE1DB03F72A0783039 |
| talk-to-us-form-rules.md | CAFEDAD7802665DEC1B3EAB759D21439AFCFE512B1C6BEDE1DB03F72A0783039 |

## Versioning rule

1. Each rules revision must have its own `talk-to-us-form-rules-vX.Y.md` file, with a matching internal version number.
2. Preserve previous versioned files unchanged. Never reuse a version number or overwrite a historical version.
3. For the next approved rules change, increment the version, create the new versioned file, update the unversioned current-rules entry point to match it, and update this register to identify the current revision.
4. Rules versioning does not by itself approve new form fields, validation, recorder behaviour, UI workflows or implementation. Record only owner-confirmed changes; keep unresolved decisions explicit.
5. Preserve historical design documents, previews and screenshots as separate design artifacts. Their version numbers are independent of the rules version numbers.
