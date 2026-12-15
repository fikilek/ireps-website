# iREPS 3D Website Development Roadmap

| Document record | Value |
| --- | --- |
| Version and status | 1.7 · Approved programme/UI v0.2 retained; Scene 00 sliding-door direction approved, plan v0.3 and B references under review |
| Approval | 9 December 2026, by the iREPS owner, in “OWNER-APPROVED iREPS 3D WEBSITE DEVELOPMENT ROADMAP”, version 1.0, and “OWNER DECISION: iREPS DOMAIN ARCHITECTURE” |
| Official first release | **iREPS 3D Website — Phase 1: Cinematic Launch Experience v1.0** |
| Product | Intelligent Revenue Enhancement and Protection Solution |
| Official payoff | **iREPS — A Step Towards Intelligent Municipality !!!** |
| Applies to | The public marketing website for municipal water and electricity revenue enhancement and protection |
| Current position | The owner accepted the direction for the opening, film and animated website entrance. The standalone temporary hero design is available for Stage A review. |

## Approved visitor experience

The three compartments describe one visitor journey. The four development phases below describe when parts of that journey become available.

| Compartment | What the visitor experiences | What advances the journey |
| --- | --- | --- |
| **01 · Landing experience** | The existing official metallic triangular cube animation starts automatically and fills the viewport. The cubes assemble, the complete logo is visible, and the visitor experiences forward movement through space. Keep the opening free of unnecessary controls. | Forward travel marks the end of the landing. The film starts automatically. |
| **02 · Revenue Protection movie** | The approved v6 film fills the available viewport. Its narration, music, titles, cover and closing presentation are part of the master. On desktop, laptop, tablet and phone, preserve important picture details, app demonstrations and the title ribbon. | When the film ends, restart the **film alone**. At any point, **ENTER WEBSITE** stops the film and its audio and takes the visitor smoothly into Compartment 03. |
| **03 · Main iREPS website** | The Phase 1 hero shows the moving official logo, **iREPS WEBSITE LOADING...**, **A GLIMPSE OF WHAT’S COMING** and a moving ribbon of 60 topics grouped in seven Academy chapters. Each card shows the topic title and chapter name. | Phase 2 replaces this hero while preserving the landing, the movie and the visitor's path into the website. |

### Film controls and creative decisions

| Control | Approved behaviour | Placement and review |
| --- | --- | --- |
| Official iREPS logo | The official metallic cube identity and associated wordmark remain visible throughout the film. | Top left. Check its size and inset against the film's title ribbon. |
| Menu | Opens a menu panel over the film. The earlier design discussion identified a two-dot trigger and a panel entering from the right. | Top right is proposed. The owner will review placement and decide the menu contents separately. |
| Sound | Start with sound when the browser permits it. If audible autoplay is blocked, play muted and let the visitor turn on sound. The round sound toggle has an orbiting bubble. The Volume button opens a slider where the browser supports volume adjustment. The existing mix contains Leah's voice and the music. | The film preview puts the sound and volume controls at bottom right to clear the closing credits. Review final placement with the other floating controls in Milestone 1.3. |
| **Enter iREPS website** | The icon-only entrance stops playback and audio and advances to Compartment 03. The circular control has a glowing orbiting ball and a door that opens to reveal the official metallic cube mark. | Bottom left, approved 10 December 2026. The button's name is available to assistive technology. The current preview opens a static **iREPS LOADING...** screen. |

Use the existing official logo and finished cinema assets. Preserve the reading of the assembled mark and a continuous visual handover. Lusion, Active Theory, Unseen, EPIC and Dropbox Motion are creative references for spatial storytelling, navigation and purposeful movement. They guide design discussion. The iREPS brand, story, content and release decisions belong to the owner.

## Approved development phases

