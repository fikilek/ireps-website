# iREPS TalkToUs Form — Rules

**Version:** 0.5  
**Date:** 12 December 2026  
**Status:** Owner-confirmed form decisions, with outstanding design items identified below  
**Location:** `C:\dev\ireps-website\docs\talk-to-us\talk-to-us-form\talk-to-us-form-rules.md`

## 1. Purpose and authority

This document records the latest owner-directed rules for the TalkToUs enquiry form, submission notifications and private management UI, including website statistics, activity and analytics. Where an earlier form draft differs, the confirmed decisions here take precedence. Outstanding design items remain proposals and must be settled before production implementation.

The existing v0.1 form design, HTML preview and mobile screenshot remain preserved. They predate the latest field, notification and management UI decisions and must not be treated as an exact representation of these rules.

The room continues to follow the [primary lounge image](../iREPS%20TalkToUs_%20Futuristic%20Lounge%20Connection.png) and [movie script v0.3](../talk-to-us-movie-script-v0.3.md). This file records the agreed design scope; it does not authorise application implementation or deployment.

## 2. Opening the form

- The main **Open Form** button and the floating glass **Leave Feedback or Request a Discussion** button open the same TalkToUs form.
- The floating glass feature is one clickable invitation button. Editable fields appear only after the form opens.
- Render the form and its controls as readable website elements above the room video.
- Visitors can use the form without waiting for the cinematic introduction to finish.
- Closing the form must not submit an enquiry.

### iREPS office address

Display the **iREPS office address** as read-only company contact information alongside the TalkToUs form. The owner confirmed the address on 12 December 2026:

> 7 Gold Reef Rd, Reef Business Park Suite 6C, Ormonde, Johannesburg, 2091

The address belongs in the form's contact-information display. It is not a visitor-address input and must not be added to required visitor fields, visitor-field validation or submitted enquiry data. Preserve this owner-approved address; line wrapping and spacing may be adapted for readability without changing its content.

## 3. Required identity and optional contact fields

| Field | Requirement | Rule |
| --- | --- | --- |
| Name | Required | A separate field for the visitor's name. |
| Surname | Required | A separate field for the visitor's surname. |
| Email address | Required | The primary contact method; required for every enquiry reason, including feedback. |
| Voice-call phone number | Optional | A separate telephone number for voice calls. |
| WhatsApp number | Optional | A separate WhatsApp contact number; neither telephone field is compulsory. |
| Voice clip | Optional | An optional attachment using the same voice-clip feature as the main TalkToUs page. |

- Replace the earlier combined **Full name** field with **Name** and **Surname**.
- Name, surname and email remain required when the visitor selects **Provide feedback** or attaches a voice clip. There is no exception permitting these fields to be omitted for feedback.
- Store name and surname separately. Keep the voice-call phone number and WhatsApp number separate; do not assume they are the same number.
- Blank or whitespace-only values do not satisfy required text fields. Email must have a valid email format; format validation does not establish ownership of an address.
- Exact validation limits and canonical field identifiers remain to be agreed. Do not invent a production schema from this table.

## 4. Enquiry reason and Other

Retain the six reviewed reason choices:

1. Request a discussion.
2. Request an iREPS demonstration.
3. Ask a question.
4. Provide feedback.
5. Explore a business partnership.
6. Other.

When the visitor selects **Other**, reveal an additional text input so they can describe their reason. This is a distinct reason-description input, not a replacement for the main message field. Show this additional input only for **Other**.

Whether the Other description is compulsory, its final label and its length limit remain to be settled. The free-text Other description is private enquiry content and must not be sent to analytics.

The earlier draft's Municipality / Organisation field and written-message field remain design context. Their final requirements, limits and whether a voice clip can replace the written message are still to be agreed. A voice clip never removes the required name, surname and email fields.

## 5. Optional shared voice clip

