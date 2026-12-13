# iREPS Talk to Us — Movie Script

**Version:** 0.6

**Date:** 13 December 2026

**Status:** Owner-approved overlay specification. Movie take acceptance is recorded in the production register.

**Repository:** `C:\dev\ireps-website`

**Intended document path:** `docs\talk-to-us\talk-to-us-movie-script-v0.6.md`

## 1. Creative intention

The Talk to Us page is a cinematic visit to a realistic, premium iREPS reception lounge. It is not a conventional contact page or a separate corporate advertisement. The visitor's natural reaction to the city outside the window introduces the iREPS value proposition, before the conversation turns to how iREPS can assist the website visitor.

**Core message:** We help keep cities alive.

**Authoritative visual reference:** [iREPS TalkToUs — Futuristic Lounge Connection](iREPS%20TalkToUs_%20Futuristic%20Lounge%20Connection.png). This owner-selected image governs the room's appearance and furniture arrangement: separate upholstered seats for the host and visitor, the central city-model table, panoramic city glazing, warm timber feature wall, architectural lighting, blue-green iREPS accents and restrained futuristic elements. Reproduce the seating relationship shown in this image, with the host and visitor in their own seats facing one another across the table.

**Illustration only:** [room-layout.png](room-layout.png) explains the overall room concept. Its same-couch seating, wall positions and dashed camera path are illustrative; where they differ, the primary lounge image takes precedence. Fit the entrance and unseen room areas consistently into the reference-based room when producing the storyboard.

**Brand-wall requirement:** The logo position on the timber feature wall must play the existing official iREPS space-logo video continuously, including during the opening and the room loop. Preserve the branding and prominent placement shown in the primary image, with the space-logo movie providing the moving wall content.

## 2. Characters

- **HOST:** The iREPS representative, initially seated in the host armchair shown in the primary lounge image, who rises and walks towards the arriving visitor, greets them and later invites them to take the separate visitor seat.
- **VISITOR:** A person entering the lounge for a discussion. The visitor notices the city view before sitting in the separate visitor seat shown in the primary lounge image, facing the host across the central table.

Both characters should behave naturally, with friendly expressions and restrained gestures. The host is a filmed or rendered character, not a live agent.

## 3. Opening movie — plays once on entry

Proposed duration: approximately 40 seconds. All times are indicative and may be adjusted during editing. Confirm timings after a natural spoken read-through; extend individual scenes as needed rather than rushing the dialogue. The scene order is owner-directed; the exact dialogue is proposed for approval.

### Scene 01 — The door opens (00:00–00:05)

**Visual:** Begin immediately with the reception room door opening. The visitor walks through the doorway into the lounge. The host is visible, seated in the host armchair inside the room. The feature-wall display is already playing the iREPS space-logo video.

**Camera:** A smooth cinematic view of the entrance, with a gentle movement following the visitor inside. No title sequence before the door opens.

**Audio:** Soft instrumental lounge music, if the website visitor has enabled sound. Subtle natural door and footstep sounds.

**Dialogue:** None.

### Scene 02 — The welcome (00:05–00:10)

**Visual:** The host rises from the host armchair and walks towards the visitor. They greet each other warmly. Both remain standing.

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

**Visual:** The host gestures towards the separate visitor seat. Both walk to the central seating area; the host returns to the host armchair and the visitor takes the opposite seat, facing one another across the table, matching the primary lounge image. The central animated miniature city is visible on the table.

**Camera:** Follow their movement naturally, settling into a wide view of the seating area.

**HOST:** “Please, have a seat.”

### Scene 06 — Talk to us (00:36–00:40)

**Visual:** With both people seated, the host turns towards the visitor. The camera begins its slow, continuous orbit around the central table.

**HOST:** “So, how can we help you today?”

