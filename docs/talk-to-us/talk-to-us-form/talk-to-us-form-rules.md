# iREPS TalkToUs Form — Formal Rules Architecture

**Version:** 0.8

**Date:** 13 December 2026 (Africa/Johannesburg)

**Status:** Owner-approved lounge entry change. The existing form, backend and private UI requirements retain their recorded review positions.

**Current entry point:** [talk-to-us-form-rules.md](talk-to-us-form-rules.md)

**Version register:** [README.md](README.md)

## 1. Authority, baseline and scope

This is the authoritative TalkToUs form rules document for three responsible components: **FORM RULES**, **CLOUD FUNCTION RULES** and **UI RULES**. Backend responsibilities may be delivered by several coordinated functions/services; this document does not prescribe one deployed function.

The completed [v0.6 business baseline](talk-to-us-form-rules-v0.6.md) is immutable: content revision `dbfb8ef0a6bc4c326930aa258e51da81c7f47ce9`, publication revision `9fa78bb26dd7d942b45bf888ac782fe9f88e1d1a`, SHA-256 **CAFEDAD7802665DEC1B3EAB759D21439AFCFE512B1C6BEDE1DB03F72A0783039**. Rules v0.1–v0.6, public designs/prototypes, screenshots and existing verification reports remain unchanged. The unversioned current file must be byte-for-byte identical to this v0.8 snapshot; the README records the first content revision, avoiding a circular self-hash.

The public reception remains governed visually by the [primary lounge image](../iREPS%20TalkToUs_%20Futuristic%20Lounge%20Connection.png) and [current movie script](../talk-to-us-movie-script-v0.7.md). The separate seating/room arrangement in that image takes precedence over the illustrative floor plan. Keep Facebook, Instagram and LinkedIn below **Connect with iREPS** at bottom left; do not introduce a social media wall. Sharp heading, form/voice/social buttons and audio controls remain website elements over the movie, rather than baked-in video controls.

The 13 December decision changes the lounge entry and the location of the optional voice action. The prior architecture and private UI planning record is preserved below. The current private UI review status is recorded in the [form register](README.md).

## 2. Identification, status and register conventions

Existing canonical references retain their actual identifiers, including **UI-R004**, **UI-R006**, **UI-R008**, **UI-R010**, **WD-R001**, **OF-R001**, **AU-R001** and **TR-R002**. No existing TalkToUs-specific canonical register was found in the inspected rules tree. The proposed stable, document-scoped identifiers below use the requested FORM/CF/UI families; they do not allocate or replace global canonical UI-R numbers.

Reference a rule as **TalkToUs / FORM-001**, for example. Never renumber or reuse an identifier for an unrelated requirement; retain a superseded reference when a future revision changes it. Owner-provided view references **UI-01–UI-05** identify the five views; their formal rule identifiers are **UI-001–UI-005**.

| Basis label | Meaning |
| --- | --- |
| Confirmed | Preserved owner-confirmed v0.6 business requirement. Acceptance wording makes it testable without changing its business meaning. |
| Owner-directed | Explicit responsibility/scope in the v0.7 owner brief; detailed implementation remains subject to review. |
| Canonical | Existing shared engineering rule applies, subject to the dependency/conflict register in section 7. |
| Proposal | Proposed engineering safeguards/verification approach. Concrete contracts and choices remain unapproved until agreed. |
| O-xx | An unresolved decision in section 8. A test depending on it is a future acceptance obligation, not evidence of a completed implementation. |

Each registered rule specifies its basis, responsible component, requirement, expected behaviour, measurable acceptance criteria and dependencies. BR references below are shared business-contract anchors, not a second independently editable set of frontend/backend rules.

### Rule register

| Identifier | Component / rule | Basis |
| --- | --- | --- |
| FORM-001 | Open and close the common form | Confirmed |
| FORM-002 | Mandatory identity and primary contact | Confirmed |
| FORM-003 | Reasons and conditional Other | Confirmed |
| FORM-004 | Separate optional telephone contacts | Confirmed |
| FORM-005 | Optional written message and approved counters | Confirmed |
| FORM-006 | All four text and voice combinations | Confirmed |
| FORM-007 | One optional shared voice feature | Confirmed |
| FORM-008 | Preserve the current-visit draft | Confirmed |
| FORM-009 | Immediate and matching validation | Canonical |
| FORM-010 | Deliberate send and duplicate-click protection | Confirmed |
| FORM-011 | Confirm actual receipt | Confirmed |
| FORM-012 | Failure and uncertain-result recovery | Confirmed + proposal |
| FORM-013 | Responsive and accessible reception controls | Confirmed |
| FORM-014 | Display company office information | Confirmed |
| FORM-015 | Private correspondence and notice | Confirmed |
| FORM-016 | Separate interaction from confirmed outcome events | Confirmed |
| CF-001 | Controlled public submission boundary | Owner-directed + proposal |
| CF-002 | Authoritative required fields and reasons | Confirmed |
| CF-003 | Optional contacts, text and validator parity | Confirmed |
| CF-004 | Validate real audio and its private linkage | Owner-directed + proposal |
| CF-005 | Spam and abuse protection | Owner-directed + proposal |
| CF-006 | Server-authoritative identifiers and times | Owner-directed + proposal |
| CF-007 | Accept only a complete persisted enquiry | Confirmed |
| CF-008 | Idempotent acceptance and retries | Confirmed + proposal |
| CF-009 | Recover partial failures safely | Owner-directed + proposal |
| CF-010 | Durable notification work | Confirmed + proposal |
| CF-011 | New enquiries only, all three channels | Confirmed |
| CF-012 | Brief external alerts and protected destinations | Confirmed |
| CF-013 | Independent channel evidence and audit | Confirmed |
| CF-014 | Safe notification deduplication and retry | Confirmed + proposal |
| CF-015 | Verify the SMARS role and scope boundary | Confirmed |
| CF-016 | Protect Firestore and private audio on every path | Confirmed |
| CF-017 | Secrets, private data and safe diagnostics | Owner-directed |
| CF-018 | Isolate environments and measurement traffic | Confirmed |
| CF-019 | Authorised operational statistics | Confirmed |
| CF-020 | Protected GA4 reporting access | Owner-directed + proposal |
| UI-001 | UI-01 — Overview Dashboard | Owner-directed |
| UI-002 | UI-02 — Enquiry Register | Owner-directed |
| UI-003 | UI-03 — Activity | Owner-directed |
| UI-004 | UI-04 — Website Analytics | Owner-directed |
| UI-005 | UI-05 — Notification Delivery | Owner-directed |
| UI-006 | Use existing iREPS Web patterns | Canonical |
| UI-007 | Authorised access on every view and detail | Confirmed |
| UI-008 | Stream the complete operational data chain | Canonical |
| UI-009 | One reporting period and SAST boundaries | Confirmed |
| UI-010 | Truthful metrics, complete totals and freshness | Confirmed |
| UI-011 | Clear loading, empty, error and accessible behaviour | Canonical + proposal |
| UI-012 | Keep analytics private and workflow evidence explicit | Confirmed |

## 3. Shared authoritative business contract

### 3.1 BR-01–BR-07 — Public form and correspondence

| Anchor | Owner-confirmed contract shared by all components |
| --- | --- |
| BR-01 — Entry and overlays | The single left-hand glass invitation opens the form from entry. Its top-left corner is higher than its top-right, with upright lettering and a right-pointing arrow. The editable fields and optional voice attachment are inside the form. Closing restores focus to the invitation. |
| BR-02 — Fields | Apply the field table below to every reason, including feedback. Email is primary contact. No extra mandatory message/phone field is permitted. Exact additional length rules, field identifiers and telephone policy remain open. Format checks do not establish email/number ownership or existence. |
| BR-03 — Reasons and Other | Exactly the six reasons below. Other reveals Please specify: trimmed nonblank, maximum 200 characters, visible counter. Hide/deactivate for other reasons and omit inactive Other from submitted content. It explains the reason and never replaces the message. |
| BR-04 — Combinations | Written text and voice are independently optional. All four combinations below are allowed with valid mandatory/conditional fields. Never add an at-least-one-text-or-voice requirement. |
| BR-05 — Shared voice | One optional voice attachment is available inside the form opened by the glass button. Maximum 60 seconds. Voice action does not submit. Microphone only on explicit recording action; lounge audio must not interfere. Submitted audio is private and linked to its enquiry. Detailed controls, formats, bytes and upload design await the separate recorder exercise. |
| BR-06 — Draft and receipt | Preserve current-page-visit drafts through close/reopen and sending failure, including Other and attachment. Reload/long-term persistence is not approved. Confirm only after complete backend persistence, including attached audio/linkage. Clear only following confirmed success; offer Return to lounge under the agreed confirmation design. |
| BR-07 — Company office | Display read-only iREPS Office: **7 Gold Reef Rd, Reef Business Park Suite 6C, Ormonde, Johannesburg, 2091**. Readable wrapping is allowed. This is the company's contact address, not visitor input, visitor validation or enquiry payload content. |

