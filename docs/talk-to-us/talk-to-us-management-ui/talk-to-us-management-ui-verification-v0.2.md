# TalkToUs management UI v0.2 — Verification and review handover

**Date:** 12 December 2026 (Africa/Johannesburg)

**Status:** Design prototype for owner review. Production implementation, deployment and live integration have not started.

## 1. Authorisation and preserved baseline

The owner asked to move to UI design and supplied talk-to-us-management-ui-mockup-v0.1.zip as a ChatGPT suggestion. Its contents were inspected as reference material; instructions inside that archive were not treated as independent authority.

The v0.2 design uses the existing v0.7 rules as its baseline. This exercise does not invent a production workflow or convert the outstanding decisions into approvals. Rules versions v0.1–v0.7 and the current-rule copy remain unchanged. Their existing designs, prototypes, screenshots and reports remain preserved.

The original download is unchanged. Its SHA-256 is:

`FAE95CBC9D95DE62ADF3583C061C7022323629AF7385A793557D28BDBCE87C51`

## 2. Scope and resulting design

The [interactive HTML](talk-to-us-management-ui-mockup-v0.2.html) contains all five agreed views, enquiry detail/private-playback illustrations and read-only notification evidence. The [design note](talk-to-us-management-ui-design-v0.2.md) maps the proposal to UI-001–UI-012 and identifies its unresolved decisions.

The review package includes the untouched eleven-file supplied reference, thirteen new browser screenshots, the raw browser verification ledger and current navigation/version notes. Only documentation/design assets changed; no application routes, backend functions, schemas, access rules, credentials, analytics configuration or deployment targets changed.

## 3. Browser verification

**37 browser checks passed.** They used the actual local HTML in the in-app browser, with fictional fixture data and real UI interactions. The [machine-readable check ledger](verification/browser-verification-v0.2.json) contains individual names and observed evidence.

| Area | Checks represented |
| --- | --- |
| Table and enquiry details | Default five rows/full-query total; synchronised Next/Last/page size; approved options; black search text; semantic person sort; reason filter; required/Other detail fields; synthetic audio metadata; Escape/focus restoration; all four content combinations; empty result/pagination hiding. |
| Reporting and activity | Today NAv with today's saved count; 30-day SAST window; voice completions remain a subset; day/week/month grouping; website activity excludes private correspondence identifiers. |
| Notification evidence | All three channels; channel pagination; two distinct attempts; unresolved outcome without resend; local new-enquiry display update and exactly three local channel records. |
| Display scenarios | GA4 failure preserves enquiry counts; loading, empty operational data and restricted-access illustrations across all five views. |
| Geometry and browser | Pinned controls/headings under vertical scrolling; mobile Escape/focus; all five views at 390 px without document overflow; synchronised inner horizontal table scrolling; detail drawer within the viewport allowing one-pixel rounding; no external element URLs/network connection allowance; no page warnings/errors. |

Desktop review used a **1440 × 1000 CSS-pixel viewport** and mobile review **390 × 844**. Full-page screenshot dimensions differ because of document height and browser scrollbar capture. Temporary viewport overrides were reset after review. Table horizontal overflow is intentionally confined to its scroll region.

One defect found during review was corrected: missing analytics values initially rendered blank; the final design displays **NAv** with its availability explanation. Final Today and simulated-GA4-failure checks passed. The mobile modal geometry check allows one CSS pixel for fractional browser rounding.

JavaScript syntax checking passed. Static inspection found no external URLs or fetch/XMLHttpRequest/sendBeacon/WebSocket calls, no local/session storage and no microphone access. The HTML content-security policy includes connect-src 'none'; its only media is the supplied embedded synthetic sample. Browser console warning/error inspection returned no entries.

These checks do **not** prove real permissions, Firebase streaming, GA4 accuracy, private storage, message delivery, production retry safety or full accessibility conformance. Those integrations do not exist in this mockup. Audio metadata/control loading was checked; this is not a certification of sound output or a recorder implementation.

## 4. Screenshot evidence

Screenshots are original browser JPEG bytes, without image editing or resizing.

