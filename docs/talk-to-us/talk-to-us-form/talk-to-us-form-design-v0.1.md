# iREPS Talk to Us — Written Form Design

**Version:** 0.1  
**Date:** 11 December 2026  
**Status:** Proposed design for owner review — not approved for implementation  
**Intended path:** `C:\dev\ireps-website\docs\talk-to-us\talk-to-us-form-design-v0.1.md`

## 1. Scope and design authority

This document proposes the written enquiry form only. The existing movie script v0.3 and earlier historical drafts remain unchanged. The room, opening sequence and visual treatment continue to follow `iREPS TalkToUs_ Futuristic Lounge Connection.png` as the authoritative visual reference.

**Owner direction:** Retain the Facebook, Instagram and LinkedIn buttons in the bottom-left position under “Connect with iREPS”, as depicted in the primary image. Do not add a separate social media wall. The links are functional website overlays, not baked into the cinematic footage. The floor plan remains illustrative.

## 2. Form entry and appearance

- Open Form (left-hand primary button) and the floating glass “Leave Feedback or Request a Discussion” invitation both open the same form. The latter remains one button, with no editable fields or separate submit control before opening.
- The form opens as a stable glass-style panel over the reception lounge, with dark blue-green translucent surfaces, restrained luminous edges, readable light text and green primary action. It is not a new route and not part of the rendered video.
- Heading: **Talk to us**. Supporting text: “Tell us how we can help you.” Primary action: **Send Message**. Close control and keyboard access must be available.
- Dim or pause the room while the form is open so text remains readable. Preserve unsent input when the panel is closed and reopened within the current page visit; do not persist it in browser storage by default. Closing must not send anything.
- On small screens the form adapts to one column and can scroll independently. Do not make the cinematic introduction a prerequisite to contacting iREPS.
- Send Voice Clip opens a separate recorder; voice-note design is outside this document.

## 3. Proposed fields

| Label | Control | Required? | Proposed validation |
| --- | --- | --- | --- |
| I would like to… | Single-select dropdown | Yes | Choose one permitted reason |
| Full name | Text | Yes | Trim; 1–120 characters |
| Municipality / Organisation | Text | No | Up to 160 characters |
| Email address | Email | Yes | Valid email format; up to 254 characters |
| Contact number | Telephone | No | Allow international formatting, up to 32 characters |
| Your message | Multiline text | Yes | Nonblank after trimming; up to 2,000 characters |

Proposed enquiry reason choices:

1. Request a discussion
2. Request an iREPS demonstration
3. Ask a question
4. Provide feedback
5. Explore a business partnership
6. Other

Do not ask for a municipal account number, ID number, credentials, meter number or operational records. Contact fields are voluntarily supplied for handling the enquiry; they are not analytics fields. The mandatory fields, categories and limits above are proposed for owner approval, not a canonical data schema.

Proposed privacy microcopy: “We use the details you provide to respond to your enquiry. Please do not include passwords, identity numbers or municipal customer records.” Include a link to the approved iREPS privacy notice before live activation. The notice, retention policy and any required privacy choices must be agreed separately; no compliance approval is implied by this draft.

## 4. Interaction and outcome

1. The visitor selects either form-opening button. The same form opens and receives keyboard focus.
2. They select a reason and complete the form. Required fields are clearly marked. Show readable inline errors for missing or invalid values; server-side validation is also required.
3. Send Message initiates submission. Prevent accidental double submissions, show a sending state, and keep the entered information if an error occurs. Retry safely without creating duplicate enquiries.
4. Display a confirmation only after the backend confirms successful persistence: “Thank you for talking to us. Your message has been received. The iREPS team will be in touch.” No response-time promise is made.
5. On success, clear the submitted form and offer **Return to lounge**. On failure, explain that the message was not sent and let the visitor retry.

## 5. Submission and access boundary

The agreed destination is a private Firestore enquiry register. The public site submits through a validated and abuse-protected backend endpoint; public visitors must not be able to read, list, update or delete enquiry records. Authorised SMARS SPU / Admin access must follow verified existing iREPS role definitions and scope rules. Do not assume these are distinct roles or create new roles. Collection names, authoritative schema, validation policy, rate limits, retention, role mapping and register workflow remain separate design decisions. No application implementation is authorised by this document.

## 6. Analytics hand-off

Retain the existing v0.3 event vocabulary and separate actions from outcomes. The following are design cues, not final event contracts.

| Event | Trigger | Allowed non-personal context |
| --- | --- | --- |
| `open_form_clicked` | Either form-opening button selected | `source`: `primary_button` or `floating_button` |
| `contact_form_started` | First meaningful interaction with the open form | No field contents |
| `contact_form_closed` | Form closed before successful submission | Optional coarse completion state only |
| `message_submitted` | Backend confirms successful persistence | Optional allowlisted enquiry category, subject to approval |
| `message_submission_failed` | Submission attempt fails | Allowlisted coarse error category only; no raw error text |

Do not send names, emails, phone numbers, organisation names, free text, voice recordings, document IDs or identifying enquiry data to analytics. Do not emit successful-submission events on button click. Prevent retries or repeated responses from inflating successful-submission counts. Tracking remains subject to the approved website privacy and analytics configuration.

## 7. Review scope

The owner has confirmed the social-link placement and requested written form design. Field selection, mandatory/optional choices, labels, validation, visual panel placement, success wording and background pause behaviour are proposals requiring review. The browser preview is local-only, uses the original reference image as a static backdrop and performs no network requests or actual submissions. It does not implement the movie, voice recorder, analytics, Firestore or access rules.