- Include an optional voice-clip attachment area in the form.
- The form attachment and the main page's **Send Voice Clip** action use the same recording experience and audio handling. Do not design them as unrelated features.
- Selecting a voice action does not itself submit the form. The visitor must deliberately submit their enquiry.
- Request microphone access only after an explicit recording action, not merely because the page or form opened.
- Keep the room's music and dialogue from interfering with microphone recording.
- Store submitted audio privately, with its reference and relevant metadata in the Firestore enquiry record. Never place audio contents in analytics.
- Recording controls, attachment review/removal, permitted file formats, duration and size limits, and whether existing audio files may be selected require the detailed recorder design. No particular limit or upload policy is approved by this file.

## 6. Draft preservation, submission and confirmation

The owner has confirmed the following behaviour:

1. Preserve unfinished input when the form is closed and reopened during the current page visit.
2. Retain the entered information if sending fails so the visitor can correct or retry it.
3. Confirm receipt only after the backend confirms successful storage. Clicking Send alone is not proof of receipt.

Apply the preservation rule to the selected reason, Other description, identity/contact fields, written message and any selected voice attachment. Browser reload persistence and long-term local storage are separate decisions; do not assume either has been requested.

A successful enquiry with an attached voice clip requires the intended audio to be stored privately and linked to the enquiry successfully. Do not present a partial audio/message failure as complete success.

The current draft proposes clearing the submitted draft after success and offering **Return to lounge**. Final success/failure wording, retry handling and detailed submission behaviour remain subject to design review.

## 7. Submission destination and access

- Submitted enquiries go to a private Firestore collection/register.
- Public visitors can submit enquiries, but must not be able to read or list other enquiries or update/delete stored submissions.
- Voice files are held in private storage and referenced by the enquiry record.
- The owner's intended internal audience is **SMARS SPU / Admin**. Verify the exact existing role identifiers and scope rules before defining permissions; do not infer whether this denotes one role or multiple roles, and do not create new roles.
- The internal enquiry register must stream authorised changes, in accordance with the shared iREPS live-list rule.
- The collection name, canonical schema, submission endpoint, access-rule implementation and internal handling workflow remain to be designed. Record those decisions in the canonical iREPS rules and schemas before application implementation.

## 8. New-enquiry notifications — all three channels from day one

The owner confirmed on 12 December 2026 that **email, WhatsApp and in-app notifications are all required from day one, for new enquiries only**. None of these channels is deferred to a later phase by this decision.

### Trigger and recipients

- Notify the owner when a new enquiry has been successfully saved to Firestore, including successful private storage/linking of any attached voice clip.
- Notify for the first accepted submission of an enquiry only. Later edits, handling/status changes, reads, notification-delivery updates, background retries and unfinished drafts must not generate another new-enquiry alert.
- A visitor retrying the same accepted submission must not create duplicate enquiries, inflate statistics or generate another set of notifications.
- The required recipient is the owner through the configured owner email address, WhatsApp number and in-app account. Confirm these recipient details before implementation; do not infer them from the visitor's form fields or assume every authorised register user is an alert recipient.
- Any additional recipients and their permissions require a separate owner decision.

### Required channels

| Channel | Day-one requirement |
| --- | --- |
| Email | Send an alert for each new enquiry to the approved recipient email address, with a secure link to open the enquiry. |
| WhatsApp | Send an alert for the same new enquiry to the approved WhatsApp recipient using a configured business messaging integration. |
| In-app | Create an unread notification/indicator in the signed-in iREPS application, with a direct link to the enquiry. |

Keep external alerts brief: enquiry reason, received time, whether a voice attachment is present and a secure link. The full contact details, message and audio remain in the private register. Opening the link must enforce sign-in and the same enquiry access rules; possession of the link does not grant access.

### Reliable saving and delivery

