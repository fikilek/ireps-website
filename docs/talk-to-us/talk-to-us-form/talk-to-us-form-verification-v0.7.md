# TalkToUs v0.7 — Documentation verification and completion report

**Date:** 12 December 2026 (Africa/Johannesburg)

**Review position:** Rules documentation is complete and submitted for owner review. The private UI mockup, detailed recorder design and production implementation have not begun.

## 1. Version, scope and source revision

Current version: **[v0.7 — Formal Rules Architecture](talk-to-us-form-rules-v0.7.md)**. The [unversioned current entry](talk-to-us-form-rules.md) contains identical bytes.

- Content source revision: **62162fbce9478c33d4e16038d7b21c56f59e04c9**.
- Starting GitHub main/publication baseline: `9fa78bb26dd7d942b45bf888ac782fe9f88e1d1a`.
- Completed business baseline: v0.6, first content `dbfb8ef0a6bc4c326930aa258e51da81c7f47ce9`.
- The README source register is committed after the content revision, following the established convention. The final publication commit and GitHub main readback are reported in the completion reply; they are not embedded in their own commit.
- Documentation only: no new production function/collection/schema/role/permission, enquiry state machine, provider integration or deployment.

## 2. Three components and rule register

| Component | IDs / count | Main responsibilities |
| --- | --- | --- |
| FORM RULES | FORM-001–FORM-016 / 16 | Common form opening/closing, mandatory/optional fields, six reasons/conditional Other, limits/counters and matching immediate validation, shared optional voice, all four combinations, current-visit draft retention, safe submit/receipt/retry, accessibility, office information and private analytics events. |
| CLOUD FUNCTION RULES | CF-001–CF-020 / 20 | Controlled public submission, independent validation and abuse safeguards, server facts, Firestore/private audio integrity, idempotent acceptance/recovery, durable day-one email/WhatsApp/in-app delivery, access/security/isolation and protected operational/GA4 reporting. Responsibilities can span several services. |
| UI RULES | UI-001–UI-012 / 12 | Five private views plus established Web controls, access, streaming, consistent SAST periods, full-query totals, source/freshness and zero/unavailable distinction, accessible display conditions and correspondence privacy. |

The complete 48-entry register is in rules section 2. Each rule has six populated fields: basis, responsible component, requirement, expected behaviour, acceptance criteria and dependencies (**288 required rule fields**). FORM/CF/UI identifiers are stable document-scoped proposals; existing canonical UI-R/WD-R/OF-R/AU-R/TR-R references are preserved.

## 3. Traceability and documentation checks

The following static documentation checks passed:

- Unique, ordered IDs: 16 FORM, 20 CF, 12 UI; every rule reference resolves to the register.
- Every rule contains all six required fields, including measurable acceptance wording.
- The 14 engineering dependency references and ten unresolved-decision references have defined register entries.
- Rules section 10 accounts for all **12 v0.6 sections**, including fields/Other/limits, voice, drafts, notifications, private UI, analytics/privacy, open decisions and version history.
- All four approved written-message/voice combinations remain explicitly permitted, including neither.
- All **12 established event names** are traceable to the preserved movie/design documents; no new production analytics event schema is claimed.
- Current rules match v0.7 byte for byte and by SHA-256.
- Preserved files match their pre-task primary SHA-256 values; tracked history also matches the starting Git blobs, as detailed below.
- Relative documentation and local canonical dependency links were checked for existing destinations. Future implementation contracts remain unresolved rather than represented by imaginary files.
- Git whitespace checks passed before publication.

The rules contain future acceptance matrices for frontend cases, direct backend bypass, partial failures, notification concurrency/retry, forbidden access/private audio, isolation and reporting/streaming correctness. **Those runtime checks have not been run:** there is no new application/backend implementation in this task. The previous v0.2 visual/prototype verification remains dated historical evidence, not a claim that v0.7 backend/private UI exists.

## 4. v0.6 no-regression review

The shared business contract preserves separate required Name/Surname, required Municipality / Organisation and valid-format email, the six reasons, mandatory trimmed Other when selected (maximum 200), optional separate formatted voice-call/WhatsApp numbers, optional message (maximum 2,000), optional shared voice (maximum 60 seconds), and every text/voice combination. No at-least-one-text-or-voice rule was added.

The exact company office address remains read-only contact information: **7 Gold Reef Rd, Reef Business Park Suite 6C, Ormonde, Johannesburg, 2091**. It is not a visitor field or enquiry payload item. The primary lounge image/movie authority and bottom-left social links remain preserved.

Drafts survive close/reopen and failure during the current visit. Receipt follows complete confirmed persistence including attached private audio/linkage. A retry of accepted work neither adds an enquiry nor inflates statistics/notifications. Email, WhatsApp and in-app remain mandatory from day one for new accepted enquiries only; later edits/reads/delivery changes do not trigger new alerts.

The five-view private management scope, verified SMARS audience, streaming operational lists, Firestore-versus-GA4 distinction, complete-query counts, SAST boundaries, truthful freshness and non-identifying analytics remain intact. Unknown details remain open rather than becoming new product behaviour.