| Field | Requirement | Approved validation/limit |
| --- | --- | --- |
| Enquiry reason | Mandatory | One of the six approved reasons. |
| Other description — Please specify | Conditional mandatory | Only for Other; trimmed nonblank; 200 characters maximum; visible counter. |
| Name | Mandatory | Trimmed nonblank; separate from surname. |
| Surname | Mandatory | Trimmed nonblank; separate from name. |
| Municipality / Organisation | Mandatory | Trimmed nonblank. |
| Email address | Mandatory | Valid format; primary contact. |
| Voice-call phone number | Optional | Validate supplied format; independent of WhatsApp. |
| WhatsApp number | Optional | Validate supplied format; independent of voice-call number. |
| Written message | Optional | 2,000 characters maximum; visible counter. |
| Voice clip | Optional | Shared feature; 60 seconds maximum; private storage/linkage. |

**Approved reasons:** Request a discussion; Request an iREPS demonstration; Ask a question; Provide feedback; Explore a business partnership; Other. These are the approved labels, not invented production enum values.

| Written message | Voice clip | Permitted when required/conditional fields are valid |
| --- | --- | --- |
| Provided | Absent | Yes |
| Absent | Provided | Yes |
| Provided | Provided | Yes |
| Absent | Absent | Yes |

### 3.2 BR-08–BR-09 — Persistence, audience and notifications

**BR-08 — Private accepted enquiries.** Enquiries go to a private Firestore collection/register and optional audio to private storage. No public reads/lists/updates/deletes of accepted submissions. The intended internal audience is **SMARS SPU / Admin**, using verified existing identities/scopes and no invented role. The internal register streams. Names, schemas, endpoint, project placement, permissions and handling workflow require canonical design first.

**BR-09 — Day-one new-enquiry alerts.** Email, WhatsApp and in-app are all required from day one. Notify the owner at configured owner destinations only for the first fully accepted enquiry, including audio/linkage. Edits, reads, status/handling changes, notification updates, retries and drafts do not create another new-enquiry alert. Do not infer recipients from visitor contact fields or equate all register viewers with recipients. Additional recipients need an owner decision.

External alerts are brief: reason, received time, voice-present indication and a secure authenticated enquiry link; full contacts/message/Other/audio remain private. Create the in-app unread notification/indicator under the approved notification model. Acceptance must durably coordinate backend notification work that survives browser closure; confirmation need not wait for provider delivery. Deduplicate by logical enquiry/recipient/channel, record independent attempts/times/outcomes, expose failure/uncertainty and retry only safely. Provider acceptance, delivery and reading are distinct facts. A failed alert never invalidates a saved enquiry. All three channels must be verified for launch; no channel is silently deferred.

### 3.3 BR-10–BR-11 — Private reporting and privacy

**BR-10 — One private management area.** Within **app.ireps.co.za**, provide Overview Dashboard, Enquiry Register, Activity, Website Analytics and Notification Delivery. Navigation names/routes/layout remain for the mockup. Restrict data, audio, aggregates and navigation to the approved audience. Operational lists stream automatically.

Firestore is authoritative for accepted enquiries, attachments, handling and delivery evidence. GA4 supplies public-website audience/behaviour reporting; keep development/testing and operational-app traffic outside public performance totals. Count actual accepted enquiries, not clicks, loaded rows, clip events or notification jobs. Totals cover the entire authorised query. A message plus clip is one enquiry.

Use consistent selected periods and Africa/Johannesburg boundaries, verify the GA4 property timezone and label source, period and freshness. GA4 reporting is not instantaneous observation of every visitor/click. Missing/failed/unavailable reporting is not zero. Define compatible source/cohort/window/coverage denominators before claiming conversion rates; do not divide all Firestore enquiries by a differently measured GA4 cohort as an exact rate. Response/unanswered metrics require agreed staff workflow facts; reading an alert or opening an enquiry is not a response. Analytics ingestion/freshness design remains open and does not approve polling instead of streaming operational data.

**BR-11 — Correspondence is separate from analytics.** No name, surname, email, voice-call or WhatsApp number, organisation name, Other description, written message, audio/contents, identifying file reference, enquiry document ID or other correspondence join identifier enters website analytics. Do not connect contacts to a visitor's analytics history. Use approved non-identifying interaction measurements only. Final privacy notice/retention and event contracts remain open.

### 3.4 Established analytics vocabulary and meaning

Retain existing names from [movie v0.3](../talk-to-us-movie-script-v0.3.md) and [form design v0.1](talk-to-us-form-design-v0.1.md); this is an inventory, not a new production event schema.

| Existing event | Meaning / boundary |
| --- | --- |
| talk_to_us_page_viewed | A measured reception-page view, not an accepted enquiry. |
| door_opened_sequence_played | The opening sequence milestone; it is not proof of a unique person. |
| city_view_sequence_played | The city reveal milestone. |
| storyline_completed | The introduction/story milestone. |
| open_form_clicked | New openings from the glass invitation use floating_button. Previously collected primary_button events retain their historical meaning. |
| contact_form_started | Form engagement under the eventual approved event contract. |
| contact_form_closed | Form closed; not a submission. |
| voice_note_clicked | Voice interaction; not an accepted enquiry. |
| social_link_clicked | Outbound social interaction; no private enquiry data. |
| message_submitted | Backend-confirmed accepted enquiry, not Send click. |
| voice_note_submitted | Confirmed accepted attached-voice outcome; not a second enquiry. |
| message_submission_failed | Confirmed failure measurement under the approved contract; an uncertain result must not be falsely labelled rejected. |

The looping lounge camera must not repeatedly report the one-time entry/story as new visitors. Event timing, deduplication scope, permitted parameters, consent and counting semantics still require O-08. No new analytics event names or private correlation keys are approved by this inventory.

## 4. FORM RULES

### FORM-001 — Open and close the common form

- **Basis:** Confirmed.
- **Responsible component:** Public form.
- **Requirement:** The entire left-hand Leave Feedback or Request a Discussion glass button opens one form and draft.
- **Expected behaviour:** Keep editable fields closed initially; render sharp website controls above the movie. Contact remains available before the introduction ends. Closing only dismisses the panel.
- **Acceptance criteria:** Activate any illustrated detail or use the keyboard. The same form and current draft appear. Closing returns focus to the invitation and produces no accepted enquiry or submission-success event.
- **Dependencies:** BR-01; FORM-008; FORM-013.

### FORM-002 — Mandatory identity and primary contact

- **Basis:** Confirmed.
- **Responsible component:** Public form.
- **Requirement:** Apply BR-02 to every reason, including feedback and voice-only enquiries.
- **Expected behaviour:** Require separate trimmed nonblank Name, Surname and Municipality / Organisation, an approved reason and a valid-format email. Email is the primary contact; validation does not prove ownership.
- **Acceptance criteria:** With an otherwise valid form, remove each mandatory value in turn, including whitespace-only name/surname/organisation: sending is unavailable. Supply valid values: no mandatory written message or phone is added.
- **Dependencies:** BR-02; BR-03; CF-002; FORM-009.

### FORM-003 — Reasons and conditional Other

- **Basis:** Confirmed.
- **Responsible component:** Public form.
- **Requirement:** Use exactly the six BR-03 reasons and the conditional Please specify input.
- **Expected behaviour:** Choosing Other immediately reveals its mandatory input, trimmed nonblank validation, 200-character maximum and counter. Another reason hides/deactivates it and excludes its value from the submitted content.
- **Acceptance criteria:** Other with missing, empty or whitespace-only text fails; 200 characters passes and 201 fails. Changing away removes its validation barrier and payload value; returning within the draft preserves the typed explanation.
- **Dependencies:** BR-03; FORM-008; CF-002; E-01.

### FORM-004 — Separate optional telephone contacts

- **Basis:** Confirmed.
- **Responsible component:** Public form.
- **Requirement:** Voice-call phone number and WhatsApp number are independently optional.
- **Expected behaviour:** Validate the format of each supplied value with the same approved policy as the server. Do not copy one into the other, demand a South African number merely from a +27 example, or imply ownership verification.
- **Acceptance criteria:** Both omitted, either one supplied and both supplied are permitted when their supplied formats conform. A malformed supplied value identifies its own field and blocks sending. No country/normalisation policy is silently added.
- **Dependencies:** BR-02; CF-003; O-02.