- Saving the enquiry and recording durable notification work must be coordinated so a confirmed saved enquiry cannot be silently omitted from notification processing. Exact transaction, trigger and outbox design remains to be specified.
- Delivery runs on the backend and must continue after the visitor closes the page. Browser-only notification sending does not satisfy this rule.
- Visitor submission confirmation follows successful enquiry persistence; it does not have to wait for email or WhatsApp delivery.
- Process each enquiry/recipient/channel combination with duplicate protection. Firestore events may be delivered more than once; do not assume exactly-once trigger execution.
- Record delivery attempts, timestamps and outcomes separately for each channel. Failed alerts do not remove or invalidate the saved enquiry.
- Retry only where safe. Record uncertain delivery outcomes rather than blindly resending and claiming delivery. Provider acceptance, confirmed delivery and user reading are different evidence; do not report one as another.
- Show delivery failures or unresolved outcomes in the private UI so an authorised operator can see that attention is needed. Detailed retry policy and operator actions remain to be designed.
- Day-one acceptance must verify all three channels under the approved configuration. Do not describe an email-only or two-channel implementation as meeting the agreed launch scope.

Sender identities, recipient configuration, WhatsApp provider/business sender setup and applicable notification-template requirements remain implementation prerequisites to settle.

## 9. Private TalkToUs UI — enquiries, statistics, activity and analytics

The signed-in iREPS application at **app.ireps.co.za** must include a private TalkToUs management area combining submitted enquiries with website statistics, activity, analytics and notification delivery information. The public reception page must not expose this internal information.

Access remains restricted to the owner's authorised SMARS SPU / Admin audience using verified existing role identifiers and scope rules. Enforce access on backend data and private audio as well as navigation. Viewing aggregate statistics must not bypass the approved audience restrictions.

The following view contents are in scope. The names below describe their purpose; precise navigation labels, routes, layout and workflow actions still require detailed UI design.

| View | Required contents |
| --- | --- |
| Overview | Website audience/page-view summaries and saved-enquiry totals for the selected period, enquiry-reason breakdowns and voice-attachment counts. |
| Enquiries | A streaming register of submitted forms. Selecting an enquiry opens its submitted contact details, reason/Other description, message, optional private voice playback and available handling history. |
| Activity | Recent saved enquiries, authorised staff actions and notification activity, plus non-identifying summaries of website interactions. Distinguish operational audit events from website analytics. |
| Website analytics | Popular pages, traffic sources, device categories and the measured journey through the reception movie, form opening, voice interaction, social clicks and confirmed submission. |
| Notification delivery | Per-enquiry/per-channel delivery attempts, timestamps, outcomes and failures for email, WhatsApp and in-app notifications. |

### Statistics and data sources

- **Firestore is authoritative for saved enquiries**, attachment counts and recorded handling/delivery activity. Count actual accepted enquiries, not Send clicks or notification jobs.
- **Google Analytics 4 supplies website audience and behaviour reporting.** Cover the public website and the TalkToUs experience; do not mix development/testing activity or operational-app traffic into public website performance totals.
- Present website visitors/users, sessions, page views, enquiry totals, enquiry reasons and measured interaction/completion trends where supported by the approved reporting configuration.
- A voice clip attached to a written message is part of one enquiry, not a second enquiry.
- Totals must represent the full authorised date range/query, not just the rows loaded in a paginated table.
- Define each conversion/completion metric and its denominator before implementation. Do not divide all Firestore enquiries by a different GA4 measurement cohort and present the result as an exact conversion rate.
- Display source, reporting period and data freshness for analytics panels. Website analytics and Firestore enquiry counts can differ because they measure different things and analytics collection/reporting is subject to the approved configuration.
- GA4 recent-activity and processed reports are reporting data, not a promise of instantaneous tracking of every person or click. Show the latest available report time; do not present unavailable or failed reporting as zero activity.
- Use consistent date filters and **Africa/Johannesburg (SAST)** reporting boundaries. Align the analytics property's reporting timezone as part of configuration verification.
- Response-time, unanswered-enquiry and similar handling metrics require agreed staff workflow events. Do not infer a response from opening an enquiry, reading an alert or changing an unrelated field.