The immutable v0.6 checksum is still:

`CAFEDAD7802665DEC1B3EAB759D21439AFCFE512B1C6BEDE1DB03F72A0783039`

## 5. Unresolved decisions and canonical architectural dependencies

Rules section 8 records O-01–O-10: public dark-form/canonical colour scope; extra validation/counting details; separate recorder/audio formats/bytes; endpoint/project/schema/idempotency/recovery contracts; abuse thresholds; verified SMARS role/scope and anonymous metadata; owner notification destinations/providers/templates/delivery policy; metric/GA4/consent/timezone/ingestion definitions; privacy/retention; and private UI navigation/handling/unread/outcome wording.

The principal reconciliations are explicit:

| Dependency / tension | v0.7 treatment |
| --- | --- |
| Canonical UI-R006 / UI-R008 / registry standards | Immediate matching validation and the full live data chain apply. Private tables follow the shared Web/MREAD pattern, visible controls, default pagination and latest-update ordering. |
| Canonical UI-R004 versus preserved public dark v0.2 form | Private form/search controls follow the shared black-text rule. Public historical artifacts stay unchanged; a scoped owner clarification is required before a public style change/exception. |
| Notifications Module v1 is a MREAD in-app DRAFT | It does not cancel the later owner-approved TalkToUs three-channel scope. Canonical extension/reuse must be agreed; its example collection paths/states are not adopted. |
| Local GV-R001 is untracked and DRAFT | SPU/ADM are observed existing labels, not proof of accepted/deployed TalkToUs permissions. Verify SMARS/trusted profile scope; a generic admin group admitting MNG is insufficient. |
| OF-R001 is field-phone offline capture | It does not approve a public offline queue or receipt before backend acceptance. |
| TR-R002 metadata and anonymous public capture | Resolve trusted creation/update/capture actors in canonical schema design; do not forge staff identity or invent a payload contract. |
| GA4 provider reporting and streaming office facts | Operational data streams; provider reports show actual freshness/availability. No promise to track every visitor instantly or exact conversion across incompatible cohorts. |
| Existing historical next-recorder statements | Remain unchanged. The later owner instruction puts the five-view private UI mockup next after v0.7 acceptance. |

Inspected tracked rule baseline: `ireps-rules@878658ff83a03b15e1995075a61ad87fb1dc54aa`. Canonical schemas remain at `ireps-schemas@a23486a36e9f2a3c313f3f4bec93f986419f9600`; neither repository was changed. Existing Web references were inspected at `25a5e2d`. Dependency locations and statuses are recorded in rules section 7.

## 6. Complete created/modified file list

| Action | File |
| --- | --- |
| Created | [talk-to-us-form-rules-v0.7.md](talk-to-us-form-rules-v0.7.md) |
| Modified | [talk-to-us-form-rules.md](talk-to-us-form-rules.md) — exact current copy |
| Modified | [README.md](README.md) — version/source register, current roadmap and integrity links |
| Modified | [IREPS_3D_WEBSITE_DEVELOPMENT_ROADMAP.md](../../IREPS_3D_WEBSITE_DEVELOPMENT_ROADMAP.md) — v1.2 sequence amendment; previous programme/domain decisions retained |
| Created | [talk-to-us-form-verification-v0.7.md](talk-to-us-form-verification-v0.7.md) — this new report; no historical report changed |

## 7. Historical SHA-256 integrity results

**23 existing primary historical/reference files were preserved byte for byte.** Of those, 21 are tracked in the starting Git baseline and also remain unchanged against their original Git blobs. The two ZIP archives are pre-existing local-only files and were neither added to Git nor modified.

Two parent reference files, README.md and movie script v0.3, already have different primary/Git line endings. Their LF-normalised contents match. Both original byte representations are preserved; their separate hashes are recorded rather than rewriting either copy to force a match. All six historical rule files, public design files, HTML prototypes, screenshots and the existing verification report have identical primary/Git bytes.

Paths below are relative to docs/talk-to-us. “Same” means the Git baseline hash equals the primary hash; it does not replace an actual comparison.

