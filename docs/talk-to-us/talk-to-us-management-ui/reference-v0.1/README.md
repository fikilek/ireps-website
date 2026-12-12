# iREPS TalkToUs — Private Management UI Mockup v0.1

**Status:** Design prototype for owner review; not production code or a v0.7 acceptance record.

Open `talk-to-us-management-ui-mockup-v0.1.html` in Chrome or Edge. The file is self-contained, including sample audio; no server or network connection is needed. The suggested local destination is `C:\dev\ireps-website\docs\talk-to-us\talk-to-us-management-ui\` (proposed, not created in the local repository).

## Design basis

- Owner-provided Form Rules v0.6, sections 7–10, in `talk-to-us-form(1).zip`; all agreed field requirements, all three new-enquiry notification channels, privacy, separate data sources, and SAST reporting are retained.
- Existing iREPS Web console styling: [App.css](https://github.com/fikilek/ireps-web/blob/main/src/App.css) and [AnomaliesDashboardPage.css](https://github.com/fikilek/ireps-web/blob/main/src/pages/dashboard/AnomaliesDashboardPage.css). The navy navigation, blue controls, light background, cards, muted typography and teal charts are adapted for this stand-alone module; it is not a pixel-exact replica of the whole application shell.
- The final v0.7 rules were not supplied. Reconcile the design against the accepted v0.7 before implementation.

## Five views

1. Overview: sample GA4 audience and page views, Firestore accepted-enquiry totals, reasons, attachments, recent enquiries and channel outcomes.
2. Enquiry Register: date filters, search, reason and attachment filters, pagination, private details, sample audio and activity. Opening an enquiry does not infer response or handling status.
3. Activity: operational events separate from aggregate, non-identifying website summaries.
4. Website Analytics: page views, traffic trend, acquisition, device, movie milestones, form and voice engagement and social clicks. User totals deduplicate fictional sample users; funnel counts use a compatible same-session cohort. No Firestore/GA4 cross-cohort conversion claim.
5. Notification Delivery: one record per enquiry/channel, evidence details, provider acceptance distinguished from confirmed delivery and in-app availability. No production resend action or handling workflow is assumed.

## Interactions and limitations

- Choose Today, Last 7 days or Last 30 days. Dates are fixed to the fictional snapshot on 12 December 2026. GA4 sample reports through 11 December, with today's processed report unavailable.
- Simulate new enquiry adds one local fictional record and three queued channel jobs. Changes reset on reload. This is not real streaming or delivery.
- Simulate GA4 error / Restore GA4 sample demonstrates unavailable-report state independently of enquiry data.
- An embedded synthetic speech clip is playable in voice-bearing fictional enquiry details. It is not a real recording, private-storage integration or recorder implementation.
- No actual authentication, permissions, storage, data collection, analytics, notifications, network calls, user identity or operational changes occur. Real role mapping, reporting access, lifecycle, retry actions, metric definitions and data contracts are still to be approved.

## Verification

Chromium via Playwright loaded the self-contained HTML using page.set_content (the test environment blocks file URL navigation). Checks passed: all five navigation views, seven/30-day filters and today's missing GA4 report, voice attachment filter and audio metadata load, detail dialog close via Escape, search no-results state, clearing filters, activity separation, GA4 unavailable/restore, notification attention filtering and evidence dialog, simulated new enquiry increments count and creates three queued channel jobs, no document-level overflow at desktop and 390px mobile widths across all five views. No JavaScript page errors or external HTTP(S) requests were observed. Tables intentionally scroll horizontally on narrow screens. These are prototype checks, not accessibility certification or production acceptance tests.