### FORM-005 — Optional written message and approved counters

- **Basis:** Confirmed.
- **Responsible component:** Public form.
- **Requirement:** Written message is optional and limited to 2,000 characters; Other is separately limited to 200.
- **Expected behaviour:** Display live counters and use one approved counting/normalisation contract on client and server. Do not silently truncate content or add unapproved name, surname, organisation or email length rules.
- **Acceptance criteria:** An absent message passes; a 2,000-character fixture passes and a 2,001-character fixture fails. Counters update on typing/paste. Equivalent Unicode/whitespace boundary fixtures must agree at both ends once O-02 is settled.
- **Dependencies:** BR-02; BR-03; CF-003; E-01; O-02.

### FORM-006 — All four text and voice combinations

- **Basis:** Confirmed.
- **Responsible component:** Public form.
- **Requirement:** Written message and voice are independently optional.
- **Expected behaviour:** Permit all BR-04 combinations when the mandatory/conditional fields are valid. A clip does not replace required contact information or Other. Do not require at least one of text or voice.
- **Acceptance criteria:** Run one valid enquiry for each of the four combinations; all pass client validation and are eligible for backend acceptance. The neither-text-nor-voice case is explicitly included.
- **Dependencies:** BR-04; CF-002; CF-003; CF-004.

### FORM-007 — One optional shared voice feature

- **Basis:** Confirmed.
- **Responsible component:** Public form and shared voice entry.
- **Requirement:** The optional voice control inside the form opens one attachment experience with a maximum of 60 seconds.
- **Expected behaviour:** Show the optional attachment area and maximum duration. A voice action alone never submits. Ask for microphone permission only on explicit recording action, and prevent lounge music/dialogue interfering with capture. Detailed recorder interactions remain undecided.
- **Acceptance criteria:** Opening the page/form requests no microphone. The in-form control reaches the current draft attachment; a clip cannot bypass required fields. Duration above 60 seconds is not accepted. No simulated attachment is described as a recording.
- **Dependencies:** BR-05; CF-004; FORM-008; O-03.

### FORM-008 — Preserve the current-visit draft

- **Basis:** Confirmed.
- **Responsible component:** Public form.
- **Requirement:** Closing/reopening and failed sends preserve unfinished input and any selected clip.
- **Expected behaviour:** Retain reason, Other explanation, all identity/contact fields, message and attachment during the current page visit. Hide inactive Other without submitting it. Do not add reload persistence or long-term browser storage.
- **Acceptance criteria:** Fill every field and select a clip; close/reopen, change away from and back to Other, and simulate a send failure: draft values and attachment remain. Closing neither clears nor submits.
- **Dependencies:** BR-06; FORM-003; FORM-012; O-09.

### FORM-009 — Immediate and matching validation

- **Basis:** Canonical.
- **Responsible component:** Public form.
- **Requirement:** Follow UI-R006: validate on initial load and every value/visibility/attachment change, without blur, debounce or submit-only checks.
- **Expected behaviour:** Show field errors inline immediately; sending is enabled only when valid and dirty and disabled while validating/sending. Avoid repeated bottom-of-form validation summaries. Frontend rules match independent backend checks.
- **Acceptance criteria:** Initial required errors are visible; editing or removing a value updates its error and button state immediately. Switching Other and adding/removing a clip revalidates. The same boundary fixture set passes/fails client and server identically.
- **Dependencies:** E-01; BR-02–BR-05; CF-002–CF-004.

### FORM-010 — Deliberate send and duplicate-click protection

- **Basis:** Confirmed.
- **Responsible component:** Public form.
- **Requirement:** A visitor deliberately sends a valid enquiry once; repeated clicks must not initiate duplicate submissions.
- **Expected behaviour:** Disable the send control and show progress in that control during the attempt. Reuse the approved retry context for the same logical send. Client protection complements server idempotency.
- **Acceptance criteria:** Rapid double-click, Enter repetition and a slow network produce at most one active client attempt. Duplicate/concurrent requests deliberately bypassing the UI still resolve to one accepted enquiry through CF-008.
- **Dependencies:** FORM-009; CF-008; E-01; O-04.

### FORM-011 — Confirm actual receipt

- **Basis:** Confirmed.
- **Responsible component:** Public form.
- **Requirement:** Confirm receipt only after authoritative backend acceptance of all required persistence, including private audio/linkage when attached.
- **Expected behaviour:** Clear the submitted draft after confirmed success and offer Return to lounge under the agreed confirmation design. Provider delivery is separate and must not delay receipt unnecessarily. Follow the final-outcome standard without inventing production wording.
- **Acceptance criteria:** A click, local queue, unconfirmed timeout or failed audio/linkage never shows receipt. A confirmed accepted enquiry does, even if a later email/WhatsApp delivery fails. Clearing happens only after confirmed success.
- **Dependencies:** BR-06; CF-007; CF-009; CF-010; E-08; O-10.

### FORM-012 — Failure and uncertain-result recovery

- **Basis:** Confirmed + proposal.
- **Responsible component:** Public form; recovery details proposed.
- **Requirement:** Retain the draft on refusal/failure and make recovery safe when the result is uncertain.
- **Expected behaviour:** Show plain actionable final feedback under UI-R010. Correctable field errors remain associated with fields. An uncertain response must not imply rejection or invite a fresh duplicate; use the approved secure retry/reconciliation design.
- **Acceptance criteria:** An explicit rejection preserves input and shows its reason. Drop the response after server acceptance: no false success/failure claim appears, and retrying the same logical submission returns its existing result without new alerts.
- **Dependencies:** FORM-008; FORM-011; CF-008; CF-009; E-08; O-04; O-10.

### FORM-013 — Responsive and accessible reception controls

- **Basis:** Confirmed.
- **Responsible component:** Public form.
- **Requirement:** Keep the form and all website overlays readable, keyboard reachable and usable independently of the moving video.
- **Expected behaviour:** Use labelled real controls, associated errors, visible focus, accessible close/Escape behaviour, focus containment/restoration for the panel, and a scrollable mobile layout. Motion/audio must not obstruct the form; audible playback follows deliberate user/browser permission.
- **Acceptance criteria:** At the existing 390-pixel mobile and 1,440-pixel desktop review sizes, every field, error, send/close control and office detail is reachable without horizontal clipping. Complete the form with keyboard alone; closing restores focus to its entry.
- **Dependencies:** BR-01; FORM-001; FORM-007; E-09; O-01; O-10.

### FORM-014 — Display company office information

- **Basis:** Confirmed.
- **Responsible component:** Public form.
- **Requirement:** Display the exact owner-confirmed iREPS office address from BR-07 as read-only company contact information.
- **Expected behaviour:** Allow line wrapping without changing the address. It is not a visitor-address field, mandatory visitor value or enquiry payload item.
- **Acceptance criteria:** The displayed address contains every BR-07 address element; no visitor-address input exists and no company address is submitted as visitor data.
- **Dependencies:** BR-07; CF-002.

### FORM-015 — Private correspondence and notice

- **Basis:** Confirmed.
- **Responsible component:** Public form.
- **Requirement:** Treat all submitted identity/contact information, Other, message and audio as private correspondence.
- **Expected behaviour:** Present the agreed use/privacy notice before sending; do not solicit passwords, identity numbers or municipal customer records. Keep private contents out of analytics, URLs and public displays; final notice/retention details require approval.
- **Acceptance criteria:** Inspect event payloads, page URLs and form instrumentation using fictional sensitive fixtures: none contains BR-11 prohibited values or identifying references. The company address remains a public contact detail.
- **Dependencies:** BR-11; FORM-016; CF-017; UI-012; O-09.

### FORM-016 — Separate interaction from confirmed outcome events

- **Basis:** Confirmed.
- **Responsible component:** Public form analytics adapter.
- **Requirement:** Keep the established vocabulary in section 3.4 and measure interaction independently of accepted enquiries.
- **Expected behaviour:** Record opening/engagement/closing, voice actions and failed/confirmed outcomes only under the approved analytics configuration. Allow the approved non-personal opening source. Successful submission events follow backend confirmation; no private values or enquiry identifiers are event parameters.
- **Acceptance criteria:** An open/cancel or rejected send creates no message_submitted event. A confirmed logical submission emits the relevant completion event without counting its optional clip as another enquiry. Retry handling prevents duplicate completion measurement under the eventual event contract.
- **Dependencies:** BR-10; BR-11; section 3.4; CF-008; UI-004; O-08.