| Phase | Deliverable | Decision boundary |
| --- | --- | --- |
| **1 · Cinematic Launch Experience** | The logo landing and space transition, looping film and floating controls, and temporary 3D hero. Includes responsive behaviour, verification and independent QA. | First publishable release. Follow milestones 1.1–1.4 and the separate publication checkpoint. |
| **2 · Main Website Foundation** | Design the permanent hero, information architecture, navigation, menu, visual identity and core layouts. Replace the temporary hero. | Separate owner design, review and authorisation. |
| **3 · The Intelligent Municipality** | An interactive 3D municipality covering electricity, water, premises, assets, meters and GIS. Show how data moves among municipal assets, servers, mobile fieldworkers, TRNs, workorders, quality assurance and management. Use this world to explain solutions, capabilities and business use cases. | Detailed design and authorisation belong to Phase 3. |
| **4 · Website Completion and Enhancement** | Complete the content, demonstrations, Academy references and marketing resources. Improve performance, accessibility, responsive layouts and search visibility, and carry out comprehensive QA and ongoing enhancements. | Plan and authorise separately. |

## Phase 1 milestone acceptance

Deliver the milestones in order. Present a working result for each one and record the owner's explicit acceptance before proceeding to the next authorised milestone.

| Milestone | What the owner must be able to review | Status on 10 December 2026 |
| --- | --- | --- |
| **1.1 · Logo Animation and Space Transition** | Open a preview link. The official animation plays automatically across the viewport, the assembled logo is readable, and forward movement through space makes the handover point visible. | Implemented in the local preview. The owner chose to proceed with the opening visuals still under review. Owner acceptance pending. |
| **1.2 · Full-Screen Looping Movie** | Follow the automatic handover into v6. Verify reliable loading, full-viewport playback and a complete end-to-start loop that starts with the film's cover. | Implemented in the local preview. Owner acceptance pending. |
| **1.3 · Floating Website Controls** | Review the official mark and controls against the actual film. Operate playback, the menu, mute, unmute, volume and the website entrance on desktop and touch screens. Verify keyboard access and that leaving stops picture and sound. | Playback, sound controls and the animated entrance are available for review. The remaining controls await authorisation. |
| **1.4 · Temporary Animated 3D Hero** | Review the animated official logo, **iREPS WEBSITE LOADING...**, all 60 ribbon topics with chapter names and the return control. Verify the hero can be replaced independently. | The owner accepted the overall design. The chapter and artwork refinements are available in the standalone preview for owner review. |

### Milestone 1.1 implementation record

