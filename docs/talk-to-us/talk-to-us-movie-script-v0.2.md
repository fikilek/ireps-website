# iREPS Talk to Us — Movie Script

**Version:** 0.2  
**Date:** 11 December 2026  
**Status:** Draft for owner review — not approved for production  
**Repository:** `C:\dev\ireps-website`  
**Intended document path:** `docs\talk-to-us\talk-to-us-movie-script-v0.2.md`

## 1. Creative intention

The Talk to Us page is a cinematic visit to a realistic, premium iREPS reception lounge. It is not a conventional contact page or a separate corporate advertisement. The visitor's natural reaction to the city outside the window introduces the iREPS value proposition, before the conversation turns to how iREPS can assist the website visitor.

**Core message:** We help keep cities alive.

The approved lounge reference governs the visual identity: warm architectural lighting, modern furnishings, panoramic windows, blue-green iREPS accents, and restrained futuristic elements. Retain the approved room's appearance; use the existing official iREPS logo animation for the brand wall rather than inventing a replacement.

## 2. Characters

- **HOST:** The iREPS representative, initially seated on the lounge couch, who rises and walks towards the arriving visitor, greets them and later invites them to sit beside the host on the same couch.
- **VISITOR:** A person entering the lounge for a discussion. The visitor notices the city view before sitting.

Both characters should behave naturally, with friendly expressions and restrained gestures. The host is a filmed or rendered character, not a live agent.

## 3. Opening movie — plays once on entry

Proposed duration: approximately 40 seconds. All times are indicative and may be adjusted during editing. Confirm timings after a natural spoken read-through; extend individual scenes as needed rather than rushing the dialogue. The scene order is owner-directed; the exact dialogue is proposed for approval.

### Scene 01 — The door opens (00:00–00:05)

**Visual:** Begin immediately with the reception room door opening. The visitor walks through the doorway into the lounge. The host is visible, seated on the couch inside the room.

**Camera:** A smooth cinematic view of the entrance, with a gentle movement following the visitor inside. No title sequence before the door opens.

**Audio:** Soft instrumental lounge music, if the website visitor has enabled sound. Subtle natural door and footstep sounds.

**Dialogue:** None.

### Scene 02 — The welcome (00:05–00:10)

**Visual:** The host rises from the couch and walks towards the visitor. They greet each other warmly. Both remain standing.

**Camera:** A medium two-person shot that captures the greeting and the windows in the background.

**HOST:** “Welcome to iREPS! It's good to meet you.”

### Scene 03 — A city alive (00:10–00:15)

**Visual:** The visitor notices the panoramic city view and turns towards the windows. The camera glides towards the glass, revealing a vibrant, functioning city: vehicles moving along streets, traffic lights changing, people going about their day and active buildings.

**Camera:** Move smoothly from the characters to the city view. Let the city itself become the focus. Both characters are still standing; they have not yet taken their seats.

**VISITOR:** “Wow! What a beautiful city view!”

### Scene 04 — The iREPS story (00:15–00:30)

**Visual:** Hold the moving city view as the host responds. Show the everyday activity of a functioning city. Subtle infrastructure details may appear, provided they do not overwhelm the realistic scene.

**Camera:** Continue the gentle window-facing movement, then begin to return to the two characters near the end of the dialogue.

**HOST:** “Yes. And we help keep that city alive. Through intelligent data management, we help municipalities close the gap between services delivered and revenue collected. We help protect revenue, minimise losses and support better service delivery.”

**Audio:** Music remains soft under the dialogue. No additional advertising narration.

### Scene 05 — Please, have a seat (00:30–00:36)

**Visual:** The host gestures towards the couch. Both walk to the central seating area and sit comfortably beside each other on the same couch, turned slightly towards one another, matching the owner-provided floor plan. The central animated miniature city is visible on the table.

**Camera:** Follow their movement naturally, settling into a wide view of the seating area.

**HOST:** “Please, have a seat.”

### Scene 06 — Talk to us (00:36–00:40)

**Visual:** With both people seated, the host turns towards the visitor. The camera begins its slow, continuous orbit around the central table.

**HOST:** “So, how can we help you today?”

**Website overlay cue:** Give the Open Form and Record Voice Note buttons a subtle emphasis. The controls are genuine website elements, not text baked into the movie. They should be accessible from entry rather than forcing the website visitor to watch the entire opening before interacting.

