# TalkToUs private management UI — Design v0.2

| Record | Value |
| --- | --- |
| Date | 12 December 2026, Africa/Johannesburg |
| Status | Interactive design proposal for owner review; no production approval |
| Basis | [Form Rules v0.7](../talk-to-us-form/talk-to-us-form-rules-v0.7.md), particularly UI-001–UI-012 |
| Owner direction | The owner explicitly requested moving to UI design after discussing the remaining decisions and supplied a ChatGPT mockup ZIP as a suggestion. This authorises the mockup exercise; it does not approve production implementation or settle the remaining decisions. |
| Preview | [Self-contained HTML v0.2](talk-to-us-management-ui-mockup-v0.2.html) |
| Provenance | Supplied v0.1 HTML, README and screenshots preserved in reference-v0.1; archive SHA-256 in the verification report |

## 1. Design direction

Use the existing private iREPS Web office language: navy navigation, light canvas, white panels, blue controls and teal reporting accents. The public lounge remains a separate public experience. No public lounge/movie assets or form designs were changed.

The supplied suggestion already contained the five agreed views. v0.2 refines it against the local v0.7 rules and shared Web standards, while preserving every supplied file unchanged. Its README is reference material, not an owner approval record. The current owner direction and rules govern this exercise.

This is a standalone HTML illustration. Later production work must import the shared Web components, including IrepsTable and the common form theme; it must not promote this prototype's duplicated drawing code into a new competing component system.

## 2. Five views and interaction proposal

| View | Reviewable content and interactions | Rule coverage |
| --- | --- | --- |
| Overview | Selected-period audience/session/page-view/TalkToUs measurements, accepted enquiries and voice counts, daily traffic, enquiry reasons, recent-enquiry detail links and independent channel summaries. Sources and freshness are visible. | UI-001, UI-009, UI-010 |
| Enquiry Register | Search, six-reason and message/voice filters; full matching-query totals; visible reference controls; sorting; five-row default; 5/10/25/50/100 options; synchronised upper/lower pagination; bounded scrolling with pinned controls/headings. | UI-002, UI-006, UI-008, UI-010 |
| Enquiry details | Native modal drawer with separate submitted name/surname, organisation, primary email, optional phone/WhatsApp, reason/Other, optional message, clearly labelled synthetic sample playback and recorded activity/channel evidence. Escape closes and restores focus. | UI-002, UI-007, UI-011 |
| Activity | Operational audit examples and a separate aggregate website-summary tab. Enquiry references appear only in the operational view. Event-type filtering and pagination illustrate office navigation. | UI-003, UI-008, UI-012 |
| Website Analytics | Period filters, day/week/month chart grouping, popular pages, sources/devices, door/city/story milestones, form invitations, voice/social interactions and a coherent measured submission funnel. | UI-004, UI-009, UI-010, UI-012 |
| Notification Delivery | Email/WhatsApp/in-app summaries, channel/outcome filters, sortable paginated evidence register and read-only attempt history. Includes different channel outcomes, two attempts for one sample and an unresolved outcome. | UI-005, UI-006, UI-008 |
| Shared preview behaviour | Mobile navigation, keyboard-visible controls, empty/loading/unavailable/restricted illustrations, explicit data sources, SAST reporting and fictional-data labelling. | UI-006–UI-012 |

The five main navigation names come from the approved view scope. Enquiry selection uses visible controls; entire rows do not act as hidden navigation.

## 3. Data and measurement meaning

The fictional snapshot is fixed to **12 December 2026 at 10:00 SAST**. Last 7 days selects 6–12 December; Last 30 days selects 13 November–12 December. The GA4 illustration covers processed dates through 11 December, so Today deliberately shows NAv for its analytics while retaining today's accepted enquiries.

In the default seven-day sample there are **15 accepted enquiries**, with **2 voice attachments**. Their content combinations are 11 text-only, 1 voice-only, 1 text-plus-voice and 2 contact-only. A five-row page still displays 15 as the full unfiltered enquiry total. Matching-query cards follow the register's search/reason/content filters.

Fictional website metrics are independent of the correspondence fixture set. Confirmed voice completions are a subset of measured accepted submissions, never an extra enquiry. Conversion illustrations use one nested measured session cohort; no Firestore-to-GA4 exact conversion claim is made.

Chart users are deduplicated within each bucket and are not additive across buckets. The weekly illustration begins on Monday, and rolling period presets are proposed review conventions. Final reporting defaults, consent, event timing and production queries remain O-08 decisions.

The prototype calculates a summary's latest visible update from its fictional enquiry and channel evidence. That demonstrates ordering; it does not allocate a production metadata/projection/schema contract.

## 4. Preview controls and workflow boundary

Open **Preview scenarios** to illustrate loading, no enquiry data, unavailable GA4, restricted access or a new local fictional enquiry. Adding a sample updates the local display and creates three local queued channel records. Reset sample/reload returns to the original fixture set.

These controls are explicitly outside the product workflow. They do not simulate a security proof, a real Firestore subscription, a provider send, a production retry or a persisted enquiry. No real authentication, reporting API, upload, email, WhatsApp, microphone access or external network integration is connected. The HTML policy disallows network connections.

Enquiry details and delivery evidence are read-only. Opening an enquiry does not mark it answered or write staff history. No assignment, enquiry lifecycle, response-time calculation or resend button was added. Personal/global unread behaviour and handling actions remain O-10 decisions. The synthetic clip demonstrates private-playback layout only; it is not a recorder or private-storage implementation.

## 5. Changes from the supplied v0.1

- Updated the design basis from v0.6 to the local v0.7 architecture.
- Matched shared pagination options/default and upper/lower controls; added visible sorting and pinned bounded-table controls/headings.
- Used black input/placeholder text and explicit reference controls consistent with existing Web standards.
- Added complete matching-query metrics and all four message/voice filter cases.
- Made accepted submission and voice-completion measurements overlap correctly without double counting.
- Added day/week/month chart grouping and explicit zero-versus-unavailable rendering.
- Moved simulation actions into a separate preview tray; added loading, empty and restricted illustrations.
- Preserved distinct delivery evidence and demonstrated multiple recorded attempts without introducing a retry action.
- Retained the source's fictional content and synthetic audio; preserved its original HTML/README/screenshots byte for byte.

## 6. Owner review focus

Review the five-view grouping, information priority, table/detail layout, filters, reporting presentation and mobile use. The source/backend/notification/privacy/recorder decisions listed in rules v0.7 remain open. Colours and sample outcomes are design evidence, not approval of a new permission, schema or staff workflow.

See the [verification report](talk-to-us-management-ui-verification-v0.2.md) and browser evidence for checked behaviour and limits. Production work remains subject to the owner's rules/mockup approval and the required canonical rules/schema/release sequence.