| Preserved path | Primary pre-task and post-task SHA-256 | Git baseline and unchanged worktree SHA-256 |
| --- | --- | --- |
| iREPS TalkToUs_ Futuristic Lounge Connection.png | 1F6280B5A8468A249FE2DA4FDA47B72138028CD9DEBD2FCA407E84D9B41E28D8 | Same |
| README.md | F8B44E221D9FCD16408D1641760FA72C63CD86C5703F45EE4F835A08DAF9AA53 | EAFB6DF2918B39453BC50A8CABF046A2EDA281838777D3DE1DF30C55859C992D |
| room-layout.png | DEE1FE021702A679B9A9A6FAE6956CEF29B27B9860DEFD3200C37A61AF405CFB | Same |
| talk-to-us-folder.zip | 415BB3D1E689126D557C56690EFDC4D9BEB7E6784EE93F4354C0DF73052A944E | Local archive; not in Git |
| talk-to-us-movie-script-v0.1.md | 2D30EA08F269D5C989B7293546F540B911BF07904CABABA3EB8930E31D4AF840 | Same |
| talk-to-us-movie-script-v0.2.md | 6187FADDBA038AA66E5E821049E4B1547168B3E2BFF0ED8113ED39838DA1F29B | Same |
| talk-to-us-movie-script-v0.3.md | E186D2683E115CBBE1B4E450744696A18A7262464D1E4551654245292AA39952 | BE01295C03831D2051A53EA235CCB77F1C7FCB9D9A0E4D93F4B3E1CC4ECFD150 |
| talk-to-us-form/talk-to-us-form-design-v0.1.md | E17127EB6CB9D5F29DC98135A7A5E71E9DD330DCB9173035690318A65A8D0882 | Same |
| talk-to-us-form/talk-to-us-form-design-v0.2.md | 387A2BC5F5B84B696D13344D49167B83FE463C8BAD09B3DE05A1713B5DE587A1 | Same |
| talk-to-us-form/talk-to-us-form-desktop-check-v0.2.png | A33111430F9984B90647F945EDAFD774E4A301428308D813A92A710CFEE81530 | Same |
| talk-to-us-form/talk-to-us-form-mobile-check-v0.2.png | 467EDE206F1C4B30A24CD90B3675E03F505CD9B25C44DF8E8144C4804D128D4F | Same |
| talk-to-us-form/talk-to-us-form-mobile-check.png | 07AE699F7630F11D98F5CCDE7B733137BC9336E42F600B67735BC8F7DCCFAE5B | Same |
| talk-to-us-form/talk-to-us-form-mobile-footer-check-v0.2.png | 2F36090DC727227FBF3223677C97B93600D9F78240A19EC33C62C9E33B4C0BC9 | Same |
| talk-to-us-form/talk-to-us-form-preview-v0.1.html | E3175EF4AE924F8D665BCF8A5A2C3383B3C90ECB4CF4B1C5BD74DC3645C072B8 | Same |
| talk-to-us-form/talk-to-us-form-preview-v0.2.html | 8EB7DC82E3EFA3C42853A36CC6A7CD14BCD9AD0AD3EFCAB485D6E636379CC539 | Same |
| talk-to-us-form/talk-to-us-form-rules-v0.1.md | DF9746CC6E613DE0A4B5FD6DAE57E16B515193B8850CE303FB4D60CB190C1F38 | Same |
| talk-to-us-form/talk-to-us-form-rules-v0.2.md | 9395581C8902EBCB6F825178FCA72FE60969F135CB1207DB52105B03F24C0AFC | Same |
| talk-to-us-form/talk-to-us-form-rules-v0.3.md | C29DC4B10C32014A8A2688E23FC6B771952AAAD5E65DC061053925475AA75C44 | Same |
| talk-to-us-form/talk-to-us-form-rules-v0.4.md | CD0A22F5EDE9C3030307966176AF734323EA775E2FAB3B9A7FC381E559308F6E | Same |
| talk-to-us-form/talk-to-us-form-rules-v0.5.md | 2AC47CCE503E2B396C083C7C065DD025F517ABFF82A309AE7EE3A7405371723E | Same |
| talk-to-us-form/talk-to-us-form-rules-v0.6.md | CAFEDAD7802665DEC1B3EAB759D21439AFCFE512B1C6BEDE1DB03F72A0783039 | Same |
| talk-to-us-form/talk-to-us-form-verification-v0.2.md | 4726C2485E3304093898D7C2BF604B74BC3A4199D6D26420930C3BCFC35B0D3F | Same |
| talk-to-us-form/talk-to-us-form.zip | 3BC92BD21F39802934A5A04159993D0D0FD3778E73B4812650B9AE9569F7BBD6 | Local archive; not in Git |

## 8. Current-rule SHA-256 equivalence

| Current file | SHA-256 |
| --- | --- |
| talk-to-us-form-rules-v0.7.md | 52FC76D68FA6EE75B169FC5D539A0EB20C95F7D69AD959D17F22F37353CED780 |
| talk-to-us-form-rules.md | 52FC76D68FA6EE75B169FC5D539A0EB20C95F7D69AD959D17F22F37353CED780 |

Both direct byte comparison and SHA-256 comparison passed. SHA-256 verifies exact contents; it is not an authenticated digital signature.

## 9. Git, repository hygiene and review handover

The work was isolated on a documentation branch based on fetched GitHub main. Only the five files in section 6 belong to this change. Content revision **62162fb** is registered in the README using the existing first-source-commit convention. Final reconciliation, main push/readback, local materialisation and cleanup results are reported in the completion reply after those operations.

The primary C:\dev\ireps-website checkout already has unrelated modified application files and untracked assets on its design branch. Preserve that branch and all its existing work; do not claim the primary checkout is clean. Its unrelated file checksums and branch/status are checked before and after this task. Temporary worktree/branch cleanup and the workspace root-hygiene check follow publication. No release/deployment record is created because no deployment occurred and the approved application release remains unchanged.

**Next deliverable:** immediately after owner acceptance of v0.7, the interactive private TalkToUs UI mockup with all five views, existing Web standards and realistic fictional data. Stop here for owner review; neither that mockup nor the recorder or production implementation is started.