The review build runs from `feature/website-compartment-01` in the isolated website worktree at `C:\dev\worktrees\ireps-website-roadmap-v1`. The [local preview](http://127.0.0.1:5198/) uses the approved 20-second animation. Animated particles rendered by the browser extend the scene to the viewport edges, while the original clip keeps its proportions. The video ending calls the opening component's `onComplete` callback and now begins Compartment 02. The reduced-motion experience shows the official still logo and a Continue button.

Lint and the production build passed. Browser checks covered autoplay through natural completion in Chrome and Edge on desktop and Chrome with mobile and ultrawide viewports, plus loading, simulated autoplay denial, a failed media request and retry, and keyboard continuation with reduced motion. Independent visual QA confirmed logo fidelity, forward travel, edge coverage and completion on desktop, ultrawide and an emulated portrait phone. The system-name line baked into the clip remains small in portrait.

### Milestone 1.2 implementation record

The 20-second opening holds its last frame until the approved 139.667-second Revenue Protection film is ready, then dissolves into the opening cover over 1.1 seconds. Visitors who prefer reduced motion go directly to the film. The film preserves the full picture and loops back to its cover. Sound starts on where the browser permits audible autoplay. A muted start offers **Turn sound on**. If the browser requires a gesture for all playback, **Play film** starts playback.

The preview serves a byte-identical copy of the master from the ignored `public/videos/preview.local/` directory. Configure `VITE_REVENUE_PROTECTION_VIDEO_URL` for the publication build once media hosting is agreed.

The build and lint passed. Browser tests verified the natural handoff, audible startup when allowed, muted startup on a restricted first visit, manual playback, retry and a film-only loop after seeking near the end. Independent desktop and portrait review confirmed the sound button clears the picture's key text and the closing music attribution.

The film uses round Play/Pause and Volume icon buttons with accessible text labels. Resuming continues from the paused position, and sound can be changed while paused. An illuminated bubble orbits the round sound control while the film plays. A muted start adds the **Turn sound on** label. The bubble stops with the film and is static when reduced motion is enabled. **Volume** reveals the level slider on supported browsers and refers viewers to their device volume buttons where the browser delegates the adjustment to the device.

When the film plays with sound, the four bars inside the sound control respond to its soundtrack. The level data comes from the approved v6 mix and follows the video's current time. Regenerate the level data if the film master changes. Muting, pausing and reduced-motion preferences stop the waveform.

### Milestone 1.4 temporary hero review

The [standalone temporary hero preview](http://127.0.0.1:5198/hero-design) gives the official metallic logo visual priority over the loading headline. The motion loops the assembled portion of `07_triangle_only_animation.mp4`, an approved 3D render. Hovering, keyboard focus and tapping can pause and lift a card. Reduced motion uses the official still logo and a manually navigable ribbon. The circular bottom-left return control shows a video icon and an orbiting light. It dissolves into the Revenue Protection film after playback is ready.

The 60 cards use the original symbols and follow the seven approved chapters. The owner will develop fresh, detailed infographics in the Academy library at `C:\dev\ireps-academy\12-quick-reference-cards\ribbon-cards`. The next refinement will open approved infographics in a pop-up when visitors select a card. The owner is aiming for at least 15 approved infographics for launch. Review the refined temporary hero with the owner before connecting it to the main visitor journey.

Ribbon cards follow the top-level chapter folders in the Academy ribbon library. The `08 - Academy` folder appears as the eighth chapter, **iREPS Academy**. It lists **iREPS User Training** followed by **iREPS Change Management**. Infographics in the `training` subfolder use the parent chapter label.

### Publication checkpoint

The Phase 1 candidate at the main entry integrates the opening animation, Revenue Protection film and temporary hero. The film's door opens the approved ribbon, which contains 60 topics and six approved infographic pop-ups. The hero's **ireps-app** link opens `https://app.ireps.co.za/`. The public build uses the `ireps-website` Firebase Hosting project. The owner may continue adding approved art progressively.

The same-origin film is `/videos/ireps-revenue-protection-v6.mp4`. Its web encoding is 51,169,661 bytes, 1920 × 1080 at 24 fps, with the original 139.667-second duration and byte-identical encoded AAC audio. Its SHA-256 digest is `7b687950cc638ef6cc913ff4adf5a8eb8bc497362c9ec850f972f5a38cc381c5`. The master stays at its documented source.

The cutover uses Firebase Hosting's custom-domain ownership record for `ireps.co.za`. Review the complete production build on the separate marketing site first. Transfer only the apex domain and retain the independent `app.ireps.co.za` CNAME to the LIVE application. Record the previous DNS ownership value and confirm the rollback route before transferring. After the change, verify HTTPS and the marketing build at the apex, and the operational sign-in and approved LIVE bundle at the subdomain.

After acceptance of all four milestones, perform integrated QA across desktop and mobile, including tablet and laptop layouts. Verify a first visit, both transitions, at least one film loop, audio and volume behaviour, exit during playback and the temporary hero. Check that the logo and controls leave scene headings and app screens readable. Resolve release-blocking defects and present the complete named release to the owner. **Public deployment requires a separate, explicit owner publication authorisation.**

Obtain separate owner authorisation for the domain migration and complete it before Phase 1 publication.

## Approved domain architecture

The owner approved the following domain allocation on **9 December 2026**. The public website and the operational application are architecturally separate.

| Domain at launch | Role |
| --- | --- |
| `ireps.co.za` | Official public iREPS 3D website. Hosts the Landing Experience, the Revenue Protection Movie and the Main iREPS Website. Future releases add marketing content, solutions, capabilities, interactive demonstrations and public resources. |
| `app.ireps.co.za` | Official address for the existing operational iREPS Web LIVE application. |

The new app address will serve the existing LIVE Firebase project `ireps-5c3e9` and its operational backend. Changes to the LIVE project or backend require separate owner authorisation. Plan the migration to preserve municipal data, existing users and Firebase Authentication, Cloud Functions, Firestore, Security Rules, Storage, mobile integrations, operational business rules and TRN workflows.

### Required migration plan

Prepare the migration as a separate activity before Phase 1 publication. Follow the established iREPS deployment governance and obtain explicit owner approval for the migration. The plan must cover:

- DNS records, Firebase Hosting custom-domain configuration and SSL certificate provisioning.
- Firebase Authentication authorised domains, authentication redirect URLs and applicable OAuth settings.
- Existing absolute URLs, cross-origin configuration, bookmarks and operational links.
- User communication and operational continuity during the transfer.
- Verification, testing, recovery and rollback.

**The operational application must be accessible and verified on `app.ireps.co.za`, with explicit owner acceptance, before transferring `ireps.co.za` to the public website.**

### Current development scope

Use the existing website development or preview URL for authorised milestone work. This decision authorises a roadmap amendment. DNS changes, disconnecting the current LIVE domain, Firebase Hosting domain changes, operational application changes and public deployment belong to separately authorised work.

## Implementation baseline and source assets

Verified on 9 December 2026 in the existing marketing repository at `C:\dev\ireps-website`. GitHub `main` was fetched at `c2d193d`. The primary local checkout is on `design/premium-landing-v1` with existing shared work. The React/Vite app renders a conventional home page with a Field-to-Office section. The current reference assets are available for reuse. Their presence is distinct from an implemented or accepted website milestone.

| Asset | Verified source | Use |
| --- | --- | --- |
| Official space-travel logo animation | `C:\dev\ireps-website\public\videos\06_complete_animation_space_travel_v2.mp4` | Opening master. Present in the primary checkout as an untracked file at the baseline. A clean checkout needs an explicit asset handoff. |
| Official still-logo variants | `C:\dev\ireps-website\public\images\`, numbered PNG files from `01_triangle_black.png` through `05_ireps_two_row_tagline.png` | Use the official supplied artwork, including the approved wordmark treatment. |
| Approved film | `C:\Users\User\OneDrive\Desktop\iREPS - Revenue Protection - v6.mp4` | Preserve the master. Verified size 117,026,266 bytes. SHA-256 `3258E471EFD4E0BA0B1DB3477F16443F87F6B52FE6D3348CB76A474AD69F40B7`. Delivery URL or web encoding remains a separate implementation decision. |

## Reconciliation and open decisions

| Finding | Decision for this roadmap |
| --- | --- |
| Repository documentation | The primary checkout, GitHub main baseline and design-branch reference contain a root React/Vite `README.md`. It describes the tooling. No prior website roadmap or competing documentation convention was found in those trees. This roadmap uses the owner's requested `docs/` location. |
| Existing implementation and branding | The single home page and legacy HTML title “Infrastructure Revenue & Energy Platform” belong to the earlier implementation. The approved visitor journey and official product name above govern the new work. |
| Earlier logo handover | The earlier project brief described the finished logo shrinking and docking top-left and left the trigger open. The owner has now specified that forward travel leads directly and automatically into the film. Review how the earlier docking cue can occur within that handover. The film's top-left logo is required. |
| Earlier main-hero concepts | The permanent hero belongs to Phase 2 and the interactive municipality to Phase 3. The first publishable experience uses the temporary hero. |
| Temporary hero treatment | Rotation of the official mark, metallic cube movement, restrained particles and a dark environment are proposed art direction. Review the precise motion and any secondary coming-soon copy with the owner. Use an animated indicator without an invented percentage or launch date. |
| Film presentation | Review the proposed control positions on representative title, phone and closing frames. Decide responsive fit, exact logo handover timing, autoplay fallback, and media delivery during the corresponding milestones. |
| Hosting configuration | The operational release records associate `ireps.co.za` with LIVE at this baseline. The marketing repo's fetched main defaults to operational `ireps2` in `.firebaserc`, while the local design checkout identifies `ireps-website`. Verify the marketing preview and publication targets against the [approved domain architecture](#approved-domain-architecture). |

## Development governance

For each milestone, begin with its owner instruction. Inspect the existing implementation and reusable assets, establish the approach, then implement the authorised scope. Verify the result technically and obtain independent visual, accessibility or performance review where it adds value. Record who reviewed what, the evidence and any unresolved findings. The development lead presents the working result, records owner acceptance and updates status before starting the next authorised milestone.

Apply the workspace development workflow and **MFP-R001 — iREPS Movie and Film Production Rules** wherever film assets are involved. Milestone 1.1 authorises zero additional expenditure. Preserve the approved v6 master and official logo. Website publication has its own approval checkpoint.

The public website uses approved demonstration material. Keep confidential municipal records, sensitive infrastructure details and operational application access outside the public experience.

## TalkToUs documentation and private UI sequence — owner instructions, 12 December 2026

This section records the owner's later TalkToUs work sequence and explicit go-ahead for the UI exercise. The approved Phase 1 visitor journey, domain allocation and publication gates remain as recorded above.

| Position | Deliverable / gate |
| --- | --- |
| Completed baseline | TalkToUs business rules v0.6 and public form design/prototype v0.2. Their historical rules, designs, HTML, screenshots and verification reports remain unchanged. |
| Rules baseline | [Formal rules architecture v0.7](talk-to-us/talk-to-us-form/talk-to-us-form-rules-v0.7.md): FORM RULES, CLOUD FUNCTION RULES and UI RULES with shared requirements, identifiers, traceability and acceptance criteria. Preserved unchanged; no production acceptance inferred. |
| Approved private UI design | The owner accepted [management UI v0.2](talk-to-us/talk-to-us-management-ui/talk-to-us-management-ui-mockup-v0.2.html) on 12 December 2026: “im happy with the UI”. The [approval record](talk-to-us/talk-to-us-management-ui/talk-to-us-management-ui-approval-v0.2.md) binds the exact unchanged artifact. All five views and their demonstrated presentation are the UI baseline; supplied v0.1 and original review evidence remain preserved. |
| Current movie planning | [Movie Implementation Plan v0.3](talk-to-us/talk-to-us-movie-implementation-plan-v0.3.md) records the owner-approved 12-second fixed-camera, automatic double sliding-door entry cycle. The [Slot 00-B production references](talk-to-us/scene-00/slot-00b-v0.1/README.md) are prepared for review: clean plate, proposed visitor/start/end, exact prompt/settings, current quote and preservation method. Replicate remains primary with Blender/FFmpeg support. Stop at reference presentation; no video generation, website implementation or deployment. Main script v0.3, old plans and approved UI remain unchanged. |
| Remaining design | Resolve the relevant backend/data, permission, notification, validation/audio, reporting/privacy and staff-handling decisions under their separate instructions. Preserve the approved UI and do not infer an enquiry lifecycle, assignment, response metric or retry policy from fictional examples. |
| Separate later work | Shared recorder and unresolved architecture/provider/validation/privacy decisions await their separate design work. Production starts only after rules/mockup approval and relevant prerequisites, followed by canonical rules, schemas and the workspace implementation/release sequence. |

The older public form design/reports mention the recorder as the next exercise; their bytes remain unchanged. The later owner instruction selected the private UI mockup next and subsequently authorised it. The v0.7 rules-only exercise and original UI review package remain historical evidence. The owner's subsequent UI acceptance is recorded separately.

No live Firebase, authentication, reporting, storage, messaging or microphone integration, detailed recorder design, schema/security change, movie production or deployment is included.

See the [UI review/version register](talk-to-us/talk-to-us-management-ui/README.md), [UI verification](talk-to-us/talk-to-us-management-ui/talk-to-us-management-ui-verification-v0.2.md) and [form rules register](talk-to-us/talk-to-us-form/README.md).

## Change history

| Version | Date | Decision |
| --- | --- | --- |
| 1.0 | 9 December 2026 | Owner adopted the three-compartment architecture, four-phase programme, four Phase 1 milestones, official release name and separate publication checkpoint. Initial roadmap recorded. |
| 1.1 | 9 December 2026 | Recorded the owner's approved domain allocation and migration sequence. The operational app must be verified and accepted on `app.ireps.co.za` before transferring `ireps.co.za` to the public website. |
| 1.1 | 9 December 2026 | Recorded Milestone 1.1 implementation and verification. Owner acceptance is pending. |
| 1.1 | 9 December 2026 | Extended the opening particles to fill the viewport while preserving the original logo animation. |
| 1.1 | 9 December 2026 | Set a consistent size for the added cubes, scaled to the cubes in the logo reveal. |
| 1.1 | 9 December 2026 | Increased the outer cube size by one third after owner review. |
| 1.1 | 9 December 2026 | Implemented Milestone 1.2 at the owner's direction, including the automatic film handoff, film-only looping and sound-on preference with a browser fallback. The opening visuals remain under review. |
| 1.1 | 9 December 2026 | Added Play and Pause controls and a brief animated sound prompt at the owner's request. |
| 1.1 | 9 December 2026 | Replaced the sound prompt with a round toggle and orbiting bubble, and added volume control. |
| 1.1 | 9 December 2026 | Replaced the cut into the Revenue Protection film with a timed dissolve that waits for playback readiness. |
| 1.1 | 9 December 2026 | Synced the sound button's waveform to the approved Revenue Protection soundtrack. |
| 1.1 | 10 December 2026 | Added the bottom-left, icon-only website entrance with the animated door, official mark and orbiting ball. |
| 1.1 | 10 December 2026 | Presented the standalone Stage A design for the temporary hero and 60-topic ribbon. |
| 1.1 | 10 December 2026 | Made the official animated logo larger, reduced the loading headline and added the animated return to the film. |
| 1.1 | 10 December 2026 | Adopted the seven Academy chapters, chapter labels without visible card numbering, and progressive addition of approved ribbon artwork. |
| 1.1 | 10 December 2026 | Restored the original symbols on all 60 cards and adopted fresh, click-to-open infographics for the next refinement. |
| 1.2 | 12 December 2026 | Records the owner-directed TalkToUs sequence: formal rules v0.7 review, then the five-view interactive private UI mockup immediately after acceptance. Historical reports remain unchanged; production work waits for rules and mockup approval. |
| 1.3 | 12 December 2026 | Records the owner's explicit go-ahead for private TalkToUs UI design and the five-view interactive v0.2 review proposal, with the supplied v0.1 preserved. Rules/open decisions remain intact; no production approval or deployment. |
| 1.4 | 12 December 2026 | Records owner approval of TalkToUs management UI v0.2 (“im happy with the UI”), binding its existing artifact hash and preserving all original design evidence. Remaining engineering decisions and production prerequisites retain their previous status. |
| 1.5 | 12 December 2026 | Records the owner-requested TalkToUs movie implementation plan v0.1, guided by unchanged script v0.3. Adds the proposed storyboard/proof/production/integration sequence while retaining the approved programme, private UI and separate production/publication decisions. |
| 1.6 | 12 December 2026 | Records the owner-selected Replicate production strategy, seven recovered originals/settings, Scene 00 entrance brief and requested visual entry-point implementation. Plan v0.2 supersedes the production approach while v0.1 and script v0.3 remain unchanged. Official cube branding and glass/metal/teal entrance follow the owner's later corrections. Paid generation and production integration remain on hold. |
| 1.7 | 12 December 2026 | Records the explicit Scene 00 approval: approximately 12-second cycle, fixed camera, automatic double sliding doors, fades and full walk-in. Plan v0.3 and entry design v0.2 supersede the older teaser beats while preserving historical bytes. Only Slot 00-B visual references/prompt/settings/cost are prepared; stop before any Replicate run or website/deployment work. |
