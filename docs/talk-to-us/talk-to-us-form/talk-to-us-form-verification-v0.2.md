# TalkToUs form v0.2 — Verification and completion report

**Date:** 12 December 2026  
**Rules:** [v0.6](talk-to-us-form-rules-v0.6.md)  
**Design:** [v0.2](talk-to-us-form-design-v0.2.md)  
**Prototype:** [v0.2](talk-to-us-form-preview-v0.2.html)  
**Rules/artifact content revision:** dbfb8ef0a6bc4c326930aa258e51da81c7f47ce9

## 1. Changes and scope

Applied the owner-approved v0.6 form update: mandatory reason, conditional Other description (200 characters), separate mandatory Name/Surname, mandatory Municipality / Organisation and Email; optional formatted voice-call/WhatsApp numbers; optional written message (2,000 characters) and optional shared voice attachment (60 seconds).

All four text/voice combinations are allowed, including neither. The form preserves drafts on close/reopen and simulated failure, uses a busy guard against duplicate clicks, and clearly labels simulated success. A keyboard-focus boundary issue found during checking was fixed and retested.

Private Firestore/audio access, all three day-one notification channels for new enquiries only, private TalkToUs management UI, statistics, activity, analytics, SAST boundaries and privacy rules are retained. No production code, Firebase data/schema/security rules, notification settings, analytics activation, movie assets or environment deployments were changed.

## 2. Desktop verification

Tested at **1440 × 1080**. No horizontal overflow, overlapping controls or horizontally out-of-panel controls were observed. The panel scrolls independently when its contents exceed the viewport.

[Desktop screenshot](talk-to-us-form-desktop-check-v0.2.png)

## 3. Mobile verification

Tested at **390 × 844** and **360 × 800**, including the conditional Other field. Names stack into separate rows, inputs remain readable, all controls are reachable by scrolling, and no horizontal overflow or overlapping controls were observed.

[Mobile initial view](talk-to-us-form-mobile-check-v0.2.png) · [Mobile lower section and office address](talk-to-us-form-mobile-footer-check-v0.2.png)

Screenshots are actual browser captures. PNG delivery files were converted from the browser's JPEG output without resizing or changing their layout/content. The mobile files show two scroll positions of the same form; they are not a stitched or enlarged viewport.

## 4. Functional prototype checks

35 checks were recorded from browser actions and visible DOM/UI readbacks. Only synthetic Example Municipality / example.com test data was used.