### Streaming, privacy and implementation boundary

- Enquiry, operational activity and in-app notification lists must stream authorised underlying changes automatically while open, following the iREPS live-list standard.
- Analytics panels use the latest provider reporting data and must label its freshness. The reporting ingestion/refresh approach remains to be designed; this requirement does not approve polling as a substitute for streaming operational lists.
- Present website activity as approved non-identifying measurements. Do not connect names, contact details, private messages, audio or enquiry identifiers to a visitor's analytics history.
- The detailed screen design, metric definitions, GA4 property/API access, reporting credentials, data-ingestion approach, staff workflow and access tests remain to be agreed before implementation. The approved scope is one private area containing these capabilities, not a new public dashboard.

## 10. Analytics and private enquiry content

Measure interactions and confirmed outcomes separately. Form opening, form engagement, voice interaction, successful submission and failed submission are distinct events. Keep the existing event vocabulary aligned with the website's analytics design.

Do not send the following to analytics:

- Name or surname.
- Email address, voice-call phone number or WhatsApp number.
- Organisation names, written messages or the Other description.
- Voice recordings, their contents or identifying file references.
- Enquiry document IDs or other identifiers that link analytics back to private correspondence.

Analytics may distinguish which of the two form-opening buttons was used using an approved non-personal source value. Do not emit successful-submission events before backend confirmation, or count a voice attachment as an additional enquiry merely because it accompanies a written message.

Detailed event contracts and the website privacy/analytics configuration remain to be agreed. Present the approved analytics and enquiry statistics within the private TalkToUs UI described in section 9.

## 11. Outstanding design decisions

- Owner recipient email address, WhatsApp number and in-app account; any additional alert recipients.
- Email/WhatsApp sender configuration, selected WhatsApp integration, applicable templates and channel-specific delivery/retry policies. All three channels remain required from day one.
- Detailed private TalkToUs screen/navigation design, metric definitions, reporting period controls, GA4 property/API access and analytics ingestion/freshness handling.
- Whether the Other description is required; final labels and text-length limits.
- Final Municipality / Organisation and written-message requirements, including the relationship between a written message and an optional voice clip.
- Recorder controls, file selection, audio duration, file size and format limits.
- Exact existing SMARS SPU / Admin role mapping and authorised scopes.
- Firestore collection/schema, private audio references and the internal enquiry-handling workflow.
- Final privacy notice, retention arrangements, analytics configuration and submission-outcome wording.

These open items must not be silently treated as owner-approved product behaviour.

## 12. Revision history

| Version | Date | Change |
| --- | --- | --- |
| 0.5 | 12 December 2026 | Adds owner-approved day-one email, WhatsApp and in-app notifications for new enquiries only, reliable delivery records and the private TalkToUs enquiry/statistics/activity/analytics UI. Earlier revisions remain preserved in Git history. |
| 0.4 | 12 December 2026 | Records the owner-confirmed iREPS office address: 7 Gold Reef Rd, Reef Business Park Suite 6C, Ormonde, Johannesburg, 2091. Removes the outstanding address-confirmation item; earlier revisions remain preserved in Git history. |
| 0.3 | 12 December 2026 | Corrects the address requirement following owner clarification: display the SMARS office address as company contact information; remove the visitor office-address field. Exact address wording awaits owner confirmation. Earlier revisions remain preserved in Git history. |
| 0.2 | 11 December 2026 | Initially interpreted Office address as a visitor field. That interpretation was corrected by the owner and superseded by v0.3. |
| 0.1 | 11 December 2026 | First form-rules register: conditional Other input; separate required name/surname/email; optional voice-call phone and WhatsApp numbers; optional voice clip shared with the main page; preserved drafts and backend-confirmed success. |