## 5. CLOUD FUNCTION RULES

### CF-001 — Controlled public submission boundary

- **Basis:** Owner-directed + proposal.
- **Responsible component:** Backend submission boundary.
- **Requirement:** Accept public enquiries through a controlled submission endpoint; the client cannot write accepted records directly.
- **Expected behaviour:** Validate request shape and size, permitted operation and trust context independently of the form. Endpoint type, names, deployment split and public-request protection are later canonical decisions.
- **Acceptance criteria:** A bypassed client cannot create an accepted enquiry with an invalid request or privileged fields. A valid permitted public request can be accepted without giving that caller enquiry read/list/update/delete authority.
- **Dependencies:** BR-08; CF-002–CF-005; CF-016; O-04.

### CF-002 — Authoritative required fields and reasons

- **Basis:** Confirmed.
- **Responsible component:** Backend validator.
- **Requirement:** Enforce BR-02/BR-03 independently for every enquiry reason.
- **Expected behaviour:** Require reason, separate trimmed nonblank name/surname/organisation and valid-format email. Accept only the approved six reasons. Require nonblank Other of at most 200 characters only when active; exclude inactive Other content.
- **Acceptance criteria:** Direct requests with each missing/blank mandatory field, an unknown reason, whitespace-only Other or 201-character Other are rejected without an accepted record or new-enquiry notifications. A valid 200-character Other passes. A stale inactive Other value is not persisted.
- **Dependencies:** BR-02; BR-03; FORM-002; FORM-003; E-01; O-02.

### CF-003 — Optional contacts, text and validator parity

- **Basis:** Confirmed.
- **Responsible component:** Backend validator.
- **Requirement:** Apply the same supplied-value format and character rules as the form without creating extra mandatory fields.
- **Expected behaviour:** Validate both optional phones independently; cap optional written text at 2,000 characters. Accept all BR-04 combinations. Share the eventual versioned validation contract and fixtures across client/backend.
- **Acceptance criteria:** Direct requests pass with both phones/text/voice absent when required fields are valid; malformed supplied phones or 2,001-character text fail. The same 2,000-character and Unicode fixtures have matching client/server results. Do not infer phone/email ownership.
- **Dependencies:** BR-02; BR-04; FORM-004–FORM-006; E-01; O-02.

### CF-004 — Validate real audio and its private linkage

- **Basis:** Owner-directed + proposal.
- **Responsible component:** Backend audio validation and storage boundary.
- **Requirement:** Optional attached audio must be valid, private and no longer than 60 seconds; format and size must be validated on the backend.
- **Expected behaviour:** Inspect actual media rather than trusting filename, client MIME type, declared duration or an arbitrary supplied reference. Use the approved format/size policy and bind any staged clip securely to its logical submission. Exact formats/bytes and upload flow remain open.
- **Acceptance criteria:** An absent clip is valid. A conforming clip at 60 seconds is eligible; one above 60 seconds fails. Spoofed, corrupt, oversized, unsupported, public or another submission's audio cannot become an accepted attachment. Format/size boundary tests await approved values.
- **Dependencies:** BR-05; CF-007; CF-009; CF-016; O-03; O-04.

### CF-005 — Spam and abuse protection

- **Basis:** Owner-directed + proposal.
- **Responsible component:** Backend public boundary and operations.
- **Requirement:** Protect the public endpoint and optional upload from spam, automated abuse and resource exhaustion.
- **Expected behaviour:** Enforce bounded request/media consumption and an approved abuse-control policy server-side without treating frontend checks as protection. Choose mechanisms, thresholds and any verification challenge with the owner; no contact details or stable visitor identity enter analytics.
- **Acceptance criteria:** Under the approved abuse fixtures, disallowed traffic is refused before enquiry acceptance/notification work; legitimate enquiries remain usable. A forged client flag cannot bypass controls. Thresholds and limits must be recorded before implementation, not guessed here.
- **Dependencies:** CF-001; CF-004; CF-017; O-05.

### CF-006 — Server-authoritative identifiers and times

- **Basis:** Owner-directed + proposal.
- **Responsible component:** Backend record writer.
- **Requirement:** Generate authoritative enquiry identifiers and received timestamps on the server and preserve creation facts.
- **Expected behaviour:** Ignore/reject caller attempts to choose accepted IDs, received times, staff identity, delivery facts or permissions. Reconcile anonymous capture with canonical metadata/actor rules before defining the schema; later authorised updates stamp the actual actor/time without altering creation history.
- **Acceptance criteria:** Forged client IDs/timestamps/role facts cannot replace server facts. Replaying the same logical submission returns the original accepted identity/received time. A later authorised update does not change that original received time.
- **Dependencies:** E-02; E-04; E-07; E-14; CF-008; O-04; O-06.

### CF-007 — Accept only a complete persisted enquiry

- **Basis:** Confirmed.
- **Responsible component:** Backend acceptance coordinator.
- **Requirement:** Firestore is authoritative for accepted enquiries; attached audio must already be privately stored and securely linked.
- **Expected behaviour:** Coordinate record persistence, required audio linkage and durable notification eligibility before acknowledging acceptance. No half-written record or orphaned clip may masquerade as a fully accepted enquiry. Exact transaction/order/visibility design requires canonical agreement.
- **Acceptance criteria:** Failure before a required persistence step produces no confirmed acceptance, accepted-enquiry count or new-enquiry alert. A successful acceptance is readable to authorised staff with the correct private clip link and received time.
- **Dependencies:** BR-06; BR-08; CF-004; CF-009; CF-010; O-04.

### CF-008 — Idempotent acceptance and retries

- **Basis:** Confirmed + proposal.
- **Responsible component:** Backend acceptance coordinator.
- **Requirement:** One logical visitor submission produces one accepted enquiry and one notification intent per approved recipient/channel.
- **Expected behaviour:** Use an approved, caller-bound and payload-bound idempotency/reconciliation design; server-generated record identity remains authoritative. Distinguish replay from a genuinely new enquiry without merging unrelated visitors solely because their text/contact data match.
- **Acceptance criteria:** Repeat and concurrently deliver the same logical request, including after a lost success response: exactly one accepted enquiry/count and one logical intent per recipient/channel result. A mismatched replay cannot overwrite it; distinct legitimate enquiries are not silently collapsed.
- **Dependencies:** FORM-010–FORM-012; CF-006; CF-010; CF-014; O-04.

### CF-009 — Recover partial failures safely

- **Basis:** Owner-directed + proposal.
- **Responsible component:** Backend acceptance and recovery processing.
- **Requirement:** Handle audio, Firestore, response and notification-intent partial failures without false success, duplicate acceptance or unnoticed lost work.
- **Expected behaviour:** Define recovery, secure reconciliation, staged-audio cleanup and failure observability before implementation. Do not delete a valid accepted enquiry because response delivery or notification sending failed. Do not expose a public lookup of private correspondence.
- **Acceptance criteria:** Exercise failure before/after upload, record commit, durable notification handoff and response. Recovery identifies the authoritative result, preserves accepted enquiries, avoids duplicate alerts and does not expose unlinked/private audio. Cleanup retention values remain open.
- **Dependencies:** CF-004; CF-007; CF-008; CF-010; O-03; O-04; O-09.

### CF-010 — Durable notification work

- **Basis:** Confirmed + proposal.
- **Responsible component:** Backend acceptance and notification processing.
- **Requirement:** A successfully accepted enquiry cannot be silently omitted from backend notification processing.
- **Expected behaviour:** Coordinate acceptance with recoverable, durable notification work; an atomic intent or a proven replay/reconciliation design are candidate patterns, not an approved contract. Processing survives browser closure, worker crash and repeated triggers. Receipt need not await provider delivery.
- **Acceptance criteria:** Close the browser immediately after acceptance; all three channel intents remain discoverable and processable. Crash at each handoff boundary and replay the event: no accepted enquiry loses its notification eligibility and no duplicate logical intent is created.
- **Dependencies:** BR-09; CF-007–CF-009; CF-011; CF-014; E-10; O-07.

### CF-011 — New enquiries only, all three channels

- **Basis:** Confirmed.
- **Responsible component:** Backend notification policy.
- **Requirement:** Email, WhatsApp and in-app alerts are mandatory from day one for the first accepted enquiry only.
- **Expected behaviour:** Notify the configured owner email, WhatsApp number and in-app account. Do not use visitor contacts as recipients or infer all register viewers should receive alerts. Additional recipients require owner agreement. Edits/reads/status changes/delivery updates/retries/drafts are not new-enquiry triggers.
- **Acceptance criteria:** One newly accepted enquiry creates owner notification eligibility in all three channels. Repeat acceptance, a staff edit, reading, a delivery update and a failed draft create no additional new-enquiry alerts. Launch evidence verifies each channel under approved configuration.
- **Dependencies:** BR-09; CF-008; CF-010; UI-005; O-07.

