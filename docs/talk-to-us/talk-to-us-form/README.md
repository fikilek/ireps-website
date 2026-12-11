# TalkToUs form documentation and rule versions

## Current rules

**Current rules: [v0.5](talk-to-us-form-rules-v0.5.md).**

The unversioned [talk-to-us-form-rules.md](talk-to-us-form-rules.md) remains the current-rules entry point and contains the same text as the current versioned rules file.

## Rules version register

| Version | Source commit | Position |
| --- | --- | --- |
| [v0.5](talk-to-us-form-rules-v0.5.md) | `a5fda9d` | Current: day-one notification channels and private statistics/activity/analytics UI. |
| [v0.4](talk-to-us-form-rules-v0.4.md) | `ee0af16` | Historical: owner-confirmed iREPS office address. |
| [v0.3](talk-to-us-form-rules-v0.3.md) | `04910d9` | Historical: office address corrected to company contact information. |
| [v0.2](talk-to-us-form-rules-v0.2.md) | `7c9f6cf` | Historical: visitor-address interpretation, subsequently corrected in v0.3. |
| [v0.1](talk-to-us-form-rules-v0.1.md) | `69bf33f` | Historical: first form-rules register. |

All five snapshots were recovered from their original Git blobs without changing their contents. Their original version headers and metadata remain preserved.

## Versioning rule

1. Each rules revision must have its own `talk-to-us-form-rules-vX.Y.md` file, with a matching internal version number.
2. Preserve previous versioned files unchanged. Never reuse a version number or overwrite a historical version.
3. For the next approved rules change, increment the version, create the new versioned file, update the unversioned current-rules entry point to match it, and update this register to identify the current revision.
4. Rules versioning does not by itself approve new form fields, validation, recorder behaviour, UI workflows or implementation. Record only owner-confirmed changes; keep unresolved decisions explicit.
5. Preserve historical design documents, previews and screenshots as separate design artifacts. Their version numbers are independent of the rules version numbers.