## 4. Continuous room loop — after the opening

**Proposed duration:** 40–60 seconds per complete orbit, subject to production review.

The camera continues its smooth 360-degree orbit around the central table and seating area. Both characters remain seated, with subtle, natural conversational movements. The arrival, greeting, city dialogue and sit-down sequence must never repeat as part of the loop.

The orbit reveals the following features:

| Area | What is visible |
| --- | --- |
| Brand wall | Existing iREPS logo-in-space animation, playing continuously on an integrated display |
| Window wall | Panoramic city view with continuing simulated city activity |
| Social wall | Facebook, Instagram and LinkedIn identities, with functional links implemented as website controls |
| Welcome / entrance wall | Entrance door and a restrained Talk to Us feature |
| Central seating area | Host and visitor beside each other on the same couch, coffee table and animated miniature municipality |

The start and end of the orbit must match in camera position, direction, lighting and character posture sufficiently to produce a seamless loop. There is no further spoken dialogue during this loop. Soft background music continues when enabled.

## 5. Dialogue-only recording script

**HOST:** Welcome to iREPS! It's good to meet you.

**VISITOR:** Wow! What a beautiful city view!

**HOST:** Yes. And we help keep that city alive. Through intelligent data management, we help municipalities close the gap between services delivered and revenue collected. We help protect revenue, minimise losses and support better service delivery.

**HOST:** Please, have a seat.

**HOST:** So, how can we help you today?

## 6. Audio and interaction cues

- Use gentle, properly licensed instrumental music. The spoken dialogue must be clearly audible above it.
- Provide accurate captions for both speakers. Quiet entry remains usable without sound.
- Retain accessible controls to mute sound and pause room motion. Do not require visitors to wait for the film before using contact controls.
- When the website visitor opens a form or recorder, display a stable, readable overlay. Pause or dim background motion where appropriate; suppress music and dialogue during microphone recording.
- Provide Open Form, Record Voice Note and confirmed official social links as functional web controls, separate from the rendered video.
- Preserve the approved visual reference. Exact character assets, voice casting, music, camera timings and any optional mouse-controlled camera behaviour remain production decisions for later approval.

## 7. Monitoring hand-off — movie and interaction cues only

These are proposed analytics cues for the later website analytics design; they are not an implementation specification.

| Moment | Proposed event | Meaning |
| --- | --- | --- |
| Talk to Us page opens | `talk_to_us_page_viewed` | Page visit; independent of video playback |
| Door-opening moment is reached | `door_opened_sequence_played` | Entry movie milestone, once per opening sequence; not a count of unique people |
| City view is revealed | `city_view_sequence_played` | City-view milestone |
| Opening ends / orbit starts | `storyline_completed` | Opening storyline completed |
| Open Form selected | `open_form_clicked` | Form interaction |
| Record Voice Note selected | `voice_note_clicked` | Voice-recorder interaction |
| Social link selected | `social_link_clicked` | Social link interaction |
| Written enquiry confirmed by backend | `message_submitted` | Successful written enquiry |
| Voice enquiry confirmed by backend | `voice_note_submitted` | Successful voice enquiry |

The loop must not trigger repeated entry milestones. Do not infer visitor counts from the door scene: user/session metrics come from the analytics platform. No names, contact details, message contents, recordings or other identifying enquiry data may be sent to analytics. Enquiry data belongs in the separate protected submission system: Firestore enquiry records, private audio storage, and authorised internal register access under existing verified role definitions.

## 8. Review boundary

This document is the revised v0.2 movie-script draft. It incorporates the requested dialogue and staging alignment; v0.1 remains preserved unchanged as the historical first draft. It does not approve a production build, create a new Firestore schema, approve access rules or authorise deployment. The approved opening order is preserved. Exact dialogue, timings, room-loop duration, camera interaction mode and production assets are proposed or remain open for owner review.

## 9. Version history

| Version | Date | Record |
| --- | --- | --- |
| [0.2](talk-to-us-movie-script-v0.2.md) | 11 December 2026 | Current draft. Aligns the greeting, city-view response and iREPS story in both script sections; makes the host's rise from the couch explicit; places both people beside each other on the same couch; keeps timings provisional pending a spoken read-through. |
| [0.1](talk-to-us-movie-script-v0.1.md) | 11 December 2026 | Historical first draft, preserved byte-for-byte without edits. |