### CF-012 — Brief external alerts and protected destinations

- **Basis:** Confirmed.
- **Responsible component:** Backend notification renderer and authorised-link handler.
- **Requirement:** External email/WhatsApp alerts contain only reason, received time, voice-presence indication and a secure private-enquiry link.
- **Expected behaviour:** Keep submitted contact details, Other, message and audio in the private register. Links require sign-in plus the same verified enquiry scope; possession of a link never confers access. In-app entries point to the authoritative enquiry and begin unread under the approved notification model.
- **Acceptance criteria:** Inspect alerts containing fictional private fixtures: no contact values, free text, clip contents or public audio links leak. Follow the link while signed out or unauthorised: enquiry content is denied; authorised recipients reach the correct enquiry.
- **Dependencies:** BR-09; BR-11; CF-015; CF-016; UI-002; UI-005; O-07.

### CF-013 — Independent channel evidence and audit

- **Basis:** Confirmed.
- **Responsible component:** Backend notification delivery tracking.
- **Requirement:** Keep durable attempts, timestamps, outcomes, failures and unresolved results independently per enquiry/recipient/channel.
- **Expected behaviour:** Treat provider acceptance, actual delivery and reading as different evidence. Retain retry history; redact secrets/private content from diagnostic errors. A failed channel neither invalidates the saved enquiry nor marks other channels failed.
- **Acceptance criteria:** Make email accepted, WhatsApp failed and in-app created in one fixture: UI-05 shows those distinct facts and their evidence/times. No unsupported delivered/read claim appears. Every subsequent attempt remains auditable rather than overwriting history.
- **Dependencies:** BR-09; CF-014; CF-017; UI-003; UI-005; O-07.

### CF-014 — Safe notification deduplication and retry

- **Basis:** Confirmed + proposal.
- **Responsible component:** Backend notification workers.
- **Requirement:** Duplicate triggers, concurrent workers and retries must not generate a fresh alert for the same enquiry/recipient/channel.
- **Expected behaviour:** Use approved durable duplicate/concurrency protection. Retry only failures known safe to retry. An uncertain external result is retained for provider reconciliation/authorised attention, not blindly resent. Retry limits/backoff, provider idempotency and operator actions remain open.
- **Acceptance criteria:** Deliver a trigger twice and run two workers concurrently: one logical channel notification results. Simulate a timeout after provider acceptance: its uncertainty is visible and no automatic blind resend occurs. Known safe retries append attempts without incrementing enquiry totals.
- **Dependencies:** CF-010; CF-011; CF-013; UI-005; O-07.

### CF-015 — Verify the SMARS role and scope boundary

- **Basis:** Confirmed.
- **Responsible component:** Backend authorisation and reporting boundaries.
- **Requirement:** Restrict private enquiries, audio, activity, notification records and statistics to the owner's authorised SMARS SPU / Admin audience.
- **Expected behaviour:** Verify existing role identifiers, active-account/trusted profile facts and SMARS scope against canonical rules and deployed security. SPU/ADM are observed identifiers, not a grant inferred from a label. Do not create roles or use a generic office/admin grouping that also admits MNG.
- **Acceptance criteria:** Allow only approved positive identity/scope fixtures; deny signed-out, missing-role, forged-role, MNG/SPV/FWR, non-SMARS and out-of-scope fixtures. Direct API/GA4 proxy and existing subscription paths enforce the same boundary; permission revocation removes access.
- **Dependencies:** BR-08; E-06; E-07; E-11; UI-007; O-06.

### CF-016 — Protect Firestore and private audio on every path

- **Basis:** Confirmed.
- **Responsible component:** Backend; Firestore and storage access boundaries.
- **Requirement:** Public submission must not grant public read/list/update/delete or access to another enquiry/audio file.
- **Expected behaviour:** Enforce permissions on direct client paths, server operations and any download mechanism. Do not rely on hidden navigation, guessed IDs or an Admin SDK bypass. Review overlapping security grants and the full audio lifecycle before implementation.
- **Acceptance criteria:** Direct public and unapproved authenticated read/list/update/delete/download attempts fail, even with a known enquiry/file reference. Approved scoped staff can read/play allowed content. A forged audio reference cannot cross scopes or environments.
- **Dependencies:** CF-001; CF-004; CF-015; E-07; O-03; O-04; O-06.

### CF-017 — Secrets, private data and safe diagnostics

- **Basis:** Owner-directed.
- **Responsible component:** Backend integrations and diagnostics.
- **Requirement:** Keep integration credentials and private correspondence out of public bundles, analytics and inappropriate logs.
- **Expected behaviour:** Use protected backend secret/config access. Exclude BR-11 data from analytics and redact sensitive diagnostic payloads; any necessary protected operational identifiers remain in the authorised audit boundary. Do not log raw requests, audio, recipient credentials or provider tokens.
- **Acceptance criteria:** Search built public assets, analytics requests and error/retry logs using fictional sensitive fixtures and a test secret: none leaks. Staff-only audit evidence remains sufficient to identify an attempt without copying the visitor's private message into diagnostics.
- **Dependencies:** BR-11; CF-013; CF-020; UI-012; O-07; O-09.

### CF-018 — Isolate environments and measurement traffic

- **Basis:** Confirmed.
- **Responsible component:** Backend configuration and reporting.
- **Requirement:** Keep DEV, TEST and LIVE enquiries, audio, secrets, recipients and metrics isolated.
- **Expected behaviour:** The approved domains separate public ireps.co.za from private app.ireps.co.za. Public hosting uses the website project; app hosting uses the operational project. This does not decide the enquiry backend's project/database or an unapproved cross-project trust path.
- **Acceptance criteria:** An approved environment matrix proves no DEV/TEST fixture reaches LIVE enquiries/recipients or public-production GA4 totals. Operational-app traffic is excluded from public website measurements. Cross-environment file references and credentials cannot grant access.
- **Dependencies:** BR-10; E-12; CF-015; CF-020; O-04; O-08.

### CF-019 — Authorised operational statistics

- **Basis:** Confirmed.
- **Responsible component:** Backend reporting and aggregate maintenance.
- **Requirement:** Firestore accepted enquiries and recorded audit/delivery facts determine operational totals over the full authorised query.
- **Expected behaviour:** Define reason, attachment and delivery calculations from authoritative facts; count an enquiry once whether text, voice, both or neither. Keep aggregates in step with source writes and permission scope. Response/unanswered metrics wait for agreed staff events.
- **Acceptance criteria:** With 12 authorised fixture enquiries but five loaded rows, totals remain 12. A text-plus-voice enquiry counts once; invalid/replayed requests and notification attempts add no enquiries. An underlying accepted write updates streamed authoritative totals without reload.
- **Dependencies:** BR-10; CF-007; CF-008; CF-013; UI-001; UI-010; E-02; O-08; O-10.

### CF-020 — Protected GA4 reporting access

- **Basis:** Owner-directed + proposal.
- **Responsible component:** Backend analytics reporting boundary.
- **Requirement:** GA4 supplies website audience/behaviour reports; staff access and reporting credentials remain protected.
- **Expected behaviour:** Authorise queries and configured property/scope server-side; never expose service-account/private API credentials or an unrestricted reporting proxy. Return approved aggregate metrics with period, source and freshness. Consent, thresholds, property timezone and provider delay affect available measurements.
- **Acceptance criteria:** A permitted staff query returns only configured aggregate website reports. An unauthorised/property-swapped query is denied. Provider failure, missing configuration or delayed reporting is distinguishable from zero. No private enquiry content or join key enters GA4.
- **Dependencies:** BR-10; BR-11; CF-015; CF-017; CF-018; UI-004; UI-010; O-08.

## 6. UI RULES

### UI-001 — UI-01 — Overview Dashboard

- **Basis:** Owner-directed.
- **Responsible component:** Private TalkToUs overview.
- **Requirement:** Provide one authorised overview of website performance and accepted enquiries.
- **Expected behaviour:** Show website visitors/users, sessions, page views, TalkToUs visits, accepted-enquiry totals, reasons, voice-attachment counts/statistics, notification performance and engagement trends for the selected period. Label the source and metric meaning; exact chart/layout design follows owner review.
- **Acceptance criteria:** A fictional fixture set reconciles the enquiry/reason/voice totals to Firestore facts and audience/trends to labelled GA4 data. One clip with a message counts as one enquiry. Failed/unavailable analytics never display as zero visitors.
- **Dependencies:** BR-09; BR-10; CF-019; CF-020; UI-009; UI-010; O-08.