| Check | Result | Evidence |
| --- | --- | --- |
| Required/optional field attributes | PASS | Reason, name, surname, organisation and email required; phone, WhatsApp and message optional; inactive Other disabled. |
| Closing never submits | PASS | Dialog closes; no submission result. |
| Primary button opens form | PASS | One dialog is open. |
| Empty mandatory fields rejected | PASS | The visible invalid fields were reason, name, surname, organisation and email; no success shown. |
| Whitespace rejected: name | PASS | Required text must be nonblank after trimming. |
| Whitespace rejected: surname | PASS | Required text must be nonblank after trimming. |
| Whitespace rejected: org | PASS | Required text must be nonblank after trimming. |
| Malformed email rejected | PASS | Inline email validation is visible. |
| Other requires description | PASS | Blank Please specify blocks submission. |
| Other rejects whitespace | PASS | Whitespace-only reason rejected. |
| Other 200-character boundary | PASS | {"counter":"200 / 200","length":200} |
| Message 2000-character boundary | PASS | Value remained at 2000 after an extra key; counter numeric value matched 2000 using en-ZA spacing. |
| Inactive Other omitted | PASS | Other hidden and disabled; excluded from eligible named form controls; source also explicitly deletes it from the in-memory preview payload. |
| Supplied telephone formats validated | PASS | Malformed supplied phone and WhatsApp values showed inline errors. |
| Formatted phones and optional voice accepted | PASS | Formatted +27 values and text-only enquiry reached labelled simulated success. |
| Success clears submitted draft | PASS | Name, surname, organisation, email, phones and message cleared only after simulated success. |
| Permitted text only | PASS | Written message present, simulated voice absent: accepted. |
| Permitted voice only (fixture) | PASS | Written message absent, simulated voice fixture present: accepted. |
| Permitted text and voice (fixture) | PASS | Both written message and simulated voice fixture present: accepted. |
| Permitted neither text nor voice | PASS | Neither optional content supplied: accepted with mandatory fields complete. |
| Duplicate-click guard | PASS | Double-click increased simulated success count from 4 to 5, not 6. |
| Floating invitation opens same form | PASS | Four successful scenarios entered through the floating invitation into the same dialog. |
| Recorder placeholder and 60-second label | PASS | Record displays an explicit no-microphone/no-recording explanation and Maximum 60 seconds. |
| Simulated failure preserves draft and attachment | PASS | All entered fields and simulated voice fixture retained after failure. |
| Close/reopen retains draft | PASS | Draft restored when reopened through the other form invitation. |
| Escape closes without submission | PASS | Dialog closed without sending. |
| Read-only office address | PASS | Approved address visible outside enquiry inputs. |
| Desktop layout 1440x1080 | PASS | No horizontal overflow, overlapping controls or horizontally out-of-panel controls. |
| Mobile layout 390x844 | PASS | Single-column fields, no horizontal overflow or overlapping controls; independent panel scrolling. |
| Reverse keyboard wrap after fix | PASS | Shift+Tab from Close stayed inside the modal and reached the final collapsed summary. |
| Forward keyboard wrap after fix | PASS | Tab from the last collapsed summary returned to Close. |
| Narrow mobile layout 360x800 | PASS | No horizontal overflow or overlapping controls at the narrower breakpoint. |
| Mobile Other layout | PASS | Conditional Other field displayed without horizontal overflow or overlap. |
| Mobile no-message/no-voice submission | PASS | 390px form accepted mandatory fields and a valid Other description without optional phones, text or voice. |
| No page console errors | PASS | Final browser page warning/error log was empty. |

## 5. Static checks and production boundary

- JavaScript syntax check: PASS.
- Current rules v0.6 versus current-rule entry point SHA-256: PASS.
- Historical rule and v0.1 artifact checksums: PASS (table below).
- Rules sections 7–10 compared against v0.5: preserved, with only the approved Enquiry Register wording replacing Enquiries.
- Documentation links and README register: PASS — current rules/design/preview register and all local documentation links verified.
- Preview network/persistence audit: no fetch, XHR, WebSocket, beacon, Firebase, browser-storage, microphone or MediaRecorder calls. CSP blocks network connections and form actions; the form uses method=dialog and prevents default submission.
- Local server log: static GET requests only, including an incidental missing favicon request. No form POST or enquiry upload occurred.
- Browser page warning/error log: empty in the final checks.

The voice-present cases use an explicitly labelled simulated attachment fixture. The Record button only explains the placeholder and 60-second maximum. Actual audio duration enforcement, recording, playback, removal/re-recording, microphone permissions, format/file-size enforcement, private upload and backend audio linkage are not implemented or tested.

Simulated persistence, email/WhatsApp/in-app notification delivery, Firestore permissions, operational streaming and GA4 are not production integrations in this artifact. Production success must still require the agreed backend persistence and linked private audio.

The initial character-counter assertion assumed a comma separator; the observed en-ZA counter uses a nonbreaking space. Numeric boundary/counter checks passed. The keyboard wrapping issue was corrected and its forward/reverse checks passed.

## 6. SHA-256 integrity and current rules

Historical rule files v0.1–v0.5 and the original v0.1 form artifacts were checked against their pre-task hashes. They were preserved without editing. SHA-256 proves content equality, not authenticated digital signing.

The following column records the identical expected and actual historical SHA-256.

