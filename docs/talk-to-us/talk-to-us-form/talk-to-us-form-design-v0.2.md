# iREPS TalkToUs — Form Design

**Version:** 0.2  
**Date:** 12 December 2026  
**Rules:** [v0.6](talk-to-us-form-rules-v0.6.md)  
**Status:** Owner-directed documentation and visual prototype revision; production implementation remains outside scope.

## 1. Visual authority

Use the [original lounge image](../iREPS%20TalkToUs_%20Futuristic%20Lounge%20Connection.png) as the static backdrop in the local preview. Preserve the room and the bottom-left Connect with iREPS social placement; do not add a social wall. Movie script v0.3 and all older artifacts remain unchanged.

Retain the dark blue-green glass panel, restrained illuminated border, italic Talk to us heading, readable light text, green Send Message action and close control. This revision changes the form, not the lounge.

## 2. Fields

| Label | Requirement | Behaviour |
| --- | --- | --- |
| I would like to… | Mandatory | One of the six existing reasons. |
| Please specify | Mandatory for Other only | Separate input, 200-character limit and counter; hidden and disabled for other reasons. |
| Name | Mandatory | Separate nonblank name field. |
| Surname | Mandatory | Separate nonblank surname field. |
| Municipality / Organisation | Mandatory | Nonblank. |
| Email address | Mandatory | Valid email format. |
| Voice-call number | Optional | Validate formatting when supplied. |
| WhatsApp number | Optional | Separate field, same supplied-value format check. |
| Your message | Optional | Up to 2,000 characters with counter. |
| Attach a voice clip | Optional | Shared recorder entry, maximum 60 seconds. |

Keep the existing six enquiry reasons: Request a discussion; Request an iREPS demonstration; Ask a question; Provide feedback; Explore a business partnership; Other.

Allow message only, voice only, both, or neither. Mandatory identity/organisation/reason fields and any conditional Other description still apply. There is no at-least-one-message rule.

## 3. Form entry, closing and accessibility

Open Form and the floating Leave Feedback or Request a Discussion invitation open the same form. The floating invitation remains a single button. Either entry works without waiting for the film.

The panel receives keyboard focus on opening, supports Escape/close, contains keyboard navigation, identifies mandatory/optional fields and associates inline validation feedback with each field. Closing never submits and reopening within the page visit preserves the current draft.

At phone widths, fields stack in one column. The panel can scroll independently; controls remain readable and reachable without horizontal scrolling. Desktop retains paired Name/Surname fields. The recording entry is separate from Send Message.

## 4. Optional voice attachment — design boundary

Show an attachment area, Record control and Maximum 60 seconds. The main page voice action and the form attachment must eventually share one recording experience. This prototype uses an explanatory placeholder only: no microphone access, audio capture, playback, uploads or production attachment handling.

A clearly separate Preview controls area can simulate the presence of an attachment to test form combinations and draft retention. Label that attachment simulated, with no audio; do not claim it is a real recording. Detailed recorder design is the next separate exercise and is not started here.

## 5. Submission and prototype controls

The [interactive HTML preview](talk-to-us-form-preview-v0.2.html) is a local demonstration. Its form uses a non-network submission method and JavaScript prevents real submission. It has no backend, Firebase, analytics, external scripts, persistent browser storage or message delivery. The only resources are the local HTML and original lounge image.

The production design requires confirmed persistence before success, private stored/linked audio when attached, duplicate protection, and preserved drafts after failure. The preview models validation, a short busy/duplicate-click guard, labelled simulated failure with preserved values, and labelled simulated success followed by a cleared draft and Return to lounge.

Preview controls are explicitly design-only and separate from the enquiry form. They can simulate a failed send and a voice attachment without recording or storing audio. A Record click explains the placeholder; it never pretends that audio was captured.

Other is required only while selected; inactive Other text is not part of the preview payload. Optional telephone formatting accepts digits, optional leading +, spaces, brackets, dots and hyphens with at least one digit. It does not verify ownership, reachability or a country numbering plan. Additional production constraints remain unresolved.

## 6. iREPS Office

Display as read-only company contact information:

**iREPS Office**  
7 Gold Reef Rd  
Reef Business Park, Suite 6C  
Ormonde, Johannesburg, 2091

This address is not a visitor field and is not included in validation or submission data.

## 7. Preserved operational requirements

Rules v0.6 retain private Firestore enquiry storage, private audio references, public submission without public reading, authorised SMARS SPU / Admin access after role/scope verification, and streamed internal registers.

Email, WhatsApp and in-app notifications are required from day one for new successfully saved enquiries only. Preserve duplicate protection, durable delivery work, separate outcomes, safe retries and failure visibility. Notification failure does not invalidate a saved enquiry.

The private TalkToUs management area inside app.ireps.co.za retains Overview, Enquiry Register, Activity, Website Analytics and Notification Delivery. Preserve SAST date boundaries, source/freshness labels and accurate metric definitions. Firestore enquiry totals and GA4 website measurements remain distinct. Analytics event vocabulary is unchanged; no private enquiry content is sent to analytics.

None of those integrations is implemented or activated in this prototype.

## 8. Review artifacts and verification

- [Desktop screenshot](talk-to-us-form-desktop-check-v0.2.png).
- [Mobile screenshot](talk-to-us-form-mobile-check-v0.2.png).
- [Verification and integrity report](talk-to-us-form-verification-v0.2.md).
- [Rules and design register](README.md).

Historical rules v0.1–v0.5 and the v0.1 design, preview and screenshot remain unchanged. The verification report distinguishes functional prototype checks, visual checks, simulated attachment cases and unimplemented production behaviour.