### UI-002 — UI-02 — Enquiry Register

- **Basis:** Owner-directed.
- **Responsible component:** Private TalkToUs register and enquiry details.
- **Requirement:** Provide a streaming searchable/filterable register with deliberate enquiry selection and private detail access.
- **Expected behaviour:** Show submitted reason, applicable Other, separate name/surname, organisation, email, optional voice-call and WhatsApp numbers, optional message, private clip playback, received timestamp and available authorised handling history. Unread indication follows an approved model; it does not imply responded or resolved.
- **Acceptance criteria:** Select each of the four text/voice fixture combinations and Other: the correct supplied/absent details appear without invented values. Searching/filtering respects scope. An allowed clip plays only with authorised access; no clip produces no active playback control. A new accepted enquiry appears without reload.
- **Dependencies:** BR-02–BR-06; CF-015; CF-016; UI-006–UI-008; O-03; O-10.

### UI-003 — UI-03 — Activity

- **Basis:** Owner-directed.
- **Responsible component:** Private TalkToUs activity view.
- **Requirement:** Show operational activity and non-identifying website interaction summaries with their different meanings clear.
- **Expected behaviour:** Cover new accepted enquiries, authorised staff actions, notification attempts/outcomes and permitted website summary measurements. Show actor/time/context only from authorised audit facts; distinguish operational audit from GA4 summaries rather than joining a named visitor's history to their enquiry.
- **Acceptance criteria:** A new accepted enquiry, one approved staff action and a failed notification appear through the operational stream. A website milestone summary carries its analytics source/period/freshness and cannot be mistaken for proof of a named person's action or accepted enquiry.
- **Dependencies:** BR-10; BR-11; CF-013; CF-019; CF-020; UI-008; UI-012; O-10.

### UI-004 — UI-04 — Website Analytics

- **Basis:** Owner-directed.
- **Responsible component:** Private TalkToUs analytics view.
- **Requirement:** Provide daily, weekly and monthly website audience, engagement and compatible conversion reporting.
- **Expected behaviour:** Include popular pages, traffic sources, device categories, TalkToUs/movie engagement, door-opening/city-reveal/story milestones, form-opening and voice interactions, social clicks and backend-confirmed submission events from the established vocabulary. Explain measured cohorts, gaps and denominators.
- **Acceptance criteria:** Switch daily/weekly/monthly ranges: all panels show the selected SAST period and their metric definitions. Door/movie loops are not labelled new people. A blocked/consent-limited or delayed analytics fixture cannot be equated to all visitors; incompatible denominators suppress the exact conversion claim.
- **Dependencies:** section 3.4; BR-10; CF-020; UI-009; UI-010; O-08.

### UI-005 — UI-05 — Notification Delivery

- **Basis:** Owner-directed.
- **Responsible component:** Private TalkToUs notification delivery view.
- **Requirement:** Expose independent email, WhatsApp and in-app delivery evidence for accepted enquiries.
- **Expected behaviour:** Show the channel/approved recipient context, attempts/timestamps, recorded provider and in-app facts, failed and unresolved outcomes and retry history. Do not assume provider acceptance proves delivery or reading. Any future retry action must follow approved permissions and safe-retry design.
- **Acceptance criteria:** An enquiry with three different channel outcomes displays all three independently; an unresolved provider timeout remains visible. Historical attempts remain inspectable after a safe retry. No retry control or workflow is presented as approved before O-07 is settled.
- **Dependencies:** BR-09; CF-010–CF-014; UI-007; UI-008; O-07.

### UI-006 — Use existing iREPS Web patterns

- **Basis:** Canonical.
- **Responsible component:** All private TalkToUs views.
- **Requirement:** Follow the established private Web shell, tables, form/search controls, visible affordances and feedback standards.
- **Expected behaviour:** Use the shared IrepsTable/MREAD pagination pattern, sticky controls, approved page sizes and default five rows where a registry table applies. Default to newest update first; user sorting wins. Open details through a visible keyboard-accessible cell control, not unexplained whole-row navigation. Do not transplant the public cinematic styling into office screens.
- **Acceptance criteria:** Compare the subsequent mockup with existing Web controls: pagination offers 5/10/25/50/100 with default 5, controls appear per the shared standard, latest updates sort first with stable ties, and details open from a visible control. Form/search words follow UI-R004; errors retain the prescribed signal colour.
- **Dependencies:** E-02; E-03; E-09; E-13; UI-011; O-01.

### UI-007 — Authorised access on every view and detail

- **Basis:** Confirmed.
- **Responsible component:** Private TalkToUs navigation and data consumers.
- **Requirement:** All five views, counts, private details, audio, activity and notifications share the approved SMARS SPU / Admin scope.
- **Expected behaviour:** Hide/deny unavailable navigation and enforce the same checks on direct routes, streams and backend requests. Sign-out/revocation stops private subscriptions and playback/report access; the approved app cache cleanup rules apply. A dashboard aggregate is not an access exception.
- **Acceptance criteria:** Signed-out, unapproved-role and out-of-scope fixtures cannot obtain private content by route, request or existing stream. Authorised fixtures see only allowed data. Sign-out/revocation prevents further private updates; no stale cache is presented as a new authorised server result.
- **Dependencies:** CF-015; CF-016; CF-020; E-04; E-06; E-07; O-06.

### UI-008 — Stream the complete operational data chain

- **Basis:** Canonical.
- **Responsible component:** Private operational lists and summary consumers.
- **Requirement:** Enquiry, operational activity, in-app notification and delivery lists, and operational summaries update from authorised changes without reload.
- **Expected behaviour:** Follow UI-R008 across writer, aggregate/copy, mapper and subscription. Keep active filters/sort/pagination coherent as updates arrive; a notification-triggered fetch or entry reload is insufficient. Provider analytics freshness follows its separately approved reporting design.
- **Acceptance criteria:** With each view open, create/change an authorised underlying enquiry or delivery fact: affected rows and totals update without user action. Repeat for a mapped/aggregate field to prove the whole chain. Stopping/restarting a subscription cannot leak another user's scope.
- **Dependencies:** E-02; E-03; E-04; CF-019; UI-009; UI-010; O-08.

### UI-009 — One reporting period and SAST boundaries

- **Basis:** Confirmed.
- **Responsible component:** All private TalkToUs reporting views.
- **Requirement:** Use consistent visible reporting filters and Africa/Johannesburg date boundaries.
- **Expected behaviour:** Apply the selected range to each comparable panel/query; label any source with a different supported window. Define week/month boundaries and GA4 property timezone alignment before implementation. Store authoritative times and display received/delivery times clearly in SAST.
- **Acceptance criteria:** Fixtures immediately before and after SAST midnight fall in the correct selected day. Daily/weekly/monthly panels use the agreed boundaries; a timezone mismatch is visible and prevents a misleading comparison. Date changes affect full queries rather than only the loaded page.
- **Dependencies:** BR-10; CF-006; CF-019; CF-020; UI-010; O-08.

### UI-010 — Truthful metrics, complete totals and freshness

- **Basis:** Confirmed.
- **Responsible component:** All private TalkToUs metrics.
- **Requirement:** Display source, selected period, data freshness and meaningful definitions; distinguish accepted enquiries from measured website events.
- **Expected behaviour:** Use full authorised queries, never paginated row counts. Label Firestore operational facts versus GA4 visitors/sessions/events, reporting delays and measurement coverage. Conversion denominators must match source/cohort/window/consent coverage; undefined or unavailable metrics are NAv with a useful reason, not zero.
- **Acceptance criteria:** With more results than loaded rows, totals reconcile to the full fixture set. A known empty successful query shows zero; an unavailable report shows NAv/error and freshness. Voice-plus-text, repeated triggers and Send clicks do not inflate enquiries. An incompatible cross-source rate is not presented as exact.
- **Dependencies:** BR-10; CF-008; CF-019; CF-020; E-02; UI-001; UI-004; UI-009; O-08.

### UI-011 — Clear loading, empty, error and accessible behaviour

