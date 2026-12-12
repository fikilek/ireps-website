# TalkToUs private management UI design

**Current design: [interactive mockup v0.2](talk-to-us-management-ui-mockup-v0.2.html), owner-approved on 12 December 2026.**

Open the HTML in Chrome or Edge. It is self-contained, including the supplied synthetic sample audio, and needs no account, server or network connection. All records and measurements are fictional.

The owner authorised moving to UI design on 12 December 2026 and provided the ChatGPT v0.1 ZIP as a suggestion. After reviewing v0.2, the owner confirmed **“im happy with the UI”**. The [approval record](talk-to-us-management-ui-approval-v0.2.md) binds that acceptance to the exact unchanged HTML and its source revision. Remaining workflow/engineering choices retain their previous status.

## Approved UI coverage

- **Overview:** website performance, accepted enquiries, reasons, voice and notification summaries.
- **Enquiry Register:** search, filters, sorting, complete-query totals, shared pagination and enquiry details.
- **Activity:** operational records separated from aggregate website measurements.
- **Website Analytics:** traffic, sources/devices, movie/form/voice/social engagement and measured submission reporting.
- **Notification Delivery:** independent email, WhatsApp and in-app outcomes with read-only attempt evidence.

Use the date presets, search/filter controls, table headings, page controls and enquiry reference buttons. The details drawer supports Escape and includes clearly labelled synthetic audio for voice-bearing examples.

Open **Preview scenarios** to explore loading, empty enquiry data, unavailable GA4, restricted access or a new local fictional enquiry. These are preview controls, not proposed production actions. Changes reset on reload; no real enquiry or notification is created.

## Design versions and provenance

| Version | Source | Position |
| --- | --- | --- |
| [v0.2](talk-to-us-management-ui-mockup-v0.2.html) | `427acae` | Current owner-approved UI design, 12 December 2026; aligned with Form Rules v0.7 and existing Web standards. |
| [Supplied v0.1](reference-v0.1/talk-to-us-management-ui-mockup-v0.1.html) | Owner-supplied ZIP | Preserved unchanged as reference, together with its original README and nine screenshots. Its stated basis was v0.6. |

The first v0.2 content revision is **427acae030316a3a7de55d2be76b5b7d69eeb542**. This register is committed afterward to avoid a self-referential commit hash. The original ZIP remains unchanged in Downloads; its full SHA-256 and all eleven entry hashes are in the verification report.

Current HTML SHA-256:

`DB36753FB77A088E7CBDCE0163A43DEA65A76966B742C4B2D2D1315CC0645E48`

## Review notes and evidence

- [Design note and UI-001–UI-012 coverage](talk-to-us-management-ui-design-v0.2.md).
- [Verification report and source integrity ledger](talk-to-us-management-ui-verification-v0.2.md).
- [37 browser checks and observed evidence](verification/browser-verification-v0.2.json).
- [Desktop overview](screenshots/overview-desktop-v0.2.jpg).
- [Desktop register](screenshots/enquiry-register-desktop-v0.2.jpg).
- [Enquiry details](screenshots/enquiry-detail-desktop-v0.2.jpg).
- [Website analytics](screenshots/website-analytics-desktop-v0.2.jpg).
- [Notification delivery](screenshots/notification-delivery-desktop-v0.2.jpg).
- [Mobile overview](screenshots/overview-mobile-v0.2.jpg).

## Scope and remaining decisions

This illustrates the private management module for app.ireps.co.za. It does not change the public lounge, public form, historical rules or movie. Existing [Form Rules v0.7](../talk-to-us-form/talk-to-us-form-rules-v0.7.md) remain the business/architecture baseline; no versioned rules or current-rule bytes changed.

No production Firebase, authentication, private storage, streaming, GA4, messaging or microphone connection exists. The standalone drawing illustrates shared Web controls; later production work must reuse the actual shared components and prove permissions/streams.

The v0.7 open decisions remain open. In particular, this design introduces no enquiry assignment/lifecycle, response-time calculation or production retry action. Unread/handling behaviour, final metrics, reporting conventions and live integration choices require their separate review.

Preserve supplied v0.1 and approved v0.2 artifacts when creating the next design revision. Record future agreed refinements in a new version. UI approval is complete; the remaining rules/design prerequisites and canonical rules/schema/release sequence still apply before production work.