**Website overlay cue:** Give Open Form, the floating glass invitation button and Record Voice Note a subtle emphasis. Open Form and the floating invitation button both open the same Talk to Us form. The entire floating glass face is a single clickable button. Display the pictured selector, message box and mint arrow as artwork. Open the actual editable fields only inside the shared form. These are genuine website elements above the movie, accessible from entry without waiting for the opening to finish.

#### Owner-approved website overlay and click actions

[Original left overlay artwork](references/talk-to-us-overlay-v0.1.png) · [Removed audio row](references/talk-to-us-retired-audio-row.png) · [Standard circular sound control](references/talk-to-us-movie-sound-v0.4.png) · [3D glass feedback button](references/talk-to-us-floating-invitation-v0.2.png).

Use the original heading and three introductory lines. Keep **Open Form** and **Send Voice Clip** together on one row beneath the introduction. Preserve their lettering, colours, icons, outlines and spacing. Remove both **Ambient music on** and **Hear our invitation**, including the divider between them, from this group. The separate invitation recording is deferred until the owner decides.

Place one standard circular iREPS movie sound button at the bottom right, on the same horizontal row as the Facebook, Instagram and LinkedIn buttons at the bottom left. All three social buttons stay visible and inactive until the owner supplies their official URLs. The film starts muted. One press enables dialogue, music and effects together. The next press mutes the entire soundtrack. Toggling sound preserves playback time and play/pause state. The host’s question is part of the movie.

Keep the controls fixed in the HTML layer above the movie throughout the orbit on desktop and phone. The right-hand **Leave Feedback or Request a Discussion** button keeps its tall 3D glass silhouette, angled top edge, rounded corners, frosted face and illuminated rim. The entire face opens the same approved form as **Open Form**. Use the complete owner-supplied reference, including the “I want to…” selector, “Your message…” box and mint arrow. They are part of the image on this one HTML button. Clicking any of them opens the shared form.

| Located on the overlay | Action |
| --- | --- |
| **Open Form** or the floating glass feedback button | Open the same form and current-visit draft. Focus the form when it opens and return focus to the activating button on close. |
| **Send Voice Clip** | Open the shared voice attachment in that draft. Request microphone access when recording starts and silence the lounge during capture. The optional clip, up to 60 seconds, goes with the enquiry when the visitor submits it. |
| **Circular sound button** | Unmute or mute the full movie soundtrack. Keep its state available to keyboard and screen-reader users. |