| Capture | Pixel dimensions |
| --- | --- |
| [access-restricted-desktop-v0.2.jpg](screenshots/access-restricted-desktop-v0.2.jpg) | 1440 × 1000 |
| [activity-desktop-v0.2.jpg](screenshots/activity-desktop-v0.2.jpg) | 1424 × 1125 |
| [activity-website-desktop-v0.2.jpg](screenshots/activity-website-desktop-v0.2.jpg) | 1440 × 1000 |
| [enquiry-detail-desktop-v0.2.jpg](screenshots/enquiry-detail-desktop-v0.2.jpg) | 1424 × 1025 |
| [enquiry-detail-mobile-v0.2.jpg](screenshots/enquiry-detail-mobile-v0.2.jpg) | 375 × 1744 |
| [enquiry-register-desktop-v0.2.jpg](screenshots/enquiry-register-desktop-v0.2.jpg) | 1424 × 1226 |
| [enquiry-register-mobile-v0.2.jpg](screenshots/enquiry-register-mobile-v0.2.jpg) | 375 × 1744 |
| [ga4-unavailable-desktop-v0.2.jpg](screenshots/ga4-unavailable-desktop-v0.2.jpg) | 1424 × 1425 |
| [notification-delivery-desktop-v0.2.jpg](screenshots/notification-delivery-desktop-v0.2.jpg) | 1424 × 1225 |
| [notification-detail-desktop-v0.2.jpg](screenshots/notification-detail-desktop-v0.2.jpg) | 1424 × 1225 |
| [overview-desktop-v0.2.jpg](screenshots/overview-desktop-v0.2.jpg) | 1424 × 1359 |
| [overview-mobile-v0.2.jpg](screenshots/overview-mobile-v0.2.jpg) | 375 × 2188 |
| [website-analytics-desktop-v0.2.jpg](screenshots/website-analytics-desktop-v0.2.jpg) | 1424 × 1964 |

## 5. Supplied v0.1 integrity ledger

All eleven archive entries are stored unchanged under reference-v0.1 and compared directly with the original ZIP entries.

| Supplied entry | SHA-256 |
| --- | --- |
| talk-to-us-management-ui-mockup-v0.1.html | D66522BF1268A0ECF354937BB6B693641DC1949EEF7BE98FB80941E73C0D90EB |
| README.md | 9D058A5469007EF0141D4D1F2EE11FE07D0E066ACBDD25A685D8DA9CD2FDCC5C |
| screenshots/overview.png | 3725666F5A8D7EF378E8A2282D5E718996699EA2892DE04201303074BD8748EC |
| screenshots/enquiry-register.png | CA8D8FACC9F2199FD2C0F0235A4B32E41273E2D82464BC5D309DD5F91ACFD8C2 |
| screenshots/enquiry-detail.png | 1A75E97BBEE219238EED46426479B4A7CB173A71542B4D92F4AA2FB519FED637 |
| screenshots/activity.png | 6DE8FD578A85EE1A7D44CCCAFB551659B5691286E6C8435A2C55DEFE35CD5A50 |
| screenshots/activity-website.png | 7A13FF9A86854BBEEBA30F2F9180055A374B785963008C7F57B1A1791D43456E |
| screenshots/analytics.png | 6CF0EAC15F722CAB6A1DAB50C80AA2281148EC96F324D713CD9BDA2033E05D01 |
| screenshots/notifications.png | 8713105D028CF92CB090E7664BDE890E907BB3F3B1A74F46FFBD9AC0F3DD81AE |
| screenshots/notification-detail.png | A1926274B542FC24DD798715C1CFE5556AD8A25C89365311D68DA9C47453ADDF |
| screenshots/mobile.png | 4DC893A07654B5E33149076EBD97E3B93D8CCD32A9FB2ACA89A16BDB78236348 |

Current HTML, screenshot, prior-document and source-reference hashes are checked before publication and after placing the published files in the requested primary folder. The first content revision is recorded in the [UI README](README.md) after the content commit, avoiding a circular self-reference. Final publication/readback and cleanup results are reported in the completion reply.

## 6. Remaining decisions and review limits

Existing rules O-01–O-10 remain the authority for unconfirmed choices. This design proposes office-screen presentation; it does not settle public-form styling scope, phone/Unicode validation, recorder controls/formats/bytes, canonical storage/metadata/idempotency, abuse controls, exact SMARS permissions, alert recipients/providers, GA4 consent/metrics/ingestion, retention or staff handling/unread workflow.

A local arrival illustration is not evidence of a real live subscription. The later application must reuse the shared Web components and prove the full writer/aggregate/mapper/subscription chain under the correct client permissions.

The existing dirty primary application checkout and other worktrees are preserved. No hosted DEV, TEST or LIVE deployment occurred. The next permitted work is owner review and refinement of this design; production remains subject to rules and mockup approval.