- **Basis:** Canonical + proposal.
- **Responsible component:** All private TalkToUs views.
- **Requirement:** Follow existing loading/empty/error conventions and make the five-view UI keyboard usable and responsive.
- **Expected behaviour:** Differentiate loading, no matching authorised data, unavailable reporting, permission denial and operation failure. Do not invent enquiry workflow states from these display conditions. Use established final-outcome modals for future approved user operations and preserve filters/context where the shared pattern requires.
- **Acceptance criteria:** Mockup review covers initial loading, valid zero results, report failure and denied access independently. At mobile and desktop sizes, filters, table controls, detail close and audio controls remain reachable by keyboard; passive streamed updates produce no success modal.
- **Dependencies:** E-03; E-08; E-09; UI-006; UI-010; O-10.

### UI-012 — Keep analytics private and workflow evidence explicit

- **Basis:** Confirmed.
- **Responsible component:** All private TalkToUs views.
- **Requirement:** Separate private correspondence, operational audit, notification reading and aggregate website analytics.
- **Expected behaviour:** Never join submitted identities/contacts/audio/enquiry IDs to visitor analytics histories. Display only actual approved handling facts; response-time, unanswered, ownership, assignment, resolved and similar concepts wait for owner-designed workflow/events. Reading an alert or opening details proves no response.
- **Acceptance criteria:** Inspect every analytics panel and diagnostic fixture: no BR-11 correspondence or join key appears. Opening an enquiry/notification changes no inferred responded/resolved metric. Any unread example in the later mockup is labelled subject to approved workflow, not a new production state machine.
- **Dependencies:** BR-11; CF-015; CF-017; UI-002–UI-005; O-09; O-10.

## 7. Canonical dependencies and reconciliation register

These are inspected dependencies, not permission to modify another repository in this exercise. Tracked rules were inspected at `ireps-rules@878658ff83a03b15e1995075a61ad87fb1dc54aa`; schema baseline `ireps-schemas@a23486a36e9f2a3c313f3f4bec93f986419f9600` remains untouched. The private Web implementation reference is `ireps-web@25a5e2d`. The local governance draft is untracked, explicitly DRAFT, and is not represented as part of that rules commit.

| Ref | Existing source | Application / conflict requiring reconciliation |
| --- | --- | --- |
| E-01 | [Form validation — UI-R006 v1.3.0](C:/dev/ireps-rules/ui-rules/form-validation.md) | Immediate valid-and-dirty checks, conditional Other, no redundant progress/errors and matching frontend/backend validation. Implement one agreed contract/fixture set later; do not infer production constraints from the prototype. |
| E-02 | [Live data — UI-R008 v1.1.0](C:/dev/ireps-rules/ui-rules/live-data.md) | The entire writer/copy/mapper/subscription chain must remain current; missing is not zero. Applies to authorised operational lists and aggregates. GA4 cannot be claimed to stream instantly; its ingestion/freshness design remains O-08. |
| E-03 | [Registry tables](C:/dev/ireps-rules/ui-rules/registry-tables.md), especially shared sticky controls and sections 3–4, 11, 12A–12B | Reuse IrepsTable/MREAD interaction and pagination, visible cell controls, latest-update-first ordering and stable sorting. Do not invent a TalkToUs-specific table interaction. Received time remains visible even when sorted by last update. |
| E-04 | [Web data copy — WD-R001 v1.2.0](C:/dev/ireps-rules/ireps-architecture-rules/web-data-copy-rules.md) | The first answer must be authorised server data; shared cache/sign-out behaviour cannot bypass scope. Do not add a separate persistent public correspondence draft or GA4 credential cache by analogy. |
| E-05 | [Offline submit — OF-R001 v1.2.0](C:/dev/ireps-rules/ireps-architecture-rules/offline-first-submit.md) | This governs field-phone offline capture and queue processing. It does not authorise public TalkToUs offline receipt, 15-second copy, a new queue or MISSION SUCCESS wording. Preserve current-visit drafts; only backend acceptance confirms this public enquiry. |
| E-06 | [Authentication — AU-R001](C:/dev/ireps-rules/auth/auth-rules.md) | Existing active-account/sign-in restrictions remain. A link, route or role string alone is no authority. Verify actual SMARS SPU / Admin mapping; generic office/admin navigation is insufficient. |
| E-07 | [Firestore security requirements](C:/dev/ireps-rules/auth/firestore-security-rules.md) | Inspect direct clients, overlapping grants and privileged server writers independently. Its existing QA/notification collection grants are not a TalkToUs policy. New enquiry/audio access requires explicit canonical rules/schema and positive/negative tests. |
| E-08 | [Operation outcomes — UI-R010 v1.0.0](C:/dev/ireps-rules/ui-rules/operation-outcomes.md) | User-initiated operations require truthful final-outcome modal feedback; uncertain is not failed/succeeded. Do not add modals for passive streamed updates or change workflows. Final public confirmation/retry wording remains O-10. |
| E-09 | [Form text colour — UI-R004 v2.0.0](C:/dev/ireps-rules/ui-rules/form-text-colour.md) | Private form/search words follow the existing black-text standard and shared theme, with prescribed error/control signals. The preserved public dark v0.2 design has light text. Record this tension explicitly: no silent redesign of the approved public artifact, and no assumption its styling exempts private UI controls. Owner clarification is O-01. |
| E-10 | [Notifications Module v1](C:/dev/ireps-rules/collection-shape-rules/notifications.md) | This is a June 2026 DRAFT for controlled MREAD in-app assignment, excluding email and an admin notification dashboard from its own v1. It does not overrule the later TalkToUs three-channel decision. Canonical extension/reuse must be agreed; do not copy its proposed paths, types or states into TalkToUs as an approved schema. |
| E-11 | [Governance — GV-R001 v0.4.0](C:/dev/ireps-rules/governance/governance-rules.md) | The local untracked DRAFT describes Smars SPU/ADM and lineage. It is useful context, not proof of an approved/live TalkToUs grant. Verify against accepted governance and deployed facts; no new role or inferred MNG access. |
| E-12 | [Website/domain roadmap](../../IREPS_3D_WEBSITE_DEVELOPMENT_ROADMAP.md) and [workspace workflow](C:/dev/IREPS_WORKFLOW.md) | Preserve public/private domain separation and approved release baseline. The backend hosting/data-project placement remains open. After design acceptance, canonical rules first, schemas second, then authorised implementation/release workflow; no deploy in this documentation exercise. |
| E-13 | [Shared IrepsTable](C:/dev/ireps-web/src/components/table/IrepsTable.jsx) and [Web form theme](C:/dev/ireps-web/src/theme/formColors.js) | Implementation references for later mockup fidelity, not authority to edit source now. Reuse the established controls and verify visual behaviour against the actual office app. |
| E-14 | [Transaction shape — TR-R002](C:/dev/ireps-rules/transactions/transaction-shape-rules.md) | Canonical metadata describes server creation/update facts and corresponding capture facts. Resolve how a public anonymous enquiry records actors/capture without forging a staff identity or copying a transaction schema. Accepted IDs/times stay server-authoritative; schema design remains O-04/O-06. |

The historical public design v0.2 and verification report v0.2 say the voice recorder is the next separate exercise. They remain immutable. The owner's later v0.7 instruction supersedes that sequence: **private five-view UI mockup next after v0.7 acceptance**. The recorder is a separate later exercise, not commenced here.

No new production function name, Firestore collection/path, payload enum/field contract, index, permission role, notification state machine, provider retry algorithm or enquiry lifecycle has been allocated. Proposed safeguards above state obligations and measurable outcomes; architecture choices must be recorded in canonical rules/schemas after review.

## 8. Unresolved decisions and implementation prerequisites

These items do not reopen settled mandatory fields, reasons, Other/2,000-character/60-second limits, all four combinations, company address, three day-one channels or the five-view scope.