The [canonical lounge overlay rules](https://github.com/fikilek/ireps-rules/blob/2b52317de7cf172ec4c3421d484a732fb89dbda1/ui-rules/talk-to-us-lounge-overlay-v0.7.md#owner-confirmed-button-placement) govern the retained artwork, controls and desktop and phone checks. Ask the owner before implementing behaviour or appearance left open by those rules.

## 4. Continuous room loop — after the opening

**Proposed duration:** 40–60 seconds per complete orbit, subject to production review.

The camera continues its smooth 360-degree orbit around the central table and seating area. Both characters remain in their separate reference-image seats, with subtle, natural conversational movements. Plan a clear camera route around the reference-based furniture arrangement; the dashed orbit in room-layout.png is illustrative and does not prescribe the production path. The arrival, greeting, city dialogue and sit-down sequence must never repeat as part of the loop.

The orbit reveals the following features:

| Area | What is visible |
| --- | --- |
| Brand wall | Existing official iREPS space-logo video playing continuously in the timber feature-wall logo position shown in the primary image |
| Window area | Panoramic city glazing and continuing simulated city activity, matching the primary lounge image |
| Social connections | Facebook, Instagram and LinkedIn links styled as functional website overlays, following the primary image; the floor-plan social wall is illustrative |
| Welcome / entrance area | Entrance for the opening scene, with its final position fitted consistently into the primary-image room rather than fixed by the illustrative floor plan |
| Central seating area | Host and visitor in separate upholstered seats facing across the coffee table and animated miniature municipality, matching the primary image |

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
- Provide Open Form, the floating glass invitation button, Record Voice Note and confirmed official social links as functional web controls above the rendered video. Keep their text and interaction sharp and accessible while the camera moves.
- Preserve the authoritative primary lounge image and its separate seating arrangement. Exact character assets, voice casting, music, camera timings and any optional mouse-controlled camera behaviour remain production decisions for later approval.

### Two buttons, one Talk to Us form

- **Open Form:** the prominent form-opening button shown on the left of the primary image.
- **Floating invitation button:** the glass feature beside the host, labelled "Leave Feedback or Request a Discussion". Implement the whole feature as one button, retaining the full reference artwork, including its pictured selector, message box and arrow.
- Both buttons perform the same action: open the same Talk to Us form panel. The form remains closed until either button is selected.
- Neither button contains a separate inline form. Display editable fields only inside the opened Talk to Us form panel.
- Both form-opening buttons are independent website overlays above the video. The floating button remains usable while the room camera moves; it must not be baked into the film.
- Voice recording remains a separate selectable action, with its own recorder controls.

## 7. Monitoring hand-off — movie and interaction cues only

These are proposed analytics cues for the later website analytics design; they are not an implementation specification.

| Moment | Proposed event | Meaning |
| --- | --- | --- |
| Talk to Us page opens | `talk_to_us_page_viewed` | Page visit; independent of video playback |
| Door-opening moment is reached | `door_opened_sequence_played` | Entry movie milestone, once per opening sequence; not a count of unique people |
| City view is revealed | `city_view_sequence_played` | City-view milestone |
| Opening ends / orbit starts | `storyline_completed` | Opening storyline completed |
| Open Form or floating invitation button selected | `open_form_clicked` | Both open the same form; distinguish the button using the non-personal source value `primary_button` or `floating_button` |
| Record Voice Note selected | `voice_note_clicked` | Voice-recorder interaction |
| Social link selected | `social_link_clicked` | Social link interaction |
| Written enquiry confirmed by backend | `message_submitted` | Successful written enquiry |
| Voice enquiry confirmed by backend | `voice_note_submitted` | Successful voice enquiry |

The loop must not trigger repeated entry milestones. Do not infer visitor counts from the door scene: user/session metrics come from the analytics platform. No names, contact details, message contents, recordings or other identifying enquiry data may be sent to analytics. Enquiry data belongs in the separate protected submission system: Firestore enquiry records, private audio storage, and authorised internal register access under existing verified role definitions.

## 8. Review boundary

The owner approved the revised overlay placement and the single control for the complete soundtrack. Scene order, dialogue and film timings follow v0.3. The production register records acceptance of individual takes.

## 9. Version history

| Version | Date | Record |
| --- | --- | --- |
| [0.6](talk-to-us-movie-script-v0.6.md) | 13 December 2026 | Current. The fixed 3D button displays the whole reference face. All three social buttons stay visible until their URLs are confirmed. |
| [0.5](talk-to-us-movie-script-v0.5.md) | 13 December 2026 | Previous. Both audio pills and their divider are removed. The bottom-right circular control toggles all film sound. The right-hand 3D feedback button and the two contact actions remain viewport-fixed. |
| [0.4](talk-to-us-movie-script-v0.4.md) | 13 December 2026 | Previous overlay specification. The exact owner PNG governs the viewport-fixed HTML artwork, four click actions and phone presentation. |
| [0.3](talk-to-us-movie-script-v0.3.md) | 11 December 2026 | Historical movie-script baseline. Primary lounge image governs appearance and seating; floor plan is illustrative; both form-opening buttons open the same form; the wall continuously plays the iREPS space-logo video. |
| [0.2](talk-to-us-movie-script-v0.2.md) | 11 December 2026 | Historical dialogue and staging draft, preserved unchanged. Its same-couch seating and floor-plan precedence are superseded by v0.3. |
| [0.1](talk-to-us-movie-script-v0.1.md) | 11 December 2026 | Historical first draft, preserved byte-for-byte without edits. |