| Historical file | SHA-256 (expected = actual) | Result |
| --- | --- | --- |
| talk-to-us-form-design-v0.1.md | E17127EB6CB9D5F29DC98135A7A5E71E9DD330DCB9173035690318A65A8D0882 | PASS |
| talk-to-us-form-mobile-check.png | 07AE699F7630F11D98F5CCDE7B733137BC9336E42F600B67735BC8F7DCCFAE5B | PASS |
| talk-to-us-form-preview-v0.1.html | E3175EF4AE924F8D665BCF8A5A2C3383B3C90ECB4CF4B1C5BD74DC3645C072B8 | PASS |
| talk-to-us-form-rules-v0.1.md | DF9746CC6E613DE0A4B5FD6DAE57E16B515193B8850CE303FB4D60CB190C1F38 | PASS |
| talk-to-us-form-rules-v0.2.md | 9395581C8902EBCB6F825178FCA72FE60969F135CB1207DB52105B03F24C0AFC | PASS |
| talk-to-us-form-rules-v0.3.md | C29DC4B10C32014A8A2688E23FC6B771952AAAD5E65DC061053925475AA75C44 | PASS |
| talk-to-us-form-rules-v0.4.md | CD0A22F5EDE9C3030307966176AF734323EA775E2FAB3B9A7FC381E559308F6E | PASS |
| talk-to-us-form-rules-v0.5.md | 2AC47CCE503E2B396C083C7C065DD025F517ABFF82A309AE7EE3A7405371723E | PASS |

**Current rules SHA-256 (both files):** CAFEDAD7802665DEC1B3EAB759D21439AFCFE512B1C6BEDE1DB03F72A0783039

## 7. Complete file list

All paths below are in docs/talk-to-us/talk-to-us-form.

### Created

- talk-to-us-form-rules-v0.6.md
- talk-to-us-form-design-v0.2.md
- talk-to-us-form-preview-v0.2.html
- talk-to-us-form-desktop-check-v0.2.png
- talk-to-us-form-mobile-check-v0.2.png
- talk-to-us-form-mobile-footer-check-v0.2.png (supplemental lower-view evidence)
- talk-to-us-form-verification-v0.2.md

### Modified

- talk-to-us-form-rules.md — exact current copy of v0.6.
- README.md — v0.6 register, content revision and current design/preview links.

### Existing artifacts newly tracked, contents unchanged

- talk-to-us-form-design-v0.1.md
- talk-to-us-form-preview-v0.1.html
- talk-to-us-form-mobile-check.png

Historical rules v0.1–v0.5 were already tracked and remain unchanged. The existing source ZIP is also left untouched and is not added to this commit.

## 8. Remaining decisions

- Owner recipient email, WhatsApp number and in-app account; any additional recipients.
- Email/WhatsApp senders, WhatsApp integration and applicable templates, safe retry policies.
- Exact SMARS SPU / Admin role identifiers and scopes.
- Canonical schema, submission endpoint, Firestore collection, private storage and staff handling workflow.
- Detailed private management UI, metric definitions, GA4 access and reporting ingestion/freshness.
- Detailed shared recorder design: recording/playback/removal/re-recording, microphone permissions, audio formats, file size and storage behaviour. The 60-second maximum is settled.
- Additional text-length constraints, detailed production telephone validation, final privacy/retention and confirmation wording.

The Other field requirement/label/200-character limit, organisation requirement, optional message/voice combinations, 2,000-character message limit and 60-second voice maximum are resolved and are not open decisions.

## 9. Git, cleanliness and review position

The README records the first Git revision containing the v0.6 rules/artifacts, avoiding a self-referential commit hash. The final publication revision is reported in the completion reply.

The v0.6 rules/artifact content revision is dbfb8ef0a6bc4c326930aa258e51da81c7f47ce9 and the README records that same source revision. Final publication commit, GitHub main readback and post-cleanup root-hygiene results are reported in the completion reply after reconciliation.

The primary C:\dev\ireps-website checkout already contained unrelated application modifications and untracked media before this task. They are preserved; a clean primary checkout is not claimed. This task uses an isolated documentation checkout and stages only the listed TalkToUs documentation/design artifacts.

This documentation/design revision is ready for owner review. The next separate exercise is the shared TalkToUs Voice Clip Recorder; it has not been commenced.