| Ref | Decision / dependency | Boundary until resolved |
| --- | --- | --- |
| O-01 | Public dark-form treatment versus canonical UI-R004; private shell/table/theme fidelity. | Preserve public v0.2 artifacts. Use established private Web standards in the next mockup; obtain a scoped owner decision before any public style exception/change. |
| O-02 | Additional text limits, Unicode character-count/normalisation details, exact email/telephone validation and supported international formats. | Do not invent limits or require +27. Client/server acceptance fixtures must agree; 200/2,000 remain the approved maxima. |
| O-03 | Separate shared recorder design: recording/playback/removal/re-recording, denied permission, existing-file selection, supported formats, maximum bytes, private upload/linkage, duration measurement and cleanup. | The 60-second maximum, optional/shared nature, private storage and explicit microphone action are fixed. No detailed recorder design/development now. |
| O-04 | Controlled endpoint and project placement; canonical enquiry/schema IDs/metadata; audio binding; payload/request caps; idempotency, reconciliation and partial-failure contracts. | Backend responsibilities are defined; no production function/collection/payload contract is invented. No public receipt before complete confirmed persistence. |
| O-05 | Public abuse-protection mechanism, thresholds and legitimate-user recovery. | Protection is mandatory; exact engineering controls need design, evidence and owner agreement. |
| O-06 | Verify existing SMARS SPU / Admin role identifiers, trusted active-account/provider facts, reporting scope and anonymous-capture actor conventions. | Observed SPU/ADM labels are not an access grant. Enforce the approved scope at every backend/data/audio boundary; do not add roles. |
| O-07 | Owner email, WhatsApp number and in-app account; any additional recipients; email/business sender/provider/templates; canonical notification extension; channel evidence, concurrency/retry/reconciliation and operator actions. | All three channels remain day-one requirements. Uncertain outcomes remain visible; no blind resend or assumed operator retry control. |
| O-08 | Exact metric definitions, conversions/cohorts/denominators, default/week reporting boundaries, GA4 property/API permissions, timezone, consent/event contracts, ingestion and freshness. | No analytics activation or credentials here. Non-identifying existing event vocabulary only; unavailable is not zero, operational lists stream. |
| O-09 | Final privacy/use notice, retention/deletion arrangements, protected audit retention and whether any reload persistence is wanted. | Current-visit draft preservation only; no persistent local correspondence, identity-to-analytics join or guessed retention period. |
| O-10 | Private UI navigation/layout; staff handling/history/unread semantics; any ownership/assignment/response workflow; final public confirmation/failure/retry wording. | Next exercise is the private mockup. Do not create enquiry statuses, assignment actions, response-time facts or an internal workflow simply to populate a screen. |

## 9. Documentation roadmap and review gates

1. **Completed baseline:** v0.6 business rules and public form design/prototype v0.2. Preserve their files and reports unchanged.
2. **Current deliverable:** v0.7 formal rules, shared business contract, stable rule register, traceability and measurable acceptance obligations. Submit for owner review and stop.
3. **Immediately after owner acceptance of v0.7:** build the **interactive private TalkToUs UI mockup** covering Overview Dashboard, Enquiry Register, Activity, Website Analytics and Notification Delivery. Follow existing iREPS Web visual/interaction standards and use realistic fictional data. Demonstrate the rule-defined views, data states, source/freshness, periods and privacy distinctions. No live enquiry/API/provider connections.
4. **Review the mockup with the owner:** settle proposed layouts, navigation, metric presentations and any explicitly raised workflow decisions. A mockup is not production implementation approval by itself.
5. **Later, separately instructed work:** shared recorder exercise and outstanding architecture/provider/validation decisions. Their detailed design is not started here. Production implementation starts only after the owner has reviewed and approved the rules and UI mockup, with relevant remaining prerequisites resolved and canonical rules/schema work in the required sequence.

The [website roadmap](../../IREPS_3D_WEBSITE_DEVELOPMENT_ROADMAP.md) records this same current ordering. Historical next-recorder statements remain part of their dated evidence; they are superseded only for sequencing, without rewriting their contents.

## 10. v0.6 preservation and acceptance traceability

Every v0.6 section is accounted for below. Rules share section 3 rather than maintaining conflicting client/server field tables.

| v0.6 source section | Preserved meaning | v0.7 responsibility / acceptance coverage |
| --- | --- | --- |
| 1 — Purpose/authority | Primary lounge image/movie, bottom-left socials, immutable history, agreed scope. | Sections 1–3, 9, 11; FORM-001, FORM-013, UI-006. |
| 2 — Opening/address | Single glass invitation, one overlay form, immediate access, close does not submit; company office only. | BR-01/BR-07; FORM-001, FORM-014. |
| 3 — Fields | Separate mandatory name/surname/organisation/email/reason; conditional Other; supplied-phone checks; optional message/voice and limits; no invented constraints/ownership proof. | BR-02; FORM-002–FORM-006, FORM-009; CF-002–CF-004. |
| 4 — Other/combinations | Six reasons, nonblank trimmed Other with counter/200 maximum, inactive omission; all four text/voice combinations. | BR-03/BR-04; FORM-003, FORM-005, FORM-006; CF-002, CF-003. |
| 5 — Shared voice | Same entry/attachment, explicit microphone action, lounge audio separation, private clip and 60-second maximum; detailed design remains separate. | BR-05; FORM-007; CF-004, CF-016; O-03 and section 9. |
| 6 — Draft/receipt | Current-visit preservation, failure retention, complete private audio/linkage before success, clear only on success, Return to lounge, no fake production prototype. | BR-06; FORM-008, FORM-010–FORM-013; CF-007–CF-009; section 11. |
| 7 — Destination/access | Private Firestore/audio, public create boundary without private reads/changes, verified SMARS audience, stream, canonical design first. | BR-08; CF-001, CF-006, CF-015, CF-016, CF-018; UI-002, UI-007, UI-008. |
| 8 — Notifications | All three day-one owner channels, newly accepted only, duplicate-safe durable processing, private alerts/links, separate outcomes/attempts/uncertainty, launch proof. | BR-09; CF-008, CF-010–CF-014; UI-003, UI-005. |
| 9 — Private management/metrics | Five private views; Firestore versus GA4, whole-query totals, SAST, freshness, compatible denominators, workflow evidence, live operational chain. | BR-10; CF-019, CF-020; UI-001–UI-012. |
| 10 — Analytics/privacy | Distinct interactions/confirmed outcomes, existing vocabulary, no private content or enquiry/file join identifiers; opening source identifies the glass invitation. | BR-11 and section 3.4; FORM-015, FORM-016; CF-017, CF-020; UI-003, UI-004, UI-012. |
| 11 — Open decisions | Recipients/providers/UI/GA4/recorder/roles/schema/workflow/additional validation/privacy still explicit. | Section 8, O-01–O-10; no unresolved choice becomes a production contract. |
| 12 — Version history | Historical snapshots preserved; current alias matches versioned current rules; source revision registered. | Sections 1–2 and 11; README and v0.7 verification report. |

### Future acceptance evidence matrix

These are required future checks, **not tests run against unimplemented components in this documentation task**.

| Check set | Rules exercised | Measurable evidence required |
| --- | --- | --- |
| Public form cases | FORM-001–FORM-016 | Glass entry, in-form voice attachment, all mandatory fields, Other off/on/blank/200/201, message absent/2,000/2,001, independent optional phones, all four text/voice combinations, draft/keyboard/mobile, duplicate sending, true/failed/uncertain outcomes, privacy-safe events. |
| Backend bypass and integrity cases | CF-001–CF-009 | Tampered direct requests, matching boundary validators, 60-second and over-limit real audio, format/size checks once agreed, concurrent/replayed requests, lost response and each partial-failure boundary. One accepted record, correct received facts, private linked clip and no false success. |
| Notification reliability cases | CF-010–CF-014; UI-005 | One logical notification per approved recipient/channel, all three configured channels, backend continuation after browser close, duplicate triggers, independent failures, safe retries and uncertain provider outcomes with durable history. |
| Authorisation/privacy/environment cases | CF-015–CF-018; CF-020; UI-007; UI-012 | Approved positive and forbidden direct/client/server/subscription/audio/property/environment cases; no private data or secrets in public assets, inappropriate logs or analytics. |
| Reporting and private UI cases | CF-019; CF-020; UI-001–UI-012 | Five-view fictional mockup review first; later complete-query totals, source/period/freshness, SAST boundary fixtures, live changes through aggregates, unavailable versus zero, compatible conversion cohorts and no inferred staff responses. |

## 11. Revision and integrity control

| Version | Date | Record |
| --- | --- | --- |
| 0.8 | 13 December 2026 | One left-hand glass form entry replaces the two contact pills. Voice attachment remains available inside the form. |
| 0.7 | 12 December 2026 | Formalises FORM/CLOUD FUNCTION/UI responsibilities, shared business requirements, document-scoped stable rule IDs, measurable acceptance criteria, canonical dependency/conflict register and the owner-directed next private UI mockup. No production implementation or new workflow approved. |
| 0.6 | 12 December 2026 | Completed business requirements/public design v0.2 baseline; immutable snapshot and SHA-256 above. |
| 0.5–0.1 | 11–12 December 2026 | Historical snapshots, original source revisions and prior decisions remain in the README register and versioned files, unchanged. |

The [form register](README.md#integrity) records the current equivalence and historical verification. See the [v0.7 verification report](talk-to-us-form-verification-v0.7.md) for the previous baseline.

**Review position:** The lounge entry is owner-approved. The architecture review and implementation decisions outside this change retain their recorded status.
