# Changelog — @x9-forge/contracts

## Non rilasciato

## v1.326.0 — external-event waits in the built package (tasks 8709, 8710)

- Reserve 1.326.0 after 1.325.0. Package the explicit `PaperclipFollowUp` variant `{ mode: 'until_external_event' }` at `capability/paperclip/native-wait`, for ESM, CJS and declarations.
- `paperclipMonitorBounds` returns `maxAttempts: null` and `recoveryPolicy: 'wake_owner'` for this variant, without a finite timeout or a reset of the live attempt count. Each check remains one-shot and needs explicit rearming; the first check remains within seven days. Blocked waits do not acquire a monitor.
- Numeric attempts 1–5, their cap of 100, absent follow-ups and saved inputs retain their parsing, JSON, canonical bytes and digests. Referent, PDF, dossier and approved-units retry contracts are preserved.
- X9 adoption is still required: consumers must pin this package before they can express this wait. Packaging alone does not rearm GOO-466 or restart any task. The GOO-466 example is a reconstruction of supplied facts, not a complete database snapshot or a live check.
- Generate `dist/` only through `pnpm build`; nothing is published, tagged or released here. Native-loader regression cases exercise the variant's parse and monitor bounds separately in ESM and CJS.

## v1.325.0 — approved-units retry ceiling in the built package (tasks 8705, 8706)

- Reserve 1.325.0 after 1.324.0; versions 1.320.0 and 1.321.0 stay reserved for other work and existing entries are preserved.
- New public constant `PAPERCLIP_APPROVED_UNITS_RETRY_HARD_CAP = 15`, exported from `http/endpoints/internal-paperclip-seats` and re-exported from `http`, ESM and CJS, with declarations.
- Both `event.attempt` and `event.maxAttempts` of the `approved_units_failed` wake event use it: 12/15 and 15/15 are now valid; 12/16, 16/15 and attempt above maxAttempts are still refused with the original paths.
- The finite lower limit, strictness, units and identity checks are unchanged; saved bodies (1/5, 5/5, 10/10) parse, serialize, canonicalize and digest identically. No schema field or default is added and nothing saved is rewritten.
- The consumer adoption (az-r17) is still needed: the Director wake accepts 12/15 only after X9 pins this package; this packaging alone does not restart anything. `dist/` is generated only by `pnpm build`; nothing is published, tagged or released.
- REGRESSIONE: s8706 ESM accepts production counters and s8706 CJS: the 1.324.0 build refused 12/15 (request dec_da4e8384). No production body was used; live verification follows adoption.

## v1.324.0 — project referents in the built package (tasks 8399, 8700)

- Reserve 1.324.0 after 1.323.0; versions 1.320.0 and 1.321.0 stay reserved for other work and existing entries are preserved.
- New referent confirmations: the destination of a client-level source confirmed inside a project is now that project (client → project, `companyMapConfirmedReferentScope`); without a project it stays at client level. Project and business-unit sources keep their scope and a different confirmation project is refused.
- Reading project referents (`companyMapReferentsForProject`): per person the project entry wins over the client entry; the highest version is chosen only within the same level and key. Other projects, business units and other tenants, organizations or clients are excluded; results are the original entries sorted by `personRef`.
- Company fallback, isolation and saved data are unchanged: no schema, `referentForUnit`, plan or digest changes; saved v5 entries and action plans parse and reread identically.
- Both functions are exported from `organization` and `organization/company-map`, ESM and CJS, with declarations. The consumer adoption (az-r17) is still needed: services use the new destination and selection only after they pin this package. `dist/` is generated only by `pnpm build`; nothing is published, tagged or released.
- REGRESSIONE: s8700 ESM exports and s8700 CJS exports: the 1.323.0 build exported neither function. No production sample was used; live verification follows adoption.

## v1.323.0 — referent comparison by content in the built package (tasks 8322–8323)

- Reserve 1.323.0 after 1.322.0; versions 1.320.0 and 1.321.0 stay reserved for other work and existing entries are preserved.
- `referentForUnit` (`organization` and `organization/company-map`, ESM and CJS) now reads the history passed by the caller: a plan pointing at an older version of a referent is accepted when the pointed entry has the same content as the current one. The five metadata fields `version`, `supersedes`, `digest`, `source` and `confirmedAt` are excluded from the comparison; the current entry is returned.
- A pointed version absent from the history is still refused with `referent_superseded`, as is any change of name, role or email (case included). Lookups never cross tenant, organization, client, project, business unit or person.
- Saved action plans and their canonical JSON and digests parse and reread identically; no schema, plan or digest changes.
- The consumer adoption (az-r17) is still needed: services use this comparison only after they pin this package. `dist/` is generated only by `pnpm build`; nothing is published, tagged or released.
- REGRESSIONE: s8323 ESM identical reconfirmation and s8323 CJS identical reconfirmation: built ESM and CJS accept v3/v4 entries identical in content at version 1.323.0. No production sample was used; live verification follows adoption.

## v1.322.0 — reference-only dossier requests in the built package (tasks 8316–8317)

- Reserve 1.322.0 from the read base 1.319.0. Versions 1.320.0 and 1.321.0 are reserved for coordinatore-voce-referente and do not belong to this task; existing entries are preserved.
- Add `LabDossierReferencesSchema` / `LabDossierReferences` and `LabDossierReferenceRequestSchema` / `LabDossierReferenceRequest` at `capability/lab/dossier`. Add `DocumentPdfReferencesInputSchema` / `DocumentPdfReferencesInput` and `DocumentPdfRequestSchema` / `DocumentPdfRequest` at `capability/document-tools`, also exported through `capability`.
- The Lab HTTP request accepts references plus plan citations without a caller photograph. The PDF request accepts the same references; resolution and authorization remain with consumers. Lab responses and renderer sources still require the complete snapshot, verified counts and manifest digest.
- R-37: historical PDF inputs with snapshot and delivery context, complete Lab requests, document/action_plan inputs, receipts and decisions retain their existing parse with no added keys or transformations. Existing enum alternatives remain unchanged.
- `dist/` must be generated only by the existing `pnpm build`, including portability checks. Build, full ESM/CJS acceptance, mutations and the resulting local commit SHA belong to the gate; no publish, tag or release. Adoption 8318 and consumers 8319/8320 remain necessary before the email path can be verified.
- REGRESSIONE: s8317 built ESM and CJS accept reference-only dossier requests at version 1.322.0. Tests exercise emitted package entrypoints and generated declarations; changing the version without rebuilding stays red. No production sample or live email/PDF verification was performed.

## v1.319.0 — cap-email asks cap-colloquio for the «parlane a voce» link (task 8610)

- New `colloquioLinkContract` in `@x9-forge/contracts/http`: POST `/internal/capability/agents/:agentId/colloquio/links`, `authType: 'secret'`. New names: `ColloquioLinkRequestSchema`, `ColloquioLinkResponseSchema`, `ColloquioLinkRefusalSchema` (and their types), `COLLOQUIO_LINK_TTL_MS`, `COLLOQUIO_TOPIC_SUBJECT_MAX`, `COLLOQUIO_TOPIC_EXCERPT_MAX`, `COLLOQUIO_LINK_CODE_PATTERN`, `COLLOQUIO_LINK_REFUSALS`.
- Request: `scope`, `recipient`, `email` (`threadKey` and/or `messageId`), optional `projectId`, `topic` (`subject`, optional `excerpt`). Response: `url` (https), `code` (11 alphanumerics), `expiresAt`. Refusals: `capability_disabled`, `identity_mismatch`, `recipient_not_referente`, `unavailable`.
- Additive; no existing schema changes. `dist/` regenerated only with `pnpm build` (task 8611); ESM and CJS entries export the same names. Nothing is published.
- REGRESSIONE: s8610 colloquio link contract
- REGRESSIONE: s8611 built ESM and CJS export the same colloquio link contract at version 1.319.0

## v1.318.0 — the built package exports the PDF contract chain (task 8309)

- Closes the chain 8303–8308 in one release; versions 1.312.0–1.317.0 were never written here, so their shapes are listed together. `capability`: `DocumentDataSchema`, `documentDataCanonicalJson` (8303); `DocumentPdfReceiptSchema` with source, delivery context and role schemas and `DOCUMENT_PDF_RECEIPT_ROLES` (8304); `DOCUMENT_PDF_TOOL`, `DocumentPdfInputSchema`, `DocumentPdfOutputSchema` (8307). `capability/lab`: `LabDossierSnapshotSchema`, `LabDossierSnapshotInputSchema`, `buildLabDossierSnapshot`, `labDossierManifestDigest`, `labDossierCanonicalJson`, `LAB_DOSSIER_PAGE_ROLES` (8305). `http`: `internalLabDossierSnapshotContract` and its path, request, response and error schemas, `LAB_DOSSIER_SNAPSHOT_ERRORS` (8306). `organization/decision-request`: `ActionPlanDecisionSubjectSchema`, `actionPlanPdfDeliveryProblems` (8308).
- `dist/` regenerated only with `pnpm build`; ESM and CJS entries export the same names. No source change in this release.
- Additive; every payload that parsed before parses identically. Adoption (8298) reads the local commit after this parent; nothing is published.
- REGRESSIONE: s8309 built ESM and CJS export the same PDF contracts at version 1.318.0

## v1.311.0 — the refusals of a decision reply name their real cause (task 8311)

- `DecisionEmailReplyRejection` gains 8 literals, all kept next to the 6 existing ones (`mismatch`, `unclear`, `option_required`, `unknown_option`, `not_addressee`, `before_request`): `referent_changes_not_allowed` (approve with `referentChanges`, even `[]`, outside a `confirmation_set`), `note_without_words` (approve with a `note` and no `referentWords`, any subject), and for `decisionOutcomeFromHandover` `handover_request_missing`, `handover_tenant_mismatch`, `handover_organization_mismatch`, `handover_project_mismatch`, `handover_subject_not_delivery`, `handover_bu_mismatch`.
- `mismatch` now means only a present `requestId` that differs from the request, in the reply and in the handover. Order kept: handover scope before the email rules; in the email rules request id, referent changes, note, addressee, date, unclear, option. The first defect wins.
- Same accepted domain as before: only the code of a refusal changes. No schema (`DecisionRequestSchema`, `DecisionEmailReplySchema`, `DecisionOutcomeSchema`, `ReferentReplyHandoverSchema`) changes; the codes are results of the functions, not saved outcomes.
- Consumers that switch on the code must map the 8 new literals (task 566); until then they see an unknown code. Renamed assertions: A4 (confirmation set), the handover case in the duplicate test, and the note-without-words case of s8310, which follows the new code.
- REGRESSIONE: s8311 rejection-codes

## v1.310.0 — the words and the note of whoever answers are kept for every decision subject (task 8310)

- `DecisionOutcomeSchema` no longer refuses `referentWords` (approved and rejected) and `note` (approved) when the subject is not a delivery; `decisionOutcomeFromEmailReply` no longer returns `mismatch` for the words of a plan, confirmation, confirmation set or unbound request, and for the note that comes with them. Valid for `action_plan`, `vertical_plan`, `confirmation`, `confirmation_set`, `delivery` and a request without subject.
- Unchanged: both fields stay optional, limits (words 1–2000, note 3–2000), `reason`, `optionId`, `request_changes`/`reject` effects, `confermo`/`e-cambiato`, `referentChanges`, identity, date, channel and delivery receipt rules. A note without the words is still refused (`mismatch` in the function, schema issue in the parse); the code of that refusal is task 8311. The bridge does not check that the note text sits inside the words (the consumer does for a delivery; extending it is task 566).
- Additive: every request and outcome that parsed before parses identically; no required field, enum or limit changes. Only the two removed refusals change behaviour, and the old plan-only assertions of s8230 now state the new behaviour.
- Inert until a consumer adopts the package; adoption goes together with 8311 (1.311.0).
- REGRESSIONE: s8310 all-subjects

## v1.309.0 — `piece_missing` says where to take the piece key (task 8285)

- Text-only change of `DEV_SESSION_CODE_OPENING_MOVES.piece_missing.move`: the chief is told to take the key of the section or tree entry of the piece from the Mandate and write it in the `pezzo` field of `dev_session_open`. `field`, `actor` and disposition (`missing_data` / `never` / `fix_input`) are unchanged; no type, field or code added.
- Inert until X9 adopts the new package (separate request); cap-dev already forwards the constant.
- REGRESSIONE: s8285 piece-missing-source

## v1.307.0 — a session's request for material has a wake event, and the chief's `dev-session` monitor is recognised (task 8477)

- `PaperclipSeatNativeWakeEventSchema` gains the strict `dev_material_needed` member (after `dev_delivered`): `sessionIssue`, `projectId`, `requestKey` (lowercase sha256 hex of the request comment, id and text; the text never travels) and optional `sourceRunId` (the run in which the chief opened the session). The common rules apply unchanged: `organizationId` and `identity` required, `identity.runtimeAgentId` = `scope.agentId`.
- New `DEV_SESSION_WAIT_SERVICE_NAME = 'dev-session'` and `waitsOnDevSession(policy)`, the tolerant twin of `waitsOnLimit`. The results comment says what `deferred`, `not_waiting` and `no_task` mean for the new event; `PAPERCLIP_SEAT_NATIVE_WAKE_RESULTS` is unchanged.
- Additive and inert until adopted; release cap-paperclip before cap-dev (an older service does not know the event: the request stays with the scheduled check, as today). Adoption and the senders are task 8475.
- REGRESSIONE: s8477 regressione-r73-la-richiesta-di-materiale-sveglia-il-capo

## v1.306.0 — catalog of the eight company contracts and read shapes for applied ones (task 8258)

- New module `src/http/endpoints/internal-company-contracts.ts` (subpath `@x9-forge/contracts/http/endpoints/internal-company-contracts`; no barrel change). `companyContractCatalog({ commit? })` lists exactly mandate, code session, design session (three models: site, app screen, retouch), email to the referent, request to the Lab, chief's question, exchange between units and document unit. Field names and obligations are projected from the origin schemas; session models and requirements come from `DEV_SESSION_TEMPLATES`, `DEV_SESSION_TEMPLATES_V2` and `DEV_SESSION_ACCEPTANCE_CATALOG`. Each entry names its origin schema, the publishing package/version and the commit when the reader knows it. A version is numeric only where the schema carries one (`template.version`, `schemaVersion`); otherwise it is `absent` with the reason, never an invented v1.
- The catalog is what the CURRENT package publishes, not what is «in force» in a project. Models changed while `template.version` stayed 1, so every entry declares `historicalSnapshot: non_noto` with the reason.
- `CompanyContractsReadSchema` separates the published reference from the applied instances: scope (tenant, owner, organization, client, project, unit), reference, digest, model/version, native revision, author and date as «noto with source» or «non_noto with reason», and requirements (`id`, `text`, `attestor`, `proof`, `origin`, status). Status reuses the attestation states and adds `in_attesa` only for an observed absence of attestation; an unreadable source is `non_noto`. A break carries assignment, code or requirement, proof, origin and source, and is never deduced from `blocked`. Sources state `readAt`, `sampledAt`, completeness and reason; a complete page needs no next cursor and no unread source. `companyContractsScopeProblem` and `companyContractsNoBreakProven` are pure helpers: a partial read never proves «no broken contract».
- Three GET secret contracts with the refusals in the bridge: `internalPaperclipCompanyContractsContract` (`/internal/paperclip/company-contracts`), `internalDevCompanyContractsContract` (`/internal/dev/company-contracts`, agent scope of the capability) and `internalCompanyContractsContract` (`/internal/company-board/contracts`, used by Forge). The first two are service-to-service only.
- Additive and inert until served and adopted; no saved contract, digest or existing export changes. Reads of R56–R61 are tested against `fixtures/dev/s8261-saved-contracts.json` without altering data or digests.
- REGRESSIONE: s8258 regressione-catalogo-otto-contratti-e-letture-senza-modificare-i-salvati

## v1.305.0 — a scheduled Director check names the decision owned by Memory (task 8206)

- Export the strict `PaperclipAnswerCheckSourceSchema` and inferred `PaperclipAnswerCheckSource` type: `service: 'memory'` and mandatory `requestId: DecisionRequestIdSchema`, described as `Decision read by the check source`. Only the `check_after` branch of `PaperclipAnswerLiftConditionSchema` gains optional `source`; historical checks without it, issue blockers, outcome/howToFix obligations and closures without an answer are unchanged.
- `services/memory` owns the decision state. At the native recheck, use the existing `internalMemoryDecisionRequestReadContract` with `params.requestId` from the source and `query.tenantId` / `query.agentId` of the real reader, then examine both request and outcome. The reference grants no access; neither elapsed time nor `state: 'decided'` alone means go-ahead. Accessibility, scope, author and linkage checks before closure belong to consumer task 8252.
- `paperclipDirectorAnswerLines` preserves every historical line and adds one line naming Memoria and the complete requestId only when a source is present. No HTTP calls, timers, monitor arming, chief status changes or parallel state store are added. A historical source-less check remains readable and does not prove a verifiable condition for 8252.
- Add synthetic s8206 parsing, read-params, rendering, strict-source rejection and compatibility cases. Initial behavioral red confirmed: 1/1 selected case fails on the old schema rejecting `source`. Final tests, typecheck and M1/M2 mutations remain with the runner; no live or dry-run verification. Version 1.305.0 is reserved for this task; adoption 8207 must include 8204 and 8206, and remains pending request 537.
- REGRESSIONE: s8206 forbidden con check_after e source { service: memory, requestId } conserva il riferimento nel parsing e nel commento; senza source la forma storica resta leggibile, ma non prova una condizione verificabile per la 8252.

## v1.304.0 — a chief can read the history of their requests in a project page by page (task 8204)

- Add the GET secret contract `internalMemoryDecisionRequestAgentPageContract` at `INTERNAL_MEMORY_DECISION_REQUEST_AGENT_PAGE_PATH` (`/internal/memory/decision-requests/by-agent-page`) in `internal-memory-decision-requests`. The query `InternalMemoryDecisionRequestAgentPageQuerySchema` (strict) requires tenantId, agentId (reader and author at once, no producer key), organizationId and projectId, with optional `limit` 1..100 and `cursor` (1..2048). No state or plan filter can hide a pending request.
- Add `InternalMemoryDecisionRequestAgentPageCursorSchema`: tenantId, agentId, organizationId, projectId, createdAt and requestId, all mandatory. Opaque canonical base64url JSON; order createdAt DESC, requestId ASC with a strict continuation on both keys, never an offset; the service re-checks scope and anchor on every page and the cursor grants nothing.
- `InternalMemoryDecisionRequestAgentPageResponseSchema` is the existing project page (alias): whole requests and outcomes, unique ids, at most 100, mandatory `nextCursor` (string or null; only null proves the end). Documented: default limit 50, read of limit + 1, cursor on the last returned row only if rows remain; read access to the organization is enough, manage is not asked.
- The four existing routes, the legacy list (no cursor, limit up to 100) and the project list are unchanged; no export is removed or renamed. Inert until served by the memory service (8205) and adopted (8207); used by 8363. Contract shape only: SQL and authorization are not proved here.
- REGRESSIONE: s8204 regressione-capo-storia-paginata-delle-decisioni

## v1.297.0 — uncertain tool outcomes share their checks by role and the next move (task 8106)

- Add the narrow subpath `capability/uncertain-outcome` with `UNCERTAIN_OUTCOME_ROLES`, `UncertainOutcomeToolSchema`, `UncertainOutcomeTableSchema` and `UNCERTAIN_OUTCOME_TOOLS`. Each tool appears once, cannot check itself and supplies `ifMissing` if and only if repeating is safe. The first entry is `dev_session_open`, checked with `dev_session_status` by a chief and `dev_project_sessions` by the Director.
- Add `uncertainOutcome(tool, { waitedSeconds, role?, table? })`: a pure shared reason and existing `ToolErrorDisposition` shape. A safe repeat gives `technical_failure / after_delay 60 / retry_same`; an unsafe repeat gives `technical_failure / never / stop`; an unknown tool gets a generic read-first hint without a disposition. Waits must be whole seconds from 1 to 3600. Without a role both checks are named.
- Copy the three regression cases verbatim from the supplied prototype. The initial targeted run fails because the new module is absent; final acceptance, mutation checks, standalone typecheck and lint remain with the gate. No saved contract or capability index changes. Inert until agent-core adopts the new subpath; production and live verification follow adoption and release.
- REGRESSIONE: s8106 regressione-goo-380-esito-incerto-con-la-mossa

## v1.296.0 — CONSEGNA.json says which preview and screens show each piece of a redo (task 8492)

- Add `DELIVERY_PACKAGE_MAX_PIECES = 20` and the optional `pieces` of `DeliveryPackageSchema`: one to twenty entries `{ key, preview, keyScreens }`, each key once (same rule as `AssetKeySchema`, repeated here because importing it would close a module cycle; a test compares them), each `preview` a file the package already lists and each screen one of its `keyScreens`. Attachments do not change: `deliveryPackagePaths` is the same. A package without `pieces` (every saved one) reads and stays identical.
- Add `deliveryPackagePieceProblems(pkg, keys): { key; missing: ('anteprima'|'schermate')[] }[]`: with `pieces`, each requested key not described misses both; without `pieces`, one piece follows today's rules and several all miss both.
- Inert by itself: read by the executor (8496) and cap-email (8498) after adoption (8493).
- Dry run on production shape (R-37): the R67 package (8 screens, `design/anteprima.html`, 3 documents) rereads identical.
- REGRESSIONE: s8492 regressione-r67-anteprima-e-schermate-di-ogni-pezzo

## v1.295.0 — one referent decision covers every piece of a redo (task 8491)

- Add `DELIVERY_DECISION_MAX_ASSET_VERSIONS = 20` and optional `assetVersions` to delivery subjects: two to twenty distinct piece keys, mutually exclusive with `assetVersion`. `deliveryDecisionAssetVersions(subject: DeliveryDecisionSubject): AssetVersionRef[]` returns the list, the single version, or no versions. Existing subjects retain their exact shape.
- Match reply version sets independently of order; a different set cannot approve the delivery. Duplicate requests overlap when any explicit piece version matches; package identity remains the fallback when either subject has no explicit versions. Reuse the existing package binding in `deriveAssetVersionStates`; no new call, wake-up or state.
- Three regression cases cover multi-piece approval, schema bounds and legacy rereading. The missing `bozze-schede` source fixture is reconstructed from the task and marked as such, not a copy of the production row. Production dry run, initial red, mutation checks and acceptance remain with the gate.
- Inert until 8492, adoption 8493 and the consumer releases: Memory, agent-core and cap-paperclip must read the new strict schema before cap-email writes `assetVersions` (8498). Live verification follows adoption and release.
- REGRESSIONE: s8491 regressione-r67-un-ok-per-tutti-i-pezzi-del-rifacimento: one R69 package with `stati-di-sistema` v5 and `catalogo` v2 is approved by one reply; a reply naming another set cannot approve it, and a separate request for `catalogo` v2 is `decision_already_pending` while the redo is open.

## v1.294.0 — a redo carries more than one piece of the mandate: `deliverableKeys`, with the first in `deliverableKey` (task 8490)

- Add `DEV_SESSION_MAX_DELIVERABLE_KEYS = 20` and the optional `deliverableKeys` to `DevSessionAssignmentSchema`: a non-empty list of piece keys in mandate order, refused when a key repeats (`deliverable_keys_duplicate`) or when `deliverableKey` is not the first (`deliverable_key_not_first`), so a reader that knows only one piece still sees a real one. Without the list the canonical json and the digest are unchanged.
- Add `devSessionDeliverableKeys(assignment)` (the list, else the single key, else none). `devSessionDeliverableKeyProblem` checks every piece (`deliverable_key_missing` when none, `deliverable_key_not_in_mandate` for any foreign piece). `devSessionMandateAcceptanceProblem` takes the criteria and unit owners of all pieces. `devSessionCompleteMandateCriteria(mandate, deliverableKeys: string | readonly string[], own)` accepts a list: criteria of every piece are added as `<piece>.<n>`, and the first foreign piece gives `deliverable_key_problem` with that piece; a string behaves as before. The contract document renders «Pezzi: a, b» in place of «Pezzo: a» when there are several; same `contratto-r<N>` document, no new call.
- Inert by itself: cap-dev still opens one piece until 8491 (one decision for several versions), 8492 (preview and screens of each piece) and the adoption (8493).
- Dry run on production shapes (R-37): a block in the form of R58 rereads with the same digest and counts as one piece; `s8261-saved-contracts` (R56-R61) and the literal digest without key are unchanged. The fixture `session-assignment-s8490-r58.md` is a reconstruction of that form (the saved block was not in the worktree).
- REGRESSIONE: s8490 regressione-r67-rifacimento-con-piu-pezzi: oggi lo schema rifiuta `deliverableKeys` sul blocco di R58 (`stati-di-sistema`, 20/11) e un rifacimento di più pezzi (R67, R68 di Dispensa Pronta) non si può scrivere; dopo l'assegnazione vale, `devSessionDeliverableKeys` dà i due pezzi, `devSessionDeliverableKeyProblem` è `null` col Mandato che li ha e `deliverable_key_not_in_mandate` con un pezzo estraneo, `devSessionCompleteMandateCriteria` aggiunge `stati-di-sistema.1` e `catalogo.1`, e un contratto senza i criteri del secondo pezzo è `mandate_criterion_missing`.

## v1.293.0 — every version 2 design requires domain references on Dribbble before Taste (task 8472)

- Add executor criterion D-24 with the existing `skill_log` and `static_scan` needs. Its proof requires shot pages, saved images opened with `Read`, and `design/riferimenti/DRIBBBLE.md` with links, authors, images and what the session takes from each reference, before Taste and the first interface file. Site, app screen and retouch version 2 append D-24 and carry `dribbbleShotsMin: 6`; `devSessionDribbbleShotsMin(acceptance)` reads only the selected model. The stable `contratto-r<N>` document renders that minimum after the taste thresholds. Version 1 and saved contracts are unchanged; executor adoption and the moderator check remain follow-up work.
- REGRESSIONE: s8472 regressione-r67-design-senza-riferimenti-di-livello: oggi una schermata di app alla versione 2 si espande senza D-24 e `devSessionDribbbleShotsMin` non esiste; dopo sito, schermata e ritocco v2 richiedono il giro su Dribbble, con minimo 6 dal modello, prima di Taste e del primo file di interfaccia. Caso vero: R67 «Dispensa Pronta», costruito senza riferimenti di livello. La lettura del registro (8473), l'adozione in agent-x9, il blocco nel mod (531) e la prova dal vivo restano ai compiti successivi.

## v1.292.0 — the referee's judgement has its own form with the taste grid; sites get the taste thresholds; D-23 declares copy-lint; brand deviations carry a reason (task 8471)

- Add to `src/capability/design-score.ts`: `DESIGN_REFEREE_VERDICTS`, `DesignRefereeJudgementSchema` (taste grid, audit, critique, brand, `examplesLevel` 0-4, `tasteFailedIds`, `copyLint`, verdict; repeated ids are `check_ids_not_unique`) and `designRefereeJudgementProblems(judgement, { score, taste })` (Taste first, then audit and critique; APPROVA with any problem adds `verdict_approves_below_thresholds`; RIFARE above the thresholds is allowed). `DesignBrandDeviationsSchema` (each colour or font with a 1-500 character reason) and `designBrandDeviationValues` for `designBrandTokenProblems`. `DesignRefereeVoteSchema` is unchanged.
- Version 2 site gets `tasteThresholds` (D-21 only); D-23's proof also names the copy-lint output. Version 1 and saved contracts are unchanged.
- REGRESSIONE: s8471 regressione-r67-voto-del-referente-a-mano: oggi `DesignRefereeJudgementSchema` non esiste e il voto del referente è un file scritto a mano; dopo il voto di R67 (gusto 10/24, audit 15/20, critique 27/40, livello 2/4, quattro FAIL di Taste) entra nella forma e dà `taste_total_below`, sei `taste_item_below`, `audit_total_below`, `audit_dimension_below` (`implementation_integrity`), `critique_total_below`, `not_at_examples_level`; con APPROVA aggiunge `verdict_approves_below_thresholds`; un voto sopra le soglie dà `[]`. Caso vero: R67 «Dispensa Pronta».

## v1.291.0 — the taste grid sits beside the audit, with the shared list of Taste checks for apps; app screens ask for decided taste and the final check (task 8465)

- Add to `src/capability/design-score.ts`: `DESIGN_TASTE_GRID_ITEMS` (typography, controls, imagery, color_material, delight, composition), `DESIGN_TASTE_MAX` (24), `DesignTasteScoreSchema` (declared total must be the sum, else `taste_total_mismatch`), `DesignTasteThresholdsSchema` (`itemMin`, `totalMin`, `itemMaxWithFail`), `designTasteTotal`, `designTasteProblems(taste, thresholds, failedIds)` with the new codes `taste_total_below`, `taste_item_below`, `taste_item_above_failed_check` appended to `DESIGN_SCORE_PROBLEMS`; and `DESIGN_TASTE_APP_CHECK_IDS` (the 25 Taste checks valid on an app, id to grid item) with `designTasteAppFailures`.
- Catalog: need `taste_check` (last) and criteria D-22 (decide the taste with Taste before the first interface file) and D-23 (no failed Taste check valid for apps on the final files). Version 2 app screen gets D-22 and D-23, version 2 retouch gets D-23, both with `tasteThresholds` (3/4 per item, 21/24, 2/4 with a FAIL); `devSessionTasteThresholds(acceptance)` reads the selected model only. The `contratto-r<N>` document gains the line `Soglie del gusto` for those models. Sites and version 1 are unchanged; no saved contract uses version 2.
- REGRESSIONE: s8465 regressione-r64-design-approvato-senza-giudicare-il-gusto: un contratto `design-schermata-app` alla versione 2 oggi si espande senza D-22 né D-23 e non ha soglie del gusto (`DesignTasteScoreSchema` non esiste); dopo ha D-22 e D-23 (il ritocco solo D-23), `devSessionTasteThresholds` dà `{ itemMin: 3, totalMin: 21, itemMaxWithFail: 2 }`, 21/24 passa, 20/24 dà `taste_total_below`, una voce a 2 dà `taste_item_below`, una FAIL di `fake-button` con «controlli» a 4 dà `taste_item_above_failed_check`. Caso vero: il design R64 di «Dispensa Pronta», approvato con l'audit senza giudicare il gusto. Restano E-X1, E-X2, E3 e M-X1: finché mancano, i capi non scrivono la versione 2.

## v1.290.0 — version 2 design templates carry excellence proofs, model thresholds and material roles (task 8463)

- Add `DEV_SESSION_TEMPLATES_V2` for sites, app screens and retouches, leaving every version 1 template unchanged. Versioned lookup distinguishes unknown ids from unknown versions. The catalog gains D-06 and D-15 through D-21, with the new `score_file` need; retouches exclude D-12, D-16, D-17 and D-18. Each new model supplies `scoreThresholds` (dimension minimum 3/4, audit 16/20, critique 30/40 in proportion with at least 8 scored heuristics, maximum session/referee gap 1/4). `devSessionScoreThresholds(acceptance)` reads only the selected model.
- Declare approved images, brand assets and excellence examples without making their presence an admission condition. `DEV_SESSION_MATERIAL_ASSET_TYPES` maps those roles to Memory's `assetType`; `devSessionMaterialsByRole(materials, role)` selects asset references by that field alone. The stable Paperclip document `contratto-r<N>` renders the selected thresholds only for version 2, with no new calls or comments. The existing `visual_images_missing` refusal now carries `detail: VISUAL_IMAGES_MISSING_MOVE` for both versions: a PDF is not a board image; attach PNG/JPEG images or explicitly use `visualSource` kind `nessuna`.
- REGRESSIONE: s8463 regressione-r64-design-v2-con-le-prove-di-eccellenza: un contratto di design alla versione 2 oggi è rifiutato con `template_version_unknown`; dopo sito e schermata includono D-06 e D-15 … D-21, il ritocco esclude D-12, D-16, D-17, D-18 e tutti mostrano le soglie nel contratto. Il rifiuto di un PDF spiega la mossa; la versione 1 e le impronte dei salvati R56–R61 restano identiche. Caso vero: R64 di Dispensa Pronta, consegnato senza punteggi né esempi. Executor attestations and enabling chiefs to write version 2 remain follow-up work (E1–E4).

## v1.289.0 — design scores (audit out of 20, critique out of 40, referee vote) and brand tokens get their types (task 8462)

- Add `src/capability/design-score.ts` (sub-path `@x9-forge/contracts/capability/design-score`, not re-exported from any index): `DesignAuditScoreSchema`, `DesignCritiqueScoreSchema` (declared total and max must be the derived ones; `null` = n/a), `DesignRefereeVoteSchema`, `DesignScoreThresholdsSchema` (`dimensionMin`, `auditTotalMin`, `critiqueMin`, `critiqueOutOf`, `critiqueMinScored`, `gapMax`: data the caller passes, never constants), `DesignBrandTokensSchema`; pure checks `designScoreProblems`, `designRefereeProblems`, `designScoreGaps`, `designAuditTotal`, `designCritiqueTotal`, `designBrandTokenProblems`; codes in `DESIGN_SCORE_PROBLEMS`. The critique is compared in proportion (`total/max >= critiqueMin/critiqueOutOf`) because n/a heuristics lower the maximum. No consumer is active until task 8463; no saved form changes.
- REGRESSIONE: s8462 regressione-r64-senza-punteggi-buoni: un audit con totale 15/20, o con una dimensione a 2 su 4, o una critique sotto la soglia oggi non ha né tipo né verdetto (il modulo `design-score` non esiste); dopo `designScoreProblems` dà `audit_total_below`, `audit_dimension_below` (con la dimensione) e `critique_total_below`, e un totale dichiarato diverso dalla somma è rifiutato dallo schema. Caso vero: il design R64 di «Dispensa Pronta» è stato consegnato senza punteggi di audit né di critique.

## v1.288.0 — A refused turn or exhausted restarts fail the run; recovery belongs to Paperclip (task 8415)

- Add the failure causes `admission_refused` and `restarts_exhausted` to `TURN_FAILURE_CAUSES`, with `TURN_DISPOSITION_TEXT.admissionRefusedNote(code)` and `restartsExhaustedNote()` (starts with `Turno interrotto troppe volte`, the marker cap-paperclip uses to restart its restart count). `turnFailRun('admission_refused', code)` requires the refusal code. `dispositionForTurnEnd` now returns `fail_run` for a definitive refusal instead of `block_for_owner`; `block_for_owner` and `unblockAction` stay in the schema so stored dispositions remain readable. Nothing is written to Paperclip (`paperclipBodyForDisposition` returns null). No consumer is active until task 8414.
- REGRESSIONE: s8415 rifiuto-definitivo-fa-fallire-la-corsa: `dispositionForTurnEnd({ kind: 'refused', code: 'organization_binding_missing' })` oggi dà `block_for_owner` (l'incarico passa a `blocked` col solo descrittore intestato all'agente: nessun evento di Paperclip lo risveglia, come GOO-214 e GOO-239); dopo dà `fail_run` con causa `admission_refused` e un testo che nomina il codice. Caso vero: le tre corse fallite dei capi (`adapter_failed`, «Process exited with code 1»: sviluppo 19/11 08:17 su GOO-214, design 19/11 11:28 e 20/11 08:58 su GOO-180) le ha chiuse Paperclip con un'azione di recupero in carico al board (`issue.execution_recovery_settled`, `outcome: blocked`): è il percorso che resta.

## v1.287.0 — Lab request and answer share the same topics, with versioned pages and declared gaps (task 8382)

- Add `PaperclipLabRequestSchema` (question, why, 1–20 unique topics of at most 500 characters, recipient), optional `labRequest` on the create inputs by role, by id and their native forms (`PaperclipLab*CreateIssue*InputSchema`), and `paperclipLabAcceptanceCriteria` (native criteria = exactly the topics). Add `PaperclipLabAnswerSchema` (one row per topic: `covered` with pages slug/version/digest, or `gap` with a reason) and `paperclipLabCoverageProblem(request, answer)`. Add optional `labAnswer` (status done, alone) and `labReview` (parent kept in_progress with checkLater, never done) on the native review inputs, plus the records `x9-lab-request:v1`, `x9-lab-answer:v1`, `x9-lab-review:v1` (`paperclipLab*Record`, `parsePaperclipLab*Record`) and `paperclipLabFreeTextProblem`. The general create contract is unchanged; requiring `labRequest` is task 8386, the check before closing the parent is service task 8389. No consumer is active until the X9 tasks.
- REGRESSIONE: s8382 regressione: con il figlio Lab della forma osservata per GOO-173/183/184, oggi non esistono labRequest e labAnswer; dopo due argomenti producono due criteri nativi e la risposta può coprirne uno con una pagina pubblicata e dichiarare la lacuna dell'altro; omissioni e argomenti inventati falliscono. Forme ricostruite dalle fonti, non estratti di produzione.

## v1.286.0 — the code template admits an opening without proofScripts when the chief wrote a criterion for the new step (task 8407)

- Add `devSessionHasChiefStepCriterion(criteria)`: true when a criterion has origin `capo` and attestor `sessione`. `devSessionAcceptanceTemplateProblem` no longer reports `proofScripts` as `input_missing` in that case, because the session writes the proof (Stefano 21/11, decision 7). `requiredInput`, schemas and refusal codes are unchanged; forms saved with `proofScripts` stay valid.
- REGRESSIONE: s8407 principale: la forma del 21/11 14:54:40Z del capo sviluppo su GOO-194 (modello `sviluppo-pezzo-app` v1, senza `proofScripts`, con un criterio capo/sessione) oggi è rifiutata con `input_missing` su `proofScripts`; dopo passa. Restano rifiutate le forme senza criterio del capo, o con altro attestor o origin. Forma ricostruita dal piano, non una cattura.

## v1.285.0 — the Director's resolution tells an answer from a reroute and from a technical fault (task 8381)

- Add `PaperclipDirectorResolutionSchema` (strict, discriminated by `kind`: `answer` with `mode` response|clearance, `reroute` with `assigneeAgentId`, `technical_fault` with `faultCode` 1–120) and optional `resolution` on the native review inputs. With it, `answer` (8250) is required, comment is required, no ask or wait is allowed, and a negative answer must name `howToFix.tool`. Answer resolutions require `done`; reroute and fault require `in_review` and a non-approved answer. Reviews without `resolution` are unchanged. Inert until 8385.
- REGRESSIONE: s8381 regressione: sul caso GOO-318/319, oggi non si può distinguere una risposta da un guasto nella chiusura; dopo la forma identifica il guasto con codice e mossa, senza permettere di chiuderlo come risposto, mentre la forma answer del 4b resta valida. Forme ricostruite dalle fonti, non estratti di produzione.

## v1.284.0 — session mandate responses declare their identity binding (task 8400)

- Add `PAPERCLIP_SEAT_SESSION_MANDATE_BINDINGS`, its schema and type, and optional `mandateBinding` on the strict session mandate response. Only `read` may carry `verified` or `criteria_only`; no default or saved mandate change. Export `sessionMandateBinding(response)` as the single conservative reader: only an explicit verified read proves the identity binding, while legacy responses mean criteria only. Computing and consuming the binding remain tasks 8401 and 8402; adopt the reader before the producer.
- REGRESSIONE: s8400 principale: la risposta `read` del Mandato nella forma di oggi (solo `result`, `issueId`, `mandate`, come la 8200 e come l'ha letta cap-dev il 21/11 alle 14:48:57Z per GOO-194) oggi non può dire se il Mandato letto è quello del progetto della corsa; con `mandateBinding: 'verified'` oggi lo strict la rifiuta come campo sconosciuto (rosso). Dopo: `verified` e `criteria_only` passano con `read`, qualunque valore diverso e qualunque valore con un esito diverso da `read` sono rifiutati, e la risposta senza il campo si legge `criteria_only` tramite `sessionMandateBinding()`. Fixture ricostruita nella forma della 8200, non una cattura di produzione; prova dal vivo nelle schede 8401 e 8402.

## v1.283.0 — typed chief questions carry their source plan and refusal attempts (task 8380)

- Add strict `AgentQuestionDetailsSchema`, optional `AgentRequest.details` (requiring `plan` when present), and Director creation schemas composed from the existing id-based inputs, preserving native wait checks. Historical requests keep schemaVersion 1 and need no plan or details. Add deterministic full-request records fenced with `x9-agent-question:v1`, strict parsing that rejects broken or duplicate records, and a reserved-marker check for model prose. No status or consumer changes; inert until 8383/8384. Tests reconstruct the documented shape, not production extracts.
- REGRESSIONE: s8380 regressione: con la forma di GOO-194 e del mandato riconciliato di `lead-asks-director.test.ts:45-49`, un tipo `technical_fault` e il rifiuto con i tentativi oggi sono campi sconosciuti; dopo sono trasportati senza perdere il piano; un rifiuto senza tentativi è respinto, mentre la richiesta storica senza dettagli resta identica.

## v1.282.0 — completing a mandate keeps the specific proof of a declared requirement (task 8346)

- `devSessionCompleteMandateCriteria` now takes the `attestor` and `proof` of the piece's `requirements[i]` when the plan declares them; ids stay `<piece>.<position>` and text stays the delivery criterion. A declared reviewer is honoured only when the unit has one (otherwise referent, as before). Pieces without `requirements` keep the generic proof, and criteria already present in the session come back untouched. A declared proof is never turned into a verified judgement. No schema, default or consumer change.
- REGRESSIONE: s8346 principale: Mandato con lista-spesa.1 e proof specifica Aprire la lista con una voce scaduta: oggi il completamento produce la frase generica; dopo il criterio aggiunto ha quella prova e lo stesso nome/testo. Il mandato vecchio conserva la prova generica. Forma documentata con valori di prova, non una cattura di produzione; corpi R56/R57/R61 e prova dal vivo alla coordinatrice.

## v1.281.0 — the entry check lists the missing piece metadata without tightening the reading of old mandates (task 8345)

- Add `organization/mandate-birth` with the pure functions `actionPlanContractProblems(plan)` and `mandateContractProblems(planSection)`, sharing one engine. They return only field paths (never bodies or personal data) for the `requirements`, `specifications` and `outputForm` each effective piece lacks: product `workBreakdown` items with an owner (a mandate keeps only its own unit's), or the study `sections`. Owner-less parent items are not asked; no named pieces returns the container path, never an empty success. Types are imported as types only; saved schemas, defaults and consumers are unchanged, so `ReconciledMandateSchema` keeps reading historical mandates. Inert until 8350/8351 call it.
- REGRESSIONE: s8345 principale: una planSection nella forma GOO-172, con tre deliveryCriteria ma senza requirements, oggi non ha una funzione di controllo all'ingresso; dopo elenca il percorso esatto dei tre metadati mancanti, mentre ReconciledMandateSchema continua a leggerla. Forma documentata con valori di prova, non una cattura di produzione; i due conteggi sui documenti veri e la prova dal vivo restano alla coordinatrice.

## v1.280.0 — saved plan and mandate compatibility across source, ESM and CJS (task 8344)

- Add cross-export tests calling `ActionPlanSchema`, `ReconciledMandateSchema` and the canonicalization functions from source, ESM and CJS. Reuse the unchanged `action-plan-v3-forma.json` fixture, comparing every key, canonical text and its existing SHA-256 digest. Mandates are derived test data using the existing preparation pattern, not production captures. Explicit study sections and a product breakdown with a child item test both absent and enriched `requirements`, `specifications` and `outputForm`, including transport into each unit's mandate. No schema, default or consumer change; inert until adoption.
- REGRESSIONE: s8344 principale: le prove sorgente R-37 esistono già; mancava questo confronto automatico sorgente/ESM/CJS sui campi nuovi (guardia del nuovo file rossa per assenza), non un bug di parse dimostrato. La suite confronta tutte le chiavi e l'impronta della fixture nei tre export; un default su outputForm rompe confronto incrociato, identità e impronta delle varianti derivate con pezzi. Accettazione, mutanti e tipi restano al cancello; corpi GOO-172/179/180 e R56/R57/R61 e verifica dal vivo restano alla coordinatrice.

## v1.279.0 — each piece can declare the concrete form of its delivery (task 8343)

- Add optional `outputForm` to `ActionPlanBuSectionSchema` and `ActionPlanWorkItemSchema`: trimmed text of 1–500 characters, declared once as `PieceOutputFormFieldSchema` and shared by both. No default, no enum of production types, never derived from department, title or `deliveryShape`; `product`/`study` are unchanged. Saved plans, submissions and mandates without it parse unchanged and gain no key.
- REGRESSIONE: s8343 principale: il pezzo lista-spesa con outputForm prototipo navigabile prima è rifiutato come campo sconosciuto; dopo è salvabile e leggibile nel Mandato senza cambiare product/study. Fixture di codice nella forma documentata, non una cattura di produzione; la prova dal vivo (Dispensa Pronta) resta alla coordinatrice.

## v1.278.0 — plan pieces can declare input data, technical constraints and exclusions (task 8342)

- Add optional `specifications` to `ActionPlanBuSectionSchema` and `ActionPlanWorkItemSchema`, using one strict internal shape with required `inputData`, `technicalConstraints` and `outOfScope` arrays. Each list accepts 0–20 trimmed texts of 1–500 characters, reusing the file's description and list bounds. Empty lists remain explicit; absent specifications gain no key or default. Existing plan, submission and mandate schemas carry the complete pieces without a second source or consumer changes.
- REGRESSIONE: s8342 principale: il pezzo lista-spesa con specifications esplicite prima è rifiutato dallo strictObject per chiave sconosciuta; dopo conserva inputData, technicalConstraints e outOfScope; la loro assenza resta leggibile nei piani vecchi senza valori inventati. Fixture di codice nella forma documentata, non una cattura di produzione; verifica dal vivo e adozione restano al lotto successivo.

## v1.277.0 — the plan can carry structured requirements per piece (task 8341)

- Additive in `organization/action-plan`: optional `requirements` on `ActionPlanBuSectionSchema` and `ActionPlanWorkItemSchema`, one shared `REQUIREMENTS_FIELD` (`MandateRequirementSchema` array, 1–10, no default). When present it must have exactly one element per `deliveryCriteria`, in order, with id `mandateCriterionId(piece.id, index)` and text equal after trim; checked on the parent `sections` and `workBreakdown` arrays so `.pick` of the section schema (document pieces) keeps working. `deliveryCriteria` is untouched; legacy plans and mandates parse unchanged and gain no key. Submission variants inherit the field.
- REGRESSIONE: s8341 principale: il pezzo lista-spesa con le sue tre deliveryCriteria e tre requirements corrispondenti oggi è rifiutato dallo strictObject per campo sconosciuto; dopo passa, con prova e verificatore conservati. Fixture di codice nella forma documentata, non una cattura di produzione; la lettura dei corpi veri e la prova dal vivo restano alla coordinatrice.

## v1.276.0 — mandate requirements reuse the session criterion contract (task 8340)

- Additive in `organization/mandate-requirement`: `MandateRequirementSchema` and `MandateRequirement` derive from `DevSessionCriterionSchema`, restricting origin to `mandato`. The base keeps ownership of id, text, proof, reference and optional unit validation, and permits only referent/reviewer attestations for mandate criteria. Available through the existing `organization/*` export without an aggregate export or plan/mandate cycle. No saved schema, default, version field or consumer changes; inert until adopted by the plan.
- REGRESSIONE: s8340 principale: un criterio `lista-spesa.1` con testo, attestor `referente`, proof non vuota e origin `mandato` prima non ha una forma importabile dal piano; dopo passa `MandateRequirementSchema`. Le stringhe legacy restano valide nei loro schemi. Fixture di codice dalla forma documentata, non una cattura di produzione; la lettura dei mandati GOO-172/179/180 e la prova dal vivo restano alla coordinatrice.

## v1.275.0 — typed correction reasons and references preserve saved free text (task 8280)

- Additive in `capability/dev/session-acceptance`: `DevSessionCriterionReferenceSchema` and its type accept the historical trimmed 1–200 character string or a strict typed requirement (`kind`, `id`) or decision (`kind`, `requestId`) reference. `DevSessionCorrectionReasonSchema` and its type carry either 1–`DEV_SESSION_ACCEPTANCE_MAX_CRITERIA` unique criterion ids or a decision request id, reusing `DecisionRequestIdSchema`. Optional `input.correctionReason` is included by the existing assignment canonicalization and block; no parallel field, default, new required input, endpoint or revision counter. Model versions stay 1 and saved free references remain unchanged. Shapes do not prove existence: consumer verification and decision-source discovery remain separate tasks.
- REGRESSIONE: s8280 motivo-tipato: contratto di correzione nella forma di R56, modello versione 1 e criterion origin ritorno con reference stringa; oggi reference oggetto e ingresso.correctionReason sono rifiutati dallo strict. Dopo i nuovi riferimenti passano e sono conservati nel canonico, la reference libera salvata e l'assenza del motivo passano identiche. Fixture ricostruita dalla forma della scheda; i blocchi veri della 51 e di R56 restano alla coordinatrice.

## v1.274.0 — explicit document pieces are projected from the saved mandate (task 8393)

- Additive in `organization/business-unit-mandate`, re-exported by `organization`: `ActionPlanDocumentPieceSchema` and its type, picked from `ActionPlanBuSectionSchema` (`id`, `title`, `expectedGoal`, `deliveryCriteria`, `documentFormat`, `documentSources`), and pure `mandateDocumentPieces(mandate: ReconciledMandate): ActionPlanDocumentPiece[]`. Only sections declaring format or sources are projected, in plan order with unchanged criteria; no input mutation or inference from unit name, executor or delivery shape. Legacy mandates return `[]`; absence is not verification. No task, reviewer or closure is created. Inert until adoption (8394) and consumption (8395).
- REGRESSIONE: s8393 pezzo-del-mandato: un mandato study con sezioni `costi` e `scenari`, fixture di codice nella forma descritta di `action-plan-analisi-finanziaria-study.json`, dichiara formato e fonti solo su `costi`; prima manca la proiezione; dopo restituisce un solo pezzo `costi` con gli stessi criteri, formato e fonti, senza `milestone`, `needsFrom`, pezzi impliciti o nuovi incarichi.

## v1.273.0 — a document section can declare its sources (task 8392)

- Additive in `organization/action-plan`: `ActionPlanDocumentSourcesSchema` (strict: `pages` max 100 of `{slug, version}` reusing `WikiPageSchema`, `materials` max 50 of `AssetRefSchema`; both required, at least one source in total, no duplicate `(slug, version)` or `(assetId, sha256)`) and the optional `documentSources` of `ActionPlanBuSectionSchema`, kept by plan, submission and mandate. References only: no verification, no approval; plans without it parse and serialize to the same bytes. Inert until consumers read it (8394/8395); no reviewer is activated.
- REGRESSIONE: s8392 fonti-per-pezzo: la sezione `costi` della forma study porta `documentSources: {pages: [{slug: dossier-progetto, version: 2}], materials: [AssetRef di un file email salvato]}`; oggi la sezione strict rifiuta la proprietà; dopo piano e mandato la conservano con versione, id e sha256.

## v1.272.0 — a plan section can declare the form of its document (task 8391)

- Additive in `organization/action-plan`: `ActionPlanDocumentFormatSchema` (strict: `mediaType` as `AssetRefSchema`, `parts` 1-30 unique trimmed texts, `length` `{unit: pages | words, min >= 0, max >= 1, min <= max}`) and the optional `documentFormat` of `ActionPlanBuSectionSchema`, kept by plan, submission and mandate. No default, not required for any executor; plans without it parse and serialize to the same bytes. Inert until consumers read it (8394/8395); no reviewer is activated.
- REGRESSIONE: s8391 forma-del-documento: una sezione con `id: costi`, `deliveryCriteria: [Voci di costo con fonte]`, `milestone: 2` e `documentFormat: {mediaType: application/pdf, parts: [Ipotesi, Costi], length: {unit: pages, min: 2, max: 8}}` oggi è rifiutata dalla sezione strict; dopo è accettata, conservata dal piano e dal mandato.

## v1.271.0 — pure comparison of the same exchange in the two mandates (task 8390)

- Additive in `organization/business-unit-mandate`: `mandateExchangeMatch(from, to, exchange)` and `MandateExchangeMatchOutcome` (`matched | scope_mismatch | missing | different | ambiguous`, list `MANDATE_EXCHANGE_MATCH_OUTCOMES`). Pure, no I/O; no schema changed; old mandates without `exchanges` give `missing`. No consumer yet: it does not complete table item 10.1 and decision 15 (who opens) is untouched.
- REGRESSIONE: s8390 stesso-scambio: due mandati prodotti da `planSectionFor` hanno `planSection.exchanges` con la stessa voce `{fromBu: design, toBu: sviluppo, what: schermate approvate, format: PDF e demo, key: lista-prodotti}`; oggi manca la funzione di confronto (rosso); dopo restituisce `matched` solo se i due mandati e la voce richiesta coincidono.

## v1.269.0 — optional objective in the acceptance input, and moves for refused code openings (task 8260)

- Additive in `capability/dev/session-acceptance`: `input.objective` (trimmed, 1-500 chars, optional, strict object unchanged) and `DEV_SESSION_CODE_OPENING_MOVES` (`objective_missing`, `piece_missing`, `base_required`: field, actor `capo`, one move, `missing_data`/`never`/`fix_input` disposition). The codes are not in `DEV_SESSION_ACCEPTANCE_SCHEMA_ISSUES`. Saved forms without `objective` parse and serialize identically. Consumers: 8262 (pin), 8263-8265 (checks).
- REGRESSIONE: s8260 obiettivo-nella-forma: contratto con la forma di R56 (versione 1, modello sviluppo-pezzo-app versione 1, input userPath/data/proofScripts/visualSource, criteria con origin capo), con input.objective aggiunto: oggi lo schema strict lo rifiuta; dopo lo legge e lo conserva. Senza objective la forma salvata passa identica.

## v1.268.0 — the Director's answer has an outcome, and when it is not a go-ahead it says how to fix (task 8250)

- Additive in `capability/paperclip/native-wait`: optional `answer` in `paperclip_review` (`PaperclipDirectorAnswerSchema`: `outcome` approved | not_approved | forbidden, `howToFix` { move, who, tool? }, `liftCondition` blocked_by_issue | check_after bounded like `checkLater`), allowed only with `status: done` and no ask or wait; `paperclipDirectorAnswerLines(answer)` composes the fixed lines. Closures without `answer` are unchanged. Consumers: 8251 (pin), 8252 (service check).
- REGRESSIONE: s8250 risposta-del-director: con una risposta «non approvato» senza la mossa per correggere, oggi il campo `answer` non esiste e `PaperclipNativeReviewInputSchema` rifiuta la chiave (rosso: forma inesistente); dopo, una risposta con esito `not_approved` e `howToFix` passa e le righe composte dicono esito, mossa e chi; senza `howToFix` è rifiutata; un divieto senza condizione è rifiutato; una chiusura senza `answer` (la forma di oggi) passa identica.

## v1.267.0 — a file above Paperclip's attachment cap goes by link, as a `document` work product (task 8229)

- `DELIVERY_PACKAGE_ATTACHMENT_MAX_BYTES` is now 10 MiB, the Paperclip issue attachment cap (`wire-allegati.ts`); it was 30 MiB (8220) and no consumer uses it yet. `DELIVERY_PACKAGE_FILE_MAX_BYTES` stays 25 MiB.
- Additive in `paperclip-protocollo/wire-prodotti`: `paperclipProdottoDaFileLink({ url, sha256, title, summary?, createdByRunId? })` (https required, 64 lowercase hex digest) builds a `document` product with the `x9` provider, `url` and `externalId` = digest; `paperclipProdottoEFileLink(prodotto, sha256)` recognises one already registered. No schema is tightened. Consumers adopt with the pin (8245) and use the threshold (8224, 8228).
- REGRESSIONE: s8229 file-pesante-per-link: con un PDF di tutte le schermate di 14 MiB (più di quello che Paperclip accetta sull'incarico) e il suo link firmato https, oggi la soglia vale 30 MiB (il file andrebbe «in allegato») e non esiste la forma del prodotto (rosso: import indefinito); dopo la soglia è 10 MiB, il PDF di 14 MiB è «per link» e il suo prodotto è `document` con `url` e `externalId` = impronta, e passa lo schema di creazione (verde).

## v1.266.0 — session file lists can carry an optional acceptance reading (task 8237)

- Additive `include: ['reading']` request and optional strict `reading` response on `listDevSessionAssetsContract`: optional product kind, completeness, up to 50 unmet criteria with their attestor and optional reason, and the optional D-08 deviations proof path. A complete session cannot carry unmet criteria; existing asset validation is unchanged.
- Consumers must emit `reading` only when requested so older strict readers keep receiving today's shape. The bridge does not calculate the verdict; implementation (8234), email use (8239) and adoption (8238) remain separate tasks.
- REGRESSIONE: s8237 lettura-del-giudizio: con la richiesta vera del capo di «Dispensa Pronta» (scope del capo, sessione `R61`) e una risposta con i file di un design (forma di `R61`: pacchetto, schermate, prove) lo schema di oggi rifiuta un campo `reading` (strict: rosso); dopo la richiesta con `include: ['reading']` passa e la risposta con `reading` `{ productKind: 'design', complete: false, notMet: [...] }` passa; la richiesta senza `include` e la risposta senza `reading` passano uguali a oggi (verde).
- The test reconstructs the R61 shape described in the task; the original production JSON must still be supplied by the coordinator for the production-data dry run.

## v1.265.0 — cap-email can request session proofs on the chief's source issue (task 8236)

- Additive `internalPaperclipSeatSessionProofsContract`: secret-authenticated POST `/internal/paperclip/seats/session-proofs`, with organization, verified chief identity, source run, canonical session ID and the existing tool-call envelope. Provider credentials are refused because they must not travel between services.
- `carried`, `incomplete` and `status_only` require an issue UUID and nonnegative integer upload counts; `carried` refuses failed or oversized proofs. `not_enabled` and source-run refusals carry neither issue UUID nor counts. No saved data or existing contract changes; route implementation (8232), caller (8239) and adoption (8238) remain separate tasks.
- REGRESSIONE: s8236 rotta-delle-prove: con la richiesta vera del capo di «Dispensa Pronta» (identità completa, corsa di Paperclip, sessione `R61`, chiamata del turno senza credenziali) oggi non esiste né il percorso né lo schema (rosso: import indefinito); dopo la richiesta passa e le forme dell'esito (`carried` con i conti, `incomplete`, `status_only`, `not_enabled`, rifiuti della corsa) passano lo schema (verde).
- The test reconstructs the R61 envelope shape described in the task; the original production JSON was not supplied in this repository.

## v1.264.0 — the design contract names its tools: final Impeccable check, Emil before motion, Playwright at 390 and 1440 px (task 8210)

- Additive in `capability/dev/session-acceptance-catalog`: `D-12` (final Impeccable audit/critique after the last interface write, polish on an app), `D-13` (emil-design-eng loaded before the first file with motion; no motion means satisfied) and `D-14` (Playwright on the locally served page at 390 and 1440 px), all attested by the executor from the session log (`skill_log`).
- `design-sito` and `design-schermata-app` add `D-12`, `D-13`, `D-14`; `design-ritocco` adds `D-13` and `D-14` (no final Impeccable check). Template versions stay 1 and form criteria are not stored in the saved contract, so saved contracts resolve unchanged; code templates are unchanged. Consumers adopt with the pin (8211) and attest in 8212-8215.
- REGRESSIONE: s8210 design-sotto-contratto: con un contratto salvato di design (modello `design-sito` versione 1, ingresso con `screens`, `formats` e `visualSource`, un criterio del capo: la forma di `session-acceptance-d09.test.ts`) oggi `devSessionRequirements` dà otto requisiti del modello e nessuno per la verifica finale di Impeccable, per Emil e per Playwright (rosso: `D-12`, `D-13`, `D-14` non ci sono); dopo ci sono, con attestatore `esecutore`, e `design-ritocco` ha `D-13` e `D-14` ma non `D-12` (verde).

## v1.263.0 — a delivery decision outcome carries the referent's own words and the "approve, but..." note (task 8230)

- Additive in `organization/decision-request`: optional `referentWords` (1–2000, `REFERENT_WORDS_MAX`) on both outcomes and on the `approve`/`refuse` email replies, and optional `note` (3–2000) on `approved` outcomes and `approve` replies. Both are allowed only for a delivery; `note` requires `referentWords`. `decisionOutcomeFromEmailReply` copies them and leaves `reason` unchanged; a reply with words or a note that breaks those rules is refused as `mismatch`.
- Saved outcomes without the new fields stay valid and are rebuilt identically. Consumers (8231, 8235) adopt and use the fields; no route or switch changes.
- REGRESSIONE: s8230 parole-del-referente: con la forma vera dell'esito di GOO-180 (decisione di consegna `rejected` del referente, `sourceRef` = messageId, `subject.kind` `delivery`, senza i campi nuovi) lo schema oggi passa e non ha dove tenere le parole del referente (rosso: la funzione `decisionOutcomeFromEmailReply` con una risposta `refuse` che porta `referentWords` scarta il campo, e l'esito non lo ha); dopo l'esito `rejected` porta `referentWords` e la risposta `approve` con `note` dà un esito `approved` con `note`, mentre l'esito di GOO-180 senza campi nuovi passa ancora uguale (verde).

## v1.262.0 — demo previews have a shared work-product shape (task 8221)

- Add `PAPERCLIP_PREVIEW_PROVIDER` (`x9`), `paperclipProdottoDaAnteprima({ url, sha256, title, summary?, createdByRunId? })` and `paperclipProdottoEAnteprima(prodotto, sha256)` in `capability/paperclip-protocollo`. The builder requires HTTPS and a lowercase SHA-256 digest, used as `externalId` to recognize an already registered preview; the generic creation schema is unchanged.
- Registration and consumer pins remain tasks 8226 and 8222; this package does not create links or decide their lifetime.
- REGRESSIONE: s8221 anteprima-della-demo: con il link `https://x9.example/m/Xk3f9aQ2` e l'impronta SHA-256 di `demo.html`, prima manca la funzione (rosso: non è una funzione); dopo il corpo completo ha `type: 'preview_url'`, `provider: 'x9'`, impronta in `externalId` e link in `url`, e passa lo schema. Link non HTTPS e impronte non canoniche sono rifiutati.

## v1.261.0 — delivery packages carry every screen and the demo walkthrough (task 8220)

- Additive `organization` contracts: up to 40 key screens (20 screens in two formats), an optional strict preview walkthrough of 1–40 unique screens, and visible navigation commands after the opening step. Saved packages without a walkthrough remain valid; attachment paths are unchanged.
- The design email default requests 1–40 screens, the overview sheet, preview and walkthrough. `deliveryPackageMeets(card, pkg, contract?)` can require every contract screen; saved 6–8 models keep their requirements. Export file and email attachment thresholds of 25 MiB and 30 MiB without adding schema restrictions. Consumers, PDF generation and email delivery remain separate tasks.
- REGRESSIONE: s8220 pacchetto-di-dodici-schermate: un pacchetto nella forma descritta per Dispensa Pronta (12 immagini con didascalia, `schermate.pdf`, `demo.html` e tre passi) prima è rifiutato dal limite di 8 e dal campo `walkthrough` sconosciuto; dopo passa, elenca i 14 file e soddisfa il modello del design con tutte le 12 schermate del contratto. Il JSON originale di GOO-180 non è disponibile nel repository: la prova usa la forma descritta nella scheda.

## v1.260.0 — the fixed section "Come si comunica" says that opening, reopening, correcting or redoing a session on one's own issue is the lead's decision (task 8190)

- Text-only: one more paragraph in `communicationSectionLines()` between the line of task 8184 and "Fuori dall'azienda": sessions on the lead's own issue are the lead's decision, without the Director's authorization; the Director does not authorize or forbid them and a Director's ban does not stop the lead. No export, process or recipient changes; the Director still decides plan, spending and answers.
- Profiles that import `communicationSection()` get the paragraph only when they are refreshed; no consumer changes here.
- REGRESSIONE: s8190 il-capo-non-aspetta-il-director: con il testo vero del commento `157218e2` del Director su GOO-194 («Non autorizzo quindi un nuovo avvio, ricostruzioni o contatti al referente … una nuova autorizzazione che riporti gli stessi riferimenti») oggi `communicationSection()` non dice chi decide le sessioni (rosso: non contiene `senza autorizzazione del Director` né `un suo divieto non ferma il capo`); dopo contiene il paragrafo e la prima riga resta `## Come si comunica`.

## v1.259.0 — cap-dev can request the whole mandate on the chief's source issue (task 8200)

- Additive `internalPaperclipSeatSessionMandateContract`: secret-authenticated POST `/internal/paperclip/seats/session-mandate`, with verified organization, chief identity and source run. The caller selects the piece from the whole mandate validated by the existing `ReconciledMandateSchema`; no saved mandate or existing route changes.
- `read` requires the issue UUID and mandate; `mandate_missing` and `mandate_invalid` require the issue UUID without a mandate, and only `mandate_invalid` carries `not_json` or `not_a_mandate`. `not_enabled` and source-run refusals carry neither issue UUID nor mandate. Consumers implement and call the route in tasks 8202 and 8203; this package makes no Paperclip calls and adds no switch.
- REGRESSIONE: s8200 rotta-del-mandato: con la richiesta vera del capo sviluppo di Dispensa Pronta (corsia di Paperclip, identità completa) e un mandato di un pezzo con tre criteri (forma di GOO-172), oggi non esiste né il percorso né lo schema (rosso: import indefinito); dopo la richiesta passa e le cinque forme dell'esito (`read` col mandato, `mandate_missing`, `mandate_invalid`, `not_enabled`, rifiuti della corsia) passano lo schema (verde).

## v1.258.0 — the D-09 criterion says "a pdf with every available screen of the delivery and the link to the navigable demo", with no fixed number (task 8188)

- Text-only change of the `D-09` entry of `DEV_SESSION_ACCEPTANCE_CATALOG`, following Stefano's decision of 21/11. Id, attestor (`esecutore`), `needs: ['package']`, proof and the template versions (1) are unchanged, so saved contracts keep working. Contracts written after a consumer raises its pin read the new text; open issues keep the old one.
- REGRESSIONE: s8188 d09-senza-numero: con un contratto salvato di design (modello `design-sito` versione 1, ingresso con `screens`, `formats` e `visualSource`, un criterio del capo) oggi `devSessionRequirements` dà per D-09 «una scelta delle schermate (al massimo 8 nell'email)» (rosso: il testo non contiene `ogni schermata disponibile della consegna` né `demo navigabile` e contiene `al massimo`); dopo D-09 dice «un pdf con ogni schermata disponibile della consegna e il collegamento alla demo navigabile», senza cifre, e la riga compare uguale in `devSessionAcceptanceReference`.

## v1.257.0 — the fixed section "Come si comunica" says who an agent turns to when it waits for something it cannot do (task 8184)

- Additive in `capability/paperclip/communication-channels`: closed list `PAPERCLIP_WAIT_RECIPIENTS` (`agent`, `person_or_repair`, `infrastructure`) with `PaperclipWaitRecipientSchema`, and one more line in `communicationSectionLines()` before the research line: another agent → the Director (addressed question); a person or a repair → the project referent; Azienda Agentica infrastructure → the referent, who hands it to the super-admin; a "gestore della piattaforma" does not exist. The seven processes and every existing text are unchanged.
- Profiles that import `communicationSection()` get the line only when they are regenerated (`recover-communication-profiles`); no consumer changes here.
- REGRESSIONE: s8184 il-destinatario-di-chi-aspetta: oggi `communicationSection()` non dice a chi si rivolge chi aspetta una persona o una riparazione (rosso: non contiene `referente del progetto` né `super-admin`); dopo contiene le tre righe, e la prima riga resta `## Come si comunica` e i sette processi restano.

## v1.256.0 — the mandate criteria of a piece have a stable name and reach the session contract without hand copying (task 8162)

- Additive pure functions in `capability/dev/session-acceptance-mandate`: `mandateCriterionId(deliverableKey, index)` (`<piece>.<n>`, from the position in the saved plan) and `devSessionCompleteMandateCriteria(mandate, deliverableKey, own)`, which appends the mandate criteria the lead did not write; hand-written ones stay as they are, in order. Refusals listed in `DEV_SESSION_COMPLETE_MANDATE_PROBLEMS`; fixed proof text `DEV_SESSION_MANDATE_CRITERION_PROOF`.
- No schema, route or saved mandate changes; no service calls it yet (consumer in the next batch).
- REGRESSIONE: s8162 completa-senza-copie: con il mandato vero di un pezzo con tre criteri (forma di GOO-172, pezzo `lista-spesa`) e un contratto in cui il capo ha scritto solo il suo criterio (`origin: capo`), oggi `devSessionMandateAcceptanceProblem` dà `mandate_criterion_missing` per tutti e tre e non esiste nessuna funzione che li completi (rosso: import indefinito); dopo la funzione restituisce il contratto con i tre criteri del mandato nominati `lista-spesa.1…3`, il criterio del capo intatto, e `devSessionMandateAcceptanceProblem` dà `null` (verde).

## v1.255.0 — cap-dev can request the session contract document on the chief's issue (task 8161)

- Additive `internalPaperclipSeatSessionContractContract`: secret-authenticated POST `/internal/paperclip/seats/session-contract`, with verified organization, chief identity, source run, positive session issue number and a strict document using the existing Paperclip wire validators. Its key must match `devSessionContractDocumentKey(issueNumber)`.
- `written` and `unchanged` require the issue UUID and positive revision number; `not_enabled` and source-run refusals carry neither. Existing routes are unchanged; consumers implement and call the route in tasks 8151 and 8152.
- REGRESSIONE: s8161 rotta-del-contratto: con la richiesta vera di R61 (identità del capo sviluppo, corsia di Paperclip, chiave `contratto-r61`, corpo di 8 KB) oggi non esiste né il percorso né lo schema (rosso: import indefinito); dopo la richiesta passa e le tre forme dell'esito (`written`, `unchanged`, rifiuti della corsia) passano lo schema dell'esito (verde).

## v1.254.0 — session acceptance contracts have a shared Paperclip document (task 8160)

- Add pure `devSessionContractDocumentKey(issueNumber)` and `devSessionContractDocumentBody({ acceptance, issueNumber, digest, base?, deliverableKey? })` in `capability/dev/session-acceptance-paperclip`: stable `contratto-r<n>` keys and Markdown with the supplied digest, template, starting base, preview path and every resolved criterion grouped by attestor, with proof and origin (including return references).
- Normalize backslashes before producing the document and validate the Paperclip key and write body. The sealed machine block stays on the session board; saved acceptance contracts and existing functions are unchanged.
- Consumers provide the digest and write the document and its revisions in follow-up tasks 8161, 8151 and 8152; this package makes no Paperclip calls.
- REGRESSIONE: s8160 chiave-e-testo: con il contratto vero di R61 (modello `sviluppo-pezzo-app` versione 1, ingresso con `userPath`, `data`, `proofScripts`, `visualSource`, criteri di tre origini) oggi non esiste né la chiave né il testo (rosso: import indefinito); dopo `devSessionContractDocumentKey(61)` dà `contratto-r61` e il testo elenca ogni criterio con id, chi lo attesta, la prova e da dove viene, più l'impronta, senza nessuna sequenza `\n` letterale (verde).

## v1.253.0 — the session acceptance contract says what the referent receives to look at (task 8115)

- Additive optional `look` in the acceptance input (`prototipo`, `immagine` or `documento`, with an optional `tryPath`): it describes the `preview` file of CONSEGNA.json. Saved contracts without `look` are unchanged and parse as before.
- Pure functions: `devSessionLookKindOfBytes` (kind from the content: PDF, PNG, JPEG, HTML), `devSessionLookKindOfMediaType`, `devSessionLookOpeningProblem` and `devSessionLookDeliveryProblem`; the labels `DEV_SESSION_LOOK_LABELS` and the lists `DEV_SESSION_LOOK_OPENING_PROBLEMS`, `DEV_SESSION_LOOK_DELIVERY_PROBLEMS`, `DEV_SESSION_LOOK_PROTOTYPE_TEMPLATES`.
- Consumers move their pin first; this package alone changes no mail and no delivery check.

## v1.252.0 — cap-dev can ask cap-paperclip to open a session child (task 8037)

- Additive route contract `internalPaperclipSeatSessionChildContract`: a verified chief identity and source run, a valid session block up to 100000 characters, and a `dev-session:` key of at most 255 characters. The company creation route preserves the company-wide seven-day idempotency key; the children route does not.
- Results are `opened`, `duplicate`, `executor_missing`, `executor_ambiguous` and the source-run refusals. Only `opened` and `duplicate` carry the child UUID, Paperclip identifier and executor UUID; `duplicate` replays the original child without creating one.
- The wake contract is unchanged. Consumers move their pin first; this package alone does not open sessions or release the consumer flow.

## v1.251.0 — a session and its branch can be named by the Paperclip identifier (task 8036)

- Additive in `capability/dev/session-assignment`: `devSessionIdFromIdentifier` and `devSessionBranchFromIdentifier` (`GOO-214` gives `GOO-214` and `consegna/GOO-214`); the verified result accepts both name forms, and a Paperclip name must carry the result's `issue` number (`session_id_issue_mismatch`).
- `R<n>`, `devSessionId` and `devSessionBranch` are unchanged. Consumers move their pin first.

## v1.250.0 — a session id may be a Paperclip identifier (task 8035)

- Additive: `organization/asset-version` exports `SessionIdSchema`, reused by asset version provenance to accept Paperclip identifiers (`<company prefix>-<n>`) and distinguish sessions from different companies.
- `R<n>` keeps parsing; nothing else changes. Consumers move their pin first.

## v1.249.0 — session outcomes map to Paperclip issue states and delivery products (task 8034)

- Additive in `capability/dev/session-outcome`: `DEV_SESSION_PAPERCLIP_STATE` (outcome state to Paperclip status, yes/no question and lead wake), `DEV_SESSION_PAPERCLIP_OPEN_STATUS`, `DEV_SESSION_PAPERCLIP_WORK_STATUS`, the proof attachment schema, its limit (`DEV_SESSION_PROOF_ATTACHMENT_MAX_BYTES`, 10 MiB) and `devSessionProofAttachmentDecision`, plus `DevSessionPaperclipProductsInputSchema` and `devSessionPaperclipProducts` (branch, commit, one artifact per proof).
- Outcome states, reasons, schemas and blocks are unchanged. Consumers move their pin first.

## v1.248.0 — the session executor is a role the lead can assign to (task 8033)

- Additive: `capability/paperclip/role-assignment` gains `PAPERCLIP_EXECUTOR_ROLE` (`esecutore`), `PAPERCLIP_SESSION_ROLES`, `PAPERCLIP_SESSION_ASSIGNMENT_MATRIX` (today's nine pairs plus lead → executor and executor → lead, eleven of twenty-five), `decideSessionAssignment` and `PAPERCLIP_EXECUTOR_BIRTH_PLAN` (no permission, open, cannot create agents).
- `AGENT_ROLES`, the assignment matrix, `decideAssignment` and today's birth plans are unchanged: the executor is not an `AgentRole`, so the lead does not become broad. Consumers move their pin first.

## v1.247.0 — the codes of the session acceptance checks have a list (task 8098)

- Additive: `DEV_SESSION_ACCEPTANCE_SCHEMA_ISSUES` in `capability/dev/session-acceptance` lists the ten codes the acceptance schema checks use as messages, so a consumer can key a move on each code without copying them by hand. Same strings, same paths; no schema changes.
- The template problems (`DEV_SESSION_ACCEPTANCE_TEMPLATE_PROBLEMS`) keep their own list. Consumers move their pin first.

## v1.246.0 — the development template asks for a clean install (task 8079)

- Additive: catalog check `S-11` (attestor executor, new need `clean_install`) joins the form criteria of `sviluppo-pezzo-app`, which stays at version 1. The design templates are unchanged.
- Saved contracts parse and resolve unchanged and gain S-11 for the executor; a free criterion with attestor `esecutore` or id `S-11` is still refused. No schema changes.
- Consumers (executor and cap-dev) move their pin together, because each expands the template with its own copy.

## v1.245.0 — a reply wake can be handed to the issue's scheduled monitor (task 8051)

- Additive: optional `via: 'monitor_check'` on a `woken` seat reply-wake answer without `runId` (new `PAPERCLIP_SEAT_REPLY_WAKE_VIA`, `PaperclipSeatReplyWakeViaSchema`). Paperclip runs the check on demand and answers `{ok:true}` with no run id, so the answer says how the agent was reached instead of inventing a run.
- Today's answers parse unchanged; `woken` with neither `runId` nor `via` is still refused, and `via` is refused with `runId`, `disposition` or any other result. Consumers move their pin first.

## v1.244.0 — the stalled-work notice to a person has its contract (task 7579)

- Additive: new narrow module `http/endpoints/internal-work-stalled-notice` defines the notice request and response, with a stable reference to the Paperclip issue and optional piece key, the repeated-request reason, occurrence (3 or more), `since`, observation time and an opaque receipt.
- No existing contract changes; daily limit notices keep their own contract. Consumers move their pin first, then adopt this contract in agent-core and cap-paperclip. This package alone does not send an email or change Paperclip processes.

## v1.243.0 — the capo–session acceptance contract (tasks 7560-7565 and 7564)

- Additive: optional `acceptance` in the session assignment; old blocks keep their canonical form and digest. New criterion and input schemas, four versioned templates, a catalog of proofs and requirements, screen coverage derived from the requested screens, states and formats, Paperclip texts, attestation and verdict, and the mandate check (7560-7563, 7565).
- `capability/dev` now imports `wire-creazione`. Built ESM, CJS, declarations and the narrow-import map carry the contract; its import-weight budget is remeasured (7564).
- Consumers move their pin before adopting the contract. An old strict reader refuses the new field, so the order is bridge, vendor, readers, then writers. This package alone does not release the cap-dev or executor flows.

## v1.242.0 — the session assignment carries an optional base (branch and expected commit) in the signed block (task 7571)

- New `DevSessionBaseSchema` (`{ ramo, commit }`, strict; `ramo` is a plain branch name, never a ref path or `..`; `commit` a 40-digit lowercase SHA) and type `DevSessionBase`; `DevSessionAssignmentSchema` gains `base`, optional.
- Additive. Assignments without `base` keep form and digest byte for byte (the literal digest of a 27/10 assignment is tested). An old strict reader refuses a block that carries `base`, so the order is bridge, vendor, readers, then writers.

## v1.241.0 — the asset_mismatch refusal of a file read has its code, the name of the first mismatching field and the function that reads it (task 7516)

- `INTERNAL_MEMORY_ASSET_REFUSAL_CODES` gains `asset_mismatch`; new `ASSET_MISMATCH_FIELDS` (nine names, in the order of the Memory checks), `AssetMismatchFieldSchema`, `InternalMemoryAssetMismatchRefusalSchema` (`{ code, message, details?: { field } }`) and `assetMismatchFieldOf(refusal)`, which never throws. Only the field name travels, never a value.
- Additive; no stored data changes. Consumers: Memory (writes `details.field`), capability SDK and cap-qa (read it), after they move their pin.

## v1.240.0 — followUp attempts count from now: the monitor bounds builder adds the live attempt count of the task (task 7502)

- `paperclipMonitorBounds(followUp, attemptCount = 0)` writes maxAttempts = live count + attempts, capped at 100 (`PAPERCLIP_MONITOR_MAX_ATTEMPTS_CAP`); the field text says "from now".
- Additive: without the second argument the result is the one of 1.239.0. Consumers: cap-paperclip, once it moves its pin and passes the count it reads.

## v1.239.0 — The channels text says what the system does with files and proofs and no longer promises tools the agent does not have (task 7426)

- The delivery lines of `communicationSectionLines()` say that the system carries the screenshots and documents of a development session to the issue when a piece is closed, as attachments and work products, that the agent only cites them in its comment and leaves no path of its own disk, and that outside a development session (Director, Lab, Research) nothing is promised; no first-person «carico», «registro» or «reopen» (7426).
- Additive; the text of the section «Come si comunica» changes for every profile that imports it, once the consumer moves its pin of the bridge; no stored data changes. Consumers: the Forge profiles that import `communicationSection()`.

## v1.238.0 — The list of the assets of a development session is a cap-dev contract on the same door as their bytes (task 7424)

- Dev session assets list: `listDevSessionAssetsContract`, `DevSessionAssetsListRequestSchema`, `DevSessionAssetsListResponseSchema`, `DEV_SESSION_ASSETS_LIST_MAX` and `DevSessionAssetsListRefusalSchema` (7424).
- Additive; no stored data changes. Consumers: cap-dev (serves the list), cap-paperclip (uploads the proofs of a delivery to the Paperclip task).

## v1.237.0 — The channels text says how files and proofs travel (attachment, work product) and how a closed issue is reopened (task 7421)

- Delivery channels: `PAPERCLIP_DELIVERY_CHANNELS`, `PaperclipDeliveryChannelSchema`, `PaperclipDeliveryChannel` and the new lines of `communicationSectionLines()` (7421).
- Additive; the text of the section «Come si comunica» changes for every profile that imports it, once the consumer moves its pin of the bridge; no stored data changes. Consumers: the Forge profiles that import `communicationSection()`.

## v1.236.0 — Paperclip contracts for the role-to-id translation, the issue view, addressed questions, the status-only wake, wake reasons, the wake context, attachments, manual wakes, work products and the cause of a failed run (tasks 7410-7419)

- Role-to-id translation: `paperclipDestinatarioPerRuolo` (7410).
- Issue view: `PaperclipElencoIncarichiSchema`, `paperclipCommentoPiuRecente`, `paperclipLinkIncarico` and `paperclipIdentificatoriNudi` (7411).
- Addressed questions: `PaperclipAddressedAskSchema`, `decidePaperclipAsk`, `PaperclipAskPersonInteractionBodySchema` and the closed card vocabularies (7412).
- Status-only wake: `paperclipTurnoSoloDisposizione` and the tolerant status-only fields (7413).
- Wake reasons: `PAPERCLIP_WAKE_REASONS`, `paperclipWakeReasonKind` and `paperclipWakeEndsChildWait` (7414).
- Wake context: the tolerant wake-context fields and `PaperclipCursoreCommentiSchema` (7415).
- Attachments: `PaperclipAllegatoCaricaSchema` and `paperclipAllegatoCaricaSchema` (7416).
- Manual wakes: `paperclipWakeupRequest`, `classifyPaperclipWakeAnswer`, `paperclipWakeIdempotencyKey` and `PaperclipRuntimeHeartbeatSchema` (7417).
- Work products: `PaperclipProdottoCreaCorpoSchema` and `paperclipProdottoDaAllegato` (7418).
- Failed run cause: `turnFailRun` and `TURN_FAILURE_CAUSES` (7419).
- Additive, except that `fail_run` of `turn-disposition` now carries `cause` and `detail` (7419); no stored data changes. Consumers: the PC adoption tasks (cap-paperclip, cap-paperclip-protocollo).

## v1.235.0 — Paperclip contracts for paths, states, issue creation, comments, the run, recipients by id, documents and approvals (tasks 7400-7407)

- Paths: `paperclipPercorsi` and the issue-list and comment-query filters, with `paperclipPercorsoSenzaPrefisso`.
- Issue states as one source: the seven states with `PAPERCLIP_TRANSIZIONI`, `paperclipTransizioneAmmessa` and `paperclipIngressoStato`; `PaperclipIssueStatusSchema` is the same object as `PaperclipStatoIncaricoSchema`.
- Creation: the create bodies (`PaperclipIncaricoCorpoSchema`) and the deduplication outcome (`paperclipEsitoCreazione`).
- Comments and updates: the extended bodies (`PaperclipAggiornaConCommentoCorpoSchema`) with attachments, `reopen`, `resume` (`paperclipRipresaAmmessa`) and the assignee by id.
- The run: `PaperclipCorsaSchema` with its eight states, `paperclipCorsaPuoScrivere`, board-only cancellation and its confirmation on the same run.
- Recipients by agent id: `PaperclipAgentIdSchema`, `PaperclipColleaguesSchema`; the old role-ref fields are deprecated.
- Issue documents: `PaperclipDocumentoCreaCorpoSchema`, `paperclipDocumentoScritto`, the base revision and the plan confirmation with `continuationPolicy`.
- Approvals: `PaperclipApprovalCreaCorpoSchema`, their types and states, and the budget-cap payload.
- Additive; no stored data changes. Consumers: the PC adoption tasks (cap-paperclip, cap-paperclip-protocollo).

## v1.234.0 — the assignment plan a seat is born with comes from the matrix (task 7364)

- `capability/paperclip/role-assignment` exports `PaperclipBirthPlanSchema` (strict: permission `none` or `broad`, recipient protection `open` or `protected`, `canCreateAgents`), the type `PaperclipBirthPlan`, `PAPERCLIP_BIRTH_PLAN_REFUSALS` (`role_unknown`) and the pure, never-throwing `decideAssignmentBirthPlan(role: unknown, matrix = PAPERCLIP_ASSIGNMENT_MATRIX)`.
- The rule is read from the matrix only, with no role name: a role with exactly one caller is protected, the broad permission goes to who can call a protected role, and `canCreateAgents` follows it. Today's four plans are those X9 writes now.
- Additive: no existing value changes. Consumers: ec-x9/7368 (adoption) and 7370 (use). No stored data changes.

## v1.233.0 — which assignment refusals are permission denials (task 7363)

- `capability/paperclip/assignment-permission` exports `PAPERCLIP_ASSIGNMENT_PERMISSION_DENIALS` (`recipient_blocked`, `no_permission`, `recipient_not_in_list`, `recipient_not_in_branch`), the type `PaperclipAssignmentPermissionDenial` and the never-throwing predicate `isPaperclipAssignmentPermissionDenial(refusal: unknown)`. The other six refusals are wrong facts the bridge does not judge.
- Additive: no existing value changes. Consumers: ec-x9/7368 (adoption) and 7369 (use, replacing the hand-copied codes in `seat-peers.ts`). No stored data changes. Import-weight caps remeasured (7362).

## v1.232.0 — native Paperclip assignment permissions (task 7355)

- New narrow module `capability/paperclip/assignment-permission`: strict `PaperclipAssignmentPermissionSchema` (none, broad, list, branch, list_and_branch), `PaperclipAssignmentOrganizationSchema` and `PaperclipAssignmentFactsSchema`.
- Pure `decideAssignmentByPermission(facts: unknown)` decides from permission, explicit identities, organization and recipient protection only, with closed bases and refusals. Combined scopes require both the list and branch; branches include their roots and at most 50 parent edges. Blocked recipients refuse even broad grants; open recipients need no grant.
- Deliberately rejects cycles, unsupported scope keys, project scopes and missing recipient ancestors. The existing assignment matrix and decision are unchanged. Consumers: ec-x9/7357 (adoption), 7351 and 7356 (use). Additive; no stored data or runtime behavior changes until adoption by X9.

## v1.231.0 — generic executor job and the capability queue channel (tasks 3613-3614)

- `capability/dev`: `DevGenericJobSchema`, `DevGenericJobResultSchema`, `DEV_GENERIC_JOB_TOOLS` (`mlx_whisper`, `claude_p`), `DEV_GENERIC_INPUT_MAX_BYTES` / `DEV_GENERIC_OUTPUT_MAX_BYTES`, `devGenericResultMatchesJob`, plus the channel schemas (claim, heartbeat, complete) and `selectDevGenericClaim`.
- `http` (`endpoints`): the device-signed `claimDevGenericJobContract`, `heartbeatDevGenericJobContract` and `completeDevGenericJobContract` of `/connect/generic-jobs`.
- Additive; no stored data changes: development and design jobs, the session assignment and the signed command v2 are unchanged.
- Consumers: agent-x9 `tools/esecutore-laptop`, `services/esecutore-sessioni`, cap-dev and the capability that owns the queue (social listening).

## v1.230.0 — who may give an assignment to whom, by role; the Lab starts research itself (task 7304)

- New module `capability/paperclip/role-assignment` (subpath `@x9-forge/contracts/capability/paperclip/role-assignment`): `PAPERCLIP_ASSIGNMENT_MATRIX`, `PAPERCLIP_ASSIGNMENT_REFUSALS` and pure `decideAssignment(from, to)`.
- Same table X9 applies in `seat-peers.ts:64-71,101`, minus Lab → Ricerca (Stefano 17/11): that pair is refused with `lab_starts_research_itself` and `useTool` = `RICERCA_TOOLS.start`; every other pair outside the table gets `assign_target_not_allowed`.
- Additive. Consumers: ec-x9/7309 and forge-rel-059/7316. No stored data changes and no runtime behavior changes until X9 adopts it.

## v1.229.0 — one email recipient admission policy for all four agent roles (task 7303)

- Added `organization/email-recipient-policy`: strict `EmailRecipientFactsSchema`, pure `decideEmailRecipient(facts: unknown)`, closed recipient bases and role admission table. Director admits all four bases; business-unit leads admit certified referents, brief openers and certified thread senders; Lab and Ricerca admit only certified thread senders.
- Added four refusal codes: `recipient_is_company_agent`, `recipient_not_certified`, `role_not_admitted`, `recipient_check_unavailable`. Company-agent refusals name the three Paperclip alternatives through `EMAIL_REFUSAL_CHANNELS`.
- Callers supply scoped memory referents and the actual brief opener; the policy reads no settings. Certified referents take precedence over company mailboxes. Consumers: ec-x9/7306-7307. Additive; no stored data changes and no runtime behavior changes until adoption by X9.

## v1.228.0 — the closed list of the seven Paperclip communication processes and the shared "Come si comunica" section (task 7302)

- New module `capability/paperclip/communication-channels` (subpath `@x9-forge/contracts/capability/paperclip/communication-channels`): `PAPERCLIP_COMMUNICATION_CHANNELS` (seven identifiers, each with its Paperclip source), `PaperclipCommunicationChannelSchema`, `PAPERCLIP_CHANNEL_TOOLS` (tools taken from `PAPERCLIP_TOOLS`), `communicationSectionLines()` and `communicationSection()`.
- The section says agent-to-agent email does not exist, lists the seven processes with their tools, and carries the rule on outside referents and on who starts research. One text for every profile.
- Additive. Consumers: ec-x9/7305 and forge-rel-059/7310. No stored data changes.

## v1.227.0 — scheduled checks declare how many times Paperclip wakes the owner (task 7293)

- Added optional `followUp: { attempts }` (1 to 5, strict `PaperclipFollowUpSchema`, `PAPERCLIP_FOLLOW_UP_MAX_ATTEMPTS`) to `PaperclipCheckLaterSchema` and `PaperclipCheckLaterInputSchema`. A blocked wait still cannot be combined with a scheduled check.
- Added pure `paperclipMonitorBounds(followUp)` as the single builder of `{ maxAttempts, recoveryPolicy: 'wake_owner' }` (`PAPERCLIP_MONITOR_RECOVERY_POLICIES`); without follow-up it returns `undefined`. Paperclip counts wakes across rearms.
- Added `PAPERCLIP_MONITOR_EXHAUSTED_TEXT` and `isPaperclipMonitorExhausted(httpStatus, text)`: only HTTP 422 with the exact trimmed refusal text from Paperclip is recognized.
- Corrected both monitor comments: Paperclip supports `timeoutAt`, `maxAttempts` and `recoveryPolicy`; the bridge uses attempt bounds with `wake_owner` and a one-week first-check bound.
- Additive. Consumer: ec-x9/7297, after adoption 7294. No stored data changes: existing checks without `followUp` keep their current form. Live rearm counting is verified by the consumer task, not by the bridge.

## v1.226.0 — a wait names the decisions and researches it expects, as data (task 7292)

- Added `waitsOn` (optional, 1 to 20 unique references) to `PaperclipWaitingForSchema`, `PaperclipCheckLaterSchema` and `PaperclipCheckLaterInputSchema`. A reference is `{ kind: 'decision', requestId }` or `{ kind: 'research', researchId }` (`PAPERCLIP_WAIT_REF_KINDS`, `PaperclipWaitRefSchema`, `PaperclipWaitsOnSchema`, strict objects).
- Added `paperclipWaitRefKey(ref)`: `decision:<id>` / `research:<id>`, the only key to compare references.
- Additive. Consumers: ec-x9/7295-7296 (after the adoption 7294). No stored data changes: the Paperclip descriptor stays `{ owner, action }`, `waitsOn` is a call field kept by X9.

## v1.225.0 — a wait says who unblocks it, and Paperclip's descriptor is built only for who Paperclip admits (task 7290)

- `PaperclipWaitingForSchema` now requires `unblockedBy` (`PAPERCLIP_WAIT_UNBLOCKERS`: `self`, `external`, `company_agent`; `PaperclipWaitUnblockerSchema`). Without it, or with another value, the wait is refused; `action` stays free text and is never read to decide.
- Added `PAPERCLIP_WAIT_REFUSALS` (`wait_for_company_agent`) and the pure `paperclipUnblockDescriptor(waitingFor, agentId)`: `{ ok: true, descriptor: { owner: { agentId }, action } }` for `self` and `external` (identical to what is stored in Paperclip today), `{ ok: false, refusal }` for `company_agent`; a non-uuid `agentId` throws.
- Breaking for callers of `paperclip_review` with `waitingFor` (the field is mandatory). Consumer: ec-x9/7291. No stored data changes: `waitingFor` is a call field, Paperclip keeps only the descriptor.

## v1.224.0 — «ask another agent» has the shape Paperclip documents (task 7275)

- Added `ask: { roleRef, question }` to `PaperclipNativeReviewInputSchema` (only with `in_review`, never with `blockedByIssueIds`, `waitingFor`, `checkLater`; `PaperclipAskSchema`) and `answersInteractionId` (requires `comment`, the answer) to the new `PaperclipNativeAssignInputSchema` / `PaperclipNativeAssignRefInputSchema`.
- Added pure builders `paperclipAskIdempotencyKey`, `paperclipAskInteractionBody` (kind `ask_user_questions`, `addresseeAgentId`, `wake_assignee`, two equal views, no `resolverPolicy`) and `paperclipAnswerInteractionBody` (trimmed free text, empty `optionIds`), validated by `PaperclipAskInteractionBodySchema` / `PaperclipAnswerInteractionBodySchema`; constants `PAPERCLIP_ASK_QUESTION_ID`, `PAPERCLIP_ASK_QUESTION_MAX`, `PAPERCLIP_ANSWER_MAX`, `PAPERCLIP_INTERACTION_PENDING_WAKE`.
- Additive; nothing existing changes; no stored data changes. Consumers: cap-paperclip tasks 7276-7279.

## v1.223.0 — the proof of recorded outcomes never contains `<` or `>` (task 7258)

- Fixed: `boardRecoveryOutcomesBlock` now turns every `<` and `>` of the proof into a space (then collapses spaces), so the fence can never be closed. The v1.222.0 cleanup of `<<<`/`>>>` runs could be bypassed with composed inputs such as `<<>>><fine-esiti><<<>>`.
- A lone `<` or `>` in a legitimate proof also disappears (`n < 3` shows as `n 3`); no shape, constant, sentence or limit changes.
- Additive; no stored data changes. Consumer: cap-paperclip task 7259 (X9 adopts).

## v1.222.0 — recorded outcomes of fallen Paperclip turns have a shape and a text block for the boss (task 7251)

- Added `BOARD_RECOVERY_OUTCOME_VALUES` (`completed`, `not_performed`, `mixed`), `BOARD_RECOVERY_OUTCOME_WORDS` and `BoardRecoveryOutcomeSchema` (reads only `decision`: guid `runId`, `providerStopped: true`, outcome, trimmed proof 1-12000, optional ISO `recordedAt`; extra fields are dropped).
- Added `BOARD_RECOVERY_OUTCOMES_SHOWN_MAX` (3), `BOARD_RECOVERY_OUTCOME_EVIDENCE_SHOWN_MAX` (1500), the fence markers and pure `boardRecoveryOutcomesBlock(raw): string | null`: newest first, proof stripped of `<<<`/`>>>` runs and control characters, cut to 1500, never throws.
- Additive; no stored data changes. Consumer: cap-paperclip tasks 7255 (X9 adopts) and 7249.

## v1.221.0 — the refusal classifier reads Paperclip's true texts (task 7244)

- Fixed: `boardReconcileRefusalCode` now recognises the eight exact refusal texts of Paperclip v2026.1005.0, one by one (trimmed, case-sensitive); anything else stays `other_refusal`. The 7243 prefixes never matched real messages.
- Rebuilt the narrow-imports map (it still named 1.219.0).
- No shape, export or code changes.

## v1.220.0 — true declaration for a closed Paperclip hold and a closed list of resolve refusals (task 7243)

- Added `BOARD_RECONCILIATION_OUTCOMES` (`not_performed`, `mixed`; never `completed`), `BOARD_RECONCILIATION_FINISHED_RUN_STATUSES`, `BoardClosedHoldFactsSchema` and `BoardReconciliationSchema`.
- Added `boardClosedHoldReconciliation(facts)`: derives the `executionReconciliation` declaration from facts read by the consumer; throws on an unfinished run or when the cause contradicts the writes.
- Added the nine `BOARD_RECONCILE_REFUSALS`, schema, `BOARD_RECONCILE_REFUSAL_TEXT` and pure `boardReconcileRefusalCode(status, message)`.
- Added strict `BoardReconcileRefusalLogSchema` and `renderBoardReconcileRefusalLog`: `riapertura_rifiutata azienda=… incarico=… agente=… stato=… codice=… ora=…`.
- Additive; no stored data changes. Consumer: cap-paperclip tasks 7237-7242.

## v1.219.0 — skipped Paperclip holds have a strict log line and an hourly repeat rule (task 7236)

- Added the 26-entry `BOARD_HOLD_SKIP_REASONS` union, `BoardHoldSkipReasonSchema` and `BoardHoldSkipReason`, reusing both existing reason lists and their sentences.
- Added strict `BoardHoldSkipLogSchema` and `BoardHoldSkipLog` with company UUID, issue identifier, Paperclip agent UUID, closed reason and required UTC timestamp. `renderBoardHoldSkipLog(log: BoardHoldSkipLog): string` validates the input and renders `fermo_non_riaperto azienda=<uuid> incarico=<id> agente=<uuid> motivo=<reason> ora=<at>`.
- Added `BOARD_HOLD_SKIP_LOG_REPEAT_SECONDS = 3600` and pure `boardHoldSkipLogDue(previous: Pick<BoardHoldSkipLog, 'reason' | 'at'> | undefined, reason: BoardHoldSkipReason, nowMs: number): boolean`. A line is due on the first observation, a reason change or at least one hour since the previous line. The consumer owns history for each issue and supplies the current instant.
- Consumer adoption is in cap-paperclip tasks 7237-7242.

## v1.218.0 — closed Paperclip holds have separate resume shapes (task 7235)

- Added `BOARD_CLOSED_HOLD_CAUSES`, `BoardClosedHoldCauseSchema` and `BoardClosedHoldCause` for infrastructure failures without changes or after writes. Existing `BOARD_RESUME_CAUSES`, keep reasons and sentences stay unchanged.
- Added `BOARD_CLOSED_HOLD_MAX_AGE_SECONDS_DEFAULT/MIN/MAX` (259200/3600/432000) and `BOARD_CLOSED_HOLD_MAX_PER_ROUND_DEFAULT/MIN/MAX` (3/1/20); older holds need a person and excess reopens wait for the next round.
- Added the twelve `BOARD_CLOSED_HOLD_REASONS`, `BoardClosedHoldReasonSchema`, `BoardClosedHoldReason` and exhaustive Italian `BOARD_CLOSED_HOLD_TEXT`.
- Added `boardClosedHoldComment({ cause, attempt, max }): string`, with the shared resume prefix and a warning to reread comments and issue state after writes. `BoardResumeLogSchema` accepts the two new causes; its strict fields and renderer stay unchanged.
- Additive; no stored data changes. Consumer: cap-paperclip adopts in tasks 7237-7242, after bridge task 7236; no consumer behaviour changes until adoption.

## v1.217.0 — board resumes keep agents stopped for product reasons and can carry a UTC timestamp (task 7221)

- Added `agent_not_available` to `BOARD_RESUME_KEEP_REASONS` with its fixed Italian sentence in `BOARD_RESUME_KEEP_TEXT`.
- Added the closed `BOARD_RESUME_AGENT_STATUSES` list (`active`, `idle`, `running`, `error`) and `boardResumeAgentStatusAllowed(status: string | null | undefined): boolean`; every other value is refused.
- Added optional `at: z.iso.datetime()` to the strict `BoardResumeLogSchema`; `renderBoardResumeLog` appends ` ora=<at>` last, after `identita` when present. Offsets and free text are refused; lines without `at` stay identical.
- additive; no stored data changes. Consumers: cap-paperclip adopts the contract in tasks 7222-7223; no consumer behaviour changes until adoption.

## v1.216.0 — the board-operator resume of a stopped issue has fixed shapes (task 7212)

- New `capability/paperclip/board-resume` (reached by the existing `./capability/*` path, barrel untouched): closed list `BOARD_RESUME_CAUSES` (`refused_turn`, `stranded_infrastructure`, `interrupted_turn`), `BOARD_RESUME_KEEP_REASONS` with the exhaustive `BOARD_RESUME_KEEP_TEXT`, cautious defaults (`BOARD_RESUME_MAX_PER_ISSUE_DEFAULT = 2`, `BOARD_RESUME_MIN_GAP_SECONDS_DEFAULT = 1800`, `BOARD_RESUME_MIN_RUNS_LEFT = 2`), the strict `BoardResumeLogSchema` with `renderBoardResumeLog`, and the fixed comments `boardResumeComment`, `boardResumeNeedsPersonComment`, `boardResumeCommentKind`.
- additive; new module, no stored shape changes; no production value in the bridge.
- Consumers: cap-paperclip adopts it in the enrolment round (tasks 7213-7218).

## v1.215.0 — an unavailable turn leaves a check-later on the task and the run succeeds; uncertain and failed still fail the run (task 7204)

- `dispositionForTurnEnd` now returns `check_later` for `unavailable`, with `runSucceeds: true`, the shared `INTERRUPTED_RETRY_SECONDS = 1800` and `TURN_DISPOSITION_TEXT.interruptedNote(afterSeconds: number): string`. The note starts with `Turno interrotto:` and asks the agent to inspect existing work before repeating it; no limit service name is attached.
- Existing schemas and stored shapes stay unchanged; the existing body builder preserves policy fields and replaces the monitor. `uncertain` and `failed` still return `fail_run`.
- additive for the bridge; a consumer that treats `fail_run` as the only way to a failed run changes behaviour only when it adopts this version.
- Consumers: cap-paperclip adds the three-restart limit in task 7205 and adopts this bridge in task 7206; existing blocked tasks are unchanged.

## v1.214.0 — the session delivery event carries the run that opened the session (task 7208)

- Added optional `sourceRunId` from the canonical `RunIdSchema` to the native `dev_delivered` wake event. It carries the Paperclip run in which the chief opened the session so cap-paperclip reads the issue from that run, never from the text.
- additive and optional; events without it stay valid; a consumer that does not know the field refuses an event that carries it (strict object), so cap-paperclip adopts the bridge before cap-dev sends it.
- Consumers adopt the bridge in tasks 7209 and 7210 before cap-dev sends the field in task 7220.

## v1.213.0 — one rule gives a lead its shared mailbox label (task 7044)

- Added `businessUnitLeadMailboxLabel({ agentId, businessUnit, projectId? })` to `organization/shared-mailbox`: the unit alone when `projectId` is absent or the id carries no project code (historical lead); otherwise `<unit> <projectId>` with characters outside letters, digits, space and hyphen replaced by `-`, cut to at most 40 as the first 34 characters (trailing spaces and hyphens removed) plus `-` and the 5-character project code of the id.
- additive; no consumer changes behaviour until it adopts the function; labels already saved stay valid.

## v1.212.0 — one rule says whether a lead belongs to a project (task 7036)

- Added `businessUnitLeadProjectVerdict({ agentId, project, recipientProjectIds? })`, with the birth project code taking precedence over historical project recipients.
- Closed `BUSINESS_UNIT_LEAD_PROJECT_VERDICTS` and `BusinessUnitLeadProjectVerdict`: `same_project`, `other_project`, `not_proven`. Consumers must backfill historical project recipients before treating `not_proven` as a refusal.
- additive; no consumer changes behaviour until it adopts the function.

## v1.211.0 — the research adapter is reserved to the two research slots (task 6949)

- `MODEL_CONSUMER_ADAPTER_IDS` has two new frozen rows: `research_search` and `research_structure`, both `['ricerca-openai-responses']`.
- New `modelConsumerAdapterReservedElsewhere(slotId, adapterId)`: true when the adapter is reserved to another slot and is not allowed for this one.
- `consumerAccepts` now answers `adapter-not-allowed` for a research slot choice on another adapter.
- Consumers: Forge (6952, after 6950 and 6951 align the tests), X9 none known: no x9 code calls `consumerAccepts` outside vendor and tests.

## v1.210.0 — the lead of a unit is named by unit and project (task 6856)

- Lead id form `capo-<unit>--<code>`; `<code>` = `businessUnitLeadProjectCode({ ownerId, companyId, projectId })` (FNV-1a 32 bit, base 36, 5 characters). The unit slug is at most 18 characters with a project (`BUSINESS_UNIT_LEAD_PROJECT_UNIT_SLUG_MAX`); no truncation, `businessUnitLeadAgentId` throws.
- Four refusal codes in `BUSINESS_UNIT_LEAD_BIRTH_REFUSAL`: `progetto_mancante`, `reparto_troppo_lungo_per_progetto`, `capo_senza_gruppo_progetto`, `gruppo_progetto_assente`.
- `businessUnitSlugOfLeadAgentId` reads both forms: old ids keep the same reading. New `businessUnitLeadProjectCodeOfAgentId`. `projectId` stays optional in the birth request.
- Consumers: Forge (6857, 6960, 6858, 6963, 6859), X9 (6781, 6964, 6965, 6966, 6782, 6961, 6962).

## v1.209.0 — one rule for the project key: a Paperclip UUID is not a project key (task 6955)

- Added `PAPERCLIP_PROJECT_ID_REFUSAL` (`project_id_paperclip`), `isPaperclipProjectId(value)` and the fixed `PAPERCLIP_PROJECT_ID_REFUSAL_REASON` to `organization/asset`; no schema changes.
- Consumers: X9 (cap-lab 6946, cap-ricerca 6957 after adoption), Forge none.

- Added the plan save refusal `referent_email_not_declared` (task 6908); `details` remains allowed only with `action_plan_referent_version_mismatch`.
- Consumers: X9 (6909, 6910).

## v1.208.0 — run the chief's email came from, for the referent reply wake and the approval notice (task 6980)

- Optional `sourceRunId` from the canonical `RunIdSchema` on the reply wake request and the native email wake event; the native request accepts it only in `reply` or `decision` mode.
- Both wake responses add `source_run_unknown`, `source_run_without_issue`, `source_issue_not_agents` and `source_issue_closed`. The first three must not carry `issueId`; the closed issue refusal requires it.
- optional fields and closed lists only; every service that parses the wake responses must adopt this version in the same release as the service that sends the new results.
- Consumers: X9 (6981), Forge none.

## v1.207.0 — a distinct refusal for a mandate that is not recorded (task 6920)

- New refusal code `asset_version_mandate_not_recorded` in `ASSET_VERSION_REFUSALS`, distinct from `asset_version_key_not_in_mandate`.
- No schema changes, one value added to a closed list.
- Every consumer that parses the record response with the bridge schema must adopt this version in the same release as the service that sends the code.
- Consumers: X9 (6921), Forge none.

## v1.205.0 — the delivery referent is found by address, one rule for every service (task 6900)

- New function `deliveryReferentAddress({ levels, requestedAddress? })`: the first level with rows decides, rows are counted by distinct address (`referentAddressKey`: trim + lowercase), not by row.
- New refusal codes `DELIVERY_REFERENT_REFUSALS`: `delivery_referent_missing`, `delivery_referent_several_addresses`, `delivery_referent_address_differs`.
- `referent_not_authorized` stays for a map row of another tenant, organization, client or project.
- No stored shape changes.
- Consumers: X9 (6901, 6902, 6903), Forge none.

## v1.204.0 — reply and forward prefixes stripped in one place (task 6746)

- New function `stripSharedMailboxReplyPrefixes(subject): { prefix, rest }`, used by `parseSharedMailboxSubjectLabel` and `decideSharedMailboxRoute` (the two copies of the expression are gone).
- Recognised prefixes (case-insensitive, repeatable, optional `[n]` counter of 1-3 digits, colon with optional spaces): `re`, `r`, `fwd`, `fw`, `i`, `aw`, `wg`, `rif`.
- A forwarded email labelled with a project reaches its Director.
- On the Directors mailbox an unknown label after `Fw:` is refused like any unknown label; on the chiefs mailbox it still goes to the default.
- No schema changes.
- Consumers: X9 (6747), Forge none.

## v1.203.0 — light tool error module and import budgets re-measured (tasks 6711, 6718)

- New module `capability/tool-error-disposition` holds the fixed tool-error schemas; same names, still exported from `capability/tool-call`. In `dist/narrow-imports.json` the three tool-error schema names now point to `capability/tool-error-disposition` (old import paths keep working).
- Import-heap budgets re-measured after 6711 (rule: measure × 1.05), each raised budget naming the contracts that made it grow: `./capability/dev` 22.5 MB, `./http` 111 MB / 320 modules, `./organization` 40 MB / 82 modules, `./http/*` 107.5 MB, `./organization/*` 28 MB.
- New budget for `./capability/email-tools` (1 MB, 1 module).
- Consumers: none.

## v1.202.0 — stack decision tag recognised by its generated id shape (task 6709)

- New constants `GENERATED_DECISION_REQUEST_ID_PREFIX` (`'dec_'`) and `GeneratedDecisionRequestIdSchema` (`dec_` + lowercase UUID, built from the prefix).
- A bracket group is a stack tag only with a `dec_` + UUID id; any other word is a label (unknown on the Directors mailbox, so `[Decisione Rapide]` is refused, not sent to the default Director).
- `DecisionRequestIdSchema` unchanged (stored ids and planIds).
- Consumers: X9 (6729: tests with real ids), Forge none.

## v1.201.0 — named audiences of the shared mailbox (task 6732)

- New constants `BUSINESS_UNIT_LEADS_MAILBOX_AUDIENCE` (`'business_unit_leads'`, also what an absent `audience` means) and `DIRECTORS_MAILBOX_AUDIENCE` (`'directors'`).
- `SHARED_MAILBOX_AUDIENCES` is built from them, same values and order.
- No schema changes; consumers should name the audience, never read it by position.
- Consumers: Forge (6733), X9 no obligation.

## v1.200.0 — stack decision tag is not a holder label (task 6728)

- New `isStackSubjectTag(group: string): boolean` recognizes the decision request tag using the shared subject label and request ID schema.
- `decideSharedMailboxRoute` keeps thread ownership first, then reads consecutive leading bracket groups: holder label first, then a stack tag is skipped, then an unknown group is refused only for `directors`.
- A reply to a decision opened before a mailbox became a Directors mailbox is no longer refused.
- On the business unit leads mailbox a stack tag followed by a holder label reaches the holder.
- No schema changes. Consumers: X9 (6729), before the mailbox seed (6717).

## v1.199.0 — project name check before the Director birth (task 6720)

- New `http/endpoints/internal-project-name-check`: `internalProjectNameCheckContract` (POST `/internal/paperclip/project-name-check`, secret, read only) asks whether the short name of a project is free in Paperclip for a company: `free` | `taken` with `existing_project` | `archived_project`; five named errors (`invalid_request`, `organization_unknown`, `not_configured`, `reader_unavailable`, `paperclip_unavailable`) each with its HTTP status.
- Additive: no existing shape changes. Consumers: X9 (6721, 6723), Forge (6724-6726).

## v1.198.0 — project id within the Director slug, project referent step and write contract, enrollment step order (tasks 6715-6716)

- `ProjectIdSchema` allows at most 21 characters (`director-` + 21 = 30, the slug length of Forge agents); it tightens 1.196.0, which no consumer has adopted.
- New creation step `project_referent` after `project_group`.
- New `http/endpoints/internal-project-referent`: `internalProjectReferentWriteContract` (POST `/internal/company-map/project-referent`, secret) writes the `seed` referent entry at project level, with six named errors.
- `PROJECT_DIRECTOR_ENROLLMENT_STEPS` is now in the order cap-paperclip does them: `paperclip_agent`, `paperclip_project`, `binding`, `seat`, `agent_key` (the key is written by the seat round, which needs the seat). No shape accepts or refuses anything different.
- Consumers: X9 (6669, 6714), Forge (6686, 6700).

## v1.197.0 — directors audience of the shared mailbox (task 6703)

- `SharedMailboxSchema` gets an optional `audience` (`business_unit_leads` | `directors`, absent means the first); `sharedMailboxAudience` reads it. Holders are counted per audience: at least 2 for business unit leads, at least 1 for directors.
- `decideSharedMailboxRoute` (thread, then label, then default) refuses with `label_unknown` a new email to a directors mailbox whose leading bracket group names no holder; `routeSharedMailboxMessage` keeps its shape and throws on a refusal.
- `formatSharedMailboxSubjectLabel` and `sharedMailboxLabelFromName` write and derive subject labels.
- Additive. Consumers: X9 (adoption, then cap-email), Forge (mailbox store and «Crea progetto»).

## v1.196.0 — project Director rule, project create and project Director enrollment contracts (tasks 6666-6668)

- `organization/project-director`: `projectDirector` decides who is the Director of a project, with four fixed refusals.
- `http/endpoints/internal-project-create`: `internalProjectCreateContract` (create a project and its Director), `ProjectIdSchema` (at most 55 characters), `projectDirectorAgentId`, `contact`: `{ mailboxKind: 'own', address }` or `{ mailboxKind: 'shared', address, subjectLabel }`.
- `http/endpoints/internal-project-director-enrollment`: `internalProjectDirectorEnrollmentContract` posts the project and the Director (named after the project) to `/internal/paperclip/project-director-enrollment`; the answer is `enrolled` with both Paperclip ids or `in_corso` with the step, and failures are one of seven fixed errors.
- Additive: no existing schema changes. Consumers: X9 (adoption X0), Forge (F0).

## v1.195.0 — daily run limit notice delivery to the owner (task 6592)

- New narrow subpath `http/endpoints/internal-limit-notice`: `internalLimitNoticeContract` posts `{ tenantId, ownerId, notice }` to `/internal/limit-notice`. The notice must be a `daily_runs` or `daily_cost` one, name its agent and include `owner` among its recipients; spend notices keep their own path and are refused.
- The answer is `{ ok: true, outcome: sent | already_sent }` or `{ ok: false, error }` with one of five fixed errors (`invalid_request`, `unauthorized`, `organization_unknown`, `email_unavailable`, `not_sent`).
- Additive: no existing schema changes. Consumers: X9 adoption (6593), agent-core serves it (6594), cap-paperclip calls it (6595).

## v1.194.0 — decision request state filter, recall limits, company spend error codes and typed lead review request (tasks 6576-6579)

- `state` (`open` | `decided`) is an optional field of the chief's decision request list query; the project list for the Director stays unfiltered.
- `MEMORY_RECALL_QUERY_MAX_CHARS`, `MEMORY_RECALL_TOP_K_MIN`, `MEMORY_RECALL_TOP_K_MAX`, `MEMORY_RECALL_TOP_K_DEFAULT` and `MEMORY_RECALL_TOOL_TOP_K_DEFAULT` are exported and used by the recall bundle schema; no value changes.
- The company spend error body also names `unauthorized` and `invalid_config`, and `unreadSources` only holds `COMPANY_SPEND_CAPABILITY_SOURCES` (`ricerca`, `lab`), narrowing a field X9 only ever filled with those two.
- `InternalMemoryAssetVersionReviewRequestSchema` keeps the type of `context`, and the redo-needs-reason rule is one exported function (`assetVersionRedoHasReason`).
- Consumers: X9 adoption ec-x9/6581, then ec-x9/6582, 6583, 6497, 6584, 6585.

## v1.193.0 — the note on an issue stopped by the spend cap carries the refusal sentence and the minutes to the next check (task 6543)

- `TURN_DISPOSITION_TEXT.checkNoteWithReason(code, message, afterSeconds)`; `dispositionForTurnEnd` uses it only for a `budget_exhausted` refusal that carries a `message`, when the whole note fits the 500 characters of the field. Every other code, a refusal without message and a stop mid-turn keep today's note.
- Additive: no schema changes. Consumers: X9 adoption (ec-x9/6544) and agent-core (ec-x9/6545), which composes the sentence with the 6542 notice; this version alone changes no note in production.

## v1.192.0 — cap-dev answers with the outcomes and open sessions of the requested departments (task 6564)

- New narrow subpath `http/endpoints/internal-dev-session-outcomes`: `devSessionOutcomesContract` posts the agent scope, the organization and 1–20 departments (project and unit), never a session number. The answer pairs every `DevSessionOutcome` and every open session (`queued` or `working`) with the scope of its own assignment, and reports `unreadable` (closed or discarded sessions without a valid block) and `omitted` (older sessions not read because of the service cap). Limits: 200 outcomes and 200 open sessions; nothing is cut silently.
- Additive: no existing schema changes (`DevSessionOutcomeSchema` and `BusinessUnitStateScopeSchema` untouched), no endpoint barrel export. Consumers: X9 adoption (ec-x9/6565), cap-dev (ec-x9/6566) and agent-core (ec-x9/6567); this version alone enables no runtime behaviour.

## v1.191.0 — department state facts come from one Memory contract (task 6530)

- New narrow subpath `http/endpoints/internal-memory-business-unit-state`: `internalMemoryBusinessUnitStateContract` posts only the verified organization run context to Memory. Memory determines the role and visible department scopes; a caller with role `other` receives no departments.
- A `listed` response carries each department's versions, delivery decisions and outcomes, lead reviews and assets for `deriveBusinessUnitStateSummary`. Consumers pair reviews with the department scope; the derivation ignores facts outside it. Limits are 20 departments and, per department, 1000 versions, 1000 decisions, 1000 reviews and 200 assets. Oversized complete facts produce `refused / state_too_large`, never a truncated list.
- Additive: no existing or saved schema changes, including delivery requests with only `deliveryRef` and options without `effect`. No endpoint barrel export is added. Consumers: X9 adoption (ec-x9/6531), Memory (ec-x9/6532) and agent-core (ec-x9/6563); this version alone enables no runtime behaviour. Session outcomes follow in ec-x9/6564–6567.

## v1.190.0 — an assignment accepts materials from another business unit of the same project (task 6533)

- `DevSessionAssignmentSchema` no longer refuses an asset whose `buSlug` differs from the assignment's business unit (`material_foreign_business_unit` is gone); tenant, company and project are still checked in that order.
- The service that copies the bytes decides who may read them, with `organizationAccess` (level `read`); only the owning unit writes (memory `asset_foreign_business_unit`, unchanged).
- Widening only: no saved assignment becomes invalid. Consumers: X9 adoption (ec-x9/6535) and cap-dev (ec-x9/6536); this version alone does not enable the consumer behaviour.

## v1.189.0 — the native wake knows the lifted spend cap (task 6526)

- `http/endpoints/internal-paperclip-seats` adds the native-wake event `limit_lifted` (`limit: company_spend`, `revision`, `liftedAt`; requires `organizationId` and `identity`). No new result: `PAPERCLIP_SEAT_NATIVE_WAKE_RESULTS` stays at 11 entries; for this event `deferred` means the check was requested from Paperclip and `no_task` that no issue waits on the cap.
- Additive; no existing event, result or saved shape is tightened. Consumers: cap-paperclip (ec-x9/6519) and agent-core (ec-x9/6520), after the adoption 6523 and configuration 6524.

## v1.188.0 — spend cap waits carry a fixed Paperclip monitor name (task 6518)

- `capability/paperclip/turn-disposition` adds `LIMIT_WAIT_SERVICE_NAME` (`X9 company spend cap`) and `waitsOnLimit(policy: unknown): boolean`, which reads only that exact monitor name and tolerates Paperclip's additional and nullable stored fields. Budget refusals and budget stops carry the name through `check_later.serviceName` into `executionPolicy.monitor.serviceName`; other waits keep no name and the default retry remains 3600 seconds.
- Additive: `check_later` reuses the optional `PaperclipControlloSchema` service name rule; existing unnamed dispositions and write bodies remain valid. Consumers follow in tasks 6523 and 6519; automatic resumption requires the release chain including 6526, 6524 and 6520. No live behaviour changes from this contract release alone.

## v1.187.0 — the Paperclip board key stays internal to the platform (task 6525)

- `vault` adds `PAPERCLIP_ADMIN_TOKEN` to `PLATFORM_INTERNAL_CREDENTIAL_KEYS`: it is stripped from credential maps, rejected when writing agent contexts and forbidden in capability credential requirements. `PAPERCLIP_API_KEY` remains an ordinary agent credential.
- Additive; no saved schema changes. Consumer: cap-paperclip (ec-x9/6362), whose event comment signer reads the board key by file (`PAPERCLIP_ADMIN_TOKEN_FILE`), as does the enroll process. Runtime behaviour requires that consumer and the ec-x9/6362–6366 release chain; X9 receives this version through its next ordinary bridge adoption.

## v1.186.0 — the native wake knows the sent project delivery, and a fixed result for an email whose twin waits on others' blockers (task 6513)

- `http/endpoints/internal-paperclip-seats` adds the native-wake event `project_delivered` (`projectId`, `messageId`, `sentAt`, `digest`; requires `organizationId` and `identity`) and the result `waiting_on_blockers` (requires `issueId`, no run or comment). `PAPERCLIP_SEAT_NATIVE_WAKE_RESULTS` goes from 10 to 11 entries.
- Additive; no existing event, result or saved shape is tightened. Consumers: cap-paperclip (ec-x9/6515, 6516) and cap-email (ec-x9/6517), after the adoption 6514.

## v1.185.0 — recall tool error codes and one rule for refused organization recall (task 6464)

- `http/endpoints/internal-memory-recall-bundle` adds `MEMORY_RECALL_TOOL_ERROR_CODES`, `MemoryRecallToolErrorCodeSchema` / `MemoryRecallToolErrorCode`, `MEMORY_RECALL_REFUSED_HTTP_STATUSES` (`[403]`), `MEMORY_RECALL_ORGANIZATION_NOT_CONFIGURED_ERROR` (`organization recall not configured`) and pure `memoryRecallToolErrorCodeOf({ status?, organizationRecallNotConfigured? })`. A 403 gives `richiamo_rifiutato` (never retry the same call); a 503 with organization recall not configured keeps `richiamo_aziendale_non_attivo` (not retried); other failures or no answer give `richiamo_non_riuscito` (retry later). A 2xx answer throws `RangeError`.
- Additive; request, response and saved schemas are unchanged, and both existing model reason codes remain valid. Consumers: memory (ec-x9/6467), with adoption in ec-x9/6465; runtime behaviour requires those tasks.

## v1.184.0 — the refusal of another department's business unit is a bridge code for the memory asset routes (task 6463)

- `http/endpoints/internal-memory-assets` adds `INTERNAL_MEMORY_ASSET_REFUSAL_CODES` (`['asset_foreign_business_unit']`), `InternalMemoryAssetRefusalCodeSchema` and `InternalMemoryAssetRefusalCode`. Additive; no existing schema changes.
- Consumers: memory (ec-x9/6466) and agent-core (draft ec-x9/6445) import the code instead of writing it by hand.

## v1.183.0 — the department summary takes lead reviews and session outcomes paired with their scope and ignores other departments' (task 6355)

- `organization/business-unit-state` adds `BusinessUnitStateLeadReview` (`{ scope, review }`) and `BusinessUnitStateSessionOutcome` (`{ scope, outcome }`); `deriveBusinessUnitStateSummary` now takes `leadReviews` and `sessionOutcomes` in those forms and ignores every entry whose tenant, organization, project or business unit differs from the requested scope (a review whose own `buSlug` differs is ignored too). The input change is incompatible for callers; no service calls the function today. No saved schema changes.
- Consumers: agent-core (ec-x9/6389) passes, for each review, the scope of the request Memoria recorded it with (`http/endpoints/internal-memory-asset-versions.ts`: `context` and `projectId`) and, for each outcome, the scope of the session's assignment (`capability/dev/session-assignment.ts`).

## v1.182.0 — mismatched delivery outcomes keep the existing decision pending (task 6354)

- `organization/decision-request` tightens `deliveryDecisionDuplicate` so a missing outcome, an outcome for another request, or an approval by someone other than a referent or for a different subject keeps the existing request pending and returns `decision_already_pending`. A matching rejection permits another request, and a sound approval returns `decision_already_approved`, following the twin rule in `assetVersionDecisionState`.
- The function signature and saved shapes are unchanged. Memoria will check before opening a request, with integration still pending. Runtime availability requires that consumer task.

## v1.181.0 — research results carry the source admission count and a fixed explanation; additive (task 6353)

- `capability/ricerca` adds strict `ResearchAdmissionSchema` / `ResearchAdmission`, `RESEARCH_NOT_OPENED_REASONS`, `ResearchNotOpenedReasonSchema` / `ResearchNotOpenedReason`, and pure `renderResearchAdmission(admission)`, one fixed Italian line. The count records the source rule, cited addresses, opened pages, admitted sources, dropped findings and an optional reason pages were not opened. Under `opened_only`, admitted sources cannot exceed opened pages; dropped findings with no opened pages require a reason, and no dropped findings forbids a reason.
- `ResearchResultSchema` gains optional `admission`; existing saved results, sources and costs are unchanged. Consumers: cap-ricerca fills the count, cap-lab passes it to the agent, and Forge reads it. Release readers (including strict `lab_ingest` readers) on 1.181.0 before cap-ricerca starts writing the field. Runtime behaviour requires the X9 and Forge adoption tasks and the cap-ricerca page-opening and admission-count tasks.

## v1.180.0 — the Lab notebook is read by page name too, and the answer says how each page was found or why it is empty; additive (task 6352)

- `capability/lab` adds `slugs` (1-50 unique page names, optional) to `LabQueryInputSchema` and `LabReadPublishedInputSchema`; `matches` (`LabPageMatchSchema`, `matchedBy` from `LAB_PAGE_MATCH_KINDS`: `slug`, `all_words`, `any_word`) and `emptyReason` (`LAB_EMPTY_REASONS`: `no_match`, `slug_not_found`, `notebook_empty`) to both outputs. `matches`, when present, has exactly one entry per returned page; `emptyReason` only with no pages. `question` stays required; today's inputs and outputs still parse.
- Consumers: cap-lab searches and fills the new fields (task D1-X); agent-core for the manifest. Readers of the output with the strict schema (for example cap-paperclip `approved-business-units-sources.ts`) need 1.180.0 before cap-lab writes the new fields.

## v1.179.0 — seat wake errors have a body in the bridge and tell `wake_timeout` from `paperclip_unavailable`; additive (task 6351)

- `http/endpoints/internal-paperclip-seats` adds `PAPERCLIP_SEAT_WAKE_ERROR_CODES` (`paperclip_unavailable`, `wake_timeout`), `PaperclipSeatWakeErrorCodeSchema` / `PaperclipSeatWakeErrorCode` and the strict `InternalPaperclipSeatWakeErrorResponseSchema` (`{ ok: false, error }`). The reply-wake and native-wake contracts gain `errorResponseSchema`; method, path, auth, body and success responses are unchanged, and the 502 body written today still parses.
- Consumers: cap-paperclip writes the right code (task D3-X2); cap-email and the other wake callers read it. Which HTTP status carries it is cap-paperclip's choice.

## v1.178.0 — a limit stop during a turn schedules a re-check; additive (task 6350)

- `capability/paperclip/turn-disposition` adds `TURN_STOP_CODES`, `TurnStopCodeSchema` / `TurnStopCode` and a strict `stopped` turn end for `budget_exhausted` or `run_expired`, with optional retry seconds. Its disposition is `check_later` with a succeeding run, a fixed note preserving work already done, a one-hour default and a 60-second minimum. All six existing turn ends are unchanged; `failed` still fails the run even with a limit failure code. No persisted shape narrows and the Paperclip body builder is unchanged.
- Consumers: cap-paperclip constructs `stopped` when agent-core reports a limit stop and executes the disposition and report as for a successful turn; agent-core provides that outcome in task N32. Runtime behaviour requires both consumers and the limit notice consumers from 1.177.0.

## v1.177.0 — one fixed shape and sentence for a limit notice; additive (task 6349)

- New `capability/paperclip/limit-notice`: strict `LimitNoticeSchema` (which cap, its value, the observed value, the threshold, what happened, when it resets, who is told) with six coherence rules, `nextUtcMidnight(iso)` and `renderLimitNotice(notice)`, one fixed Italian line. No cap value lives in the bridge; the barrel is untouched and no existing shape changes.
- Consumers: cap-paperclip when it reads a wake skipped by a daily cap; agent-core for the 80% threshold and the spend refusal; whoever sends it delivers to Director and owner and deduplicates. The Paperclip cap behaviour (`heartbeat.daily_run_limit`, `heartbeat.daily_cost_limit`, UTC day) is read in its code, not proven live.

## v1.176.0 — fixed inbound event disposition; additive (task 6348)

- `capability/paperclip/inbound-event` adds strict `InboundEventDispositionSchema`, outcome and not-woken reason constants, and `inboundEmailDedupeKey(messageId: string): string` using the shared email message code. A comment requires an author distinct from the assignee and either a wake or a fixed not-woken reason; duplicates carry their deduplication key and refusals carry `ToolErrorDispositionSchema`.
- Reply-wake and native-wake responses gain optional `disposition`. Woken comments must match the response result, issue and run; duplicates require the duplicate result. Existing result lists and responses without disposition are unchanged.
- Consumers: cap-paperclip writes the comment and reads the wake outcome; cap-email sends a receipt only for `commented`. Strict readers of both wake responses must adopt 1.176.0 before cap-paperclip writes the field. Runtime availability requires the X9 consumer tasks.

## v1.175.0 — one rule to find the referent of a unit, and the project in the birth request; additive (task 6347)

- `organization/company-map` adds `referentForUnit({ entries, scope, referent })` and `REFERENT_FOR_UNIT_REFUSALS` (`referent_not_in_map`, `referent_superseded`): business unit level, then project, then client; the first level with an entry wins, highest version inside it; never crosses tenant, organization, client or project.
- `BusinessUnitLeadBirthRequestSchema` (and so `PaperclipCreateBusinessUnitInputSchema`) gains optional `projectId`; absent = client level as before.
- Consumers: cap-paperclip replaces its hand-written lookup; Forge factory (which reads only the client level today) must adopt 1.175.0 before X9 sends `projectId`, because the request is a strict schema.

## v1.174.0 — the plan and the mandate carry the gap rule, sign-off points, keyed exchanges, addressed questions and source coverage; additive (task 6346)

- `organization/action-plan` adds `ActionPlanGapRuleSchema` (`mark_and_proceed` | `stop_and_ask`) and `ActionPlanSignOffSchema` (key, signer `referent` | `director` | `owner`, form `decision_request` only), optional on each business unit as `gapRule` and `signOffs` (1-20, unique keys). The inline exchange and question shapes are now exported as `ActionPlanExchangeSchema` (new optional `key`) and `ActionPlanQuestionSchema` (new optional `askTo`: referent, owner, director or business unit), and the plan gains optional `sourceCoverage` (`ActionPlanSourceCoverageSchema`: topic, covered | partial | missing, dossier pages). `ActionPlanSubmissionSchema` checks, only when present, that sign-off keys belong to the unit (its section or an owned work breakdown item), exchange keys exist, `askTo.buSlug` is a plan unit and coverage pages are in the dossier.
- `organization/business-unit-mandate`: `planSection` optionally carries `exchanges`, `questions` and `sourceCoverage`; every exchange in a mandate starts from or arrives at the mandate unit. `gapRule` and `signOffs` arrive with the unit already inside the plan section.
- Nothing becomes required; plans and mandates saved before this version parse with the same canonical text and digest.
- Consumers: Forge (Director profile and schema), cap-paperclip (composes the mandate), Memoria (saves plan and observations), agent-core. Strict readers must adopt 1.174.0 before the Director writes these fields.

## v1.173.0 — mandate workplace and execution tools; additive (task 6345)

- `organization/business-unit-mandate` adds `MandateWorkplaceSchema` / `MandateWorkplace` and `MandateWorkModeSchema` / `MandateWorkMode`. The reconciled mandate optionally carries the repository, relative folder, GitHub session board, plan executor and unique, disjoint allowed/excluded tool lists. Development sessions require a GitHub repository and a session board. These fields are service-owned and filled from unit configuration. Mandates and reconciled observations saved before this version remain valid with both fields absent.
- Consumers are cap-paperclip (composes the mandate), Memoria (saves observations), cap-dev and agent-core (read it), and Forge (panel). Strict readers must adopt 1.173.0 before writers populate these fields. Consumer tasks provide runtime availability.

## v1.172.0 — one decision per delivery and version; the referent reply handover carries text; additive (task 6344)

- `organization/decision-request` adds `DELIVERY_DECISION_DUPLICATE_CODES`, `deliveryDecisionDuplicate` (pure, no clock: names `decision_already_pending` or `decision_already_approved` with the oldest request on the same piece, same asset version or, when not declared on both, same delivery file; a rejected request lets a new one through), `ReferentReplyHandoverSchema` (text plus a message id readable from `receivedBy`) and `decisionOutcomeFromHandover`. Nothing saved changes.
- Consumers: Memoria refuses before opening a request; cap-email writes the handover.

## v1.171.0 — il riepilogo di reparto è derivato dai fatti registrati; additivo (scheda 6343)

- `organization/business-unit-state` aggiunge `BusinessUnitStateScopeSchema`, `BusinessUnitStateSummarySchema` e `deriveBusinessUnitStateSummary`, funzione pura senza orologio: per un reparto, ultima versione e stato di ogni chiave (solo via `deriveAssetVersionStates`), ultima approvata, decisioni di consegna aperte (anche doppie), materiali ricevuti (asset non nati da una sessione) ed esito dell'ultimo tentativo di ogni sessione. I fatti di altri perimetri sono ignorati. Nessuna forma salvata cambia.
- Consumatori: agent-core lo compone a ogni turno di capo e del Director, da Memoria e cap-dev. Serve il registro delle versioni in Memoria e gli esiti di sessione scritti dall'esecutore (6342).

## v1.170.0 — structured session outcomes and lead answers; additive (task 6342)

- `capability/dev/session-outcome` adds strict `DevSessionOutcomeSchema` and `DevSessionAnswerSchema`, state/reason constants, full Git reference validation, canonical JSON and shared marker-block rendering/parsing. Non-delivered outcomes require a fixed tool error disposition; material failures name missing references; every outcome declares the executor version. Existing assignments, deliveries, verified results and persisted forms are unchanged.
- Consumers: the laptop executor writes outcomes and reads lead answers; X9 cap-dev reads outcomes and writes answers. The executor must adopt 1.170.0 before cap-dev writes answer blocks. Runtime availability requires both consumer tasks.

## v1.169.0 — canonical issue references and email message codes; additive (task 6341)

- `capability/paperclip/tools` adds `PaperclipIssueIdentifierSchema`, `PaperclipIssueRefSchema`, `paperclipIssueRefKind` and five strict reference input schemas derived from the existing inputs. References accept UUIDs or bounded identifiers such as `GOO-104`; existing UUID-only inputs and persisted forms are unchanged.
- `messaging/message-code` adds `EmailMessageCodeSchema`, `emailMessageCode` and `sameEmailMessage`. Bare message IDs receive angle brackets; surrounding whitespace is trimmed. The messaging barrel is unchanged.
- Consumers: X9 cap-paperclip adopts reference inputs at tool boundaries and resolves identifiers to UUIDs; cap-email imports the shared message-code rule instead of its local module. Consumer adoption is required for runtime availability.

## v1.168.0 — l'errore di uno strumento porta un esito a forma fissa (natura, ripetibilità, mossa) e una frase fissa per il modello; additivo (scheda 6340)

- `capability/tool-call` aggiunge `TOOL_ERROR_NATURES`, `TOOL_ERROR_RETRIES`, `TOOL_ERROR_NEXT_MOVES`, `ToolErrorDispositionSchema` (stretto; `retryAfterSeconds` se e solo se `after_delay`; `never` se e solo se la mossa non è `retry_same`; un permesso rifiutato non si ripete), `renderToolErrorDisposition` (una riga, sempre la stessa per lo stesso esito) e `toolErrorDispositionOf`. `ToolCallErrorResponseSchema` riceve `disposition` facoltativo; `modelReason` e i codici `TOOL_*` non cambiano.
- Consumatori: ogni capacità X9 che risponde errore e agent-core che lo porta al modello. Ordine di rilascio: chi legge con `InternalAgentToolDispatchResponseSchema` (stretto) adotta la 1.168.0 prima che chi scrive riempia il campo.

## v1.167.0 — il Director ha sempre la capacità `dev`, solo in lettura; additivo per i dati salvati (scheda 6325)

- `AGENT_ROLE_BASE_CAPABILITIES.director` aggiunge `dev`; nuova `AGENT_ROLE_READ_ONLY_CAPABILITIES` (`director: ['dev']`, gli altri ruoli vuoti). `roleScopePolicy` mette `{ read: 'allow', write: 'deny' }` sulle capacità di sola lettura del ruolo; il capo-bu mantiene le scritture di `dev`. `toolsForRole` e i manifesti non cambiano.
- Consumatori: Forge factory (scheda 6335) applica la politica alla nascita; X9 non legge le capacità di base. I Director già nati non cambiano.

## v1.166.0 — una sola regola di accesso all'organizzazione, a due livelli; additivo (scheda 6324)

- `organization/organization-access` aggiunge `organizationAccess({ actor, resource, need, bindings })`, funzione pura: `read` per ogni membro attivo dell'organizzazione della risorsa (livello 1, come `allow_company_agent` di Paperclip), `manage` solo se tutti i legami attivi sono `director` (livello 2). Rifiuti: `foreign_tenant`, `foreign_owner`, `foreign_organization`, `not_member`, `role_unknown`, `role_ambiguous`, `director_only`. Più `ORGANIZATION_ACCESS_NEEDS`, `ORGANIZATION_ACCESS_REFUSALS` e `OrganizationAccessDecisionSchema`. Nessuna forma salvata, nessun contratto HTTP cambia.
- Consumatori (adozione nelle schede successive): cap-dev, Memoria, cap-email, cap-paperclip via `@x9/capability-sdk`.

## v1.165.0 — rotte del registro delle versioni degli asset di progetto; additivo (scheda 6306)

- `http/endpoints/internal-memory-asset-versions` aggiunge quattro contratti POST con autenticazione `secret` e contesto organizzativo firmato: registrazione con versione precedente attesa e codici di rifiuto, elenco con stato derivato, ultima versione approvata (o `null`) e verifica del capo. Identità del creatore e del revisore risolte dal servizio; nessuna rotta o forma salvata esistente cambia.
- Consumatori: X9 memory che serve le rotte, cap-dev e agent-core che le chiamano. Fruibilità con ec-x9 X1, X2, X4, X5 e X11; nessun cambiamento operativo dal solo aggiornamento del ponte.

## v1.162.0 — l'opzione di una decisione dichiara il suo effetto e l'oggetto `delivery` porta la versione del pezzo; additivo (scheda 6307)

- `DecisionRequestOptionSchema` accetta `effect?: 'approve' | 'request_changes' | 'reject'` (`DECISION_OPTION_EFFECTS`). Se un'opzione lo dichiara tutte lo dichiarano e almeno una è `approve`; una `confirmation_set` non li dichiara; con effetto diverso da `approve` la `label` ha almeno 3 caratteri. `decisionOutcomeFromEmailReply` registra `rejected` (motivo = `label`) per `request_changes` e `reject`: «chiedo modifiche» non diventa mai `approved`. Le richieste salvate senza `effect` si decidono come prima; nessun valore nuovo di `outcome`.
- `DeliveryDecisionSubjectSchema` accetta `assetVersion?: { key, version }`; `decisionOutcomeMatchesSubject` lo confronta (assente da entrambe le parti = uguale). `deriveAssetVersionStates` assegna una decisione con `assetVersion` solo a quella versione.
- Consumatori: X9 cap-email che apre le richieste di consegna, memory che le registra; Forge profili del capo. Versione 1.162.0 come richiesto dalla scheda 6307; le modifiche delle schede successive già presenti nel worktree restano conservate.

## v1.164.0 — la consegna di progetto usa la derivazione unica dello stato delle decisioni

- `organization/project-delivery` (6309) riusa `isLaterDecisionRequest` e `assetVersionDecisionState` di `organization/asset-version` per scegliere la richiesta e leggerne l'esito. La rifattura conserva comportamento, stati, impronte e registrazioni della consegna, compresa la lettura delle approvazioni sotto versioni precedenti del piano.
- Consumatore X9 cap-email, `agent-x9/services/cap-email/src/tools/project-delivery.ts`. Fruibilità con l'adozione del ponte in cap-email e memory nello stesso rilascio della fetta A del magazzino degli asset.

## v1.163.0 — il foglio di consegna è un campo firmato dell'incarico e il ponte controlla i file che cita; additivo

- `DevSessionAssignmentSchema` accetta `deliveryPackage?: 'required' | 'optional'` (`DEV_SESSION_DELIVERY_PACKAGE_MODES`), uguale per `code` e `design`. Assente = incarico scritto prima della 1.163.0. Le prove del codice restano facoltative.
- `organization/delivery-package` aggiunge `DELIVERY_PACKAGE_PROBLEM_CODES` (`manifest_missing`, `manifest_not_at_root`, `invalid_package`, `cited_file_missing`) e `deliveryPackageProblems(pkg, deliveredPaths)`, pura, che elenca tutti i problemi in ordine.
- Consumatori previsti: cap-dev, che scrive il campo solo dopo che l'esecutore del portatile ha la 1.163.0 (`strictObject`); l'esecutore, che lo legge e usa la funzione; ec-x9 X9.

## v1.160.0 — versioni degli asset di progetto e stato derivato dai fatti registrati; additivo

- `organization/asset-version` (6305) aggiunge gli schemi dei file, della provenienza, dei record di versione e delle revisioni del capo, con i relativi tipi. I documenti del Director e del Lab possono avere provenienza senza sessione.
- `ASSET_VERSION_STATES`, `ASSET_VERSION_TRANSITIONS`, `assetVersionTransitionAllowed(from, to)`, `isLaterDecisionRequest(a, b)`, `assetVersionDecisionState(request, outcome)`, `deriveAssetVersionStates({ versions, decisions, leadReviews })` e `latestApprovedAssetVersion(states, { buSlug, key })` sono esportati anche da `organization`. Una versione approvata diventa superata quando una versione successiva della stessa chiave viene approvata. I doppioni di versione producono `asset_version_duplicate`.
- Consumatori previsti sono X9 memory, cap-dev e agent-core. La fruibilità richiede le rotte 6306 e l'adozione nelle schede ec-x9 X1, X2, X4 e X11.

## v1.159.0 — la chiave stabile del pezzo da consegnare viene dal Mandato e viaggia nell'incarico di sessione; additivo

- `organization/asset` (6304): nuovi `AssetKeySchema` (slug di 1-40 caratteri, come gli id del piano) e `AssetVersionRefSchema` (`key` + `version` intera ≥ 1), con i tipi `AssetKey` e `AssetVersionRef`.
- `capability/dev/session-assignment` (6304): `DevSessionAssignmentSchema` riceve `deliverableKey` facoltativo; nuove `mandateDeliverableKeys(mandate)`, `devSessionDeliverableKeyProblem(assignment, mandate)` e `DEV_SESSION_DELIVERABLE_KEY_PROBLEMS`. Gli incarichi senza chiave restano validi e il loro testo canonico, quindi l'impronta, non cambia.
- Consumatori: X9 cap-dev ed esecutore del portatile (devono avere la 1.159.0 prima che cap-dev scriva il campo: con un ponte vecchio `parseDevSessionBlock` rifiuta una chiave sconosciuta).

## v1.157.0 — `paperclip_assign` accetta un `comment` facoltativo; additivo

- `capability/paperclip/tools` (6288): `PaperclipAssignInputSchema` riceve `comment` facoltativo (testo non vuoto, al massimo 4000 caratteri): Paperclip lo scrive come commento di chi chiama e sveglia l'assegnatario. Gli ingressi di oggi restano validi.
- Consumatore: X9 cap-paperclip. Fruibilità con ec-x9/6289 (adozione di 1.157.0), 6290 (cap-paperclip usa la nota), 6291 (incarico nuovo per l'email).

## v1.156.0 — la sveglia `research_done` porta tutte le ricerche del dossier con il loro stato; additivo

- `http/endpoints/internal-paperclip-seats` (6275): l'evento `research_done` accetta `dossier` facoltativo (1-20 voci `researchId` + `state`), con la ricerca dell'evento dentro la lista con lo stesso stato e nessun id ripetuto; nuovi `PaperclipSeatResearchDoneDossierEntrySchema` e tipo `PaperclipSeatResearchDoneDossierEntry`. Gli eventi senza `dossier` restano validi.
- Consumatori: X9 cap-ricerca e cap-paperclip. Fruibilità con ec-x9/6276 (adozione di 1.156.0) e 6277 (cap-ricerca riempie, cap-paperclip scrive nel commento).

## v1.155.0 — il salvataggio del piano d'azione rifiuta il puntatore sbagliato al referente; additivo

- `http/endpoints/internal-memory-action-plans` (6232): `ACTION_PLAN_ERROR_CODES` riceve `action_plan_referent_version_mismatch` (in coda); nuovo `ActionPlanReferentVersionMismatchDetailsSchema` (`buSlug`, `expectedVersion`, `writtenVersion`) e `ActionPlanErrorResponseSchema.details` facoltativo, ammesso solo con il codice nuovo. Le risposte di oggi restano valide.
- Consumatori: X9 memory e cap-email. Fruibilità con ec-x9/6233 (adozione di 1.155.0), 6234 (memory rifiuta al salvataggio), 6235 (il Director legge e corregge).

## v1.154.0 — la disposizione conserva la politica di esecuzione; additivo

- `capability/paperclip-protocollo` (6192): `PaperclipPoliticaConControlloSchema` conserva i campi della politica corrente accanto al `monitor` obbligatorio e stretto; allarga il corpo introdotto in 1.151.0.
- `capability/paperclip/turn-disposition` (6193): `paperclipBodyForDisposition` accetta `ctx.currentExecutionPolicy?: Record<string, unknown> | null`; per `check_later` conserva la politica e sostituisce il monitor. Ogni corpo restituito passa da `PaperclipDisposizioneCorpoSchema.parse`, che rifiuta anche un identificativo agente non valido nello sblocco. `TurnEndSchema.refused` accetta `message` facoltativo da 1 a 2000 caratteri; allargamento della 1.152.0.
- Consumatore: X9 cap-paperclip. Fruibilità con ec-x9/6191 (adozione di 1.154.0) ed ec-x9/6186 (passaggio della politica letta dall'incarico).

## v1.153.0 — ricontrollo Paperclip fino a sette giorni; allargamento compatibile

- `capability/paperclip/native-wait` (6183): `PaperclipCheckLaterSchema.afterSeconds` e `PaperclipCheckLaterInputSchema.afterSeconds` usano `PAPERCLIP_CHECK_LATER_MAX_SECONDS` (604800), come `retryAfterSeconds`. Il minimo resta 30 secondi; gli ingressi già validi restano validi. Paperclip non impone limiti di tempo al monitor.
- Fruibilità con l'adozione di 1.153.0 in X9, per `paperclip_review` con `checkLater` e `paperclip_check_later`.

## v1.152.0 — dall'esito di un turno alla disposizione su Paperclip decide una sola funzione del ponte; additivo

- `capability/paperclip/turn-disposition` (6182): file nuovo. `ADMISSION_REFUSAL_CLASS` classifica ogni codice di rifiuto in `definitive` o `not_now` (un codice senza classe non compila); `TurnEndSchema`, `TurnDispositionSchema`, `dispositionForTurnEnd` e `paperclipBodyForDisposition` (pure, l'ora entra da `ctx.now`). Solo `failed`, `uncertain` e `unavailable` fanno fallire la corsa; `budget_exhausted` e gli altri «non adesso» diventano un controllo a tempo, `rd_paused` chiude l'incarico come non eseguito, un rifiuto definitivo blocca per il proprietario.
- Produttore: X9 agent-core; consumatore: X9 cap-paperclip. Nulla cambia in esecuzione finché X9 non adotta 1.152.0.

## v1.151.0 — disposizione di fine turno Paperclip con sblocco e controllo a tempo; additivo

- `capability/paperclip-protocollo` (6181): nuovi `PaperclipDescrittoreSbloccoSchema`, `PaperclipControlloSchema`, `PaperclipDisposizioneCorpoSchema` e relativi tipi inferiti. Un incarico `blocked` richiede blocchi o un descrittore di sblocco; `in_progress` richiede un controllo pianificato UTC. I controlli sono ammessi solo per `in_progress` e `in_review`; blocchi e descrittore solo per `blocked`.
- `PaperclipAggiornaCorpoSchema` e gli altri schemi esistenti restano invariati. Consumatore previsto: X9 cap-paperclip (ec-x9); fruibilità con 6182 e l'adozione in cap-paperclip nello stesso rilascio delle schede X9 della cura.

## v1.140.0 — `research_start` con il budget del dossier finito dice quando riprovare; additivo

- `capability/ricerca/tools` (6172): `ResearchStartOutputSchema` conserva `retryAfter` facoltativo (data ISO con offset), ammesso solo con `state: 'budget_exhausted'` (inizio della prossima finestra del dossier); con altri stati è rifiutato. Le uscite senza il campo restano valide.
- Produttore: X9 cap-ricerca (ec-x9, 6179); consumatori: agent-core via ponte e Forge. Chi legge l'uscita adotta 1.140.0 PRIMA del rilascio di cap-ricerca che manda il campo: lo schema `.strict()` precedente lo rifiuta. Fruibilità con 6173 e 6179.

## v1.139.0 — tetto di spesa e pausa R&D sono rifiuti all'ammissione del turno; additivo

- `http/endpoints/internal-agent-turn` (6171): `ORGANIZATION_ADMISSION_REFUSAL_CODES` include `budget_exhausted` e `rd_paused`: il turno non parte. `InternalAgentTurnRunErrorResponseSchema` conserva `retryAfterSeconds` facoltativo, intero positivo fino a sette giorni; assente indica nessuna stima per il tetto o nessuna ripresa per R&D in pausa. I corpi esistenti, compreso `run_failed` con `code` e `outcome`, restano validi.
- Produttore: X9 agent-core (ec-x9, 6174); consumatore: X9 cap-paperclip (ec-x9, 6175). Fruibilità con 6173, 6174 e 6175; agent-core e cap-paperclip nello stesso rilascio.
- 1.138.0 riservata a bacheca-azienda, non pubblicata da questa linea.

## v1.137.0 — il rifiuto del tetto per ricerca indica il minimo accettato; additivo

- `http/endpoints/internal-capability-agent` (6161): `CapabilityAgentRouteErrorSchema` conserva `minimumUsd` facoltativo, positivo e finito, solo per `budget_below_minimum`: il minimo tetto per ricerca accettato dalla configurazione, in dollari, arrotondato per eccesso al centesimo. I corpi senza il campo restano validi; gli altri errori lo rifiutano.
- Produttore: X9 cap-ricerca (ec-x9); consumatore: Forge (forge-rel-059). Forge deve adottare 1.137.0 PRIMA del rilascio di cap-ricerca che invia il campo: lo schema `.strict()` precedente lo rifiuta. La visualizzazione del minimo richiede l'adozione nei servizi e nel pannello Forge.

## v1.136.0 — il tetto di spesa dell'azienda si legge e si cambia con un contratto; additivo

- `http/endpoints/internal-company-spend` (6160): `GET`/`PUT /internal/companies/:company/spend` (`internalCompanySpendReadContract`, `internalCompanySpendCapUpdateContract`). La lettura dà tetto, speso, speso per agente e per fonte, `revision` e le fonti che X9 non legge (`unreadSources`). Il cambio chiede la `revision` letta, il nuovo tetto in centesimi (≥ 1) e, se serve, `since` per far ripartire il contatore; errori in `InternalCompanySpendErrorSchema` (`stale_revision` porta `currentRevision`). Anche `CompanySpendSourceSchema`.
- Consumer: produttore X9 agent-core (ec-x9), consumatore Forge (forge-rel-059). Contratto della BU invariato.

## v1.135.0 — l'inventario degli agenti dice la casella AgentMail che ogni agente usa; additivo

- `http/endpoints/internal-agents-list` (6124): `ListAgentsAgentSchema` ha il campo facoltativo `emailInbox` (indirizzo email), la casella `AGENTMAIL_INBOX_ID` del contesto caricato dell'agente, Master compreso. Assente = nessuna o ignota, mai dedotta. Gli inventari senza il campo restano validi.
- Consumer: produttore X9 agent-core (ec-x9/6125-6126), consumatore Forge (forge-rel-059/6127-6128). Lo schema non è stretto: l'ordine dei rilasci è libero.

## v1.134.0 — il progetto della domanda viaggia con la sveglia email; additivo

- `http/endpoints/internal-paperclip-seats` (6118): il ramo email di `PaperclipSeatNativeWakeEventSchema` conserva `projectRef` facoltativo, riusando `DecisionRequestSchema.shape.projectId` (1–64 caratteri). Gli eventi senza il campo restano validi; gli altri rami restano stretti.
- Consumer: X9 ec-x9/6119–6121. Il produttore cap-email e il consumatore cap-paperclip vanno rilasciati insieme: lo schema stretto di cap-paperclip su 1.133.0 rifiuterebbe il campo nuovo.

## v1.133.0 — il tetto di ricerche per dossier è una impostazione della Ricerca; additivo

- `capability/ricerca` (6112): `ResearchParamsSchema` ha il campo facoltativo `maxPerDossier` (intero 1–100), accanto a `maxToolCalls`. Assente vale il default del servizio. Le configurazioni salvate senza il campo restano valide.
- Consumer: X9 cap-ricerca (ec-x9/6113-6114), Forge (forge-rel-059/6115).

## v1.132.0 — la consegna di progetto non conta pezzi superati e non si manda due volte; additivo

- `organization/project-delivery` (6100): stato `needs_reapproval` con `approvedUnderVersion`, input `planVersions` e `projectDeliveryUnitDigest` per riconoscere i pezzi approvati sotto una versione superata del piano.
- Registrazioni della consegna (6101): `PROJECT_DELIVERY_ASSET_TYPE`, `ProjectDeliveryRecordSchema`, `projectDeliveryRecordName`, `projectDeliveryRecordAssetId`, `ProjectDeliveryToolOutputSchema` e codice `project_delivery_duplicate_unit`; nomi e identificativi deterministici per ritrovare le registrazioni degli invii.
- `capability/email-tools` (6101): `EMAIL_SEND_TOOL`, nome condiviso dello strumento di invio email, con esportazione esplicita e mappa degli import stretti.
- `http/endpoints/internal-memory-assets` (6102): `internalMemoryAssetReadContract`, POST con contesto firmato, progetto e id dell'asset. Restituisce il riferimento senza `links`, oppure `null` se assente dal progetto dell'organizzazione verificata. La lettura per id supera il limite di 200 voci della lista senza cambiarla.
- Consumer: X9 cap-email e memory, Forge profilo del Director. Distribuzione con le cure 6100 e 6101; adozione X9 6103–6106 e Forge 6107. Le forme salvate esistenti restano valide.

## v1.131.0 — la consegna di progetto; additivo

- `@x9-forge/contracts/organization`: nuovo `project-delivery`. `PROJECT_DELIVERY_TOOL` (`email_deliver_project`), `ProjectDeliveryInputSchema`, `ProjectDeliveryReconciliationSchema` (esito `complete` | `partial` | `empty`, un pezzo per reparto del piano con stato `approved` | `pending` | `rejected` | `missing`, `missing[].waitsOn` con chi aspetta chi, impronta, invio `final` | `partial`) e `projectDeliveryDigest`.
- `reconcileProjectDelivery({ plan, planApprovedAt, decisions, assets })`: funzione pura che riconcilia le consegne approvate dal referente con il piano; un pezzo vale solo se l'asset salvato ha la stessa impronta. `planApprovedAt` è la prima approvazione dello stesso `planId`, non quella della versione corrente.
- Consumer: X9 cap-email (strumento) e cap-paperclip, Forge profilo del Director. Nessuno schema esistente cambia.

## v1.130.0 — la richiesta fra agenti ha una forma condivisa; additivo

- `@x9-forge/contracts/organization`: `AgentRequestSchema`, `AgentRequestIdSchema` e `AGENT_REQUEST_TARGET_KINDS` descrivono chi chiede, a chi, cosa serve, perché, il Mandato di origine e, quando presente, il piano con la sua versione.
- `@x9-forge/contracts/http/endpoints`: nuovo evento di sveglia `agent_request` in `PaperclipSeatNativeWakeEventSchema`, con la richiesta condivisa nel campo `request`. Consumer: X9 cap-paperclip (5978, 5979).
- I corpi di sveglia già in coda restano validi.

## v1.129.0 — porting del 055 (già 1.92.0, mai pubblicata): alberatura del progetto nel piano d'azione e Mandato che eredita gli obiettivi; additivo per i dati salvati

- `@x9-forge/contracts/organization`: `ACTION_PLAN_DELIVERY_SHAPES` (`product` | `study`) e i campi facoltativi `deliveryShape` e `workBreakdown` (l'alberatura: `ActionPlanWorkItemSchema` con `id`, `parentId`, `title`, `expectedGoal`, `deliveryCriteria`, `milestone`, `owners[{ buSlug, does }]`, max 60 voci) in `ActionPlanSchema` e `ActionPlanDraftSchema`; `ActionPlanObjectiveSchema`, `ActionPlanProjectObjectiveSchema`, `ActionPlanBuObjectiveSchema` estratti ed esportati. Consumer: X9 memory (salva), cap-email (email del piano), cap-paperclip (Mandato), Forge (profilo del Director).
- `ActionPlanSubmissionSchema` (solo i piani nuovi del Director): `deliveryShape` obbligatorio; `product` vuole l'alberatura (parent esistenti, niente cicli, foglie con owner di BU esistenti, tappe esistenti, ogni BU `now` owner di almeno una voce) e non ammette `sections` per BU; `study` non ammette l'alberatura e vuole le `sections` delle BU `now` come in 1.91.0; ogni BU ha la sua voce in `objectiveTree.businessUnits`. Consumer: X9 cap-email.
- `ReconciledMandateSchema.planSection`: `project` (`objective` e `objectiveTree.project`), `unitObjective`, `deliveryShape`, `workBreakdown`, tutti facoltativi. Consumer: X9 cap-paperclip.

I piani salvati (v1-v3), le bozze di oggi e i Mandati salvati restano validi; il digest di un piano senza i campi nuovi non cambia. Si stringe solo la sottomissione di un piano nuovo.

## v1.127.0 — il rifiuto per legame ambiguo ha il suo nome

- `ORGANIZATION_ADMISSION_REFUSAL_CODES` include `organization_binding_ambiguous`: l'agente ha più di un legame attivo di partecipante per la corsa. Prima agent-core lo rifiutava come `organization_binding_missing`. Adozione con 5906 (agent-core); cap-paperclip legge l'elenco dal ponte. Versione da riservare dalla coordinatrice.

## v1.126.0 — il piano cita le pagine del dossier

- Nuovi `ActionPlanDossierPageSchema` e tipo `ActionPlanDossierPage` in `organization/action-plan`: slug e versione riusano il contratto delle pagine wiki. `ActionPlanSchema.dossier` contiene fino a 50 pagine con slug unici, senza cambiare la lettura dei piani salvati e delle bozze prive del campo.
- `ActionPlanSubmissionSchema` richiede un dossier non vuoto per ogni nuova sottomissione; il legame con la decisione resta `planId`. Il piano salvato `plan_2880531b` senza dossier resta leggibile e invariato.
- Adozione e fruibilità con 5945 e 5954–5956: lettura delle pagine nel piano, nell'email e nel Mandato. Versione da riservare dalla coordinatrice.

## v1.125.0 — origine e citazioni delle affermazioni wiki

- `WikiOriginSchema` include `model`, sapere del modello senza fonte salvata. `human` indica un documento o una nota di una persona.
- `WikiClaimSchema` accetta fonti vuote solo per `model`, che richiede fonti vuote e non può avere stato `confermata`. `quotes` facoltativo contiene fino a 50 estratti di 1–500 caratteri, ciascuno riferito a una delle `sourceIds` dell'affermazione. Le forme salvate con origine `web` e almeno una fonte restano valide.
- Adozione e fruibilità con 5945 e 5948, incluso il controllo degli estratti nel Lab. Versione da riservare dalla coordinatrice.

## v1.124.0 — documenti wiki senza estratti, versioni e ritiro

- `LabIngestDocumentSchema`: `excerpts` facoltativo (limiti invariati quando presente); senza estratti il Lab legge e converte l'asset dalla Memoria Aziendale. `supersedes` identifica l'asset precedente da ritirare.
- Nuovo `LAB_TOOLS.withdraw` (`lab_withdraw`), con `LabWithdrawInputSchema`, `LabWithdrawOutputSchema` e tipi nel sottopercorso `capability/lab/tools`: motivo obbligatorio, conteggi del ritiro e data con fuso orario. Adozione e fruibilità nelle schede 5945, 5947 e 5949; versione da riservare dalla coordinatrice.

## v1.123.0 — la mappa di ogni nome dei barili verso il suo sotto-percorso stretto

- Nuovo `dist/narrow-imports.json` (formato `x9-narrow-imports-v1`), scritto da `scripts/generate-narrow-imports.mjs` nella build dopo zshy: per ogni chiave esatta di `exports`, ogni nome a runtime con il sotto-percorso stretto del modulo che lo dichiara (un nome rinominato in un re-export vale per il modulo che lo rinomina; la chiave esatta vince sul percorso stretto). Il generatore fallisce con «Cannot place» su un nome dichiarato fuori da `src` o senza sotto-percorso.
- I barili non cambiano: la mappa è solo un'aggiunta. La leggerà lo strumento di X9 (5898).

## v1.122.0 — ogni modulo dei contratti ha il suo sotto-percorso stretto

- Dieci chiavi `./<dominio>/*` (`agent`, `auth`, `capability`, `http`, `memory`, `messaging`, `model-router`, `organization`, `rag`, `vault`): `@x9-forge/contracts/http/endpoints/internal-paperclip-seats` o `@x9-forge/contracts/capability/tool-call` caricano solo il modulo che dichiara lo schema (ESM, CJS e tipi), senza il barile del dominio.
- Le 24 chiavi di prima risolvono allo stesso file e danno lo stesso oggetto; nessun sorgente cambia. Le chiavi esatte vincono sulle `*`.
- `pnpm build` riscrive dopo zshy i bersagli delle chiavi `*` con l'estensione (`*.js`, `*.cjs`, `*.d.cts`), perché zshy li lascia senza e l'import senza estensione non risolverebbe.
- Tetti di heap delle dieci chiavi in `tests/memory/import-heap-budgets.json`. Adozione X9 nelle schede 5897–5936.

## v1.121.0 — la sveglia dei posti conosce le aree approvate non nate

- Nuova voce `approved_units_failed` di `PaperclipSeatNativeWakeEventSchema`: richiesta, incarico del Director, da 1 a 20 aree con motivo, `attempt` non oltre `maxAttempts` (l'ultima sveglia è l'avviso). Richiede `organizationId` e `identity` come le altre voci diverse da `research_done`.
- Le quattro voci esistenti non cambiano. Adozione X9 nelle schede 5885–5887.

## v1.120.0 — conferme dei referenti in un'unica richiesta

- Nuovo soggetto `confirmation_set`: da 1 a 50 voci della stessa azienda, senza doppioni, con digest SHA-256 indipendente dall'ordine e identificativo `mapset-…` verificati.
- `companyMapConfirmationSetSubject` costruisce l'insieme dalle versioni correnti della mappa; `confirmationSetDigest` ne calcola l'impronta canonica.
- Risposte email e approvazioni possono includere fino a 20 `referentChanges`, con `replaces` facoltativo, solo per un insieme confermato con `confermo`. Le altre opzioni dell'insieme registrano un rifiuto con l'etichetta scelta e il soggetto completo.
- Le richieste senza soggetto, le conferme singole, i piani e le consegne conservano le forme esistenti. Adozione X9 nelle schede 5865–5869; nessun cambiamento a Forge.

## v1.112.0 — una sola via del ritiro e stima del costo della ricostruzione

- Tolti (mai rilasciati): `internalModelsRetiredObservedContract`, `retiredProviderErrorFits`, `RETIRED_PROVIDER_ERROR_CODES`, `RetiredProviderErrorSchema`, `RetirementSourceSchema`.
- L'osservazione ha solo `source: 'provider-inventory'`, senza `providerError`.
- Nuova `embeddingRebuildCost`: stima del costo della ricostruzione degli embedding, scritta una volta, sempre per eccesso al centesimo.
- Consumatori: X9 (mp-x9 5562); Forge resta sulla 1.111.0 finché non adotta.

## v1.111.0 — aggancio salvato col preset

- `AgentPresetAttachmentRecordSchema`: identità completa, ambito e `source` (`nascita`/`riallineamento`), ciò che Forge salva per un agente senza configurazione Modelli.
- `presetAttachmentAuthorityOf`: identità e ambito solo se il record coincide con id, slug e proprietario della riga dell'agente.
- `presetAttachmentRecordFromBirth`: costruisce il record salvato alla nascita dall'aggancio e dal proprietario.
- Consumatori: Forge vault e factory (mp-forge 5549, 5552-5554).
- Nessuno schema esistente cambia valori.
- Fonte dell'identità: Stefano 07/11 «A».

## v1.110.0 — fonte del preset generale

- `PLATFORM_PRESET_SOURCE_IDENTITY` (`runtimeAgentId` `x9`, `managementAgentId` `x9-staging`): l'identità salvata di X9, Stefano 07/11 «prendi X9».
- `isPlatformPresetSourceIdentity`: vero solo se entrambi gli id coincidono.
- Consumatori: Forge vault, rapporto a secco e semina del preset generale (mp-forge 5533, 5535).
- Nessuno schema cambia valori.

## v1.109.0 — unione della linea modelli-preset (1.103.0-1.106.3) e della linea ec-ponte (1.95.0-1.108.0)

- Unione con merge commit di `night/modelli-preset-20261106` (main 1.102.0 + 1.103.0-1.106.3: preset, scelta effettiva, push con conferma, chiavi del preset, revoca come soglia, ritiri, nascita agganciata al preset) e di `night/ec-ponte-unione-20261104` (1.95.0-1.108.0: asset della memoria senza byte per le sessioni, link e ZIP delle consegne di cap-dev, parti dell'organizzazione, sveglia dei posti, strumenti video).
- Le due linee non toccano gli stessi file sorgente: nessun export, valore di enum o schema è cambiato rispetto alla linea di origine. `dist/` ricostruita dalla build.
- Le due linee hanno numerato in parallelo alcune versioni (1.97.0, 1.99.0 e 1.106.0 esistono in entrambe con contenuti diversi): le due storie restano qui sotto, ognuna nella sua sezione. Da questa versione la numerazione è unica.

### Storia della linea modelli-preset (main 1.95.0-1.102.0 e 1.103.0-1.106.3)

#### v1.106.3 — origine del posto effettivo e aggancio al Master esportati

- `EffectiveSlotOriginSchema` (`EFFECTIVE_SLOT_ORIGINS`), usato da `EffectiveModelSlotSchema.origin`.
- `ModelBindingOriginSchema` (`MODEL_BINDING_ORIGINS`), usato dal `binding` di `AgentModelsMasterImpactSchema`.
- Consumatori: Forge vault e web (mp-forge 5461, 5464).
- Nessuno schema cambia valori.
- Nota sulle versioni 1.104.0 e 1.105.1: i loro `dist/` contengono già parte delle voci delle versioni successive; nessun consumatore si fermi a quelle versioni.

#### v1.106.2 — soglia di revoca nel riferimento della chiave: `revokedThrough` facoltativo e `credentialVersionRevoked`

- `CredentialVersionThresholdSchema`.
- `revokedThrough` facoltativo in `CredentialVersionRefSchema`, quindi nel `credential` dello stato `configured`.
- `withinRevocationThreshold` (usata anche da `resolvedEntryRef`), `credentialVersionRevoked`.
- Consumatori: agent-core e capability-sdk (mp-x9 5451-5453), cap-voice-live (mp-x9 5367).
- Nessuno schema si stringe: un riferimento senza soglia è quello di oggi.

#### v1.106.1 — ritiro osservato: `source` facoltativo (`provider-error` | `provider-inventory`) e codici d'errore per fornitore

- `RetirementSourceSchema`, `RETIREMENT_SOURCES`, `retirementSource`.
- `RETIRED_PROVIDER_ERROR_CODES` (openai, anthropic, google, elevenlabs), `RetiredProviderErrorSchema`, `retiredProviderErrorFits`.
- `providerError` richiesto solo con la fonte `provider-error`; assente con `provider-inventory`.
- Consumatori: agent-core (mp-x9 5445) e vault (mp-forge 5298-5299).
- Nessuno schema si stringe: un corpo senza `source` è una chiamata, come oggi.

#### v1.106.0 — Modelli col preset: nascita agganciata al preset dell'azienda e modelli ritirati

- Nascita (F8): `ModelPresetKindSchema`, `ModelPresetRefSchema`, `AgentPresetAttachmentSchema`, `selectBirthPreset`; `modelPreset` facoltativo in `BusinessUnitLeadBirthResultSchema`.
- Successioni: `ModelSuccessionRowSchema`, `ModelSuccessionTableSchema`, `MODEL_SUCCESSION_TABLE` (vuota: le righe le approva Stefano), `resolveSuccessor`.
- Posto effettivo: `EffectiveModelSlotStatusSchema`, `EffectiveSlotRetirementSchema`, `upgradedAt`/`upgradedWhilePinned`/`retirement` facoltativi.
- Ritiro osservato e avviso: `internalModelsRetiredObservedContract`, `vaultModelsRetiredObservedContract`, `ModelRetirementNoticeSchema`, `retirementNoticeKey`.
- Stato `retired_no_successor` e `effectiveSlotStateFromSlot`.
- Ricostruzioni: `ModelRebuildTargetSchema`, `ModelRebuildStateSchema`, `rebuildDecision`, `isRebuildJobCurrent`.
- Consumatori: factory e vault (mp-forge), agent-core, memory e cap-rag (mp-x9).
- Nessuno schema che legge dati salvati si stringe: schemi nuovi, campi facoltativi e una forma in più nell'unione degli stati.

#### v1.105.1 — chiavi risolte: `source`, `counter`, `revoked` facoltativi in `VaultResolvedEntrySchema` e `resolvedEntryRef`

- Versione e `dist/` rigenerati: la voce delle chiavi risolte porta sorgente, contatore e revoca.
- Solo campi facoltativi: nessuno schema che legge dati salvati si stringe.
- Adozione nei consumatori: mp-x9 5380.

#### v1.105.0 — chiavi nel preset: `VaultCascadeEntryPlainSchema` con `presetId`; `CredentialSourceIdSchema`/`CredentialVersionRefSchema`/`compareCredentialVersions`; `credential` facoltativo nello stato `configured`; contratto delle chiavi risolte e `PRIMARY_FORGE_PROVIDER_KEYS`

- Sorgente della chiave e versione con revoca esportate da `@x9-forge/contracts/vault`.
- `internalVaultResolvedContract`, `VaultResolvedEntrySchema` e `VaultResolvedResponseSchema` per le chiavi risolte, incluso il livello `preset`.
- Nessuno schema che legge dati salvati si stringe: schemi nuovi e campo `credential` facoltativo e nullable.
- Adozione nei consumatori: mp-forge 5341 e mp-x9 5374.

#### v1.104.0 — Modelli col preset: push della scelta effettiva con conferma, lettura di un posto, invalidazione e finestra di ritorno

- `ModelsPushAckSchema`, `internalModelsPushContract` (`POST /internal/models/effective`, segreto interno).
- `internalModelsInvalidateContract`, `modelsInvalidatePath`.
- `ModelsReturnWindowRequestSchema`, `internalModelsReturnWindowContract`, `modelsReturnWindowPath`.
- `internalAgentModelSlotContract` (`POST /internal/agents/:agentId/models/slots/:slotId`), `agentModelSlotPath`, `slotRequestMatchesPath`.
- Consumer: agent-core (mp-x9 5253 e seguenti) e vault (mp-forge 5262 e seguenti).
- Solo contratti nuovi; nessuno schema esistente cambia.

#### v1.103.1 — `VaultTier` torna a tre livelli come nella 1.102.0; il livello `preset` della cascata è in `VaultCascadeTierSchema`/`VAULT_CASCADE_TIERS`

#### v1.103.0 — Modelli col preset: scelta del preset, scelta effettiva, livello `preset` della cascata

- `ModelChoiceSchema`, `toModelChoice`, `toCapabilityModelSettings` (`model-router/model-choice.ts`).
- `consumerAccepts`, `linkedChoiceConflicts`.
- `ModelsGenerationSchema`, `compareModelsGeneration` (il `presetId` entra nell'ordinamento), `modelsEtag`, `parseModelsEtag`.
- `EffectiveModelsResponseSchema` e `internalModelsEffectiveContract` (`GET /internal/models/effective/:vaultAgentId`, token interno).
- `EffectiveSlotStateSchema`, `slotFallback`.
- `VAULT_TIERS` a quattro livelli con `preset` e `VaultGenericTierSchema` per le scritture generiche (valori di oggi).
- Consumer: forge-v2 (vault, mp-forge 5220 e seguenti) e agent-core (mp-x9 5240 e seguenti).

Si allarga `VaultTierSchema` (`preset`); `CredentialOwnTierSchema` e il livello dei file di workspace mantengono i valori di oggi; nessun altro schema si stringe.

#### v1.102.0 — Officina video: elenco dell'archivio delle riprese, additivo

- `GET /api/footage` (`officinaVideoFootageListContract`): identità e `person` in query, `VideoFootageListSchema` con id, posto, abito, inquadratura, gruppo, durata, scene, sha256 e nome originale di ogni ripresa.
- Catalogo Python: transport `videoEngineFootageList` e i due contratti `videoEngineFootageListQuery` e `videoEngineFootageList`.
- Consumer: motore (ov-motore 3423) e cap-video (ov-x9 3415, 3418, 3424-3426).

Nessuno schema zod si stringe: una rotta e schemi nuovi.

#### v1.101.0 — Officina video: riprese da una cartella di Google Drive, additivo

- `video_footage_sync`: `VideoFootageSyncToolInputSchema` (`person` e `folder` facoltativo, link o id); `VideoFootageSyncResponseSchema` con esito `sincronizzata` (stato di ogni file), `oltre_il_tetto`, `serve_google` (con `drive_read`), `cartella_illeggibile`.
- `VIDEO_FOOTAGE_MAX_PER_PERSON = 20`.
- Consumer: cap-video (ov-x9 3414-3420) e registro di agent-core (voce `video`).

Catalogo Python invariato. Nessuno schema zod si stringe: uno strumento e una costante nuovi.

#### v1.100.0 — Officina video: aggiungere una ripresa all'archivio del motore, additivo

- `POST /api/footage` (`officinaVideoFootageAddContract`): corpo binario mp4/mov/m4v fino a 256 MiB, metadati e identità in query, 202 `VideoFootageJobAcceptedSchema`, 422 sincrono `VideoEngineFootageRejectedSchema`.
- `GET /api/footage/jobs/:jobId` (`officinaVideoFootageJobGetContract`, `VideoFootageJobSchema`): `queued`, `running`, `completed` con id, scene e durata, `rejected` con `code` fra `doppione`, `illeggibile`, `troppo_corta`, `risoluzione_bassa`, `senza_volto`, `nessuna_scena`, `failed`, `interrupted`.
- Catalogo Python: i due transports (`videoEngineFootageAdd`, `videoEngineFootageJobGet`) e i cinque contratti `videoEngineFootage*`.
- Consumer: motore (ov-motore 3406) e cap-video (connettore Drive, scheda futura).

Nessuno schema zod si stringe: due rotte e schemi nuovi.

#### v1.99.0 — Officina video: elenco dei preset per il modello, additivo

- `video_presets_list`: `VideoPresetsListToolInputSchema`, `VideoPresetSummarySchema`, `VideoPresetsListResponseSchema`; riprese dell'archivio tipizzate con `VideoPresetFootageShotsSchema`.
- `presetId` dello strumento `video_brief_create` con descrizione che rimanda a `video_presets_list`; il brief interno e il pattern dell'id restano invariati.
- Consumer: cap-video (manifest e strumento, corsia ov-x9 3401) e registro di agent-core (voce `video`).

Nessuno schema zod si stringe: un campo descritto e schemi nuovi.

#### v1.97.0 — Officina video: scelte per richiesta, sottotitoli, manifesto e revisione del copione, additivo

- Brief e strumento: `voice`, `aspectRatio`, `durationSeconds` e `resolution` facoltativi, raccolti in `VideoRequestChoicesSchema`; story con `voice` facoltativo; `VideoStoryResolutionSchema` è `VideoResolutionSchema`.
- Motore: `subtitles_url` tipizzato su progetto e story con `VideoEngineSubtitlesPathSchema` (percorso `.srt`, `null` o assente). La prova sui progetti salvati deve essere fatta prima del pin; questa consegna non ne attesta l'esecuzione.
- `VideoProjectManifestSchema`: manifesto pubblico del progetto, senza identità né email.
- `video_script_revise`: `VideoScriptReviseToolInputSchema` e `VideoScriptReviseResponseSchema`; vista del progetto con `choices` e `scriptRevision` facoltativi.
- Consumer: cap-video (agent-x9, corsia ov-x9 3348-3359), motore Officina (adozione del modulo generato: `voice` e SRT della story), registro di agent-core (voce `video`). Adozione e aggiornamento dei pin sono affidati alle rispettive corsie.

Nota di compatibilità da confermare con la prova prima del pin: «Nessuno schema zod si stringe, salvo `subtitles_url` (da libero a percorso `.srt`, provato sui dati salvati).»

#### v1.96.0 — Officina video: spesa per capacità `video`, additivo

- `SpendingCapabilitySchema` ammette `video` (con il significato di giorno, `spentUsd`, `reservedUsd`, `capUsd` scritto in `spend.ts`).
- `videoAgentSpendContract` in `@x9-forge/contracts/http`, stessa forma e rotta di `ricercaAgentSpendContract`.
- Consumer: cap-video (rotta `GET /internal/capability/agents/:agentId/spend`) e Forge factory (`capability-agent-contracts.ts`, riga `video` nella pagina Spesa).

Nessuno schema zod si stringe: l'enum si allarga.

### Storia della linea ec-ponte (1.95.0-1.108.0)

#### v1.108.0 — la sveglia dei posti conosce il lavoro fermo

- `@x9-forge/contracts/http`: `PaperclipSeatNativeWakeEventSchema` aggiunge l'evento rigido `work_stalled` con incarico, reparto, stato Paperclip, istante di stallo (anche con offset) e motivo (`no_activity`, `waiting_too_long`, `queue_not_continued`). La richiesta richiede `organizationId` e `identity`, con identità coerente con l'agente, come `dev_delivered`.
- Le forme `email`, `research_done` e `dev_delivered` restano valide. Consumer: cap-paperclip (5118); nessun evento nuovo viene inviato finché l'allarme è spento. Build ESM e CommonJS aggiornata.

#### v1.107.0 — la data delle tappe del piano di reparto è facoltativa

- `@x9-forge/contracts/organization`: `VerticalPlanSchema.milestones[].dueDate` diventa facoltativa (`z.iso.date().optional()`, descrizione neutra «giorno della tappa, se esiste»); se presente, resta una data ISO valida. Anche l'evento `sent` dell'osservazione accetta piani senza date per eredità dello schema.
- I piani con date conservano testo canonico e impronta SHA-256; nessun dato salvato cambia. Consumer: X9 (5111) e cap-email (5112), che deve gestire le tappe senza data nell'email.

#### v1.106.0 — la data delle tappe è facoltativa

- `@x9-forge/contracts/organization`: `milestones[].dueDate` del piano d'azione diventa facoltativa (`z.iso.date().optional()`, descrizione neutra «giorno della tappa, se esiste»). Un campo obbligatorio diventa facoltativo: nessun dato salvato cambia, e un piano già salvato conserva testo canonico e impronta sha256 (prova sulla fixture v3 di produzione). `verticalPlanDueBy` e `CompleteActionPlanSchema` restano come sono.
- Consumer: cap-email, memory.

#### v1.99.0 — un unico ZIP fra i link di consegna

- `@x9-forge/contracts/http`: la richiesta dei link di consegna di cap-dev prende `bundle` facoltativo (`fileName` minuscolo `.zip`, `paths` distinti, fino a 12); la risposta prende `bundle` facoltativo, un link `application/zip` il cui `path` è `fileName`. Il servizio compone lo ZIP dai file letti allo stesso commit, con gli stessi controlli dei `paths`.
- Solo campi facoltativi: nessuna forma si stringe. Consumer: cap-dev (compone lo ZIP) e cap-email (lo chiede).

#### v1.98.0 — il rifiuto di un percorso del pacchetto dice le estensioni ammesse

- Cambia solo il testo del messaggio di rifiuto dei percorsi del pacchetto, che elenca le estensioni ammesse per il campo; nessuna forma cambia.

#### v1.97.0 — la scheda di un file di sessione arriva in Memoria senza byte

- `@x9-forge/contracts/http`: `InternalMemoryAssetIngestRequestSchema` vieta `contentBase64` per l'origine `session` (`session_has_no_content`) e non lo richiede più; `sha256` e `sizeBytes` dichiarati restano obbligatori. Le altre origini restano invariate.
- Consumer: X9 memory registra la scheda coi valori dichiarati; cap-dev non legge e non manda i byte. Adozione in X9 (4961), memory (4962) e cap-dev (4963) da rilasciare insieme.
- Si stringe solo il corpo in ingresso; nessun dato salvato cambia.

#### v1.95.0 — unione della linea 1.87-1.91.1 (azienda agentica e regia) e dei contratti dell'email di consegna con main 1.94.0; additivo

- Entra in main la linea 1.87.0-1.91.1: chiavi Bitbucket e Figma, contenuto dalla Memoria per email e archivio, capi BU per progetto, sezioni delle BU nel piano d'azione, regia cap-video → cap-dev.
- `@x9-forge/contracts/organization`: `DeliveryPackageSchema`, `deliveryEmail` nella scheda del tipo di BU, `DECISION_REQUEST_HEADER`.
- `@x9-forge/contracts/http`: link di consegna di cap-dev (`DEV_DELIVERY_LINK_TTL_MS`, 30 giorni).
- Nessuno schema esistente si stringe.

## v1.94.0 — Officina video: ogni chiamata del motore nel contratto e nel catalogo Python, additivo

- `@x9-forge/contracts/capability/video`: richieste delle rotte `VideoEngineRoutePlanRequestSchema`, `VideoEngineRouteApproveRequestSchema` e `VideoEngineRouteRunRequestSchema`; in `@x9-forge/contracts/http`, plan e approve rispondono con `VideoEngineProjectSchema` (200), run con lo stesso schema (202). Le richieste della facciata restano disponibili.
- `VideoEngineErrorSchema` è esposto come `errorSchema` su ogni contratto HTTP del motore; `VideoEngineHealthSchema` descrive la risposta della rotta health.
- Catalogo portabile Python: nuove voci `videoEngineProject`, `videoEnginePlanRequest`, `videoEngineApproveRequest`, `videoEngineRunRequest`, `videoEngineError` e `videoEngineHealth`; nuovi trasporti `videoEngineProjectGet`, `videoEnginePlan`, `videoEngineApprove`, `videoEngineRun` e `videoEngineMedia`. Il campo facoltativo `errorContract` collega ogni trasporto del motore a `videoEngineError`; health espone anche `responseContract`.
- Parità zod/Python: `tests/capability/video/engine-parity.test.ts` confronta verdetti e valori sullo stesso corpus per ogni voce `videoEngine` (10/10 voci), con controllo della copertura del catalogo.
- `@x9-forge/contracts/capability/dev`: `DEV_SESSION_EXECUTOR_LABEL_PREFIX` (`esecutore:`) e `DEV_SESSION_SERVER_EXECUTOR_LABEL` (`esecutore:server`) identificano la regia assegnata all'esecutore del server. Consumer: cap-dev ed esecutore del portatile, che deve ignorare gli incarichi con l'etichetta del server.
- Corretto il commento di `fitsBudget`: il preventivo deve rientrare sia nel budget del progetto sia nel limite del server; se `serverAvailableUsd` è `null`, `fitsBudget` è falso e l'avvio della story viene rifiutato con HTTP 503 perché il limite del server non è impostato.
- Consumer: motore Officina (validazione generata Python) e cap-video (test di contratto). Adozione e aggiornamento dei pin sono affidati alle rispettive corsie.

Nessuno schema zod si stringe: gli schemi della facciata restano, quelli della rotta sono nuovi.

## v1.93.0 — Officina video: stato della story nel progetto del motore, additivo

- `@x9-forge/contracts/capability/video`: `VideoEngineStoryStatusSchema`, `VideoEngineStoryStateSchema` e il campo facoltativo `story` di `VideoEngineProjectSchema` (stato della story del motore, letto da cap-video). Consumer: agent-x9 `services/cap-video` (fine della story).

Nessuno schema zod si stringe. Versione: 1.90.0 (`opus/ponte-053`) e 1.91.x (`night/p6c-ponte-20261030`, `night/ov-ponte-unito-20261104`) sono in volo e non ancora in main, quindi questa è la minore libera successiva.

## v1.92.0 — Officina video: la story del contratto è la story del motore, e il preventivo prima dell'email, additivo

- Catalogo dei contratti portabili (canale Python del motore): `trim()` di zod non spariva più in silenzio dallo schema JSON. Ora viaggia come parola chiave `x-trim: true` (il runtime Python generato toglie gli spazi come `String.prototype.trim` e poi controlla lunghezze e forma), solo quando il trim è il primo controllo del testo; ogni altra sovrascrittura (trim tardivo, `toLowerCase`, …) conta come raffinazione non portabile e il catalogo la blocca invece di pubblicarla. Effetto su `videoEngineStoryRequest`: `scenes[].text`, `outro.title`, `outro.line` («   » rifiutato, testo di 1200 caratteri con spazi intorno accettato, come zod). Le altre voci cambiano solo per `x-trim` sul campo `capability`.
- Runtime Python generato: i `pattern` seguono la semantica JS, `$` è la fine del testo (prima `calm\n` passava in Python e non in zod).
- `@x9-forge/contracts/capability/video`: `VideoEngineStoryEstimateSchema` (`estimateUsd`, `voiceUsd`, `lipSyncUsd`, `estimatedSeconds`, `characters`, `availableUsd`, `serverAvailableUsd`, `fitsBudget`, `source`); in `@x9-forge/contracts/http` `officinaVideoStoryEstimateContract` (POST `/api/projects/:engineProjectId/story/estimate`, stesso corpo della story, risposta 200, nessun effetto, segreto interno); voce portabile `videoEngineStoryEstimate` e trasporto `videoEngineStoryEstimate` (`requestContract` + `responseContract`, campo facoltativo nuovo dei trasporti). Consumer: agent-x9 `services/cap-video` (preventivo prima dell'email 1), motore Officina.
- Test: `tests/capability/video/story-parity.test.ts` dà a zod e al Python generato lo stesso corpus di story (forme valide e rifiutate) e fallisce a ogni verdetto o valore diverso, e se il catalogo in `dist/python` non è quello che zod produce oggi.

Nessuno schema zod si stringe. Versione: 1.90.0 (`opus/ponte-053`) e 1.91.x (`night/p6c-ponte-20261030`, `night/ov-ponte-unito-20261104`) sono in volo e non ancora in main, quindi questa è la minore libera successiva.

## v1.91.1 — unione del ponte 1.91.0 con i contratti della regia dell'Officina video; additivo

- Unisce il ramo del ponte 1.91.0 (sezioni delle BU nel piano d'azione, capi BU per progetto, `FIGMA_TOKEN`, contenuto di email e archivio dalla Memoria) con la v1.88.0 e la v1.89.0 dell'Officina (strumenti con busta, operazione story del motore, regia cap-video → cap-dev: `VideoRegiaRequestSchema`, `internalDevRegiaOpenContract`, `internalDevRegiaResultContract`). Le due righe si erano numerate da sole (1.88.0 e 1.89.0 compaiono due volte, sotto marcate «(Officina)»); 1.91.1 è la prima versione che le contiene entrambe e non collide con 1.91.0 né con la 1.92.0 in arrivo.

Nessuno schema esistente si stringe; i corpi di oggi restano validi.

## v1.91.0 — sezioni delle BU nel piano d'azione; additivo

- `@x9-forge/contracts/organization`: `ActionPlanBuSectionSchema` e il campo facoltativo `businessUnits[].sections` (`id`, `title`, `expectedGoal`, `deliveryCriteria`, `milestone`, `needsFrom`), con le descrizioni per il Director; `ReconciledMandateSchema` le porta nel Mandato. Consumer: X9 memory (salva), cap-email (email del piano), cap-paperclip (Mandato).
- `@x9-forge/contracts/organization`: `ActionPlanSubmissionSchema` (bozza nuova: ogni BU che parte subito ha le sezioni; tappe e BU citate esistono). Consumer: X9 cap-email.

Nessuno schema esistente si stringe; i piani salvati e le bozze di oggi restano validi, il digest di un piano senza sezioni non cambia.

## v1.90.0 — capi BU abilitati per progetto e materiali dalla Memoria; additivo

- `@x9-forge/contracts/http`: `devBusinessUnitProjectEnableContract` (piattaforma → cap-dev, abilita un capo BU alle sessioni per un progetto); `@x9-forge/contracts/capability/dev`: `production.session` facoltativa in `DevAgentConfigSchema`. Consumer: X9 cap-dev e cap-paperclip; Forge solo in lettura (pannello).
- `@x9-forge/contracts/capability/dev`: `session-material-link` (percorso `/dev/materiali/:chiave`, link firmato per materiale, sezione dell'incarico). Consumer: X9 cap-dev ed esecutore del portatile.

Contiene anche la v1.87.0 dell'Officina (capacità video, `@x9-forge/contracts/capability/video` e contratti del motore), unita da `main` nel rilascio 053: le due righe di sviluppo, entrambe additive, sono ora una sola.

Nessuno schema esistente si stringe; i corpi di oggi restano validi.

## v1.89.0 — chiave FIGMA_TOKEN per agente; additivo

- `@x9-forge/contracts/agent`: `FIGMA_TOKEN` fra le chiavi note per agente (`KNOWN_CREDENTIAL_KEYS`, `AgentCredentialsSchema`, facoltativa) e servizio commerciale `figma` con etichetta «Token Figma (sola lettura)»; consumer: X9 cap-dev e agent-core (consegna della chiave alla capacità), Forge Vault e pannello «Chiavi».

Nessuno schema esistente si stringe; i corpi di oggi restano validi.

## v1.88.0 — contenuto di email e archivio leggibile dalla Memoria; risposta «contenuto non conservato»; additivo

- `@x9-forge/contracts/http`: `InternalMemoryAssetContentRequestSchema` ammette anche asset di origine `email` e `archive` (prima solo `generated`; `link` e `session` restano rifiutate); consumer: X9 memory (conserva e serve i byte), X9 cap-qa e `@x9/capability-sdk` (leggono i byte di un asset).
- `@x9-forge/contracts/http`: `InternalMemoryAssetIngestResponseSchema` ha il campo facoltativo `contentNotStored { reason:'company_quota', quotaBytes, usedBytes }`, presente solo quando i byte non sono stati conservati perché l'azienda ha raggiunto la quota; consumer: X9 memory (lo scrive) e cap-email (lo riferisce all'agente).

Nessuno schema esistente si stringe; i corpi di oggi restano validi.

## v1.87.0 — chiave BITBUCKET_TOKEN, fornitori Bitbucket e Figma per le Connessioni; additivo

- `@x9-forge/contracts/agent`: `BITBUCKET_TOKEN` fra le chiavi note per agente (`KNOWN_CREDENTIAL_KEYS`, `AgentCredentialsSchema`, facoltativa) e servizio commerciale `bitbucket` con etichetta «Token Bitbucket (sola lettura)»; consumer: X9 cap-dev e agent-core (consegna della chiave alla capacità), Forge Vault e pannello «Chiavi».
- `@x9-forge/contracts/capability`: `ConnectProviderSchema` accetta anche `bitbucket` e `figma`; `ConnectScopeSchema` accetta anche `code_read` e `design_read`; `CONNECT_PROVIDER_SCOPES` (permessi di ogni fornitore) e `ConnectStartRequestSchema` rifiuta permessi che non sono del fornitore; `CONNECT_INVITE_LIMITS` (invito per email valido 7 giorni); consumer: X9 cap-connect e cap-dev, Forge Vault e pannello «Connessioni».
- `@x9-forge/contracts/vault`: `PLATFORM_INTERNAL_CREDENTIAL_KEYS` elenca anche `CONNECT_BITBUCKET_CLIENT_ID/SECRET` e `CONNECT_FIGMA_CLIENT_ID/SECRET` (solo il servizio Connessioni; mai proiettate in un agente).

Nessuno schema esistente si stringe; i corpi di oggi restano validi.

## v1.89.0 (Officina) — Officina video: preset veri con regia e operazione story, additivo

- `@x9-forge/contracts/capability/video`: `VideoBriefRequestSchema` e `VideoBriefToolInputSchema` hanno il campo facoltativo `footage` (1-2 id dell'archivio delle riprese, `VideoFootageIdSchema`, `VideoFootageChoiceSchema`; assente = sceglie la regia); `VideoProjectStepSchema` aggiunge `regia` e `story`.
- Operazione story del motore: `VideoEngineStoryRequestSchema` (`scenes` `{text, tags?}`, `graphicHtml` con `render(t)` fino a circa 200 KB, `footage?`, `outro` `{title, line}`, `resolution` `480p` | `720p` | `1080p` predefinito `1080p`, `revision`) e, in `@x9-forge/contracts/http`, `officinaVideoStoryContract` (POST `/api/projects/:engineProjectId/story`, risposta 202, segreto interno); voce portabile `videoEngineStoryRequest` e trasporto `videoEngineStory` per il motore Python.
- Regia cap-video → cap-dev: `VideoRegiaRequestSchema` (identità del richiedente, `videoProjectId`, brief, `presetId`, riprese candidate, ripresa scelta facoltativa, ricetta, materiali come link GitHub), `VideoRegiaOpenResponseSchema` (numero dell'incarico e ramo di consegna), `VideoRegiaResultSchema` (`pending` | `failed` | `delivered` con `regia.json` validato da `VideoRegiaDocumentSchema` e `grafica.html` come testo, con sha256 e byte di entrambi), `VIDEO_REGIA_FILE`, `VIDEO_REGIA_GRAPHIC_FILE`; in `@x9-forge/contracts/http` `internalDevRegiaOpenContract` (POST `/internal/dev/regia`) e `internalDevRegiaResultContract` (POST `/internal/dev/regia/:regiaId/result`), entrambi col segreto interno; consumer: agent-x9 `services/cap-video` e `services/cap-dev`.

Nessuno schema esistente si stringe: i brief e i progetti di v1.88.0 restano validi. Nota: il ramo `opus/ponte-053` (1.90.0) non è ancora in main; questa versione è la minore libera successiva a main.

## v1.88.0 (Officina) — Officina video dal brief al video (strumenti con busta, lettura del progetto, guida del motore), additivo

- `@x9-forge/contracts/capability/video`: `VideoBriefToolInputSchema` (il brief senza identità: tenant, owner e agente arrivano solo dalla busta di agent-core, R-33), `VideoProjectGetToolInputSchema`, `VideoProjectStepSchema`, `VideoProjectViewSchema` (stato, passo, link di revisione e del video); motore: `VideoEngineRunStageSchema`, `VideoEngineApproveStageSchema`, `VideoEngineRevisionSchema`, `VideoEnginePlanRequestSchema`, `VideoEngineApproveRequestSchema`, `VideoEngineRunRequestSchema`, `VideoEngineMediaPathSchema`, `VideoEngineProjectSchema` (campi letti dalla facciata, il resto passa); consumer: agent-x9 `services/cap-video`.
- `@x9-forge/contracts/http`: `officinaVideoProjectGetContract`, `officinaVideoPlanContract`, `officinaVideoApproveContract`, `officinaVideoRunContract`, `officinaVideoMediaContract` (cap-video → motore, segreto interno).

Nessuno schema esistente si stringe.

## v1.87.0 (Officina) — capacità video dell'Officina (brief, lavoro del motore, lettura del progetto), additivo

- `@x9-forge/contracts/capability/video`: subpath nuovo con `VideoBriefRequestSchema`, `VideoBriefResponseSchema`, `VideoProviderSchema`, `VideoEngineSettingsSchema`, `VideoEngineJobSchema`, `VideoEngineJobResponseSchema`, `VideoProjectGetRequestSchema` e i tipi; consumer: agent-x9 `services/cap-video`, motore Officina.
- `@x9-forge/contracts/http` (`./http`): `officinaVideoJobContract` (POST `/api/jobs`) e `officinaVideoHealthContract` (GET `/api/health`) per il motore Officina.
- Catalogo dei contratti portabili: voci `videoEngineJob` e `videoEngineJobResponse`, validate dal modulo Python generato da `pnpm build` (`validate_contract`); nessuno schema JSON a parte.
- Catalogo portabile: trasporti `videoEngineJob` e `videoEngineHealth` con metodo, indirizzo e intestazione di autenticazione `INTERNAL_SECRET_HEADER` per il motore Python.

## v1.86.0 — sveglia nativa da evento, lab_ingest per researchId, organizzazione nella nascita della BU, bozza del piano; additivo

- `@x9-forge/contracts/http`: `INTERNAL_PAPERCLIP_SEAT_NATIVE_WAKE_PATH` (`POST /internal/paperclip/seats/native-wake`, segreto interno), `InternalPaperclipSeatNativeWakeRequestSchema` (scope, `eventId` di idempotenza, organizzazione e identità, evento `email` | `research_done` | `dev_delivered`), `PaperclipSeatNativeWakeEventSchema`, `InternalPaperclipSeatNativeWakeResponseSchema` (esiti `PAPERCLIP_SEAT_NATIVE_WAKE_RESULTS`), `internalPaperclipSeatNativeWakeContract` e i tipi; consumer: X9 cap-paperclip (apre l'incarico o commenta e sveglia con `POST /api/agents/{id}/wakeup` `automation`/`callback` di Paperclip), cap-email, cap-ricerca, cap-dev.
- `@x9-forge/contracts/http`: `INTERNAL_RICERCA_RESULT_PATH` (`POST /internal/capability/ricerca/result`), richiesta, risposta solo `completed`, errori, `internalRicercaResultContract`; `@x9-forge/contracts/capability/lab`: `LabIngestInputSchema` accetta anche `{ researchId }`; consumer: X9 cap-ricerca e cap-lab.
- `@x9-forge/contracts/organization`: `BusinessUnitLeadBirthRequestSchema.organizationId` facoltativo (organizzazione della mappa aziendale); consumer: X9 cap-paperclip, Forge factory.
- `@x9-forge/contracts/organization`: `ActionPlanDraftSchema` e `ActionPlanDraft` (piano senza `digest`, tenant e organizzazione, `planId`/`version` facoltativi); consumer: X9 cap-email.

Nessuno schema esistente si stringe; i corpi di oggi restano validi.

## v1.85.0 — sveglia del capo sul Mandato quando arriva una risposta email, additivo

- `@x9-forge/contracts/http` esporta in più `INTERNAL_PAPERCLIP_SEAT_REPLY_WAKE_PATH` (`POST /internal/paperclip/seats/reply-wake`, segreto interno), `InternalPaperclipSeatReplyWakeRequestSchema` (organizzazione, identità del posto, `messageId` come chiave di idempotenza), `InternalPaperclipSeatReplyWakeResponseSchema` (esiti `PAPERCLIP_SEAT_REPLY_WAKE_RESULTS`: `woken`, `skipped`, `duplicate`, `not_waiting`, `no_mandate`, `ambiguous`), `internalPaperclipSeatReplyWakeContract` e i tipi; nessuno schema esistente cambia; consumer: X9 cap-email (chiama dopo il turno email del capo) e cap-paperclip (sveglia con `POST /api/agents/{id}/heartbeat/invoke` di Paperclip).

## v1.84.0 — motivo leggibile dal modello negli errori di capacità, additivo

- `@x9-forge/contracts/capability` esporta in più `ToolErrorModelReasonSchema` (codice snake_case e spiegazione su una riga, al massimo `TOOL_ERROR_MODEL_REASON_MAX_CHARS` = 400 caratteri, nessun indirizzo, `Bearer` o sequenza da chiave), `TOOL_ERROR_MODEL_REASON_MAX_CHARS`, `toolErrorModelReasonOf` e il tipo `ToolErrorModelReason`; `ToolCallErrorResponseSchema` ha il campo facoltativo `modelReason`; i corpi senza il campo restano validi; primi consumer: X9 agent-core (lo lascia passare al modello con l'agente legato) e cap-paperclip (ci scrive i suoi motivi).

## v1.83.0 — catena di modelli a staffetta, additivo

- `@x9-forge/contracts/model-router` esporta in più `ModelChainSchema`, `ModelChainStepSchema`, `MODEL_CHAIN_STEP_ROLES` (`draft`, `critique`, `close`), `MODEL_CHAIN_EFFORTS`, `LAB_DIGEST_RELAY_CHAIN_ID`, `LAB_ANTHROPIC_MESSAGES_ADAPTER_ID`, `MODEL_CHAIN_ADAPTER_IDS`, `modelChainAcceptsAdapter`; nessuno schema esistente cambia; primo consumer: cap-lab dietro l'interruttore `LAB_RELAY` spento.

## v1.82.0 — attese native di Paperclip per P6 variante C, additivo

- `@x9-forge/contracts/capability/paperclip` esporta in aggiunta `PAPERCLIP_NATIVE_WAIT_TOOLS` (`paperclip_check_later`, fuori da `PAPERCLIP_TOOLS`), `PaperclipNativeReviewInputSchema` (review con `blockedByIssueIds` o `waitingFor.action`, solo con `blocked`, mai l'incarico stesso; `status: 'in_progress'` solo con `checkLater`), `PaperclipNativeCreateIssueInputSchema` (create con `waitForChild`, che richiede padre e ruolo), `PaperclipCheckLaterInputSchema`/`PaperclipCheckLaterOutputSchema` (monitor una tantum di Paperclip, 30..3600 s) e i tipi inferiti. Additivo: gli schemi e la lista degli strumenti esistenti non cambiano; il consumer li espone solo dietro `P6_LEAN_NATIVE_TURNS`. Origine `cbdd06c`, portata sopra `74fa40b`.

- P9, scheda 367: `INTERNAL_MEMORY_ASSET_CONTENT_PATH` (`/internal/memory/assets/content`), `InternalMemoryAssetContentRequestSchema`, `InternalMemoryAssetContentResponseSchema`, i tipi inferiti e `internalMemoryAssetContentContract` (POST, segreto interno) sono esportati da `@x9-forge/contracts/http` per leggere a blocchi i byte di un asset `generated` di Memoria A. La richiesta porta il contesto aziendale firmato, l'`AssetRef` completo con impronta e dimensione, `offset < sizeBytes` e `length` 1..262144. La risposta rigorosa (`assetId`, `sha256`, `sizeBytes`, `offset`, `contentBase64`, `eof`) impone base64 stretto, 1..262144 byte decodificati, `offset + byte <= sizeBytes` ed `eof` vero se e solo se si arriva alla fine; nessun percorso del deposito.
- Il servizio verifica sha256 e dimensione sull'intero contenuto prima di servire; il consumer le riverifica sul file montato. Assenza o asset altrui sono errori del servizio, mai un file vuoto. Contratto additivo: ingestione, lista e lettura dei puntatori di sessione restano invariati. Adozioni mancanti: memory (produttore: conservazione dei byte e rotta), cap-email (consumatore: allegato alla richiesta di approvazione) e ripin dei repo. Nessun bump o tag in questa fetta.
- Scelta 367: riuso invariato di `OrganizationRunContextSchema`, inclusa la scadenza successiva all'emissione; firma, scadenza rispetto all'ora corrente e autorizzazione restano al servizio. Nessuna dipendenza dall'orologio aggiunta al contratto.
- SUMMARY 367: base `590f21f25abbda048bdd422fce4f0fbb7f4fb920` (1.80.0). Scritti 75 casi, inclusi import ESM e require CJS dei compilati tramite Node e ricomposizione di più blocchi con sha256. Casi passati/totali 1/75: unico mirato eseguito 1/1 verde (`generated asset content request accepts only generated assets`), restanti 74/75 non eseguiti dal worker. Dopo la prova i file sono tornati alla base durante il lavoro: modifica riapplicata senza altre esecuzioni. Tipi, lint, accettazione, build/rigenerazione `dist` e prove dei pacchetti compilati sono riservati al cancello; la build deve precedere queste ultime. Mutazioni rilevate/richieste 0/4 (eseguite 0/4): restrizione `generated`, controllo `eof`, limite `offset < sizeBytes`, chiave estranea accettata; coperte dai casi nominati su origine, EOF, offset e chiavi estranee. Non verificato dal vivo.

- P5, scheda 366: `BusinessUnitLeadBirthPendingSchema` e tipo inferito `BusinessUnitLeadBirthPending`, esportati da `@x9-forge/contracts/organization`, descrivono il corpo HTTP 202 rigoroso `{ ok: false, error: 'in_corso', reason, step? }`. Il motivo non bianco (1–500 caratteri) è conservato senza trasformazioni; il passo pubblico non bianco (1–128 caratteri) è facoltativo e può essere `null`. Nessun campo tecnico o identità dell'agente ammesso.
- Compatibilità storica: `step` assente resta assente dopo il parse e indica un produttore storico; `null` indica un produttore aggiornato che non individua il passo; una stringa ne contiene la chiave pubblica. Nessun default, deduzione dal motivo o catalogo locale di passi. `internalBusinessUnitLeadBirthContract.pendingResponseSchema` espone lo schema 202 da `@x9-forge/contracts/http`; richiesta, metodo, percorso, autenticazione e `responseSchema` del solo 200/replay restano invariati.
- Adozioni mancanti: Forge deve inviare il passo pubblico nel 202; cap-paperclip (630) deve validare e conservare motivo e passo e usarli nel messaggio. Rilascio, tag, ripin dei due repo e prova al banco sono consegne distinte della coordinatrice; questa aggiunta non completa la 630.
- SUMMARY: base `c202b824346742885ce79320cfbd53bd9c3309b6` (1.80.0). Scritti 60 casi, inclusi import ESM e require CJS dei pacchetti compilati tramite Node: casi passati/totali 0/60 (non eseguiti dal worker). Mutazioni rilevate/richieste 0/4 (eseguite 0/4): motivo bianco ammesso, motivo scartato, passo perso, campo `technical` accettato; coperte dai casi nominati su motivo bianco, corpi storici, passo pubblico e campi tecnici. Build/rigenerazione `dist`, accettazione, tipi, lint e controprove isolate riservati al cancello secondo le regole worker del 28/10; la build deve precedere i test dei pacchetti compilati. Non verificato dal vivo.

## v1.80.0 — decisioni sulle consegne e lettura completa per progetto, additivo

- S10, scheda 364: `DeliveryDecisionSubjectSchema` e tipo `DeliveryDecisionSubject` legano la decisione all'asset già salvato (`assetId` e `sha256`), con organizzazione, progetto e BU espliciti, riusando gli schemi degli asset. Richieste ed esiti delivery conservano il referente e la ricevuta email; `decisionOutcomeMatchesSubject` confronta la consegna immutabile e `decisionOutcomeFromEmailReply` accetta il mittente `{ email }` oltre a `{ ownerId }`. `verticalPlanDecisionSubject` continua a restituire il solo soggetto di piano.
- S10/P10, scheda 365: `INTERNAL_MEMORY_DECISION_REQUEST_PROJECT_LIST_PATH` e `internalMemoryDecisionRequestProjectListContract` aggiungono GET `/internal/memory/decision-requests/by-project`, con segreto interno. `InternalMemoryDecisionRequestProjectListQuerySchema` richiede tenant, agente lettore, organizzazione e progetto; `InternalMemoryDecisionRequestProjectCursorSchema` descrive il cursore JSON base64url con ambito e chiavi `createdAt DESC, requestId ASC`. Tipi omonimi senza il suffisso `Schema` esportati insieme agli schemi.
- `InternalMemoryDecisionRequestProjectListResponseSchema` riusa integralmente `InternalMemoryDecisionRequestReadResponseSchema`: al massimo 100 richieste uniche per pagina, di tutti i capi e con stati `open`/`decided` ed esiti `approved`/`rejected` conservati. `nextCursor` è obbligatorio e solo `null` indica fine lista; limite predefinito del servizio 50, lettura `limit + 1`, senza offset o filtro di stato. Autorizzazione del Director e verifica dello scope del cursore a ogni pagina spettano al servizio.
- Compatibilità: i JSON precedenti di piani, richieste, esiti e lista per agente mantengono le forme precedenti; create/read/outcome e la lista preesistente non cambiano percorso, query o risposta. Nessun nuovo stato o proiezione che perda referente, esito o ricevuta.
- Consumatori previsti: memory per persistenza, autorizzazione e paginazione effettiva (1314), cap-email per esiti umani delivery (1313), agent-core per manifest/registro e strumento del Director (1314); Forge aggiorna i profili dopo l'adozione. Nessun pin o tag in questa scheda.
- SUMMARY: scritti 7 casi su forme, cursore decodificato e continuazione esplicita, con esempi di più pagine e capi. Test mirato sugli esempi di pagina: 1/1 verde via qrun, 7,42 s; gli altri 6/7 casi non eseguiti dal worker. Accettazione, tipi, lint, build/rigenerazione `dist` (inclusi export delivery della 364) e mutazioni sono riservati al cancello. Mutazioni richieste eseguite dal worker: 0/3 (`nextCursor` facoltativo, duplicati ammessi, `requestId` del cursore facoltativo), coperte rispettivamente dai casi sulla fine pagina, sui duplicati e sul cursore; rosso, ripristino e verde da rilevare dal cancello. Nessuna prova di autorizzazione, isolamento SQL, arrivi concorrenti o assemblaggio dal vivo.

## v1.79.0 - busta della corsa di organizzazione per i capability, additivo

- Scheda 351 (seconda parte della 350, R-14): `OrganizationRunEnvelopeSchema` (oggetto rigoroso con `context: OrganizationRunContextSchema` e `tenantId` non vuoto) e il tipo `OrganizationRunEnvelope`, esportati da `@x9-forge/contracts/organization`. Solo versione, changelog e `dist`; nessun cambio di codice sorgente. Consumatore previsto: cap-paperclip, in una scheda successiva.

## v1.78.0 — conferma di una voce della mappa condivisa, additivo

- Scheda 363, RM-02: `COMPANY_MAP_CONFIRM_OPTIONS` conserva le opzioni `confermo` / `e-cambiato` e il loro ordine; `companyMapConfirmationSubject(entry: CompanyMapAnyEntry): DecisionSubject` lega la conferma al digest e alla versione della voce, validando il soggetto con `DecisionSubjectSchema`.
- `CompanyMapConfirmTargetSchema` e il tipo `CompanyMapConfirmTarget` identificano la voce tramite livello, progetto e BU quando richiesti, tipo e riferimento; oggetto rigoroso, con il controllo di ambito già condiviso dalle voci. Esportazioni disponibili da `@x9-forge/contracts/organization`. Nessun contratto precedente cambia; adozione in memoria e cap-email prevista dalla scheda 1300.
- SUMMARY prove: aggiunti 22 casi in `tests/organization/company-map.test.ts`. Unico test mirato eseguito prima dell'implementazione: rosso 1/1 per funzione assente. `dist` ricostruita con `pnpm build` (esito 0). Accettazione completa e controllo dei tipi riservati allo script; nessuna verifica dal vivo.
- SUMMARY mutazioni richieste, eseguite 0/4: (1) `slice(0, 40)` → `slice(0, 39)`; (2) rimozione di `kind: 'confirmation'`; (3) rimozione del `superRefine` del bersaglio; (4) scambio dell'ordine delle opzioni. I casi aggiunti ne controllano rispettivamente identificativo, soggetto, ambito e ordine; esecuzione allo script.

## v1.77.0 — referenti proposti dal piano, mittente dell'asset, fonte `asset` del blocco aziendale, additivo

- Scheda 360: `ActionPlanReferentProposalSchema` e `referentProposals` facoltativo nel piano d'azione permettono di proporre referenti dell'organizzazione o della business unit, con controllo della BU nel piano completo.
- Scheda 361: `AssetRef.providedBy` facoltativo identifica il referente che ha fornito il materiale; `providedByEmail` facoltativo nell'ingresso della memoria permette al servizio di risolverlo dal mittente, rifiutando la compresenza con `asset.providedBy`. Consumatori: memoria e cap-email di X9.
- Scheda 362: fonte `asset` aggiunta a `COMPANY_CONTENT_SOURCES` e alla risposta del blocco aziendale; nessun'altra forma cambia e resta il controllo dei duplicati `[source, ref]`. Ogni piano, asset e richiesta valida con la 1.76.0 lo è con la 1.77.0. Prove: `tests/internal-memory-company-content.test.ts` copre la risposta `ok` con un asset, il duplicato asset e la fonte sconosciuta `file`, insieme al controllo duplicati preesistente; `tests/organization/index.test.ts` e `tests/internal-memory-assets.test.ts` coprono i contratti raccolti nel rilascio. Test mirato della risposta asset osservato rosso prima dell'aggiunta della fonte; accettazione, tipi e mutazioni a cura dello script. `dist` ricostruita con `pnpm build` (esito 0).

## v1.75.0 — segnale di nascita con i modelli e ricevuta della pubblicazione, additivo

- Gli agenti che nascono già con i modelli (eredi R&D: Lab, Ricerca, business unit del profilo `ricerca-lab`) non pubblicavano mai i modelli se non avevano una capability da installare: agent-core riconosceva la prima pubblicazione solo dalle configurazioni ordinarie. Il segnale di nascita lo dà chi possiede la nascita, cioè la factory di Forge.
- Nuovo file `src/agent/agent-birth.ts`, esportato da `@x9-forge/contracts/agent`: `AgentBirthDeployJobIdSchema`, `AgentBirthSignalSchema` (`deployJobId`, `configVersion`: la versione della `modelConfiguration` di nascita del contesto) e `AgentBirthModelsReceiptSchema` (`requestId`, `configVersion`: cosa risponde agent-core quando i modelli sono pubblicati e confermati), con i tipi `AgentBirthSignal` e `AgentBirthModelsReceipt`.
- `LifecycleCommandSchema` (`src/agent/agent-management.ts`): campo facoltativo `birth`, valido solo con `reload` (altre azioni: problema su `birth`, «A birth signal is only valid for a reload»). `sameAgentCommand` confronta anche `birth`: la stessa `requestId` con e senza segnale è un conflitto di idempotenza.
- `POST /internal/agents/:agentId/reload` (`src/http/endpoints/internal-agents-reload.ts`): corpo facoltativo `ReloadAgentBodySchema` (`{ birth? }`, `.strict()`) e risposta con `birthModels` facoltativo. Il contratto dichiara `bodySchema`; una richiesta senza corpo resta valida e `ReloadAgentResponseSchema` accetta la risposta di prima. `SecretBridgeClient.reloadAgent(agentId, body?)` manda il corpo solo se c'è e lo valida prima.
- `src/model-router/model-consumers.ts`: `MODEL_CONSUMER_ADAPTER_IDS` e `modelConsumerAcceptsAdapter(slotId, adapterId)`: gli adapter con cui un consumatore si installa quando non vale «qualunque adapter supportato». Oggi una sola voce: `lab_digest` solo con `lab-openai-responses` (cap-lab rifiuta dopo la nascita un descrittore con provider e modello giusti ma altro adapter); il produttore di una nascita lo controlla prima. Nessun cambiamento a `ModelConsumerDefinitionSchema`.
- Additivo: ogni comando, richiesta e risposta valido con la 1.74.0 lo è anche con la 1.75.0.
- Consumatori: agent-core di X9 (rotta reload e criterio di prima pubblicazione), factory Forge (passo `reload-agent-core` della nascita e controllo «ruolo completo»).
- Prove: `tests/agent/agent-birth.test.ts` (8 test), `tests/model-router/model-consumer-adapters.test.ts` (3 test); `tests/agent/agent-birth.mutation.mjs` toglie un controllo alla volta (14 mutanti, tutti uccisi). `dist` ricostruita con `pnpm build`.

## v1.74.0 — incarico di sessione della business unit e consegna verificata, additivo

- F4 (filiera MVP, cap-dev per le BU): nuovo file `src/capability/dev/session-assignment.ts`, esportato dal sottopercorso `@x9-forge/contracts/capability/dev`. È il contratto fra chi apre un incarico di sessione (cap-dev di X9, per conto del capo BU) e chi lo esegue (l'esecutore sul laptop del proprietario): l'incarico vive nel corpo di una issue della bacheca di sessione, il risultato nel ramo `consegna/<n>` e nel commento finale della stessa issue.
- Incarico: `DevSessionAssignmentSchema` (identità verificata di tenant, owner, organizzazione, agente e business unit; `productKind` solo `code` o `design`; compito e mini piano; materiali; repository di destinazione) con `DevSessionMaterialSchema` (allegato `AssetRef` oppure link GitHub, `DevSessionGitHubLinkSchema`: solo https e github.com, senza credenziali, parametri, frammento né segmenti `..`). Un materiale di un altro tenant, azienda, progetto o business unit rende l'incarico non valido (messaggi `material_foreign_tenant`, `material_foreign_company`, `material_foreign_project`, `material_foreign_business_unit`), sia in apertura sia in lettura.
- Blocco leggibile da macchina nel corpo della issue: `renderDevSessionBlock(assignment, digest)` e `parseDevSessionBlock(body)` (marcatore `x9:dev-session:v1` con l'impronta SHA-256, un blocco `json` di una riga con il `<` scritto `\u003c`); `devSessionAssignmentCanonicalJson` dà il testo su cui chi apre calcola l'impronta e chi legge la ricalcola (il ponte non calcola impronte). Blocco assente, doppio o illeggibile è un errore, mai un incarico vuoto.
- Consegna: `renderDevSessionDelivery` / `parseDevSessionDelivery` per il commento finale (riepilogo, riga facoltativa `Commit: <40 cifre>`, elenco `File consegnati:` con `- <percorso> sha256:<64 cifre> <n> byte`; percorsi relativi, niente `..`, massimo 20 file; riga malformata, percorso ripetuto o commit doppio sono errori). `DevSessionResultSchema` è il risultato letto e verificato da cap-dev: senza commit, file e asset non è un risultato.
- Costanti: `DEV_SESSION_AUTONOMOUS_LABEL` (`sessione:autonoma`), `DEV_SESSION_BRANCH_PREFIX` (`consegna/`), `DEV_SESSION_DELIVERED_FILES_LABEL`, `DEV_SESSION_COMMIT_LABEL`, `DEV_SESSION_BLOCK_MARKER`, i limiti, `devSessionBranch(n)` e `devSessionId(n)` (`R<n>`).
- `AssetOriginSchema`, variante `session` (`src/organization/asset.ts`): `repo`, `commit` e `path` facoltativi, tutti e tre insieme o nessuno (il puntatore alla consegna verificata; i riferimenti vecchi con il solo `sessionId` restano validi).
- `src/organization/business-unit-lead.ts`: `BUSINESS_UNIT_LEAD_AGENT_ID_PREFIX`, `businessUnitLeadAgentId(slug)` e `businessUnitSlugOfLeadAgentId(agentId)`: Forge dà al capo BU l'id `capo-<slug>` alla nascita, e chi ha verificato l'identità dell'agente ricava lo slug da lì invece di fidarsi di quello scritto dal modello.
- Consumatori: cap-dev di X9 (strumenti `dev_session_*`), cap-email di X9 (accetta come link nel resoconto un asset di sessione con il puntatore), esecutore laptop F5, factory Forge (nascita del capo BU).
- Prove: 77 test del contratto, 16 del puntatore di consegna, 12 dell'id del capo; `tests/capability/dev/session-assignment.mutation.mjs` toglie un controllo alla volta (25 mutanti, tutti uccisi). `dist` ricostruita con `pnpm build`.

## v1.73.0 — risposta di iscrizione R&D anche per la richiesta accodata, additivo

- ROPB-03 (346), sonda T1R: `CompanyRdEnrollmentResponseSchema` (`src/http/endpoints/internal-paperclip-rd-enrollment.ts`) accetta anche la risposta a una richiesta accodata e non ancora lavorata. La rotta registra soltanto la richiesta e i posti li crea dopo il processo a timer `cap-paperclip-enroll`: con `state: 'in_corso'`, `seats` ha 0 posti oppure esattamente un `lab` e una `ricerca` con `paperclipAgentId` distinti (altrimenti problema su `seats`: «Seats must be none or one per R&D part»); con `state: 'enrolled'` ha esattamente due posti, entrambi `enrolled` (altrimenti problema su `state`: «Enrolled state requires one seat per R&D part»). Con la 1.72.0 `seats` aveva sempre esattamente due posti. Restano i tre controlli di prima (parti distinte, `paperclipAgentId` distinti, `enrolled` solo con posti `enrolled`). La richiesta, i codici d'errore e il contratto non cambiano; nessun enum o regex nuovo. Additivo: ogni risposta valida con la 1.72.0 lo è anche con la 1.73.0.
- Consumatori: rotta di cap-paperclip di X9 (ramo `mvp/ropp-01`), factory Forge (chiamante della rotta), sonda T1R di night.
- `dist` ricostruita con `pnpm build`; export di `dist/http/endpoints/index.cjs`: 686 con la 1.72.0, 686 con la 1.73.0 (nessun export nuovo: cambia il corpo di uno schema già esportato).

## v1.72.0 — iscrizione Paperclip di Ricerca e Lab della società, additivo

- ROPB-02 (344), sonda T1R: `internalCompanyRdEnrollmentContract` (POST `/internal/paperclip/rd-enrollment`, costante `INTERNAL_COMPANY_RD_ENROLLMENT_PATH`, segreto interno), con gli schemi `CompanyRdEnrollmentRequestSchema`, `CompanyRdEnrollmentSeatStatusSchema`, `CompanyRdEnrollmentSeatSchema`, `CompanyRdEnrollmentResponseSchema`, `CompanyRdEnrollmentErrorCodeSchema`, `CompanyRdEnrollmentErrorResponseSchema` e i tipi `z.infer` `CompanyRdEnrollmentRequest`, `CompanyRdEnrollmentSeat`, `CompanyRdEnrollmentResponse`, `CompanyRdEnrollmentErrorCode`, `CompanyRdEnrollmentErrorResponse`. La factory di Forge chiede l'iscrizione dei due agenti di R&D della società (con l'identità completa) e Paperclip risponde con i loro posti.
- Regole: la richiesta ha esattamente un `lab` e una `ricerca`; la risposta ha un posto per parte, con `paperclipAgentId` distinti; `enrolled` solo se i due posti sono `enrolled`. Sei codici d'errore: `director_unknown`, `person_unknown`, `identity_mismatch`, `request_conflict`, `seat_failed`, `binding_write`.
- Consumatori: servizio Paperclip (rotta), Director e factory Forge, sonda T1R di night.
- `dist` ricostruita con `pnpm build`; export di `dist/http/endpoints/index.cjs`: 686 prima della ricostruzione e 686 dopo (la `dist` del ramo conteneva già i sorgenti e la ricostruzione non cambia nessun file), contro 672 con la 1.71.0: +14 a runtime. Otto sono dell'iscrizione (1 percorso, 1 contratto, 6 schemi). Sei sono del contratto di lettura dell'appartenenza capo/BU (PBB-01: `internalBusinessUnitMembershipReadContract`, `INTERNAL_BUSINESS_UNIT_MEMBERSHIP_PATH`, `BusinessUnitMembershipQuerySchema`, `BusinessUnitMembershipEvidenceSchema`, `BusinessUnitMembershipResponseSchema`, `parseBusinessUnitMembershipResponse`), già in `src/` e nella `dist` senza sezione versionata: questa versione lo dichiara e lo rende fissabile. Nessun altro export di `src/` resta senza sezione versionata.

## v1.71.0 — tenant esplicito nell'inventario degli agenti, additivo

- W22B-01 (sorgente nel compito 335), sonda T1: `ListAgentsAgentSchema` (`src/http/endpoints/internal-agents-list.ts`) accetta `tenantId` facoltativo. Quando ci sono sia `tenantId` sia `authority.tenantId`, devono coincidere (problema su `tenantId`: «Explicit tenant must match the declared authority»). Il valore non si ricava mai da altri campi: se manca, la riga è vecchia o l'agente non appartiene a una società. `AgentTenantIdSchema` (stringa non vuota e non fatta di soli spazi, nessun valore predefinito) è ora esportato dall'indice `agent` (`src/agent/agent-context-identity.ts`) ed è lo stesso schema del `tenantId` dell'identità del contesto.
- Consumatori: agent-core X9 con W22X-02 in `services/agent-core/src/routes/internal-agents-list.ts`, factory Forge `X9Client.listAgents()`, sonda T1 di night.
- `dist` ricostruita con `pnpm build`; export di `dist/http/endpoints/index.cjs`: 672 con la 1.70.0, 672 con la 1.71.0 (`tenantId` è un campo di uno schema già esportato; `AgentTenantIdSchema` entra nell'indice `agent`, non in questo). La `dist` della 1.70.0 conteneva già il sorgente, perché è stata ricostruita dopo il compito 335: questa versione lo dichiara e lo rende fissabile. Nessun altro export di `src/` resta senza sezione versionata.

## v1.70.0 — osservazione del tentativo di invio del piano verticale, additivo

- W25B-01 (335, 336, 337, 338), sonda T10: due contratti HTTP con segreto interno. `internalMemoryVerticalPlanObservationReadContract` (GET `/internal/memory/vertical-plan-observations/:observationId`, costante `INTERNAL_MEMORY_VERTICAL_PLAN_OBSERVATION_PATH`, sola lettura, query con scope esplicito) e `internalMemoryVerticalPlanObservationEventWriteContract` (POST `/internal/memory/vertical-plan-observations/:observationId/events`, costante `INTERNAL_MEMORY_VERTICAL_PLAN_OBSERVATION_EVENTS_PATH`). Schemi `InternalMemoryVerticalPlanObservationParamsSchema`, `InternalMemoryVerticalPlanObservationQuerySchema`, `InternalMemoryVerticalPlanObservationEventWriteRequestSchema`, `InternalMemoryVerticalPlanObservationReadResponseSchema`, `InternalMemoryVerticalPlanObservationEventWriteResponseSchema`, `VerticalPlanObservationErrorResponseSchema` e i tipi `z.infer` corrispondenti. Codici d'errore (`VerticalPlanObservationErrorCodeSchema`): `vertical_plan_observation_conflict`, `vertical_plan_observation_not_found`, `vertical_plan_observation_out_of_order`, `vertical_plan_observation_version_mismatch`.
- In `organization`: `VERTICAL_PLAN_ATTEMPT_EVENT_KINDS` (`sent`, `send_failed`, `reply_received`, `reply_delivered`), `VerticalPlanSendThreadSchema`, `VerticalPlanAttemptEventSchema`, `VerticalPlanAttemptObservationSchema`, `verticalPlanMatchesAttempt(scope, subject, plan)` e i tipi `VerticalPlanSendThread`, `VerticalPlanAttemptEvent`, `VerticalPlanAttemptObservation`. L'osservazione dice quale versione del piano è partita, verso chi e se la risposta è stata consegnata.
- Consumatori: memoria X9 (rotte e persistenza, W25L-02), sonda `piano_verticale_versione` T10 di night.
- `dist` ricostruita con `pnpm build`; export di `dist/http/endpoints/index.cjs`: 661 con la 1.69.0, 672 con la 1.70.0 (+11 a runtime: 2 percorsi, 2 contratti, 7 schemi). Nessun altro export di `src/` resta senza sezione versionata.

## v1.69.0 — lettura della spesa di una BU rispetto al tetto, additivo

- W26B-02 (333), sonda T12: `internalCompanySpendBusinessUnitReadContract` (GET `/internal/companies/:companyId/business-units/:buSlug/spend`, costante `INTERNAL_COMPANY_SPEND_BUSINESS_UNIT_PATH`), in sola lettura: il tetto non si cambia da qui. Richiede il segreto interno. Schemi `InternalCompanySpendBusinessUnitParamsSchema` (`companyId`, `buSlug`, presi dallo schema di nascita del responsabile della BU), `InternalCompanySpendBusinessUnitQuerySchema` (`tenantId` esplicito) e `InternalCompanySpendBusinessUnitResponseSchema` (`spentUsdMicros` e `capUsdMicros` in micro-USD interi, `percent` nullo se e solo se il tetto è 0, altrimenti `round(spent * 10000 / cap) / 100`; `warn80Alerted` e `capAlerted` restano veri anche se il tetto viene alzato dopo l'avviso); tipi `InternalCompanySpendBusinessUnitParams`, `InternalCompanySpendBusinessUnitQuery` e `InternalCompanySpendBusinessUnitResponse`.
- Consumatori: servizio che misura la spesa (rotta), pannello Forge della BU, sonda T12 di night.
- `dist` ricostruita con `pnpm build`; export di `dist/http/endpoints/index.cjs`: 661 con la 1.68.0, 661 con la 1.69.0. La `dist` della 1.68.0 conteneva già i 5 export a runtime della spesa (656 nominati più questi 5), costruiti quando il sorgente di 333 era già nel ramo: questa sezione li nomina per la prima volta. Nessun altro export di `src/` aggiunto dopo la 1.67.0 resta senza sezione.

## v1.68.0 — letture search e activity del posto Paperclip, additivo

- W26B-01 (331), sonda T12: `internalPaperclipSeatSearchReadContract` (GET `/internal/paperclip/seats/:paperclipAgentId/search`, costante `INTERNAL_PAPERCLIP_SEAT_SEARCH_PATH`), `InternalPaperclipSeatSearchQuerySchema` (`q`, `kinds` facoltativo a valori unici separati da virgola, `limit` 1-50) e `InternalPaperclipSeatSearchResponseSchema` (`paperclipAgentId` più l'uscita di ricerca); `internalPaperclipSeatActivityReadContract` (GET `/internal/paperclip/seats/:paperclipAgentId/activity`, costante `INTERNAL_PAPERCLIP_SEAT_ACTIVITY_PATH`), `InternalPaperclipSeatActivityQuerySchema` (`since`, `issueId`, `limit` 1-100) e `InternalPaperclipSeatActivityResponseSchema`. Entrambe richiedono il segreto interno e usano `InternalPaperclipSeatIssuesParamsSchema` per il parametro del percorso; tipi `InternalPaperclipSeatSearchQuery|Response` e `InternalPaperclipSeatActivityQuery|Response`.
- Export già in `src/` che nessuna sezione versionata nominava (W24B-01, 330):
  - Storico della mappa: `internalMemoryCompanyMapHistoryContract` (GET `/internal/memory/company-map/history`), `INTERNAL_MEMORY_COMPANY_MAP_HISTORY_PATH`, `CompanyMapHistoryQuerySchema`, `CompanyMapHistoryResponseSchema` e tipi `CompanyMapHistoryQuery`, `CompanyMapHistoryResponse`.
  - Osservazioni del mandato: `internalMemoryMandateObservationReadContract` (GET `/internal/memory/mandate-observations/:observationId`) e `internalMemoryMandateObservationEventWriteContract` (POST `/internal/memory/mandate-observations/:observationId/events`); costanti `INTERNAL_MEMORY_MANDATE_OBSERVATION_PATH`, `INTERNAL_MEMORY_MANDATE_OBSERVATION_EVENTS_PATH`; schemi `InternalMemoryMandateObservationParamsSchema`, `InternalMemoryMandateObservationQuerySchema`, `InternalMemoryMandateObservationEventWriteRequestSchema`, `InternalMemoryMandateObservationReadResponseSchema`, `InternalMemoryMandateObservationEventWriteResponseSchema`, `MandateObservationErrorCodeSchema`, `MandateObservationErrorResponseSchema`. Tipi corrispondenti: `InternalMemoryMandateObservationParams`, `InternalMemoryMandateObservationQuery`, `InternalMemoryMandateObservationEventWriteRequest`, `InternalMemoryMandateObservationReadResponse`, `InternalMemoryMandateObservationEventWriteResponse`, `MandateObservationErrorCode`, `MandateObservationErrorResponse`.
  - In `organization`: `MANDATE_ATTEMPT_EVENT_KINDS`, `MandateAttemptObservationIdSchema`, `MandateAttemptScopeSchema`, `MandateAttemptEventSchema`, `MandateAttemptObservationSchema` e tipi `MandateAttemptObservationId`, `MandateAttemptScope`, `MandateAttemptEvent`, `MandateAttemptObservation`.
- Consumatori: servizio Paperclip e Forge (rotte), sonda T12 di night; la memoria di X9 per storico e osservazioni del mandato.
- `dist` ricostruita con `pnpm build`; export di `dist/http/endpoints/index.cjs`: 633 con la 1.67.0, 656 con la 1.68.0.

## v1.67.0 — letture R&D per agente (lacune del brief di Lab, ricerche di Ricerca), additivo

- TV2B-01 (328), sonda T2: `labBriefGapsListContract` (GET `/internal/capability/agents/:agentId/lab/brief-gaps`), `LabBriefGapsListQuerySchema` e `LabBriefGapsListResponseSchema`; `ricercaResearchListContract` (GET `/internal/capability/agents/:agentId/ricerca/researches`), `RicercaResearchListQuerySchema` e `RicercaResearchListResponseSchema`. Entrambe le letture richiedono il segreto interno e lo scope esplicito del tenant e del proprietario.
- Consumatori: cap-lab e cap-ricerca di X9, sonde T2 di night; ripin TV2X-01, rotte TV2L-01/02 e sonda TV2N-04 necessari per il rilascio completo.
- TV2B-02 (329): versione e `dist` ricostruita con `pnpm build`; conservati 627/627 export di `dist/http/endpoints/index.cjs`, più 6 nuovi (totale 633).

## v1.66.0 — elenco delle richieste di decisione di un agente, additivo

- Sonde T3 e T7 dell'MVP (F1N-01) e ogni lettore che non conosce il requestId: `internalMemoryDecisionRequestListContract` (GET sullo stesso percorso della creazione), `InternalMemoryDecisionRequestListQuerySchema` (tenantId, agentId, planId e limit facoltativi), `InternalMemoryDecisionRequestListResponseSchema`.
- Consumatori: memoria A di X9 (rotta), sonde di night.
- `dist` ricostruita; conservati 624/624 export di `dist/http/endpoints/index.cjs` (ora 627).

## v1.65.0 — tipi da capo BU, ruoli lab e ricerca, modello effettivo, azienda cliente facoltativa nella lettura

- Tipi da capo BU (percorso MVP): `BUSINESS_UNIT_LEAD_TYPE_IDS` (dati, design, sviluppo, finanza, marketing), `BusinessUnitLeadTypeIdSchema`. Fonte unica (R-14): il catalogo di Forge (`packages/shared/src/business-unit-types.ts`) importa questi id e tiene solo capacità, livello e profilo. **Non compatibile:** `ActionPlanBusinessUnitSchema.typeId` accetta solo questi tipi (un piano non può più nominare un tipo che Forge non conosce). I piani salvati nella memoria A esistono solo da oggi e non sono in produzione.
- Ruoli (Stefano 24/10: «Si aggiungilo»): `LAB_ROLE`, `RICERCA_ROLE` in `AGENT_ROLES` con le loro capacità di base; `ParticipantBindingSchema.agentRole` facoltativo, scritto dal server alla creazione del posto. Additivo.
- Modello effettivo (decisione #21, «Ok»): `AgentModelSourceObservationSchema.effectiveModel` facoltativo (fornitore e modello), per la sonda T4. Additivo.
- Lettura del contenuto aziendale (decisione #18, «si strada minima per mvp»): `CompanyContentReadRequestSchema.clientId` facoltativo; se manca, la memoria A usa l'azienda attestata dalla mappa. Additivo per chi chiama.
- Consumatori: X9 (cap-email, memoria A, cap-paperclip, agent-core), Forge (catalogo dei tipi, compito dell'Opus di Forge).
- `dist` ricostruita; conservati 624/624 export di `dist/http/endpoints/index.cjs` e 176/176 di `dist/organization/index.cjs` (ora 180).

## v1.64.0 — versioni del piano d'azione nella memoria aziendale, additive

- F1P-01 (buco della riga: il contenuto del piano non era salvato da nessuna parte, la richiesta di decisione F1X-03 porta solo il soggetto): `INTERNAL_MEMORY_ACTION_PLANS_PATH` e `INTERNAL_MEMORY_ACTION_PLAN_READ_PATH`, `ActionPlanSaveRequestSchema`/`ActionPlanSaveResponseSchema`, `ActionPlanReadRequestSchema`/`ActionPlanReadResponseSchema`, `ACTION_PLAN_ERROR_CODES`, `ActionPlanErrorResponseSchema`, `internalMemoryActionPlanSaveContract` e `internalMemoryActionPlanReadContract` (POST, `authType: 'secret'`, contesto firmato come le altre rotte della memoria aziendale).
- Consumatori: memoria A di X9 (salva e legge), cap-email `email_request_decision` (salva la versione che manda), cap-paperclip `paperclip_create_approved_business_units` (legge la versione approvata).
- Compatibile con la 1.63.0: solo aggiunte. `dist` ricostruita; conservati 613/613 export di `dist/http/endpoints/index.cjs` (ora 624).

## v1.63.0 — contesto firmato nelle rotte asset della memoria aziendale, non compatibile

- F5B-01, seconda parte (compito del ponte per cap-lab/190 F5L-01, scelta di Stefano del 24/10: «Sì, va bene»): `InternalMemoryAssetIngestRequestSchema.context` (`OrganizationRunContextSchema`) obbligatorio: chi carica un documento dice per quale azienda agentica lo fa, con il contesto firmato del run; un allegato email che arriva da solo porta il contesto che il connettore emette per l'organizzazione della conversazione. La memoria A prende tenant e organizzazione dal contesto verificato, mai dall'asset (R-33).
- La risposta `file` dell'ingest porta `sha256` (impronta del contenuto).
- Elenco: `INTERNAL_MEMORY_ASSETS_LIST_PATH` (`/internal/memory/assets/list`), `InternalMemoryAssetListRequestSchema` (contesto, `projectId`, `companyId`/`buSlug`/`limit` facoltativi; niente `tenantId`/`agentId` nel corpo) e `internalMemoryAssetListContract` diventa POST con `bodySchema`. `InternalMemoryAssetListQuerySchema` resta esportato, deprecato.
- Consumatori da aggiornare: memoria A di X9 (cap-lab/190, primo consumatore: nessuno usava ancora queste rotte), poi F5L-02 e F5C-01.
- `dist` ricostruita; conservati 611/611 export di `dist/http/endpoints/index.cjs` (ora 613).

## v1.62.0 — projectId della ricerca e consulta_prima_il_quaderno, additive

- 322 (F1L-03): `ResearchRequestSchema.projectId` (facoltativo, come `AssetRefSchema.shape.projectId`) e `RicercaToolErrorSchema` con `consulta_prima_il_quaderno` in `src/capability/ricerca/` (consumatore: cap-ricerca di X9 `research_start`; poi cap-lab).
- Compatibile con la 1.61.0: solo aggiunte. La `dist` è ricostruita dalla punta di `integ/azienda-bridge`, quindi contiene anche quanto pubblicato dopo la 1.61.0 (tra cui 317, contratti della mappa aziendale, di Lab e del quaderno): i consumatori vedono questi export dalla `dist`.
- `dist` ricostruita; conservati 606/606 export di `dist/http/endpoints/index.cjs` (ora 611) e 174/174 di `dist/organization/index.cjs` (ora 176).

## v1.61.0 — tipo di BU nella richiesta di nascita del capo, non compatibile

- 320 (F2B-02): `BusinessUnitLeadBirthRequestSchema.businessUnit.typeId` è obbligatorio (`BusinessUnitTypeCardSchema.shape.typeId`); lo eredita `PaperclipCreateBusinessUnitInputSchema` e il `bodySchema` di `internalBusinessUnitLeadBirthContract`. Una richiesta senza `typeId` ora è rifiutata.
- Consumatori da aggiornare: Forge `services/factory/src/routes/business-unit-lead.routes.ts` (F2F-01); X9 cap-paperclip `create-approved-business-units.ts`, chi costruisce la richiesta (F1P-01/F2P-01).
- `dist` ricostruita; `dist/organization/index.cjs` 174 export (prima 152)

## v1.60.0 — piano d'azione, decisione legata alla versione, mappa dell'azienda cliente, porta Vault della chiave agente, contratti R&D, mandato riconciliato, additive

- 286-287: `ActionPlanSchema`, `ActionPlanBusinessUnitSchema`, `ActionPlanReferentRefSchema`, `ACTION_PLAN_BU_EXECUTORS` in `src/organization/action-plan.ts` (consumatori: agent-core, factory di Forge).
- 288: `DECISION_SUBJECT_KINDS`, `DecisionSubjectSchema` e il campo `subject` della richiesta di decisione (consumatori: agent-core, factory di Forge).
- 289: `CompanyMapEntrySchema`, `COMPANY_MAP_LEVELS`, `CompanyMapSourceSchema` in `src/organization/company-map.ts` (consumatori: memory, agent-core).
- 290: `INTERNAL_MEMORY_COMPANY_MAP_ENTRIES_PATH`, `internalMemoryCompanyMapWriteContract`, `internalMemoryCompanyMapListContract` (consumatori: memory, agent-core).
- 291: `putAgentCredentialContract`, `AGENT_CREDENTIAL_PORT_KEYS`, `PutAgentCredentialBodySchema`, porta Vault della chiave Paperclip dell'agente (consumatori: vault di Forge, cap-paperclip, cap-email).
- 292: `LAB_TOOLS.publish`/`readPublished`/`briefGaps`, `LabPublishInputSchema`, `LabReadPublishedOutputSchema`, `LabBriefGapsOutputSchema`, `LabGapsRefSchema` e il campo `labGapsRef` della ricerca (consumatori: cap-lab, cap-ricerca, agent-core).
- 293: `ReconciledMandateSchema`, `MandateReconciliationSchema` in `src/organization/business-unit-mandate.ts` (consumatori: agent-core, factory di Forge).
- `dist` ricostruita; conservati 587/587 export di `dist/http/endpoints/index.cjs` (ora 601) e 128/128 di `dist/organization/index.cjs` (ora 152).

## v1.59.0 — accesso per strumento esportato, rotte asset, posti e incarichi Paperclip, nascita R&D, additive

- 276 (P1X-01): `@x9-forge/contracts/capability` esporta `CAPABILITY_TOOL_ACCESS`, `CapabilityToolAccessSchema`, `capabilityToolAccess`, `toolsForRole` e il tipo `CapabilityToolAccess` (consumatori: agent-core, cap-paperclip).
- 278 (P1L-06): rotte asset della memoria aziendale, `INTERNAL_MEMORY_ASSETS_PATH`, `InternalMemoryAssetIngestRequestSchema`, `InternalMemoryAssetIngestResponseSchema`, `InternalMemoryAssetListQuerySchema`, `InternalMemoryAssetListResponseSchema` e i tipi `InternalMemoryAssetIngestRequest`, `InternalMemoryAssetIngestResponse`, `InternalMemoryAssetListQuery`, `InternalMemoryAssetListResponse` (consumatori: memory, cap-lab).
- 279 (P1L-06): `internalMemoryAssetIngestContract` (POST) e `internalMemoryAssetListContract` (GET), oggetti di contratto `{method, path}` delle rotte asset, importabili da X9 e dalla prova.
- 280 (P1P-02): `internalPaperclipSeatsReadContract`, lettura dei posti Paperclip, con `INTERNAL_PAPERCLIP_SEATS_PATH`, `InternalPaperclipSeatsQuerySchema`, `InternalPaperclipSeatSchema` e `InternalPaperclipSeatsResponseSchema` (consumatori: cap-paperclip, factory di Forge).
- 281 (P1P-02): `internalPaperclipSeatIssuesReadContract`, lettura degli incarichi del posto, con `INTERNAL_PAPERCLIP_SEAT_ISSUES_PATH`, `InternalPaperclipSeatIssuesParamsSchema`, `InternalPaperclipSeatIssueSchema` e `InternalPaperclipSeatIssuesResponseSchema`.
- 282 (P1L-05): `internalCompanyRdBirthContract`, nascita di Ricerca e Lab all'avvio della società, con `INTERNAL_COMPANY_RD_BIRTH_PATH`, `COMPANY_RD_PARTS`, `CompanyRdPartSchema`, `CompanyRdBirthRequestSchema`, `CompanyRdBirthResultSchema` e i tipi `CompanyRdPart`, `CompanyRdBirthRequest`, `CompanyRdBirthResult` (consumatore: factory di Forge).
- `dist` ricostruita; conservati tutti i 587/587 export di `dist/http/endpoints/index.cjs` nel confronto prima/dopo.

## v1.58.0 — permessi per ruolo, strumenti solo-Director, iscrizione in Paperclip, additive

- 265 (E2B-02): accesso read/write per strumento (consumatori: agent-core, cap-paperclip).
- 266-267 (E2B-02): ruoli e `roleScopePolicy` (consumatori: agent-core, factory di Forge).
- 268 (E2B-02): richiesta di approvazione umana di una scrittura e risposta che la decide (consumatori: agent-core, adapter Paperclip).
- 269 (E2B-03): `roles` negli strumenti e `toolsForRole` (consumatori: agent-core, cap-paperclip).
- 270 (E2B-03): capacità di base per ruolo, il Director può solo aggiungere (consumatori: factory di Forge, agent-core).
- 271 (E2B-04): iscrizione in Paperclip (`PaperclipEnrollmentSchema`) e rotta `/internal/paperclip/enrollments/resolve` (consumatori: cap-paperclip, adapter Paperclip, factory di Forge).
- 261-264 (AGD-02, PA-1.4, PA-1.6, AZE-01): vedi sotto.
- 262: `paperclip_search` e `paperclip_activity` (consumatore: cap-paperclip).
- 263: `BusinessUnitTypeCardSchema`, scheda del tipo di BU (consumatore: factory di Forge).
- 264: codici `business_unit_pending|refused|unavailable|register_failed|failed` (consumatori: agent-core e cap-paperclip).
- 261: `readDevSessionAssetContract`, byte di un file consegnato da una sessione autonoma con impronta (consumatore: cap-dev).
- Unisce main v1.57.0 (c978daf) con i contratti 261-264 su un solo commit; `dist` rigenerata dalla build.

## v1.57.0 — lab document ingestion and decision request routes, additive

- AGL-02: lab_ingest accetta un documento con AssetRef e brani.
- AGX-01: rotte interne delle richieste di decisione (apri, leggi, esito).
- Export the document ingestion schema through `@x9-forge/contracts/capability/lab` and the decision request contracts through `@x9-forge/contracts/http`; regenerate the distribution for X9 consumers.
- Built on v1.56.0 (main 716b5c3): keeps AVV-30 `daily_recap` and every 1.56.0 contract.

## v1.56.0 — company release (AGB-05), additive

- Single release for the agentic company: decision request (1.51.0), business unit competencies and referents (1.52.0), company asset reference (1.53.0), asynchronous per-agent turn jobs (1.54.0), company shared mailbox (1.55.0), automatic device snapshots (1.50.0) and the `daily_recap` owner notice kind (1.49.5, AVV-30) on one commit.
- No schema changed in this step: it joins `codex/cuore-bridge-148` and `opus/bridge-avvisi-20261020` and rebuilds `dist`. Consumers: agent-x9 (cap-email, cap-paperclip, cap-lab, memory, agent-core, cap-approvals) and forge-v2 (factory, web) pin this commit.

## v1.55.0 — company shared mailbox (AGB-04), additive

- Add `SharedMailboxSchema`, `SharedMailboxHolderSchema`, `SharedMailboxLabelSchema`, `SharedMailboxThreadSchema`, `parseSharedMailboxSubjectLabel`, `routeSharedMailboxMessage` (thread, then label in the subject, then Director) and `SHARED_MAILBOX_ROUTE_VIAS` to `@x9-forge/contracts/organization`.
- No existing schema changed. Consumers: cap-email (AGX-04), factory-svc agent birth (AGF-05).

## v1.54.0 — asynchronous per-agent turn jobs (AZ-EMAIL-LUNGHE), additive

- Add submit, read and result acknowledgement contracts, inferred types and validated path helpers to `@x9-forge/contracts/http`. Submission reuses the synchronous turn request with a 1–200 character idempotency key and optional email origin; HTTP 202 returns the durable job receipt, HTTP 409 uses `INTERNAL_AGENT_TURN_JOB_CONFLICT` for different content under the same key.
- Share job states and read validation: results only accompany completed jobs, errors only failed or uncertain jobs. Delivery acknowledgement echoes the stored result digest and is idempotent.
- Consumers: X9 agent-core and cap-email in follow-up tasks B–F. Distribution build and consumer pins follow separately; the synchronous endpoint is unchanged. These contracts alone do not implement durable jobs or email delivery.

## v1.53.0 — company asset reference (AGB-03), additive

- Add `AssetRefSchema`, `AssetOriginSchema` (origin kinds email, archive, session), `AssetSha256Schema` and `ASSET_ORIGIN_KINDS` to `@x9-forge/contracts/organization`.
- No existing schema changed. Consumers: company memory A (AGM-01), cap-lab (AGL-02), cap-email (AGX-03), cap-dev (AGD-01).

## v1.52.0 — business unit competencies and referents in the lead birth request (AGB-02), breaking

- `BusinessUnitLeadBirthRequestSchema` now requires `businessUnit.competencies` and `businessUnit.referents`. Add `BusinessUnitLeadReferentSchema` to the business unit lead contracts.
- R-37: no business unit lead birth requests are saved in production.
- Consumers: forge-v2 factory-svc `business-unit-lead.routes.ts` (AGF-01), agent-x9 cap-paperclip `runtime.ts` (AGP-01), and their fixtures must adopt the required fields and update the bridge pin.

## v1.51.0 — decision request and email reply outcome (AGB-01), additive

- Add `DecisionRequestSchema`, `DecisionOutcomeSchema`, `DecisionEmailReplySchema`, `decisionOutcomeFromEmailReply` and `decisionRequestSubjectLabel` (plus channel, id and option schemas) to `@x9-forge/contracts/organization`: an email reply «approvo / rifiuto: motivo» becomes the outcome of a decision request.
- No existing schema changed. Consumers: agent-x9 cap-email (AGX-01) and company memory A (AGM-01).

## v1.50.0 — automatic device snapshots (SNAP-AUTO), additive

- Add `backupDeviceAutoCreateInfoContract` (GET) and `backupDeviceAutoCreateContract` (POST) at `/backup/api/auto-create`, authenticated by device signature, and their strict schemas via `@x9-forge/contracts/capability`.
- Permanent authorization covers snapshot creation only: the body accepts a release and optional resource, never a restore kind. Export `BACKUP_AUTO_CREATE_DAILY_MAX` (6) and closed refusal codes `off`, `needs-passkey`, `daily-cap`, `busy`, `invalid`.
- Existing status, snapshot origins and passkey approval contracts remain unchanged. Consumers: cap-backup (x9-hotfix-backup/002) and x9-snapshot (mods-avvisi/022); adoption and deployment are separate.

## v1.49.5 — daily recap owner notice kind (AVV-30), additive

- Add `daily_recap` to `OwnerNoticeKindSchema` and its label «☀️ Recap del mattino» to `OWNER_NOTICE_KIND_LABEL` in `@x9-forge/contracts/capability`. Root cause: the night morning recap had no kind of its own, and reusing `fault` or `release_ready` would show a false label to the owner.
- Bodies and responses of `ownerNoticeDeviceContract` are unchanged; existing kinds stay valid.
- Consumers: agent-x9 cap-approvals (AVV-31, label comes from the bridge) and night `brief_cantiere.py mattino` (AVV-32).

## v1.49.4 — capo-bu literal and node-free subpath on one branch, additive

- Root cause: il letterale capo-bu e il sottopercorso node-free stavano su due rami diversi. The lane branch now carries both `BUSINESS_UNIT_LEAD_PROFILE_TEMPLATE` / `BusinessUnitLeadProfileTemplateSchema` (`capo-bu`) and the `@x9-forge/contracts/organization/business-unit-lead` subpath (1.49.3), with rebuilt `dist/`.
- Consumers: forge-v2 factory-svc `business-unit-lead.routes.ts` imports the literal from the subpath after the pin update.

## Unreleased — capo-bu profile template is a shared literal (R-14), breaking

- `BusinessUnitLeadBirthRequestSchema.profileTemplate` now accepts only `'capo-bu'` instead of any kebab-case string. Add `BUSINESS_UNIT_LEAD_PROFILE_TEMPLATE` and `BusinessUnitLeadProfileTemplateSchema` to `@x9-forge/contracts/organization` so consumers import the value instead of re-declaring it.
- Consumers: forge-v2 factory-svc `business-unit-lead.routes.ts` and `@forge/types` `FactoryWorkspaceProfileSchema` import the literal; agent-x9 cap-paperclip fixtures and the agent-core registry move from `'bu-lead'` to `'capo-bu'`.

## Unreleased — business unit lead birth endpoint (AZB-04), additive

- Add `INTERNAL_BUSINESS_UNIT_LEAD_BIRTH_PATH` and `internalBusinessUnitLeadBirthContract` to `@x9-forge/contracts/http`: `POST /api/internal/factory/business-unit-lead`, token authentication via `INTERNAL_TOKEN_HEADER`, reusing `BusinessUnitLeadBirthRequestSchema` and `BusinessUnitLeadBirthResultSchema`.
- Consumers: forge-v2 factory-svc (AZG-05) and agent-x9 Director tool «crea BU» (AZX-06).

## Unreleased — feature switches (BR-AUT-02), additive

- Add `FeatureSwitchStateSchema`, strict `FeatureSwitchSchema`, `FeatureSwitchListSchema` and inferred types to `@x9-forge/contracts/capability`. Enabled functions cannot have open links; lists require unique function names.
- Consumer adoption follows in X9-AUT-04, FG-AUT-01 and NM-096; this contract alone does not enable functions.

## Unreleased — `riassunto` nella richiesta di snapshot (BR-AUT-01), additivo

- `BackupDeviceRequestBodySchema` accetta il campo opzionale `riassunto` (stringa trim, 1..600 caratteri): «cosa potrai fare» con il rilascio, mostrato nella richiesta di snapshot sul telefono. I corpi senza il campo restano validi; il corpo resta `.strict()`.
- Consumer: night (NM-091) lo compila nella richiesta di snapshot.

## v1.49.2 — limiti del turno per agente (giro 0 azienda agentica), additivo

- Add `AgentTurnLimitsSchema`, `AgentMaxToolRoundsSchema`, `AgentTurnBudgetSchema`, `AGENT_DEFAULT_MAX_TOOL_ROUNDS` (5), `AGENT_MAX_TOOL_ROUNDS_CEILING` and the lenient reader `readAgentTurnLimits(context)` to `@x9-forge/contracts/agent`.
- New optional `context.json` field `turnLimits` `{ version, maxToolRounds: 1..200 | 'unlimited', budget?: { maxTokensPerTurn } }`; `'unlimited'` requires a budget. Absent ⇒ 5 rounds, no turn budget (today's behaviour). Invalid ⇒ defaults, never unlimited.
- Consumers: X9 agent-core `core/turn-processor.ts` and `core/conversation.ts` (reader); Forge factory writer and the agent settings page (follow-up). Context schemas are passthrough, so older consumers ignore the field.

## 1.49.1 + riconciliazione 18/10 (main b9a270e, consumer per SHA) — solo additivo

- La versione resta 1.49.1 (agent-core la fissa nel suo test di adozione); i consumer pinnano per SHA.
- Quaderno cap-lab: endpoint `src/http/endpoints/internal-capability-lab.ts` (pagine, dettaglio, crescita, competenze, lacune, export) con `LabHttpErrorSchema` derivato da `LabToolErrorSchema`.
- Lab: `src/capability/lab/browse.ts` e `growth.ts` (navigazione del quaderno e storico della crescita).
- Organizzazione e simulazione: `src/organization/*` (scenari versionati, corpora, esperimenti, `organizationRun` nel turno per agente).
- Paperclip: `AGENT_CREDENTIAL_COMMERCIAL_SERVICE_IDS` include `paperclip` e `github`.
- Sessioni di sviluppo e produzione cap-dev: `src/capability/dev/production-*`.
- Connect: `src/capability/connect/*` con i nuovi permessi `mail_read` e `drive_read`.
- Test: l'elenco del sottopercorso `capability/dev` conosce i due controlli nuovi.
- Attenzione R-37: `LabPageListOutputSchema`, `LabPageDetailOutputSchema`, `LabGrowthHistoryOutputSchema`, `LabExportResultSchema` hanno campi obbligatori nuovi (`snapshotVersion`, `truncated`, `content`, `partial`): sono risposte di cap-lab, non dati salvati; cap-lab non è ancora in produzione.

## v1.49.1 — fonte iniziale salvata rilegge gli slot registrati dopo (RIL-MODELLI-SLOT-NUOVI), patch

- Add `AgentModelSavedInitialSourceSchema`, `AgentModelSavedBootstrapSourceSchema` and `MODEL_SLOT_REGISTERED_AFTER_SOURCE_REASON` to `@x9-forge/contracts/model-router`: a source saved by an earlier bridge (34 slots on 13/10) that does not name a slot registered since (`lab_digest`) reads that slot as excluded `not-installed`, reason `Capability has no model receiver yet`.
- `AgentModelsStateSchema.initialSource` and `.bootstrapSource` use the saved variants, so X9 and Forge read persisted sources the same way.
- Export `MODEL_SOURCE_SLOTS_EXACTLY_ONCE_MESSAGE`, the message of that refusal, so consumers can name the cause instead of a generic error.
- Unchanged: a slot named twice or unknown is still refused; `AgentModelInitialSourceSchema` and `AgentModelBootstrapSourceSchema` stay strict for fresh producers.

## v1.49.0 — ricomposizione: cuore (1.48.0) + Models/News/Briefing/Native/Coach (bridge-compose-1210), solo additivo

- Merge commit di codex/bridge-compose-1210 in codex/cuore-bridge-148: nessun export di 1.48.0 rimosso.

## Unreleased — SIM01-b experiment pinned to a scenario corpus, additive

- `ExperimentSchema` gains optional `corpus` (`ScenarioCorpusSchema`); experiments without it stay valid.
- Add `assertScenarioMatchesCorpus(corpus, scenario)` returning `{ ok: true }` or `{ ok: false, reason: 'unknown_scenario' | 'version_mismatch' | 'hash_mismatch' }`; re-exported from `@x9-forge/contracts/organization`. Version and `dist` untouched.

## Unreleased — SIM01 versioned scenarios and corpora, additive

- Add `ScenarioVersionSchema`, `ScenarioVersionRefSchema`, `ScenarioCorpusSchema` and inferred types to `@x9-forge/contracts/organization`: strict payloads, required lowercase SHA-256, positive integer versions, nonempty items/references and unique item/scenario identities. Reuse the evidence hash schema with stricter casing and presence. Version and `dist` untouched.

## Unreleased — X01 turno per agente, `organizationRun` opzionale, additivo

- `InternalAgentTurnRequestSchema` gains optional `organizationRun` `{ context, attempt }` (reusing `OrganizationRunContextSchema` and `RunAttemptSchema`); `attempt.runId` must equal `context.runId`. Legacy bodies stay valid. Version and `dist` untouched.

## Unreleased — cap-lab browse, dettaglio, export (T2-b), additivo

- Add `capability/lab/browse`: page list (paged), page detail (page, claims, links, sources), export request/result with a server-chosen safe filename, and `LabBrowseErrorSchema` reusing `LabToolErrorSchema`.
- Re-export growth (T2-a) and browse symbols from `@x9-forge/contracts/capability/lab`. Additive only; version and `dist` untouched.

## Unreleased — cap-dev (P04), additivo

- Add the `@x9-forge/contracts/capability/dev` subpath re-exporting `signed-command` (v2 signed command, canonicalization) and `config-state` (binding, config, state).
- Additive only: no dev exports at the package root or in `./capability`. Version and `dist` untouched.

## Unreleased — C02 additivo, sub-path ./organization

- Re-export from `@x9-forge/contracts/organization` the C02 contracts: `decision-response`, `outcome-intake`, `publication-ref`, `experiment`, `company-memory`.
- Additive only: no existing shape changes and no organization exports at the package root. Version is decided by whoever releases; no `package.json` or `dist` change.

## Unreleased — organization (C01)

- Add the `@x9-forge/contracts/organization` subpath with canonical run context, attempt, outcome and operation contracts.
- Re-export the existing organization schemas and types without changing their shapes. This is additive, with no breaking changes or organization exports at the package root.
- Package version remains unchanged; compiled artifacts are left to the release process.

## v1.48.0 — models content version and durable per-slot progress

- Add portable synchronous catalog/configuration content fingerprints, the shared modelsVersion and withCatalogVersion stamping helper.
- Extend pending work with unchanged slots, typed sanitized reasons, state/install call counts and the final modelsVersion; retain previous payloads.
- Add optional apply/heirs/card fields to existing overview rows and strict stack/agent targets with one additive async apply/job endpoint pair.
- Accept per-heir saved configurations alongside legacy IDs and optional canonical command/runtime evidence on root/child jobs; new producers attest terminal completion explicitly.
- Add catalog-changed, catalog-version-mismatch, model-unavailable, qualification-failed and consumer-rejected management reasons.
- Consumers tracked in CUORE-MODELLI-LOTTI-1410: X9 delta/queue/consumer jobs and Forge vault/factory/web; no consumer deployment included.
## Unreleased — approved contract composition (version remains 1.47.0)

- Merge initial read-only models (524b5fad), c.3 News/Briefing (e45f815) and Native/Coach/browser (d98c0c05), retaining their history.
- Preserve all 18 existing internal actions and TTS_PROVIDER; add the five approved C actions: news_digest, news_digest_topic, calendar_today, calendar_week, lab_execute.
- Retain positive model CAS, scoped ordinary configuration and authenticated browser/native boundaries; rebuild ESM/CJS and portable Python from the combined source.
- Local candidate only: consumer pins, adoption and live verification remain separate.

## v1.47.0 — rilascio unico: Chiavi (1.44.3) + Modelli (27fa07d, 1.45.0) + Paperclip (main 1.45.0)

Composizione senza nuovi contratti: unisce le tre linee, nessun simbolo rimosso (verificato su ogni sottopercorso,
ESM, contro i tre pacchetti di origine).

- Linea Chiavi `codex/chiavi-100-bridge` 6dc32d6 (1.44.3): requisiti minimi delle credenziali, esecuzioni fisse dei chiamanti diretti (1.44.1),
  fonte della voce applicata e `agentVoiceSourceOf` (1.44.2/1.44.3), composizione dei contratti di modello con Chiavi.
- Linea Modelli `codex/c5-modelli-consumatori-bridge` 27fa07d (1.45.0): registro dei 34 consumatori, autorità del Master, osservazioni locali
  (agente, primario, backend telefono), InitialSource, fonti legacy con protocollo Live.
- `main` b22032d (1.45.0): sottopercorso `capability/paperclip`.
- Conflitti: `internal-agent-model-source-observation.ts` lato Modelli (superset); `endpoints/index.ts`, `capability/index.ts`: unione;
  `tests/cjs/smoke.cjs` lato Chiavi (superset). La composizione 1.46.0 di F (`codex/modelli-canonical-complete-f`, d6523a5) NON è inclusa.
- Versione 1.47.0 perché 1.45.0 indicava due contenuti diversi (Modelli e Paperclip) e 1.46.0 è il nome della composizione di F non unita.
- `.nvmrc` 24 (standard dello stack, R-32).

---


## 1.46.0 — composed local candidate

- Compose Paperclip, Keys, Models, scoped capability configuration, phone/Web channels and Knowledge without removing existing public entrypoints.
- Retain 35 registered model consumers, roleless InitialSource, positive legacy observation, primary local-source and phone backend observation contracts.
- Add Coach versioned program/session operations, native ElevenLabs channels, scoped RAG citations and loaded inventory authority; retain the qualified Web admission/readback semantics.
- Preserve public Web metadata/session and administrative invitation APIs together; carry Knowledge telephone entries into the canonical admission projection.
- This is a local integration candidate. Consumer pins, final verification and independent review precede publication; no deployed behavior is claimed.

## Unreleased — positive legacy model observation

- Add canonical observed consumer readback with actual settings and strictly null configVersion/requestId; preserve installed confirmation, receipt outcomes and unknown semantics.
- Retain canonical identity/scope/routing/reason/embedding validation. Producers must prove actual legacy authority and fail closed when modern authority is present; consumer wiring and live bootstrap remain separate qualification.
- Add source, compiled public-format and type probes without changing package version, exports or dependency pins.

## Unreleased — roleless InitialSource contract

- Add strict AgentModelInitialSourceSchema/type and Bootstrap-equivalent current helper through existing root/model-router exports; preserve all34 canonical consumer coverage, routing/settings and Master-only Bootstrap.
- Add optional nullable state.initialSource with exact identity, null saved/runtime/versions and mutually exclusive source authority. No new maximumage is added to Bootstrap-equivalent freshness.
- Qualify the additive contract separately from composition; packageversion stays1.45.0. Runtime firstMaster/bootstrap and first-save preservation remain consumer work, with no live claim.

---

## 1.45.0 — 2026-10-09

- Add the canonical `@x9-forge/contracts/capability/paperclip` subpath and capability barrel exports for material events, configurable role routing, resolved routes, durable handoff envelopes/receipts and manual decision audit records.
- Add four native Paperclip tool identifiers with strict input/output schemas and server-owned tenant/owner/agent-to-native company/agent/role bindings.
- Add communication, reply, host-only manual confirmation and decision-view schemas. Manual attestation records provenance and never claims to update Paperclip or exposes an LLM confirmation tool.
- Preserve every historic public subpath/symbol while allowing additive exports in the compatibility guard; regenerate ESM, CJS and portable declarations. No existing protocol changed.
- This package supplies contracts only. Per-agent provisioning, credentials, service deployment and real material/email workflow remain consumer/operator integration work.

## 1.46.0-capabilities-c.2 — local development

- Preserve full tenant/owner scope in context and spend requests, with explicit legacy compatibility; share trusted identity with native per-agent turns.
- Add fixed News/Calendar calls and SQL-lease-only Lab execution; keep internal actions outside model-visible manifests and results free of credentials.
- Register the actual Lab digest model reader (C35); no inactive read-model slot. Consumers: X9 capability-sdk/Core/News/Briefing/Ricerca/Lab/QA, Forge existing model and capability panels. Local package only.

## 1.46.0-capabilities-c.0 — local development

- Add scoped ordinary configuration, Master provenance, per-key effective observations and remote lifecycle on existing per-agent routes. Preserve B1/legacy formats.
- Add canonical workspace digests and retained single-capability authority lookup, plus typed structured settings and generated Python admission contracts.
- Consumers tracked in Capabilities phase35: X9 capability-sdk/agent-core/services and Forge factory/web. Local package only; no release or live claim.

All notable changes to the bridge package. This project adheres to [Semantic Versioning](https://semver.org/) at the milestone level (v1.0, v1.1, etc.); within a milestone, distribution is via SHA-pinned `git+https#<sha>` (no per-feature versioning).

## How releases work in this repo

- **No npm registry.** Consumers (agent-x9, forge-v2) depend via `git+https://github.com/App-Templates/x9-forge-contract.git#<sha>` with committed ESM/CJS `dist/`; `prepare` installs hooks only.
- **Atomic SHA bump.** Breaking contract changes require atomic SHA bump in BOTH consumer repos in the same step (RLSE-02). Never one consumer at a time.
- **Deprecation workflow** (RLSE-03): When deprecating a public symbol, add `/** @deprecated <reason — removal in v<X.Y>> */` JSDoc with explicit removal milestone. Minimum 1 milestone-cycle grace period before removal.

---

## v1.44.3 — la proiezione è una funzione del contratto

### Added (additive)

- `./http/endpoints`: `agentVoiceSourceOf(context)` — la proiezione whitelist di un contesto caricato verso `AgentVoiceSource`, una sola volta
  (agent-core la usa per rispondere, i consumatori per le fixture). `null` = nessuna fonte: mai una ricostruzione.

---

## v1.44.2 — fonte della voce applicata di un agente caricato (cap-voice)

### Added (additive)

- `./http/endpoints`: **`internalAgentVoiceSourceContract`** (`GET /internal/agents/:agentId/voice-source`, `:agentId` = id runtime) e `AgentVoiceSourceSchema`:
  proiezione non segreta del contesto CARICATO in agent-core (scope, identità, nome, `voiceConfiguration` o null, attestazione del workspace).
  Stessa risposta per un agente da file e per l'agente primario da env: le capacità non leggono più il disco di altri servizi.

Solo aggiunte.

---

## v1.44.1 — esecuzioni fisse per i chiamanti diretti (cap-voice, cap-security)

### Added (additive)

- `./http/endpoints`: dieci esecuzioni fisse in `INTERNAL_AGENT_EXECUTIONS` per i servizi che chiamano una capacità
  senza passare dal turno di un agente: `voice_calendar_{week,create,update,delete}`, `voice_email_send`,
  `voice_contacts_search`, `voice_schedule_create`, `security_{light_on_group,light_on,come_home}`. Il chiamante dice COSA fare per l'agente
  indirizzato; chiavi, identificativi e identità sono sempre quelli dell'agente caricato in agent-core, mai del chiamante.
  Input stretti, uguali agli schemi nativi dei tool. Inventario delle esecuzioni: da 8 a 18.

Solo aggiunte: nessun simbolo esistente cambia o viene rimosso.

---

## v1.45.0 — approved Models contracts and independent public entrypoint loading

### Added (additive)

- Canonical registry of 34 model consumers, single/failover policy, embedding dimensions, labels, scope and execution boundaries.
- Explicit Models source observations and generation, Master/agent configuration, compare-and-swap versions, installation transport, rebuild and readback metadata.
- These contracts were already implemented and independently reviewed before this release; version 1.45.0 makes their distribution explicit. No handler or live runtime behavior is introduced here.

### Fixed

- Public entrypoints initialize independently in ESM and CommonJS after the approved deferred canonical credential-key schema correction. The native CJS smoke includes all 18 entrypoints in fresh processes.
- Release documentation describes committed distribution files and the actual hooks-only `prepare` step. Consumers must install an approved immutable Git SHA.

---

## v1.44.0 — voce, telefono, canale web e identità esplicita del contesto agente

### Added (additive)

- `./http`: additive Web administrative snapshot, policy preview/apply and read-only catalog descriptors, bound to current Forge owner/SA session evidence.
- `./agent` / `./http`: bounded plain-text channel transcript DTO and opaque-entry authenticated reads, with explicit unavailable/retention states and full binding correlation. No provider URL or raw envelope is exposed.

- `./capability` / `./http/endpoints`: **descrittore della voce** per capacità vocali (BRIDGE-VOICE-DESCRIPTOR). Autore Codex E, verifica Codex F (APPROVE).
- `./http/endpoints`: **contratto del canale telefono** (CANALI-C2-BRIDGE B1+B2+B4). Autore Codex F, verifica Codex D (APPROVE).
- `./agent`: **identità esplicita del contesto agente** con ruolo master/erede e provenienza dal Master, funzione unica di riconoscimento (BRIDGE-IDENTITA-AGENTE, R-33). Autore Codex D, verifica Codex A (APPROVE).
- `./http/endpoints`: **contratti del canale web** — link, sessione, catalogo conversazionale e callback di ammissione Forge fail-closed (CANALI-C3-BRIDGE B1+B2+B3). Autore Codex A, verifica Codex F (APPROVE, suite completa 3562/3562).

Solo aggiunte: nessun simbolo esistente cambia o viene rimosso.

---

## v1.43.0 — registro canonico dei consumer di modello (Modelli M3)

### Added (additive)

- `./model-router`: **registro dei consumer** (`model-consumers`) — tupla canonica slot/capability/function con requirements (`agent_chat` · `agent-core` · `reasoning`: tools=true, stream=false, structuredOutput=false), schema Zod e tipi, lookup esatto. Nessun default, provider, prezzo o attestazione applicata.
- `./model-router`: costante esportata per lo slot server-owned `agent_chat` in `agent-model-configuration` (prima citato solo in commento). Gli slot di memoria e audio arriveranno con M4.

Autore Codex D, verifica indipendente Codex B (APPROVE).

---

## v1.42.0 — accessi e richieste delle porte Telegram/email (Canali C1)

### Added (additive)

- `./agent`: **policy di accesso delle porte** (`agent-channel-access`) — Telegram `approved-chats`/`anyone` con chat ammesse esplicite (lista vuota = chiusa), email `address-book`/`anyone` con fonte Rubrica (complete/partial/unavailable, scope, versione, data; fonte assente o scaduta non ammette). Campo additivo `configuration.access` in `agent-channel-configuration`: i context esistenti senza `access` restano validi.
- `./agent`: **richieste e ricevute** (`agent-channel-access-requests`) — snapshot delle richieste `/start` (solo metadati, id/chat/update unici, CAS della coda), comando «Salva e applica» per porta con ricevuta applied/pending/failed, replay esplicito e correlazione completa; nessun messaggio ordinario né credenziale nei DTO.
- `./http`: endpoint interni X9 `internal-agent-channel-access` (GET snapshot, POST apply, autenticazione di servizio esistente) e facciata Forge `forge-agent-channel-access` (anteprima distinta dall'applicazione, «Lascia com'era» senza comandi).

Solo contratti: nessun handler, consumer invariati finché non adottano il nuovo SHA. Autore Codex B, verifica indipendente Codex D (APPROVE).

---

## v1.41.0 — approvazioni firmate con passkey e punti di ripristino dei server (fase 59)

### Added (additive)

- `./capability`: **approvazioni firmate** (`approvals`) — permesso canonico v1 firmato Ed25519 con prefisso di dominio (`canonicalApprovalPermit`), tipo legato al cliente, scope tenant/owner/agente, hash del testo, vincoli piatti 1..16, finestra 60..900 s, nonce 128 bit; controllo puro lato cliente `checkApprovalPermit`; contratti `createApprovalRequestContract`, `deliverApprovalPermitContract`, `pendingApprovalsContract`, `approvalKeysContract`. Una capacità condivisa per ogni azione delicata (snapshot, cap-dev, rilasci, merge, pagamenti); vettore di firma fisso nei test.
- `./capability`: **cap-backup** (`backup`) — risorse per provider (hostinger), stato (snapshot unico con origine, azione, backup automatici, ultimo rilascio verificato, salute), tipi `backup.*` e vincoli, strumenti `backup_status/create/restore`, API dei dispositivi (`backupDeviceStatusContract`, `backupDeviceRequestContract`, `backupDeviceVerifiedContract`).
- `./auth`: **firma dei dispositivi** (`device-signature`) — messaggio canonico, quattro intestazioni `X-X9-Device-*`, finestra ±60 s; `EndpointAuthType` aggiunge `device_signature`.
- `./agent`: `HOSTINGER_API_TOKEN` tra le credenziali note (servizio commerciale `hostinger`); `./vault`: `APPROVALS_SIGNING_KEY` tra le chiavi platform-internal (mai proiettata negli agenti).
- Nessun sottopercorso nuovo, nessun simbolo esistente cambiato; consumer 1.40 restano validi.

---

## v1.40.0 — modelli governati per funzione e servizio di ogni credenziale (MODELLI M1 + BRIDGE-SERVIZI)

### Added (additive)

- `./model-router`: catalogo dei modelli per funzione attestato (`model-catalog`), configurazione dei modelli per agente con pin completo e fonte (segue il Master / personalizzato) (`agent-model-configuration`), impostazioni modello delle capacità (`capability-model-settings`), anteprima e applicazione in blocco con versione e prova di applicazione (`models-batch`). Base contrattuale della pagina «Modelli» di Forge (unico posto di modifica dei modelli).
- `./http/endpoints`: contratti `forge-models`, `internal-agent-model-catalog`, `internal-models-batch`.
- `./agent`: `agent-credential-services` — per ogni credenziale dichiarata il tipo (credenziale, impostazione, identificatore), il servizio commerciale per le chiavi univoche, i fornitori candidati per i selettori multi-fornitore, i token interni X9/Forge marcati come interni, etichetta italiana. Nessun valore.
- Nessun simbolo esistente cambiato; consumer 1.39 restano validi.

---

## v1.39.0 — attestazione del workspace applicato e metadati dell'inventario (BRIDGE-139)

### Added (additive)

- `./agent`: attestazione opzionale `workspace` (versione applicata, sha256, ora di caricamento, configVersion) nel risultato di gestione, nello stato di gestione e nella riga di inventario agenti; `workspace: null` = attestazione assente, mai ricostruita. Un comando con `workspace: null` non può dichiarare outcome `ok`; `configVersion` deve coincidere con `versions.applied` quando entrambi presenti. Helper `attestedWorkspaceVersionOf(row)`.
- Inventario agenti (`internal-agents-list`): metadati osservati opzionali `capabilities: [{ name, enabled }] | null` e, nello stato Telegram, `botUsername` (solo username Telegram valido, 5–32 caratteri, termina in `bot`, niente URL/token) e `allowFromCount` (intero ≥ 0, mai gli id).
- Righe e risultati 1.38 senza i nuovi campi restano validi.

---

## v1.38.0 — id vault dell'agente nell'identità runtime (BRIDGE-138)

### Added (additive)

- `./agent`: campo opzionale `identity.vaultAgentId` (intero positivo, id della riga agente in Forge) in `AgentRuntimeIdentitySchema`; helper `vaultAgentIdOf(ctx)` → id oppure `null`, letto solo da `identity` (mai derivato da slug, id runtime o `agentId`).
- Forge lo scrive insieme a `identity` nello stesso salvataggio della voce; X9 lo usa solo per `VaultClient.resolve`, senza ripieghi su altri agenti. Contesti 1.37 senza il campo restano validi.

---

## v1.37.0 — identità canonica nel contesto e voce legata all'id di gestione (BRIDGE-136a)

Correzione di 1.34: `voiceConfiguration.agentId` è l'id di GESTIONE (Forge), non quello runtime.

### Added (additive)

- `./agent`: campo opzionale `identity` (`AgentRuntimeIdentitySchema`, coppia gestione/runtime) nel contesto con canali e nella variante Write; helper `managementAgentIdOf(ctx)` → id di gestione oppure `null`.

### Changed

- Validazione dello scope del contesto: con `identity`, `identity.runtimeAgentId` deve coincidere con l'agente del contesto; l'id di gestione viene da `identity` oppure dai canali (tutti concordi); `voiceConfiguration.agentId` deve coincidere con l'id di gestione. Senza alcuna fonte di gestione resta valido il caso 1.34 (voce = agente del contesto).
- Ora rifiutati: canali con id di gestione discordanti; `identity` discordante dai canali; voce con id di gestione senza `identity` né canali. **Forge deve scrivere `identity` insieme alla voce.**

Verificato da revisore indipendente V15: 2244/2244, 8/8 mutazioni uccise, R-14 PASS.

---

## v1.36.0 — descrittore D-A9 del workspace agente (R7-1)

Additivo: un context.json 1.35 senza il campo resta valido.

### Added (additive, backward-compatible)

- `./agent`: `AGENT_WORKSPACE_HUMAN_FILES` (IDENTITY.md, SOUL.md, POLICIES.md, USER.md) e `AGENT_WORKSPACE_TOOLS_FILE` (TOOLS.md, generato e mai modificabile) come costanti canoniche; `AgentWorkspaceDescriptorSchema` con origine per file (Master/modello oppure proprio dell'agente, `kind: 'agent'`), versione salvata/applicata (schemi di versione esistenti), hash, data, cronologia e richiesta di ritorno a una versione precedente con versione attesa; skill progressive (descrizione sempre, procedura su richiesta, solo capability abilitate, limiti di dimensione). Permessi solo da `AgentScopePolicy` (nessun secondo schema).
- `./agent`: campo opzionale `workspace` nel contesto con canali e helper `appliedWorkspaceVersion(ctx)` → numero oppure `null`.

### Note

- La richiesta di ritorno da sola non verifica la versione di destinazione: la verifica avviene con lo schema di validazione che la accompagna (usare quello).

Verificato da revisore indipendente V13: 2152/2152, 11/11 mutazioni uccise, R-14 PASS.

---

## v1.35.0 — catalogo voce di cap-voice (BRIDGE-135)

Additivo: export 1.34 invariati.

### Added (additive, backward-compatible)

- `./http`: `internalVoiceCatalogContract` — `GET /internal/voice/catalog` (header interno del bridge, nessun corpo), risposta `VoiceProviderCatalogSchema` con versione del catalogo. cap-voice dichiara i provider, protocolli, trasporti, modelli e voci realmente supportati; Forge li legge per i menu, mai un catalogo inventato.

Verificato da revisore indipendente V11: 2046/2046, 4/4 mutazioni uccise, R-14 PASS.

---

## v1.34.0 — voce e scopo applicati nel contesto agente, identità del chiamante (BRIDGE-134)

Additivo: un context.json 1.33 senza i campi nuovi resta valido.

### Added (additive, backward-compatible)

- `./agent`: campo opzionale `voiceConfiguration` (`AgentVoiceConfigSchema`, salvata + applicata + versioni) nel contesto con canali e nella variante Write; `agentId` deve coincidere con lo scope del contesto. Helper `appliedAgentVoiceSettings(ctx)`: impostazioni applicate oppure `null` (motivo distinguibile `voice_not_applied`), mai un default inventato.
- `./agent`: campo opzionale `scopePolicy` (`AgentScopePolicySchema`, policy applicata con la sua versione) e helper `appliedAgentScopePolicy(ctx)` → policy oppure `null`.
- `./http` voice-register: campo opzionale `caller` (`OutboundCallerIdentitySchema`), identità autorevole del chiamante sul numero condiviso; i campi legacy restano validi, una discordanza è rifiutata.

### Note

- `VoiceRegisterRequestSchema` ora ha una refinement: in Zod 4 `.pick()/.omit()/.partial()` su questo schema lanciano a runtime. Nessun consumer attuale lo fa; per derivare forme usare lo schema base.

Verificato da revisore indipendente V8: 2028/2028, 9/9 mutazioni uccise, R-14 PASS.

---

## v1.33.0 — versione applicata della configurazione nel contesto agente (BRIDGE-133)

Additivo: export e payload 1.32 invariati; un context.json 1.32 senza il campo resta valido.

### Added (additive, backward-compatible)

- `./agent`: campo opzionale `configVersion` (`AgentConfigVersionSchema`, intero positivo) in `AgentContextFile`, `AgentContextWithChannels` e nelle varianti Write: la versione dell'intera configurazione salvata che il runtime ha davvero applicato.
- `./agent`: `appliedAgentConfigVersion(ctx)` restituisce quella versione oppure `null` se il contesto non la porta (mai un valore inventato).

Verificato da revisori indipendenti: Codex A (2008/2008, build/CJS/qualità) + verificatore V3 (4/4 mutazioni uccise, R-14 PASS).

---

## v1.32.0 — canali per agente: pausa, stato applicato e attestazione (R2-2)

Contratti per la creazione di un agente con canali propri (FABBRICA R2). Additivo: export e payload 1.31 invariati.

### Added (additive, backward-compatible)

- `./agent`: configurazione canali Telegram/email per agente con stato desiderato (attivo/in pausa) e applicato, versione, risorsa propria (mai copia del Master), errori sanitizzati; contesto con channelConfigurations opzionale.
- Checkpoint di creazione e replay del job con chiave di idempotenza: stessa chiave = stesso agente/job/risorse; «completato» solo con almeno un canale testuale caricato e pronto (Telegram, email non in pausa, oppure web attestato); la voce da sola non basta.
- `./http`: `POST /internal/channels/attest` (header interno del bridge) con cui i servizi canale attestano per agente, con scope completo e osservazione fresca, lo stato caricato/in pausa/errore letto dalla configurazione applicata.

Verificato da revisore indipendente (Codex B): REVISE (completato con sola voce) → corretto → APPROVE. 1957/1957 test.

---

## v1.31.0 — gestione, chiavi, voce, ambito e capability di Meditation (BRIDGE-131)

Contratti per il piano FABBRICA (R1b, R3, R4, R5, R6). Tutto additivo: export e payload della 1.30 invariati.

### Added (additive, backward-compatible)

- `./agent`, `./http` (R1b): comandi logici start/stop/restart/reload/apply-config con chiave di richiesta (stessa chiave e comando = replay, comando diverso = conflitto), versioni salvata/applicata/fallita, esito per bersaglio ok/errore/non gestibile con motivo; `POST /internal/agents/:agentId/commands`, `GET /internal/agents/:agentId/management`. L'agentId dei risultati deve coincidere con l'identità dichiarata.
- `./vault` (R3): chiave collegata al Master Chief oppure scollegata con valore proprio owner/agente, versione salvata/applicata; ruota/ricollega/scollega con esito per agente. Mai valori in transito; chiavi interne di piattaforma rifiutate.
- `./capability`, `./http` (R3): contesto di chiamata con tenant/owner/agente obbligatori, solo le credenziali richieste dalla capability, errori distinti; `POST /resolve/capability-context`.
- `./voice` (R4): solo testo oppure voce (provider, protocollo, trasporto, id voce, modello) con versione; identità del chiamante sul numero Telnyx condiviso; agente solo testo non chiama.
- `./agent` (R5): consentito/chiedi/vietato per capability e strumento, ricerca web predefinita, «limitato allo scopo», approvazioni umane con scadenza, registro azioni senza payload né segreti.
- `./capability` (R6): cap-agent-elevenlabs (creazione unica all'Applica, adozione solo con mapping esplicito, binding confrontato su scope completo tenant/owner/agente) e cap-coach (programmi per agente; profilo, sessioni, progressi e budget per persona, isolati per tenant/owner/agente/persona, scrittura idempotente).

Verificato da revisore indipendente (Codex C): REVISE sul binding ElevenLabs, corretto, poi APPROVE. 1830/1830 test, 148+10 mutazioni uccise, CJS/ESM e dts portabili.

---

## v1.30.0 — stato canonico degli agenti (BRIDGE-130)

Contratto unico con cui X9 dichiara e Forge legge identità, stato e canali di ogni agente (AGENTI-01).

### Added (additive, backward-compatible)

- `@x9-forge/contracts/agent`: identità esplicita gestione↔runtime (es. Forge `x9-staging` ↔ X9 `x9`), senza alias impliciti; un identificativo non può nominare due agenti.
- Stato canonico dell'agente: attivo / senza canale / spento / errore / sconosciuto, derivato dai canali osservati da X9. Attivo richiede almeno un canale caricato dimostrato; senza prova lo stato è sconosciuto, mai inventato.
- Canali per agente con stato proprio, compreso «in pausa» (dichiarato, non errore) e readiness distinta dal caricamento.
- Lista `/internal/agents`: metadati additivi di disponibilità e completezza della fonte. I vecchi payload restano validi e producono stato sconosciuto, mai un falso spento o attivo.

Verificato da un revisore indipendente (Codex D): 1549/1549 test, campioni di mutazione rossi, CJS/ESM e dts portabili.

---

## v1.29.0 — proposta in review — B1 parametri e B7 uscite/feedback/andamento

Aggiunte per agente e capability (D54-11, piano X9 54-05), corrette dopo la revisione del contratto.
Il rilascio e gli aggiornamenti dei consumer sono gestiti dalla coordinatrice dopo la verifica del contratto.

### Changed — sole exception: unconsumed lab contracts

- The lab portion of 1.28 has no consumers. Its configuration and ingest payload changes are intentionally non-additive.
  LabAgentConfigSchema now requires models (digest, optional read) and budget (dailyUsd, perIngestMaxUsd, timezone).
  No model or budget default is selected; the per-ingest ceiling cannot exceed the daily budget.
- The same unconsumed lab exception corrects synchronous ingest: lab_ingest returns only
  {ingestId: UUID, state: 'queued'}. New lab_ingest_status reuses research states and requires all three final
  counters when completed; other states carry no completion counters. LabToolErrorSchema includes
  invalid_request / not_configured / not_found / not_ready. No consumer is updated by this branch.

### Added (additive, backward-compatible)

- @x9-forge/contracts/capability/parameters: parametri number/integer/string/boolean/enum/string_list,
  etichetta, spiegazione, gruppo, unità, vincoli e default facoltativo della piattaforma.
  String e liste supportano pattern; liste anche opzioni e minItems/maxItems. optional ed editableBy
  obbligatori dichiarano assenza del valore e ruoli superadmin/owner. Regole decided/proposed con riferimento,
  modifica immediate/next_apply e consumo esplicito; valori platform_default/agent_override/needs_choice.
  key è il percorso puntato nella config per agente, version è la sua versione positiva.
  Nessun default di prodotto o credenziale introdotto; le chiavi restano in env-schema/vault.
- @x9-forge/contracts/capability/presentation: uscite con JSON di dominio fino a 64 KiB UTF-8;
  CapabilityOutputFieldTypeSchema esportato, min/max finiti facoltativi soltanto per number.
  Feedback discriminato rating (intero 1–10) / approval (approved/changes_requested), fonte
  project_view/domain_app, reviewerId e reviewerName; allegati HTTP(S) facoltativi fino a 10,
  dichiarazione attachments obbligatoria. Andamento giornaliero con metriche/unità, date reali crescenti
  e valori finiti; collezioni strict per un solo agente/capability, identificativi unici e limiti pubblici.
- Campi facoltativi parameters e presentation in manifest/registry: i payload precedenti restano identici.
  Entrambe le nuove famiglie nel sottopercorso capability esistente e nei due nuovi sottopercorsi ESM/CJS.
  Nessun export precedente rimosso o rinominato.
- CapabilityUsdSchema e CapabilityModelIdSchema esportano i validatori esistenti di ricerca invariati.
  SpendingCapabilitySchema accetta ricerca e lab; labAgentSpendContract riusa path, GET, schemi e secret auth
  della spesa di ricerca. AGENT_SPEND_MAX_DAYS resta lo stesso export pubblico e vale 400.
- Nessuna nuova rotta B1/B7 stabilita dalle fonti: schemi e dichiarazioni come previsto dalle fonti.
  Il salvataggio della config passa dal PUT capAgentConfigPath già esistente; i consumer realizzano letture
  e aggiornamenti. Validazione del contenuto specifico e montaggio nelle app restano ai consumer.
- Consumer previsti: Forge fase 33; capability di agent-x9; vista di progetto esterna/app di dominio.
  Nessun consumer modificato e nessuna verifica dal vivo in questo ramo.
- Test di revisione: 275 nuovi, oltre ai 194 della prima consegna; 469/469 casi distinti visti rossi.
  Suite finale 1436/1436 (93/93 file), CJS 36/36; tipi, lint, build/dts e check:pack con codice 0.
  Dist 1024/1024 identica byte per byte alla build pulita; 256/256 dichiarazioni .d.ts portabili.
  check:pack mantiene il warning preesistente sulle types CJS del root e le esclusioni del suo profilo.
- Giro finale unico: 299/299 mutazioni rilevate con asserzioni, baseline/ripristino 469/469,
  sorgenti/dist originali invariati. scripts/mutate-54-05-review.py e riepilogo FINAL-MUTATIONS.md;
  le 133 mutazioni in due lotti della prima consegna sono soltanto storico.
- Script test limitato a due worker e timeout 60 s in commit dedicato; report compatti con nomi,
  hash e riferimenti alle prove; riepilogo mutazioni unico in FINAL-MUTATIONS.md. Dettagli: .planning/phases/54-05-bridge-129/BRIDGE-129-SUMMARY.md.

## v1.28.0 — proposta in review — Fase 54: cap-ricerca e cap-lab, per agente

Decisione di Stefano (05/10): Forge gestisce gli agenti; configurazione e spesa delle capability sono **per agente e
per capability**; la LLM Wiki (cap-lab) si collega a ogni agente, ognuno coi suoi dati; il budget non si supera mai.
Nessun «progetto» dentro le capability.

### Added (additive, backward-compatible)
- Sottopercorso `@x9-forge/contracts/capability/ricerca`: `ResearchAgentConfigSchema` (configurazione di un agente:
  obiettivo, budget giornaliero e per ricerca col fuso orario, modelli, parametri di ricerca, regola delle fonti),
  `ResearchRequestSchema` / `ResearchResultSchema` (ricerca a cascata con `parentResearchId`, scoperte con origine
  `web` e almeno una fonte, nuove domande, costo vero), `AgentSpendDaySchema` (per agente, capability e giorno, con
  gli stop per il budget del giorno, `budgetReachedAt` e `overrunAt`), `RICERCA_TOOLS`, `RicercaToolErrorSchema` (motivo nel testo di un errore `TOOL_EXEC_FAILED`
  o `TOOL_CALL_INVALID` del bridge). Nessun default per budget, modelli e regola delle fonti.
- Sottopercorso `@x9-forge/contracts/capability/lab`: `LabAgentConfigSchema` (dominio, convenzioni, tipi di pagina e
  di collegamento scelti per agente), la LLM Wiki (`WikiSourceSchema` con impronta del testo, `WikiPageSchema`
  versionata, `WikiClaimSchema` con almeno una fonte, `WikiLinkSchema`), `CompetenceNodeViewSchema` (scala 0..4 del
  motore del contest), `CompetenceGapSchema`, `LAB_TOOLS`. Il testo della wiki è dato, mai istruzione.
- `@x9-forge/contracts/http`: rotte per agente di ogni capability `PUT/GET /internal/capability/agents/:agentId/config`
  (versione che solo cresce: 409 `stale_version`; rifiuti dichiarati in `CapabilityAgentRouteErrorSchema`, compreso
  `budget_below_minimum`),
  `GET …/spend?from&to` (cap-ricerca, finestra ≤ 400 giorni, date reali, `queuedNow`), `GET …/growth` (cap-lab);
  `capAgentConfigPath`, `capAgentSpendPath`, `capAgentGrowthPath` validano l'id.
- Consumer previsti: agent-x9 `services/cap-ricerca`, `services/cap-lab`, `services/cap-food`; forge-v2 gestione degli
  agenti (PIANO-SVILUPPI §B2/B3); enterprise-adoption ea-core dopo la migrazione.
- Verifiche: `tests/capability/ricerca/`, `tests/capability/lab/`, `tests/http/internal-capability-agent.test.ts`,
  smoke ESM e CJS; mutazioni `scripts/mutate-54-ricerca-lab.py` (20/20 rosse).
- Contiene la v1.27.1 (chiavi interne di piattaforma fuori dai contesti degli agenti, fix SEC del 01/10), unita da
  `origin/main` prima del rilascio.

## v1.27.1 — 2026-10-05 — Chiavi interne di piattaforma fuori dai contesti degli agenti (sicurezza)

### Added (additive, backward-compatible)
- `@x9-forge/contracts/vault`: `PLATFORM_INTERNAL_CREDENTIAL_KEYS` (`TELEGRAM_SESSION_STRING`),
  `isPlatformInternalCredentialKey`, `stripPlatformInternalCredentials`, tipo `PlatformInternalCredentialKey`.
  Chiavi di piattaforma usate solo da un servizio di piattaforma (factory-svc di Forge → @BotFather) che non devono
  mai finire nelle `credentials` di un agente (context.json, `/resolve` del vault, `.env` dell'agente).
- `@x9-forge/contracts/agent`: `AgentContextFileWriteSchema` + `parseAgentContextFileForWrite`, controllo lato
  scrittura che rifiuta quelle chiavi. `AgentContextFileSchema` / `parseAgentContextFile` (lettura) invariati.
- Perché: SEC 2026-10-01 — Forge copiava ogni riga di piattaforma del vault nel `context.json` di ogni agente, quindi
  la sessione del userbot BotFather arrivava a tutti gli agenti di tutti gli owner. Nessun codice X9 la legge dal
  contesto di un agente.
- Numero di versione: aggiunta additiva, ma rilasciata come **patch** 1.27.1 per decisione di Stefano (05/10), così
  la 1.28.0 resta ai contratti per agente di cap-ricerca/cap-lab (`feat/54-ricerca-lab-contracts`), che ripartono
  da questa base senza cambiare numero.
- Origine: `0f595b4` sul branch locale `fix/sec-tg-session-fanout` (era numerato 1.25.0, numero poi usato da MVP-07),
  portato invariato sopra la 1.27.0.
- Consumer: forge-v2 factory-svc (`deploy.machine` filtra e valida con lo schema di scrittura) e vault-svc
  (cascata e `/resolve` escludono le chiavi). agent-x9: nessuna modifica richiesta.
- Verifiche: `tests/vault/platform-internal-credentials.test.ts`, `tests/agent/agent-context-file.test.ts`.

## v1.27.0 — proposta in review — Enterprise Adoption: onboarding condotto dalla voce

### Added (additive, backward-compatible)
- `AgentTurnSchema`: `prepare` (prima di creare la sessione vocale, senza parole né effetti) ed `exchange`
  (ciò che la voce ha detto, poi le parole della persona, e `ended` a fine sessione).
- `CapabilityTurnLeadResponseSchema`: `lead` (istruzioni dell'intera sessione: la voce conduce da sola)
  e `noted` (ricevuto, con una `note` facoltativa: contesto per la voce, mai parole da dire).
- `InternalAgentTurnResponseSchema`: `lead` e `note` facoltativi, con `reply` vuoto. Rotta personale invariata.
- Costanti `CAPABILITY_LEAD_MAX_INSTRUCTIONS_CHARS` (16000) e `CAPABILITY_NOTE_MAX_CHARS` (1200);
  schemi `CapabilityLeadInstructionsSchema` e `CapabilityNoteSchema`.
- Consumer: agent-x9 agent-core (`core/capability-turn-lead.ts`, `routes/internal-agent-turn.ts`),
  cap-voice-live (`web/web-session-manager.ts`, `web/x9-ask.ts`), enterprise-adoption ea-core (`http/turn-route.ts`).
- Ordine di rilascio: bridge, poi ea-core e X9 insieme. Un consumer vecchio rifiuta i turni nuovi (400), mai in silenzio.
- Verifiche: `tests/capability/voice-led-onboarding.test.ts`; mutazioni `scripts/mutate-voice-led.py`.

## v1.26.0 — 2026-10-02 — X9 Meditazione B1: authenticated end-user identity

### Added (additive, backward-compatible)
- Optional `userId` on `InternalAgentTurnRequestSchema`, `ToolCallRequestSchema` and
  `CapabilityContextRequestSchema`, reusing the memory extraction contract's exact
  1–256 character string shape. Absent means the same serialized payload as before.
- `InternalTurnRequestSchema` (the personal agent) remains unchanged. The per-agent
  request is now an extension rather than an alias; its response remains identical.
- Follow-up consumers: agent-x9 B2 (`internal-agent-turn`, `auto-recall`,
  `memory-extractor`, `capability-context`, `tool-router`), cap-meditation B3/B4.
  Tools use the existing tool-call envelope and context uses `capContextContract`.
- Export the existing generic capability route as `capToolCallContract` /
  `capToolCallPath`, with validated parameters. B3 imports this URL rather than
  duplicating it. No new route or service-specific wire schema is introduced.
- Version 1.25.0 is reserved for the separate Enterprise Adoption step 5.
  Claude owns review, merge and release tags; this branch adds no tag.
## v1.25.0 — proposta in review — MVP-07: guida dei turni facoltativa

- Turno strutturato `opening | answer | incomplete | delivery` sulla sola rotta per agente;
  risposta con `moveId` facoltativo per correlare ciò che la voce ha pronunciato.
- Dichiarazione `turnLead: {}` facoltativa nel manifest e nel registry; contratto autenticato
  `capTurnLeadContract` (`POST /turn`) con `speak` oppure `release`.
- Payload legacy compatibili, contratto della rotta personale invariato, nessuna attivazione predefinita.
- Segue solo §0 del piano MVP-07 tappa 5: esclusi budget voce, negoziazione versione, organizzazione
  nel deploy ed eventi 004. Nessun runtime implementato in questo pacchetto.
- Consumer da aggiornare in PR successive: X9 cap-voice-live (`web/x9-ask.ts`, sessione web),
  agent-core (`routes/internal-agent-turn.ts`, registry), Forge factory (`deploy.machine.ts`), ea-core.
- Verifiche: Node 20, 903 test, 28 controlli CJS, 28 mutazioni nuove; denominatori in README/STATO.

---

## v1.24.0 — 2026-10-01 — Capability context: what a capability knows about the agent, at every turn

### Added (additive — MINOR, backward-compatible)
- `@x9-forge/contracts/capability`: `CapabilityContextDeclarationSchema`, `CapabilityContextRequestSchema`,
  `CapabilityContextResponseSchema`, `CAPABILITY_CONTEXT_MAX_CHARS` (6000), `CAPABILITY_CONTEXT_TIMEOUT_MS` (1500).
  Optional `context: { maxChars }` on `CapabilityManifestSchema` and `CapabilityRegistryEntrySchema`.
- `@x9-forge/contracts/http`: `capContextContract` — `POST /context`, secret auth (`INTERNAL_SECRET_HEADER`).
- Why: an Enterprise Adoption onboarding agent asked its person again, at every new call, what she had already told
  it (2026-10-01): the history is per session and nothing put the capability's knowledge in front of the model.
  The runtime (X9 agent-core) now asks each capability that declares `context` before the model answers.
- Consumers: X9 agent-core (reads `context` from the agent registry, calls `/context`), Forge factory
  `deploy.machine` (copies `context` from the manifest into the registry, like `tools`), enterprise-adoption ea-core
  (declares and serves it). Manifests and registries without `context` are unchanged.

---

## v1.23.0 — 2026-09-30 — Enterprise Adoption MVP: deploy without a Telegram bot

### Added (additive — MINOR, backward-compatible)
- `@x9-forge/contracts/http`: `InternalFactoryDeployRequestSchema.telegram_enabled` (optional boolean).
  `false` ⇒ factory-svc skips the BotFather step (`create-telegram-bot`): no conversation with BotFather, no bot,
  no `TELEGRAM_*` in `context.json`. Absent or `true` ⇒ identical to v1.22 (bot auto-created when no token is
  passed), so Parallel workspace-seeder-svc and every other existing caller are unaffected.
  Consumer: forge-v2 `services/factory` (S2S route `/api/internal/factory/deploy` → `deploy.machine.ts`).

---

## v1.22.0 — 2026-09-29 — Enterprise Adoption M0: per-agent turn

### Added (additive — MINOR, backward-compatible)
- `@x9-forge/contracts/http`: `internalAgentTurnContract` — `POST /internal/agents/:agentId/turn`, secret auth
  (`INTERNAL_SECRET_HEADER`). Body/success response = the existing `InternalTurnRequestSchema` /
  `InternalTurnResponseSchema`; `InternalAgentTurnParamsSchema` uses the reload/stop agentId regex.
  Error codes `INTERNAL_AGENT_TURN_UNKNOWN_AGENT` (`unknown_agent`, 404) and
  `INTERNAL_AGENT_TURN_PRIMARY_FORBIDDEN` (`primary_agent_forbidden`, 403); helper `internalAgentTurnPath(agentId)`.
- `SecretBridgeClient.internalAgentTurn(agentId, body)`.
- `@x9-forge/contracts/capability/voice-live`: `VoiceLiveWebSessionRequestSchema.agent_id` (optional, same regex).
  Absent ⇒ identical to v1.21.
- Purpose: a voice session bound to a Forge-created agent talks to THAT agent (its workspace, registry and
  memory identity) and never to the personal primary agent served by `/internal/turn`.
- Consumers: agent-x9 `services/agent-core/src/routes/internal-agent-turn.ts` (server),
  agent-x9 `services/cap-voice-live/src/web/x9-ask.ts` + `routes/web-session.ts` (client).
- `@x9-forge/contracts/http`: `InternalFactoryDeployRequestSchema.email_enabled` (optional boolean).
  `false` ⇒ factory-svc skips the AgentMail inbox step (no inbox, no `AGENT_EMAIL` in `context.json`) —
  Enterprise Adoption MVP keeps agent email in standby. Absent or `true` ⇒ identical to v1.21 (inbox created),
  so Parallel workspace-seeder-svc and every other existing caller are unaffected.
  Consumer: forge-v2 `services/factory` (S2S route `/api/internal/factory/deploy` → `deploy.machine.ts`).

## v1.21.1 — 2026-09-12 — credential key QDRANT_API_KEY

### Added (PATCH)
- `@x9-forge/contracts/agent` credential key `QDRANT_API_KEY` (optional) — X9 Qdrant API key consumed by memory-svc (and cap-rag). Enabling it in production requires Forge factory-svc (raw fetch to Qdrant) to send it too.

## v1.21.0 — 2026-09-12 — Phase 50-06 web ingress contracts (browser live voice)

### Added (additive — MINOR)
- `@x9-forge/contracts/capability/voice-live`: `VoiceLiveWebSessionRequestSchema` (`{sdp, conversation_id?}`, strict)
  + `VoiceLiveWebSessionResponseSchema` (`{session_id, conversation_id, sdp, voice, model}`).
- `@x9-forge/contracts/http`: `CAP_VOICE_LIVE_WEB_SESSION_PATH` (`/live/web/session`), `CAP_VOICE_LIVE_WEB_PAGE_PATH` (`/live/web/`).
- `@x9-forge/contracts/agent` credential key `LIVE_WEB_AUTH_TOKEN`.
- Purpose: "parlare con X9 in live senza telefonata" — the browser does WebRTC straight to GPT-Live; cap-voice-live
  mints the session (`POST /v1/live/sessions` with the SDP offer) and observes it over the sideband.

## v1.20.0 — 2026-09-12 — Phase 50 voice provider lane: GPT-Live-1 calls via cap-voice-live

### Added (additive — MINOR, backward-compatible)
- `@x9-forge/contracts/voice`:
  - `VoiceProviderSchema = z.enum(['elevenlabs', 'openai_live'])` + `VoiceProvider`
  - `OPENAI_LIVE_MODEL = 'gpt-live-1'`, `OPENAI_LIVE_DEFAULT_VOICE = 'marin'`,
    `OPENAI_LIVE_DEFAULT_BACKEND_MODEL = 'gpt-5.6-terra'`
  - `ForgeVoiceWebhookNormalizedEventSchema.provider` widened from
    `z.literal('elevenlabs')` to `VoiceProviderSchema` (existing producers unchanged)
  - `VoiceToolCallSourceSchema` gains `'openai_live'`
  - `VoiceCallStartResponseSchema`: `elevenlabs_agent_id` now optional; new optional `provider`
- New sub-path `@x9-forge/contracts/capability/voice-live` (strict, internal X9 boundary):
  `CAP_VOICE_LIVE_DEFAULT_PORT = 3217`, `VoiceLiveToolDefinitionSchema`,
  `VoiceLiveCallStartRequestSchema` / `VoiceLiveCallStartResponseSchema`,
  `VoiceLiveTranscriptTurnSchema`, `VoiceLiveCallEndReasonSchema`.
- `@x9-forge/contracts/http`: `CAP_VOICE_LIVE_CALL_START_PATH` (`/internal/live/call-start`),
  `CAP_VOICE_LIVE_STREAM_PATH(callId)` (`/live/stream/:callId`), `CAP_VOICE_LIVE_TELNYX_WEBHOOK_PATH`;
  `PostCallPayloadSchema` gains optional `provider` (stamped by cap-voice-live).
- `@x9-forge/contracts/agent` credential keys: `VOICE_CALL_PROVIDER`, `OPENAI_LIVE_VOICE`,
  `OPENAI_LIVE_BACKEND_MODEL`, `TELNYX_API_KEY`, `TELNYX_CONNECTION_ID`, `TELNYX_FROM_NUMBER`,
  `TELNYX_PUBLIC_KEY`.
- Purpose: agent-x9 Phase 50 — outbound calls selectable per agent / per call between
  ElevenLabs ConvAI and OpenAI GPT-Live-1 (Telnyx originator + `services/cap-voice-live`
  media bridge). ElevenLabs path byte-for-byte unchanged.

### Consumers
- agent-x9 `services/cap-voice` (provider layer), new `services/cap-voice-live`.
- forge-v2 voice-svc: no change required (still emits `provider: 'elevenlabs'`).

## v1.19.0 — 2026-09-12 — Phase 50 voice-note provider lanes (TTS + STT)

### Added (additive — MINOR, backward-compatible)
- New sub-path `@x9-forge/contracts/capability/tts`:
  - `TtsProviderSchema = z.enum(['elevenlabs', 'openai'])` + `TtsProvider`
  - `DEFAULT_TTS_PROVIDER = 'elevenlabs'` (zero behaviour change on rollout)
  - `OPENAI_TTS_DEFAULT_MODEL = 'gpt-4o-mini-tts'`, `OPENAI_TTS_DEFAULT_VOICE = 'marin'`
- `@x9-forge/contracts/capability/stt`:
  - `DEFAULT_STT_PRIMARY_PROVIDER = 'elevenlabs'` (which provider cap-stt tries first;
    the other stays the automatic fallback — enum unchanged: `TranscribeProviderSchema`)
  - `OPENAI_STT_DEFAULT_MODEL = 'gpt-transcribe'`
- `@x9-forge/contracts/agent` `KNOWN_CREDENTIAL_KEYS` + `AgentCredentialsSchema`
  gain five optional per-agent config keys (vault-resolvable, same pattern as
  `ELEVENLABS_MODEL_ID`): `TTS_PROVIDER`, `OPENAI_TTS_MODEL`, `OPENAI_TTS_VOICE`,
  `STT_PRIMARY_PROVIDER`, `OPENAI_STT_MODEL`.
- Purpose: agent-x9 Phase 50 — let Stefano choose, per agent, whether Telegram
  voice notes are synthesised/transcribed by ElevenLabs (today) or OpenAI,
  without removing either lane. Calls (GPT-Live-1) are Phase 50.1 and will
  bring `VoiceProviderSchema` in a later release.

### Consumers
- agent-x9 `services/agent-core` (TTS_PROVIDER), `services/cap-stt` (STT_PRIMARY_PROVIDER).
- forge-v2: no change required (keys flow through the existing vault catchall).

## v1.18.0 — 2026-07-03 — X9-ATTACH-01 Photo Forward Attachment

### Added (additive — MINOR, backward-compatible)
- `@x9-forge/contracts/http` `internal-turn`:
  - `TurnAttachmentSchema` + `TurnAttachment` — optional channel-attachment
    reference: `{ type: 'photo' | 'document' | 'video', fileUrl: url,
    mimeType?, filename? }`. Direction- and consumer-agnostic (any channel,
    any consumer). `fileUrl` may be provider-scoped (e.g. Telegram bot-token
    file URLs) — consumers MUST treat it as sensitive: internal use only,
    no info-level logging, no verbatim persistence.
  - `InternalTurnRequestSchema` gains **optional** `attachment` field — a
    payload WITHOUT it still validates (non-breaking, regression-guarded).
    `internal-turn-stream` reuses the same request schema, so the stream
    body gains the field automatically (additive there too).
- Purpose: X9 was image-blind on the forward boundary — the Telegram photo
  handler built the file URL internally but discarded it (telegram.ts:395),
  forwarding only `[Foto]\n{caption}` text.

### Affected consumers (atomic SHA bump in the same phase — RLSE-02)
- `agent-x9/services/agent-core/src/channel/forward.ts` — includes
  `attachment` in the POST body only when present (imports `TurnAttachment`).
- `agent-x9/services/agent-core/src/channel/telegram.ts` — photo handler
  passes `{ type: 'photo', fileUrl, mimeType }` into the forward gate.
- `parallel/services/inbound-router-svc/src/app.ts` — InboundRequestSchema
  accepts optional attachment via `TurnAttachmentSchema` import.
- `parallel/services/inbound-router-svc/src/handler.ts` — carries optional
  attachment fail-soft (absent attachment = byte-identical behavior).

---

## v1.17.0 — 2026-06-16 — Phase 22 Forge Live Agent Runtime Status

### Added (additive — MINOR, backward-compatible)
- `@x9-forge/contracts/http` `internal-agents-list`:
  - `RuntimeAgentStatusSchema` — the 5 real per-agent wire states agent-core emits:
    `running | degraded | starting | stopped | bot-less`. agent-core imports this
    (it can never emit `unknown`).
  - `ForgeRuntimeStatusSchema` — the 5 states + `unknown` (Forge-side overlay value,
    produced when agent-core is unreachable; never emitted on the wire).
  - `RuntimeErrorKindSchema` — `auth | poll-death | transient` (nullable), mirrors
    agent-core BotErrorKind.
  - `ListAgentsAgentSchema` gains 4 **optional** fields: `runtimeStatus`, `loaded`,
    `errorKind`, `lastError`. The existing required `agentId`/`displayName`/`ownerId`
    are untouched → a response WITHOUT the new fields still validates (old agent-core).
- Purpose: the Forge admin panel reflects LIVE per-agent runtime status instead of the
  stale stored `agents.status` (incident 2026-06-16: panel showed agents "running" while down).

### Affected consumers (atomic SHA bump in the same phase — RLSE-02)
- `agent-x9/services/agent-core/src/index.ts` — `GET /internal/agents` route emits
  `runtimeStatus` from AgentManager + BotSupervisor (imports `RuntimeAgentStatusSchema`).
- `forge-v2/services/factory/src/services/x9.client.ts` + `routes/owner.routes.ts` —
  `listAgentsDetailed()` + overlay live status (imports `ForgeRuntimeStatusSchema`).

---

## v1.16.0 — 2026-06-16 — Phase 21 Factory Telegram-Token Rotate

### Added (additive — MINOR)
- New HTTP endpoint contract (`@x9-forge/contracts/http`):
  - `internalFactoryTelegramTokenContract` (PATCH /api/internal/factory/agents/:slug/telegram-token, token-auth)
  - `InternalFactoryTelegramTokenParamsSchema` ({ slug })
  - `InternalFactoryTelegramTokenRequestSchema` ({ telegram_bot_token: string min 1, telegram_bot_username?: string })
  - `InternalFactoryTelegramTokenResponseSchema` ({ ok, slug, telegramBotUsername?, reloaded }) + `...ErrorResponseSchema`
- `EndpointContract` `TMethod` union widened additively to include `'PUT' | 'DELETE' | 'PATCH'` (hygiene — the doc-type now honestly admits the PATCH contract; zero existing GET/POST contracts affected).

### Validation gates
- CJS smoke (`tests/cjs/smoke.cjs`) asserts the new contract + request schema resolve via require()
- Engines `>=20.0.0`, dist committed (Phase 18.1.1 pattern)

### Consumer migration
- forge-v2 factory-svc bumps `pnpm.overrides["@x9-forge/contracts"]` to git+https#<v1.16.0-sha> (Phase 21 Plan 21-01).
- No agent-x9 / forge-storefront change required this phase.

## v1.15.0 — 2026-06-13

**Additive — canonical per-agent `registry.json` file wrapper (Bug #15-class drift fix, R-14).**

- NEW `src/capability/agent-registry-file.ts`: `AgentRegistryFileSchema` /
  `AgentRegistryFile` — the FILE-level wrapper `{ capabilities:
  CapabilityRegistryEntry[] }` shared between Forge factory-svc (writer) and
  X9 agent-core (reader). The per-ENTRY shape was already owned by the bridge
  (`CapabilityRegistryEntrySchema`), but the file wrapper never was — and it
  drifted: Forge `deploy.machine` write-registry + `capabilities.service` wrote
  a **bare array** (`[]` / `[{...}]`) while X9 `loadRegistry` expected
  `{ capabilities: [...] }`. Every factory-provisioned (Parallel character)
  agent failed reload with Zod `"expected object, received array"` (HTTP 500 →
  agent `degraded`). This is the exact cross-repo on-disk drift R-14 exists to
  prevent. Defining the wrapper here makes both sides import ONE contract.
- Exported from `@x9-forge/contracts/capability`.
- Tests: `tests/capability/agent-registry-file.test.ts` — valid wrapper, empty
  `capabilities: []`, plus NEGATIVE guards that a bare array (the pre-fix Forge
  shape) and a malformed entry both FAIL (Bug #15 lesson — the broken shape
  must never silently re-validate).

**Affected consumers (must update under the same GSD phase, RLSE-02):**
- `forge-v2` `services/factory/src/services/deploy.machine.ts` (write-registry,
  backup, disableAgent) + `services/factory/src/services/capabilities.service.ts`
  (getAgentCapabilities, toggleCapability) — write/read the wrapper, validate
  with `AgentRegistryFileSchema`.
- `agent-x9` `services/agent-core/src/registry/registry.ts` — already reads the
  wrapper (its `RegistryFileSchema` is a deliberate superset); add a compat-guard
  test proving a bridge `AgentRegistryFile` parses green under X9's reader.

## v1.14.0 — 2026-06-13

**Additive — canonical agent on-disk path helpers (Bug #15 path-drift fix).**

- NEW `src/agent/agent-paths.ts`: `agentWorkspacePath(dataDir, agentId)`,
  `agentRegistryPath(dataDir, agentId)`, `agentContextJsonPath(dataDir, agentId)`.
  The workspace-path convention (`/data/workspaces/{agentId}`) was previously
  only DOCUMENTED in a comment and never enforced — the Parallel
  workspace-seeder drifted to `/data/workspaces/owner-{id}/{slug}`, so every
  seeded character workspace landed where X9 agent-core never looked
  ("IDENTITY.md not found" → every character agent failed to boot). Promoted
  the convention to an enforced shared helper.
- Consumers (same-day): forge-v2 factory `deploy.machine` (writer — uses the
  helper + becomes non-clobbering for pre-seeded workspaces); Parallel
  workspace-seeder (pre-seeder — writes to the canonical path, not owner-N/slug).

---

## v1.13.2 — 2026-06-12

**Additive — reload response describes the bot-less wire shape.**

- `ReloadAgentResponseSchema` gains optional `telegram: z.literal('skipped')`
  — X9 sends it for bot-less reloads since v1.12.0 consumers. Zod default
  parsing strips unknown keys, so no consumer ever errored; this makes the
  contract truthful. Found by the F-1/F-2 independent audit.

---

## v1.13.1 — 2026-06-12

**Additive — INTERNAL_MEMORY_INGEST_PATH (D-1 unblock).**

- `src/memory/paths.ts`: `INTERNAL_MEMORY_INGEST_PATH` (`/internal/memory/ingest`)
  + METHOD. Was the missing constant blocking agent-core chat-turn episode
  ingest (FOLLOW-UP D-1) and forcing the memory tool-handlers to hardcode
  the URL (R-14 path-guard now enforces it).
- Consumers: agent-x9 memory tool-handlers (same-night F-2 PR); agent-core
  D-1 ingest when implemented; Parallel canon finalizer mirror.

---

## v1.13.0 — 2026-06-12

**Additive — F-2: per-agent (tenant, owner) memory-scope identity.**

- `AgentContextCoreSchema` gains optional `tenantId` (min 1). The memory
  engine scopes by the (tenantId, ownerId, agentId) triple; ownerId/agentId
  were always per-agent, tenantId came from process-global `X9_TENANT_ID` —
  collapsing all agents of a multi-agent runtime onto one tenant. Absent ⇒
  consumers fall back to env (single-tenant unchanged).
- `ToolCallRequestSchema` gains optional `tenantId` + `ownerId` (min 1) —
  agent-core's tool-router attaches the dispatching agent's identity so
  capability services (memory_capture / memory_recall in memory-svc) can
  scope per-agent instead of per-process env.
- Affected consumers (same-night PRs): agent-x9 `services/agent-core`
  (extractor + tool-router thread ctx identity), `services/memory`
  (tool-handlers prefer dispatched identity over env). forge-v2: none yet
  (factory may write tenantId at deploy when control-plane tenancy lands).

---

## v1.12.0 — 2026-06-11

**Additive — F-1: canonical full `context.json` contract; bot-less agents are legal.**

- NEW `src/agent/agent-context-file.ts`:
  - `AgentContextRuntimeFieldsSchema` — the Runtime fields Forge WRITES and
    X9 READS (`workspacePath`, `registryPath`, `telegramBotToken`,
    `displayName`). Previously re-declared X9-side only → drift.
  - `AgentContextFileSchema` = Core + Runtime — the FULL on-disk
    `context.json` contract. **`telegramBotToken` is `.optional()`** —
    absent or `''` (the Forge writer shape) ⇒ bot-less agent, LEGAL.
  - `hasTelegramBot(ctx)` — canonical bot-less discriminator (trims; `''`
    and whitespace = no bot). Consumers MUST use this to decide whether to
    boot a Telegram channel.
  - `parseAgentContextFile(json)` — fail-loud boundary parser for both the
    Forge writer (validate-before-write) and the X9 reader.
- WHY (Bug #15 class, F-1 in E2E-FINDINGS-2026-06-11): X9 required
  `telegramBotToken: min(1)` while Forge wrote `''` for bot-less agents →
  X9 reload threw, Forge swallowed, agent silently never registered.
- Affected consumers (same-night PRs): agent-x9 `packages/types`
  (AgentContextSchema now derives from `AgentContextFileSchema`),
  `services/agent-core` (boot/reload skip Telegram via `hasTelegramBot`,
  no quarantine for bot-less); forge-v2 `services/factory`
  (deploy.machine validates context against the bridge schema before
  write + stops swallowing X9 reload failures).

---

## v1.11.2 — 2026-06-11

**Additive — internal-memory-recall-bundle endpoint contract (R-14 closure, Block B).**

- NEW `src/http/endpoints/internal-memory-recall-bundle.ts`:
  `INTERNAL_MEMORY_RECALL_BUNDLE_PATH`, `internalMemoryRecallBundleContract`,
  request/response/entry/audit schemas mirroring the live
  `services/memory/src/routes/internal-recall-bundle.ts` route (incl. Phase 41
  temporal filter via existing `RecallTemporalFilterSchema`).
- Exported from `http/endpoints` index. Unit tests added (valid+invalid,
  temporal, contract pin).
- Affected consumers: agent-x9 `services/memory` (route + integration tests
  import the path constant — wired in Block B multi-tenant work). forge-v2:
  none yet (console may adopt later).

---

## v1.11.1 — 2026-05-29

**Patch — contract alignment (no consumer shipped against v1.11.0 yet).**
Aligns `InternalFactoryDeployRequestSchema` field-for-field with forge-v2
factory `deployBodySchema` so factory-svc can parse the body and pass it
straight to `deploy()`:
- `ownerId`: `string` → `z.number().int().positive().nullable().optional()`
  (Forge owner ids are numeric DB ids — v1.11.0 had the wrong type).
- Added `name.max(50)`, `slug.max(30)`, `objective.max(500)`, `creature.max(100)`,
  `vibe.max(200)`, `emoji.max(10)`, `telegram_bot_token`, `telegram_user_id`
  to mirror Forge constraints exactly.
- `selectedCapabilities`: plain `z.array(z.string())` (matches Forge; the
  registry step validates docker hostnames downstream).
`inboundForwardUrl` unchanged. agent-x9 (consumes only `inboundForwardUrl`,
unchanged) may stay pinned at v1.11.0; forge-v2 + parallel pin v1.11.1.

---

## v1.11.0 — 2026-05-29

**Minor release — additive only.** Parallel Wave 2 (per-character agent delivery).
Two additive contract changes, zero rename/removal:

1. **Re-adds `inboundForwardUrl` to `AgentContextCoreSchema`**
   (`z.string().url().nullable().optional()`). This field was introduced in
   v1.10.0, then reverted in the Wave-1 contamination decontamination
   (2026-05-29) because the agent-x9 X9-CORE-2 *global* forward gate that
   consumed it was contaminating Stefano's personal agent. v1.11.0 brings the
   field back for the *per-agent* mechanism only: Forge writes it into a
   character-agent's `context.json`; agent-core forwards that agent's inbound
   to the URL. Agents without the field (e.g. the personal `x9` agent) never
   forward. Back-compat: absent/null → no override.

2. **Adds `internal-factory-deploy` endpoint contract**
   (`POST /api/internal/factory/deploy`, `authType: 'token'`). S2S sibling of
   the Clerk-gated `/api/factory/deploy` — lets trusted control-plane services
   (Parallel `workspace-seeder-svc`) provision agents programmatically via the
   shared `INTERNAL_SERVICE_TOKEN`. Request carries optional `inboundForwardUrl`
   threaded into the deployed agent's `context.json`.

**Affected consumers:**
- `forge-v2` factory-svc — imports `internalFactoryDeployContract` +
  `InternalFactoryDeployRequestSchema`; adds the S2S route + `requireInternalAuth`
  middleware (bridge `INTERNAL_TOKEN_HEADER`); threads `inboundForwardUrl` into
  `deploy.machine` context.json write. Pin bump 41d8ee5 → v1.11.0.
- `agent-x9` agent-core — re-adds the *per-agent* `inboundForwardUrl` forward
  (clean X9-CORE-3, no global env var). Vendor re-sync to v1.11.0.
- `parallel` workspace-seeder-svc — builds the deploy request (client side).

(v1.10.0 is intentionally skipped: it was reverted; v1.11.0 supersedes it with
the same field plus the new endpoint.)

---

## v1.9.0 — 2026-05-27

**Minor release — additive only.** Phase 12.A. Adds `cc: string[]` to
`IncomingMessageEnvelopeSchema` as the knowledge-propagation primitive
for the Phase 12 awareness graph. Zero rename, zero removal. Default `[]`
keeps v1.8.0 consumers parsing v1.9.0 payloads without code change
(backward-compat invariant).

### Added
- **`IncomingMessageEnvelopeSchema.cc`** (`messaging/incoming-message-envelope.ts:84-95`) — array of CC recipients (email primarily; empty for channels without CC semantics like telegram/voice). Capped at 50 entries (DoS bound). Each entry follows the channel-native address format of `from`/`to`. Phase 12.A consumers (cap-email inbound webhook, topic-svc extractor) use this field to propagate `awareness=full` to CC'd characters when extracting topics from the message body.

### Notes
- **`.default([])`** is the backward-compat hinge: v1.8.0 producers that don't emit `cc[]` continue to parse cleanly under v1.9.0. v1.8.0 consumers ignoring `cc` will simply miss the propagation source (no error, just degraded awareness coverage until they upgrade).
- **Tests** (`tests/messaging/incoming-message-envelope.test.ts`) cover: default empty when omitted, single-CC, multi-CC, 50-cap rejection, empty-string entry rejection.
- **NOT in v1.9.0**: `bcc` field (Phase 13 candidate — BCC implies hidden awareness, the model gets richer).

### Consumer impact
- **agent-x9 cap-email**: `src/webhooks/inbound.ts` `IncomingMessageEnvelopeSchema.parse({...})` call must populate `cc: typed.message.cc ?? []`. Currently passes implicit default `[]` (still works), but explicit harvest is required to actually surface CC awareness downstream.
- **agent-x9 telegram-router-svc**: no change needed — telegram has no CC concept; the default `[]` is correct.
- **parallel inbound-router-svc**: no change needed — `cc` flows through transparently to topic-svc consumer.
- **parallel topic-svc** (Phase 12.C, new): consumes `envelope.cc` directly when computing `propagateAwareness(envelope, topics)`.
- **forge-v2**: atomic SHA bump of `pnpm.overrides["@x9-forge/contracts"]` from `946baf5` (v1.8.0) → v1.9.0 HEAD SHA. Same wave as bridge merge (RLSE-02 atomic).

### Rollback anchor
- Pre-Phase-12 baseline: tag `pre-phase-12-2026-05-27` at commit `946baf5` (v1.8.0 final). Restore via `git reset --hard pre-phase-12-2026-05-27` + atomic SHA revert in forge-v2/parallel/agent-x9.

---

## v1.8.0 — 2026-05-27

**Minor release — additive only.** Phase 11.A. New `messaging` subpath + 2 inbound webhook endpoint contracts + new `EndpointAuthType` literal. Zero rename, zero removal, zero shape change of existing schemas. Public API surface 100% backward-compatible with v1.7.1.

### Added
- **New subpath `./messaging`** — cross-channel inbound messaging contracts. 5 schemas:
  - `ChannelTypeSchema` — `z.enum(['telegram','email','voice','whatsapp'])`. Bridge-owned source-of-truth for the 4 channels X9/Forge address. Parallel mirrors locally per Hard Rule 21 (memoria 21) — JSDoc cross-link both files; update in lockstep.
  - `IncomingMessageAttachmentSchema` — reusable attachment subschema (`mime`, `filename`, `size_bytes`, `url`/`inline_b64`).
  - `IncomingMessageEnvelopeSchema` — STRICT internal boundary envelope emitted by cap-email (post-Svix verify) and telegram-router-svc (post-bot-secret verify). `signature_valid: z.literal(true)` enforces D-09 no-fallback (invalid-signature events MUST be dropped at the boundary, never propagated). `raw_provider_event: z.unknown()` is the LENIENT escape hatch for provider drift. Mirrors `capability/voice/normalized-event.ts` pattern.
  - `AgentEmailInboxSchema` — per-agent AgentMail inbox identity (matches Forge `agentmail.service.ts` return shape `{inboxId, email}`). Zero secret material in schema; vault carries the API key under existing `AGENTMAIL_API_KEY` credential (R-17).
  - `AgentTelegramBotSchema` — per-agent Telegram bot identity (`bot_username`, `bot_token_ref` vault pointer, `chat_allow_list` as string array to preserve int64 supergroup ids). NO `bot_token` field — vault carries the value (R-17). Pattern: `botTokenRef` references existing `TELEGRAM_BOT_TOKEN` credential.
- **2 new endpoint contracts in `./http`**:
  - `webhookInboundTelegramContract` (`POST /webhook/inbound/telegram`) — telegram-router-svc inbound. `authType: 'external_provider'` (provider-set secret-token header).
  - `webhookInboundEmailContract` (`POST /webhook/agentmail/inbound`) — cap-email inbound. `authType: 'external_provider'` (Svix HMAC).
- **New `EndpointAuthType` literal: `'external_provider'`** in `src/auth/auth-headers.ts`. Additive — `'secret' | 'token' | 'none'` unchanged. Documents the semantic where auth is supplied by an external provider's own scheme (Svix HMAC, Telegram bot secret-token, ElevenLabs HMAC). Bridge does NOT type the provider header shape; each consumer owns verification. Mirrors precedent in `webhook-post-call.ts:6` JSDoc.
- **Consumer-cjs probe + cjs-smoke** updated with all 5 messaging symbols (`ChannelTypeSchema`, `IncomingMessageEnvelopeSchema`, `IncomingMessageAttachmentSchema`, `AgentEmailInboxSchema`, `AgentTelegramBotSchema`). consumer-cjs-node20 CI gate now exercises the new subpath under NodeNext + Node 20 (Phase 18.1.1 D-18.1.1-3 mechanism).
- **Unit tests** under `tests/messaging/`: 6 files covering happy paths + STRICT boundary rejection cases (`signature_valid: false` rejected, int64 chat-id preservation, branded type safety, etc.).

### Notes
- **NOT added to bridge**: `AGENTMAIL_WEBHOOK_SECRET` is service-local in cap-email `env.ts` with `@bridge-optout` documentation (R-17 service-instance pattern). Mirrors the `ELEVENLABS_WEBHOOK_SECRET` exclusion at `agent-credentials.ts:67-79`. Webhook secrets are per-registration, not per-agent, so they don't belong in `AgentCredentialsSchema`.
- **Voice keeps `capability/voice/`** subpath — call-shaped contract predates the generic envelope and remains canonical for voice (transcript, conversation_id, post-call recap). Messaging subpath covers everything that is NOT call-shaped.
- **Snake_case convention** maintained across messaging transport payloads (`message_id`, `body_text`, `received_at`, `provider_event_hash`) — matches `normalized-event.ts` template.
- **`'external_provider'` auth literal** is intentionally distinct from `'token'` to preserve Bug #15 semantics (`'token'` reserved for `X-Internal-Token` forwarded across X9/Forge).
- **No removal, no rename, no shape change of existing schemas.** Public API surface byte-equivalent for v1.7.1 imports.

### Consumer impact
- **agent-x9**: zero install impact (link mode reads `dist/` directly). Consumers of `./messaging` subpath will become cap-email (Phase 11.B) and telegram-router-svc (Phase 11.C). Forge factory-svc may also import `AgentEmailInboxSchema` for cross-repo provisioning handshake.
- **forge-v2**: atomic SHA bump of `pnpm.overrides["@x9-forge/contracts"]` from `41d8ee5...` to the new v1.8.0 HEAD SHA. Same wave as bridge merge (RLSE-02 atomic). Forge factory-svc will optionally consume `AgentEmailInboxSchema` to type the `agentmail.service.ts` return value cross-repo.
- **parallel**: atomic SHA bump of `pnpm-lock.yaml` + `scripts/verify-bridge-pin.mjs` (replace SHA constant). 16 services in `*` pattern resolve via override. Parallel uses the messaging subpath in Phase 11.E inbound→Director→outbound loop.

### Rollback anchor
- Pre-Phase-11 baseline: tag `pre-phase-11-2026-05-27` at commit `41d8ee5` (v1.7.1 + STATE doc update). Restore via `git reset --hard pre-phase-11-2026-05-27` + atomic SHA revert in forge-v2/parallel.

### Incident reference
- Phase 11 plan + intel: `/Users/admintemp/Downloads/Claude/parallel/.planning/phases/11-multi-canale-routing/` (Parallel-side planning).
- Phase 10.11 night work that exposed the gap (outbound-only demo, no inbound loop): `/Users/admintemp/Downloads/Claude/parallel/.planning/phases/10-director-runtime-narrative-loop/10-11-NIGHT-FINAL.md`.

---

## v1.7.1 — 2026-05-05

**Hotfix release.** Closes the Node 20 consumability gap that broke forge-v2 CI on the v1.7.0 pin bump (`986634b`, CI run 25377004134). Public API surface byte-equivalent to v1.7.0 (R-14).

### Fixed
- **`engines.node` lowered** from `">=22.0.0"` to `">=20.0.0"` (Phase 18.1.1 D-18.1.1-1). Forge-v2 CI runs Node 20.20.2 — the previous constraint produced `WARN Unsupported engine` on install + downstream zshy ran on unsupported runtime, emitting `.d.cts` Node 20 NodeNext could not resolve (TS2307 across every subpath consumer).
- **`prepare`-in-temp-store dependency eliminated** (D-18.1.1-2). Bridge tarball now ships `dist/` pre-built; consumer `pnpm install --frozen-lockfile` no longer invokes zshy in pnpm 10 temp store. `package.json#/scripts.prepare` narrowed from `"husky && pnpm build"` to `"husky"` only; new `prepublishOnly` script keeps the npm publish path running `pnpm build`. `.gitignore` no longer excludes `dist/`.

### Added
- **`tests/consumer-cjs/` synthetic fixture + `consumer-cjs-node20` CI gate** (D-18.1.1-3). New required job in `.github/workflows/ci.yml` spins Node 20 + ubuntu + pnpm 10, runs `pnpm pack`, installs the tarball into a CommonJS-shaped fixture (`tsconfig.json` `moduleResolution: NodeNext` + `module: NodeNext` + `skipLibCheck: false`), runs `tsc --noEmit`. Catches every Phase-19-class subpath-resolution bug AT THE BRIDGE PR, not at consumer install time. Closes the producer-only-validation gap that let v1.7.0 ship broken.
- **`dist`-staleness CI gate** (companion to D-18.1.1-2). Existing Node 22 `test` job now asserts `git diff --quiet -- dist/` after `pnpm build` — committed dist must stay in lockstep with src.

### Notes
- **No breaking changes for ESM consumers.** Public API surface byte-identical to v1.7.0 (R-14 verified via `find dist -name '*.d.ts' -o -name '*.d.cts' | xargs grep -hE '^export ' | sort -u` → 735 export lines, zero-diff against v1.7.0 baseline).
- **agent-x9 unaffected** by the dist commit — it consumes via `link:` mode (file-system path), reads `dist/` directly. Tracked dist/ adds nothing for link consumers.
- **forge-v2 must bump `pnpm.overrides["@x9-forge/contracts"]`** to v1.7.1 SHA per RLSE-02 (atomic consumer bump). Tracked in forge-v2 Phase 18.1.1 Plan 02 Task 4.
- **v1.7.0 tag preserved on origin** as historical record (first dual-build attempt with engines/prepare flaws). v1.7.1 is the working release pointer.

### Why
Phase 18.1 attempted 2026-05-05. Bridge v1.7.0 ran 4 producer-side validation layers (vitest 711+/711+, cjs-smoke 13/13, publint, attw) all green LOCALLY on Node 22 + pnpm 9. Pushed; tagged. Forge-v2 pin bump `986634b` pushed to main → CI run 25377004134 FAILED with TS2307 across every bridge subpath consumer (`Cannot find module './agent-identity.cjs'` etc.). Local pin install passed (Node ≥22); CI on Node 20 failed.

3-auditor consensus 2026-05-05 (x9-verifier + x9-contract-bridge-auditor + x9-release-auditor):
- Smoking gun: `engines.node = ">=22.0.0"` mismatch with CI Node 20.20.2.
- Root cause: zshy `prepare` brittleness in pnpm 10 temp-store on CI (RESEARCH.md §Pitfall #3 — Fix C explicitly endorsed: commit dist/ to git).
- Validation gap: producer-side validation (publint+ATTW+vitest+cjs-smoke) all run INSIDE the bridge — none replicated a fresh consumer install on the consumer's runtime. Bridge-side CI gate added.

### Consumer impact
- **agent-x9:** zero impact (link mode reads `dist/` directly; engines lower is more permissive, not less).
- **forge-v2:** atomic SHA bump required (Phase 18.1.1 Plan 02 Task 4-5). After bump, fresh `pnpm install --frozen-lockfile` exits 0 on Node 20 + ubuntu + pnpm 10. Phase 19 deploy retry unblocked.

### Rollback anchor
- Bridge tag `pre-phase-18.1.1-2026-05-05` (LOCAL only) at commit `2520403` (post-Phase-18.1 v1.7.0 release commit + STATE update).
- Bridge tag `v1.7.0` on origin remains valid as the previous (broken-on-Node-20) release pointer.
- Bridge tag `pre-phase-18.1-2026-05-05` (LOCAL only) at `4f2da00` remains as v1.6.3 baseline.

### Incident reference
- forge-v2 CI run that surfaced the bug: GitHub Actions run `25377004134` on commit `986634b` (2026-05-05).
- forge-v2 Phase 18.1 handoff: `forge-v2/.planning/phases/18.1-bridge-dual-esm-cjs-build/18.1-HANDOFF.md`
- forge-v2 Phase 18.1.1: `forge-v2/.planning/phases/18.1.1-bridge-v1.7.1-hotfix/`
- Memory: `project_phase19_paused_cjs_esm_bug_2026_05_04.md` (2026-05-05 update section)

---

## v1.7.0 — 2026-05-05

### Added
- **Dual ESM+CJS build pipeline.** `pnpm build` now uses [`zshy`](https://github.com/colinhacks/zshy) (the same toolchain zod uses) to emit both ESM (`.js` + `.d.ts`) AND CJS (`.cjs` + `.d.cts`) artifacts for every public subpath. `package.json#/exports` declares `"types"` + `"import"` + `"require"` triples for all 11 subpaths (auto-written by zshy). `package.json#/main` flips to `./dist/index.cjs`, `package.json#/types` flips to `./dist/index.d.cts`, while `"type": "module"` and the `"import"` condition stay unchanged for ESM consumers.
- **`./capability/stt` subpath now has source.** The exports entry was declared in commit `43f7ef5` (X9 Phase 47.0) but no source file existed in the bridge — agent-x9's `services/cap-stt` consumes the subpath via link mode but a fresh git+https install would have failed. New `src/capability/stt/index.ts` exports `CAP_STT_DEFAULT_PORT` (number, =4011), `TranscribeProviderSchema` (zod enum: openai|elevenlabs), `TranscribeRequestSchema`, `TranscribeResponseSchema` + types. Symbol set derived from agent-x9 import sites (4 files in services/cap-stt/src).
- **CJS resolution smoke test.** `tests/cjs/smoke.cjs` is a pure-CommonJS file that runs via `node tests/cjs/smoke.cjs` (NOT vitest — vitest's loader is ESM and does not exercise the bug class that crashed forge-v2 vault-svc on 2026-05-04). The smoke `require()`s every public subpath + asserts known named symbols.
- **ESM smoke test.** `tests/esm/smoke.test.ts` mirrors the CJS smoke under vitest, proving ESM consumers (agent-x9 link mode + future ESM forge-v2) are unaffected by the dual build.
- **`publint` + `@arethetypeswrong/cli` validation layers.** Wired into `pnpm check:pack` (separated from `build` to avoid a recursive `prepare`-script fork-bomb — see Plan 01 Deviation #1). publint catches malformed `exports` map entries (missing files, wrong condition order). attw catches types-resolution failures across node10 / node16-cjs / node16-esm / bundler conditions. attw runs with `--profile node16 --ignore-rules false-cjs` to suppress the documented benign "Masquerading as CJS" warning that follows from the standard zod pattern (`"type": "module"` + `"types"` → `.d.cts`). New `pnpm validate` aggregator runs build + check:pack + test as a one-shot CI/pre-release entry point.
- **`scripts/check-portable-dts.mjs` walker extension.** Now scans `.d.cts` and `.d.mts` in addition to `.d.ts`. Function rename `walkDts` → `walkDeclarationFiles`. The TS2883 portable-dts guardrail introduced in v1.6.3 stays effective on the new artifact class.

### Notes
- **No breaking changes for existing ESM consumers.** Public API surface is byte-identical for the 9 pre-existing subpaths (verified via R-14 byte-identity diff: `find dist -name '*.d.ts' | xargs grep -hE '^export ' | sort -u` produces zero removed lines). Net-new exports come ONLY from the back-filled `./capability/stt` subpath (additive).
- **agent-x9 unaffected** by the dual build — it consumes via `link:` (file-system path), reads `dist/` directly, and the dual build adds CJS files alongside ESM without removing anything. agent-x9 stays on its current bridge link.
- **forge-v2 must bump `pnpm.overrides["@x9-forge/contracts"]`** to the new bridge SHA per RLSE-02 (atomic consumer bump). This is the post-release follow-up tracked in forge-v2 Phase 18.1 Plan 02 Task 4.

### Why
Forge-v2 Phase 19 deploy attempt (2026-05-04) crashed vault-svc with `ERR_PACKAGE_PATH_NOT_EXPORTED` on `@x9-forge/contracts/auth`. Root cause: bridge was full-ESM (`"type": "module"` + only `"import"` condition); all 5 forge-v2 services compile CJS (`tsconfig.json "module": "CommonJS"`); tsc emits `require("@x9-forge/contracts/auth")`; Node CJS resolver finds no `"require"` field in exports → throws. The latent bug was introduced in Phase 18-04 R-14 hygiene sweep (commits `20f0af1`, `ea24add`) which migrated subpath imports into vault, factory, voice. Local vitest passed because it runs the ESM resolver. First runtime exposure was Phase 19 deploy → PATH C Hostinger snapshot restore. Phase 18.1 closes the structural bug in the bridge so Phase 19 retry can succeed.

### Consumer impact
- **agent-x9:** zero impact (link mode reads `dist/` directly; new `./capability/stt` source resolves what was previously dangling — actually IMPROVES the install path for fresh consumer scenarios).
- **forge-v2:** atomic SHA bump required (Phase 18.1 Plan 02 Task 4-6). After bump, forge-v2 services compile + boot under CJS without the ERR_PACKAGE_PATH_NOT_EXPORTED crash. Phase 19 deploy retry unblocked.

### Rollback anchor
- Bridge tag `pre-phase-18.1-2026-05-05` at commit `4f2da00d0a7ae68ef4ca65c6b9664d63389e360d` (the v1.6.3 release commit).
- Bridge tag `pre-ts2883-fix-2026-05-04` at commit `7f718c17b1d65c6549ee8d43ceae2e814e3ad37c` (v1.6.2) remains valid.

### Incident reference
- forge-v2 Phase 19 Plan 02 deploy log: `forge-v2/.planning/phases/19-coordinated-phase17-18-deploy/19-DEPLOY-LOG.md` §"Task 2 — INCIDENT + ROLLBACK"
- forge-v2 Phase 18.1: `forge-v2/.planning/phases/18.1-bridge-dual-esm-cjs-build/`
- Memory: `project_phase19_paused_cjs_esm_bug_2026_05_04.md`

---

## v1.6.3 — 2026-05-04

### Fixed
- `src/http/endpoints/{cap-env-schema,cap-health,cap-manifest,memory-correct}.ts`: added `import { z } from 'zod'` so emitted `.d.ts` uses the portable `z.ZodObject<...>` named form instead of a synthesized `import("zod").ZodObject<...>` string. Without the in-scope `z`, TypeScript writes a string-literal import that a pnpm 10 consumer resolves through its temp prepare store (`_tmp_<hash>/`), producing TS2883 declaration emit errors.

### Added
- `scripts/check-portable-dts.mjs` — guardrail that fails the build if any emitted `.d.ts` contains a non-portable synthesized import (`import("zod")`, pnpm temp-store paths, or any `node_modules/` path). Wired as the second step of `pnpm build`, so every local build, every consumer `prepare`, and bridge CI catch a regression of this class at build time. Verified positive (700/700 tests, 89 portable `.d.ts`) and negative (injected violation → exit 1 with file + count + sample + fix recipe).

### Notes
- No breaking changes — pure declaration-emit fix; runtime behavior and public API identical to 1.6.2.
- Asymptomatic on bridge own CI (Node 22 / pnpm 10) because the bridge builds in a stable layout. Manifested only when a fresh pnpm 10 consumer fetched the package and ran `prepare` in a temp store.
- Incident reference: forge-v2 GH Actions run 25328536024 (2026-05-04) — Phase 19 deploy CI failed at `pnpm install --frozen-lockfile` during bridge `prepare` step.
- Rollback anchor: tag `pre-ts2883-fix-2026-05-04` on bridge commit `7f718c17b1d65c6549ee8d43ceae2e814e3ad37c` (v1.6.2).
- Consumer follow-up: forge-v2 must bump `pnpm.overrides["@x9-forge/contracts"]` to the new bridge SHA (atomic SHA bump per RLSE-02). agent-x9 currently uses `link:` and is unaffected.

---

## v1.6.2 — 2026-04-30

### Added
- `@x9-forge/contracts/memory`: `MEMORY_CORRECT_PATH`, `MEMORY_CORRECT_METHOD`, `MEMORY_CONSOLE_LIST_PATH_TEMPLATE`, `MEMORY_CONSOLE_LIST_METHOD` path constants (Phase 18 D3).
- `@x9-forge/contracts/http`: `memoryCorrectContract` endpoint contract (POST /internal/memory/correct, secret auth) and `memoryConsoleListContract` metadata + `memoryConsoleParamsSchema` + `MemoryConsoleKindSchema` (GET /internal/memory/console/:kind, secret auth).
- Tests: `tests/http/endpoints/memory-correct.test.ts`, `tests/http/endpoints/memory-console.test.ts`.

### Notes
- Closes forge-v2 Phase 18 D3 (R-14 cross-repo URL hygiene for memory-v2 routes).
- No breaking changes — additive only. Consumers can upgrade transparently.

---

## [1.6.1] - 2026-04-25 — M46 Phase 46.1: Bug C send_recap_email narrowing

### Added

- **`SendRecapEmailInputSchema`** — narrowed `send_recap_email` input shape (`{intent?: z.string().max(200).optional()}`). Replaces the generic `z.record(z.string(), z.unknown())` at the cap-voice handler boundary. LLM no longer supplies `subject`/`body`/`to` (Bug A closed `to`; Bug C closes `subject`/`body`).
- **`SendRecapEmailOutputSchema`** — narrowed output shape with `body_source: z.enum(['template'])`. Single value first cut; widens M47+ if LLM-synthesis fallback is enabled.

### Changed

- (additive only — no breaking changes; envelope `VoiceToolCallRequestSchema.input` stays `z.record` to preserve the 13-tool generic dispatch)

### Why

Bug C fold-in per `project_bug_c_decided_fold_in_m46_2026_04_23.md`. The recap email body is now composed server-side by `services/cap-voice/src/brief-composer/recap-body-composer.ts`. LLM-supplied body content is IGNORED. Eliminates the hallucination foot-gun observed in conv_2501 and quick-260422-qhc Ferrari test.

### Consumer impact

- **Additive only.** Envelope schema unchanged.
- cap-voice consumes the new schemas in `services/cap-voice/src/tools/send-recap-email.ts`.
- ElevenLabs dashboard tool description tightens via `sync-elevenlabs-tools.ts` PATCH at end of Phase 46.1 (D-13).
- Old consumers passing `subject`/`body`/`to` continue to work at envelope level — those fields are now silently ignored by the cap-voice handler. Tool count stays 13.

---

## [1.6.0] - 2026-04-24 — M46 Phase 46.0: Voice Origination Contracts

### Added

- **`VoiceCallIntentSchema`** — 7-enum `reminder|information|sales|legal|logistics|social|other` (VORIG-01).
  Exported from `src/capability/voice/intent.ts` + barrel `index.ts`. Order is part of the contract.
  Consumers: 46.1 intent classifier (classifier output), 46.2 workspace prompt dynVar wiring.
- **`VoiceCallProvenanceEntrySchema`** — minimal `{source, ref_id?, summary?(≤500), timestamp?}` (VORIG-03).
  Lives in `src/capability/voice/provenance.ts` (new file). Traces data sources
  (`strategic_file` / `cap_contacts` / `memory_v2` / `cap_calendar` / …) that composed a `VoiceCallBrief`.
  Placed in its own module (not co-located with `prepare-call.ts`) to avoid a module-initialization cycle
  with `brief.ts` — see `46.0-RESEARCH.md` §12 pitfall #2.
- **`VoicePrepareCallRequestSchema`** — `{call_id, raw_instruction, requested_contact?}` (VORIG-02).
- **`VoicePrepareCallResponseSchema`** — `{brief, authorized_actions, intent, intent_confidence?, provenance, preview_markdown?}` (VORIG-02).
- **`CAP_VOICE_PREPARE_CALL_PATH = '/call/voice_prepare_call'`** + `CAP_VOICE_PREPARE_CALL_METHOD = 'POST'` (VORIG-04).
  Exported from `src/http/endpoints/voice.ts`; re-exported via `src/http/endpoints/index.ts`.

### Changed (additive, non-breaking)

- **`VoiceCallBriefSchema`** extended with 4 optional fields (VORIG-03):
  - `intent?: VoiceCallIntentSchema`
  - `memory_context?: z.string().max(2000)` — ElevenLabs dynVar `{{memory_context}}` (wired in 46.2)
  - `relationship_context?: z.string().max(500)` — prior-interaction summary
  - `provenance?: VoiceCallProvenanceEntry[]` — data-source audit trail

### Why

M46 Voice Origination Composer (phases 46.0-46.4). Replaces free-form `voice_call`
prose with structured `voice_prepare_call` → `voice_call_start` pipeline. 46.0 is
bridge-FIRST per R-14 — no consumer code ships until bridge contracts are locked.

Q11 decision (CONTEXT.md): explicit `memory_context` field on brief (vs enriched string)
for typed validation + 2000-char bound enforcement at bridge layer. Sanitizer
implementation is 46.1 scope.

### Consumer impact

- **Additive only.** All 4 new `VoiceCallBriefSchema` fields are `.optional()` — pre-v1.6.0
  consumers compile and parse unchanged. No migration required for 46.0 (VORIG-05).
- **46.1 (cap-voice, upcoming)**: imports `VoiceCallIntentSchema`, `VoicePrepareCallRequestSchema`,
  `VoicePrepareCallResponseSchema`, `VoiceCallProvenanceEntrySchema` from `@x9-forge/contracts/capability/voice`
  (or the shorter `@x9-forge/contracts/voice` subpath). Also imports `CAP_VOICE_PREPARE_CALL_PATH` +
  `CAP_VOICE_PREPARE_CALL_METHOD` from `@x9-forge/contracts/http`.
- **46.2 (agent-core, upcoming)**: imports `CAP_VOICE_PREPARE_CALL_PATH` for workspace prompt wiring.
- **forge-v2**: no action in 46.0.
- **Vendor sync (agent-x9)**: Plan 03 syncs this version into `vendor/x9-forge-contract-bridge/`;
  consumers do NOT pick up until vendor update committed (VORIG-05).

### Tests

- `tests/capability/voice/origination.test.ts` — 37 tests covering VORIG-01..04:
  - Enum exhaustive (all 7 accepted, unknown/case-variant rejected, order preserved, length=7)
  - Provenance minimal + full round-trip + 500-char summary bound + datetime validation
  - Prepare-call request/response valid + invalid shape + empty-string rejection + optional fields
  - Response bounds `intent_confidence [0,1]` + enum enforcement + provenance array edge cases
  - Brief backward compat (legacy parses unchanged, 4 fields undefined) + 4 new-field accept
  - Brief bounds 2000/500 boundary + over-limit reject
  - Endpoint constant equality (`/call/voice_prepare_call` + `POST`)

---

## [1.5.0] - 2026-04-22 — Bug D1: cap dependency registry

### Added

- **`CapabilityManifestSchema.requires?: string[]`** — optional array of cap names this service depends on at runtime.
- **`CapabilityRegistryEntrySchema.requires?: string[]`** — same field on the registry-entry shape written by X9 generate-registry and Forge deploy.machine.

### Why

Bug D1 (quick-260422-wrz). Today cap-voice can be enabled while cap-calendar is disabled with ZERO error until the first live voice call tries to HTTP-dispatch calendar_today/week/etc. and the LLM hallucinates. `requires` lets agent-core's new `validateDependencies(registry)` fail-fast at boot on config drift.

### Consumer impact

- **Additive only.** Pre-v1.5.0 manifests/entries parse unchanged (`requires: undefined`).
- agent-x9 starts consuming in agent-core `registry.ts` + `validate-dependencies.ts`.
- forge-v2 D2 (storefront bundling + pricing schema) will consume later — OUT OF SCOPE for this release (parked M46).

---

## [1.4.1+blindatura-transcript] - 2026-04-20 — CRITICAL consumer bump required

### Fixed (latent, exposed 2026-04-20)

- **`PostCallPayloadSchema.transcript`** — ElevenLabs changed the post-call webhook shape on some calls so that `data.transcript` arrives as an **array of transcript turns** (structured objects) rather than a plain string. The historical `transcript: z.string().optional()` was too strict — the typed `postCallWebhook()` bridge client would throw `ZodError: expected string, received array`, dropping the whole forward from forge voice-svc → cap-voice and silently breaking the Telegram post-call recap.
- The fix (`z.unknown().optional()` on `transcript` both at the root and under `data.*`) was first landed in bridge commit `189dd850eef2e85a3cedf5972cc6615672e3cc59` ("quick-260419-m2a") on 2026-04-19, verified via golden fixtures + husky pre-commit gate.
- **Consumer status as of 2026-04-20T22:45Z:**
  - `agent-x9` (cap-voice): already consumes post-189dd850 bridge via workspace link + vendor sync — no action needed.
  - `forge-v2` (voice-svc): package.json pin stayed at `00cd9d92` (pre-blindatura) through Phase 45 planning. **Bumped to `1c9c73baddc7db4ab5476270fecec72960ae3058` on 2026-04-20** to unblock the post-call webhook forward.

### Required consumer pin (minimum)

Any repo consuming `PostCallPayloadSchema` MUST pin at or after `189dd850`. Before that SHA the schema rejects array-shaped transcripts and the entire post-call pipeline fails silently (voice-svc returns 200 to ElevenLabs per Pitfall 4, but the cap-voice forward never completes).

| Consumer | Path | Minimum SHA | As of |
|----------|------|-------------|-------|
| agent-x9 | `services/cap-voice/src/webhooks/post-call.ts` + vendor `src/http/endpoints/webhook-post-call.ts` | `189dd850` | ≥1c9c73b (vendored + workspace link) |
| forge-v2 | `services/voice/src/routes/voice.ts` (imports `PostCallPayloadSchema`) | `189dd850` | `1c9c73b` (bumped 2026-04-20) |

### Why this is non-obvious

The 2026-04-19 "quick" session added a 5-layer blindatura (bridge lenient schema + cap-voice normalizer + golden fixtures + husky hook + Claude hook) but the layers only protect the agent-x9 side. forge-v2 has no husky hook and its bridge pin was never atomically bumped per RLSE-02. A future edit to `PostCallPayloadSchema.transcript` that re-tightens the type (e.g. a well-intentioned "make types stricter" refactor) would re-break the same path — the bridge's own husky pre-commit gate (`.husky/pre-commit` running `webhook-post-call` tests) is the backstop.

### How to extend this blindatura

If future breaking changes to this schema are proposed:
1. Run `pnpm test -- webhook-post-call` — it MUST still pass with array-transcript fixtures under `tests/fixtures/elevenlabs-post-call/`.
2. Bump SHA atomically in both `agent-x9/vendor/x9-forge-contract-bridge/` (run `scripts/sync-bridge.sh`) AND `forge-v2/package.json` (`pnpm.overrides.@x9-forge/contracts`) in the same deploy (RLSE-02).
3. Add a new CHANGELOG entry listing all consumers and their new pin. If the change is not additive, bump `[1.5.0]` per SemVer milestone.

---

## [1.4.0] - 2026-04-19

### Added

- `InvalidationReasonSchema` — 10-value enum for memory invalidation tracking (ADR-MEM-GRAPHITI-ALIGNMENT §4.4): `superseded_by_new_fact`, `user_correction`, `admin_correction`, `source_deleted`, `privacy_redaction`, `retention_expired`, `entity_merge`, `entity_split`, `low_confidence_rejected`, `conflict_unresolved`.
- `RecallTemporalModeSchema` — 5 temporal recall modes: `current`, `valid_at`, `known_at`, `valid_between`, `history`.
- `RecallTemporalFilterSchema` — temporal filter contract for recall bundle requests (mode + optional datetime params + include flags).
- `BitemporalFieldsSchema` — bitemporal field contract: `validFrom`/`validTo` (validity time), `recordedAt`/`recordInvalidatedAt` (transaction time), `assertedAt`, `sourceObservedAt`.
- `InvalidationMetadataSchema` — structured invalidation metadata: `reason` (InvalidationReason enum) + optional `sourceId`, `actor`, `note`.
- 45 new unit tests in `tests/memory/invalidation-reason.test.ts` and `tests/memory/temporal.test.ts` covering all new schemas (valid + invalid payloads, edge cases, regression on existing TemporalSemanticsSchema).

### Why

Phase 41 (Memory V2 Graphiti Alignment) requires 4 temporal primitives from ADR-MEM-GRAPHITI-ALIGNMENT. Per R-14, all shared types must land in the bridge BEFORE consumer code. These 5 schemas are consumed by Plans 41-02 through 41-05 in agent-x9.

### Consumer migration (agent-x9)

- `services/memory/src/extraction/pipeline.ts`: `import { InvalidationReasonSchema } from '@x9-forge/contracts/memory'`
- `services/memory/src/routes/internal-recall-bundle.ts`: `import { RecallTemporalFilterSchema } from '@x9-forge/contracts/memory'`
- `services/memory/src/schema.ts`: `import { BitemporalFieldsSchema } from '@x9-forge/contracts/memory'` (reference for column names)

### Notes

- Additive minor bump. No existing contracts modified.
- `TemporalSemanticsSchema` (v1.0) remains untouched — backward compatible.
- `InvalidationReasonSchema` lives in `enums.ts` alongside existing `MemoryStatusSchema` and `MemoryCorrectiveActionSchema`.
- All new temporal schemas live in `temporal.ts` alongside existing `TemporalSemanticsSchema`.

---

## [1.3.0] - 2026-04-18

### Added

- `@x9-forge/contracts/http/endpoints/vault-resolve` — new endpoint contract for `GET /resolve/:agentId/:key` (X9 capabilities → Forge vault-svc, X-Internal-Token auth). Exports:
  - `VaultResolveParamsSchema` / `VaultResolveParams` — path-param schema (numeric `agentId`, non-empty `key`).
  - `VaultResolveResponseSchema` / `VaultResolveResponse` — 200 success body `{ ok: true, key, value, tier }` where `tier` reuses `VaultTierSchema` (platform | owner | agent).
  - `VaultResolveNotFoundResponseSchema` / `VaultResolveNotFoundResponse` — 404 body `{ ok: false, error }` (alias `VaultResolveErrorResponseSchema`).
  - `vaultResolveContract` — `GET /resolve/:agentId/:key`, `authType: 'token'`, paramsSchema + responseSchema.
- Re-exported from `src/http/endpoints/index.ts` so consumers can `import { VaultResolveResponseSchema, vaultResolveContract } from '@x9-forge/contracts/http'` (also reachable via `@x9-forge/contracts/http/endpoints/vault-resolve`).
- 16 new unit tests in `tests/http/endpoints/vault-resolve.test.ts` covering: valid 200 for every tier, missing/wrong tier, missing key/value, `ok: true|false` discriminator guards, non-string `value`, valid 404, missing `error`, alias parity, and contract metadata (method / path / authType / schema wiring).

### Why

Closes R-14 gap identified on 2026-04-17 during Phase 38 Wave 1 review. The agent-x9 `@x9/capability-sdk` VaultClient had shipped with (a) inline `z.enum(["agent","owner","platform"])` (wrong-ordered vs the bridge `['platform','owner','agent']`), (b) a literal `"X-Internal-Token"` header string, and (c) no endpoint contract for `/resolve/:agentId/:key`. This bridge release is the single source of truth; the consumer VaultClient is refactored in the same Phase 38 commit to import from here.

### Consumer migration (agent-x9)

- `packages/capability-sdk/package.json` adds `"@x9-forge/contracts": "link:../../../x9-forge-contract-bridge"` (matches `packages/types`).
- `packages/capability-sdk/src/vault-client.ts`:
  - `import { VaultTierSchema, type VaultTier } from '@x9-forge/contracts/vault'` (replaces local enum).
  - `import { INTERNAL_TOKEN_HEADER } from '@x9-forge/contracts/auth'` (replaces `"X-Internal-Token"` literal).
  - `import { VaultResolveResponseSchema, type VaultResolveResponse } from '@x9-forge/contracts/http'` (replaces the local `z.object({...})` schema).

### Notes

- Additive minor bump. No existing contract is modified.
- `vaultResolveContract` is a token-auth GET contract, so it slots into the existing `createBridgeClient<'token'>` factory without any runtime change.

---

## [1.2.0] - 2026-04-17

### Added

- `@x9-forge/contracts/rag` sub-path (Phase 37.7) — see commit `0774c31` for full list of cap-rag contracts.

### Notes

- No breaking changes. Additive minor bump.

---

## [1.1.0] - 2026-04-16

### Added

- `MemoryCorrectiveActionRequestSchema` + `MemoryCorrectiveActionResponse` — Zod schemas for ADR §20.3 `POST /internal/memory/correct` payload.
- `MemoryActorTypeSchema` (`'forge_user' | 'forge_superadmin' | 'system'`) and `MemoryTargetTypeSchema` (`'episode' | 'fact' | 'rule' | 'entity' | 'alias'`).
- `MemoryConsoleEpisodeSchema`, `MemoryConsoleFactSchema`, `MemoryConsoleRuleSchema`, `MemoryConsoleAliasSchema`, `MemoryConsoleFeedbackSchema` — read-shape schemas for ADR §22 Phase 5 Memory Console.
- `makeListResponseSchema<T>` helper + pre-baked `MemoryConsoleEpisodesResponseSchema`, `MemoryConsoleFactsResponseSchema`, `MemoryConsoleRulesResponseSchema`, `MemoryConsoleAliasesResponseSchema`, `MemoryConsoleFeedbackResponseSchema` for each row type.

### Notes

- Phase 36.6 (Forge governance) consumers: forge-v2 `services/factory` (via `link:`), agent-x9 `services/memory` continues with local Zod (decoupled).
- No breaking changes. Additive minor bump.
- `z.record(z.string(), z.unknown())` used for `beforeSnapshot`/`afterSnapshot` (Zod v4 `z.record()` requires key + value type).

---

## v1.0 — Bridge Foundation

**Shipped:** 2026-04-16 (PR #1, commit `1d709a1`, git tag `v1.0`)

### Added

**Sub-paths (8 total):**
- `@x9-forge/contracts/capability` — `CapabilityManifest`, `CapabilityTool`, `ToolCallRequest/Response`, `CapabilityRegistryEntry` (canonical `{host, port, version, protocol?}` + `toEndpoint`/`fromEndpoint` helpers; **`modelPolicy?` extension** in Phase 6), `EnvSchemaField/Doc`, `HealthStatus`
- `@x9-forge/contracts/agent` — `AgentIdentity` branded, `AgentContextCore` cross-repo, `AgentCredentials` discriminated for 17 known keys + catchall, `parseAgentContext` fail-loud helper
- `@x9-forge/contracts/auth` — `AuthInternalSecret`, `AuthInternalToken` literal discriminated types, header constants
- `@x9-forge/contracts/http` — `createBridgeClient<'secret'|'token'|'none'>` with `AuthForEndpoint<T>` compile-time discrimination, 11 endpoint contracts (HTTP-01..11), SSE frame discriminated schemas + parser (HTTP-05), standardized response envelopes `{ok, data}` / `{ok, code, message, details?}` (HTTP-13/14)
- `@x9-forge/contracts/vault` — `VaultTier`, `VaultSyncState` + `toSyncState`, `VaultEntryPlain` ≠ `VaultEntryEncrypted` (T-05-01 wire-format-leak guard), `SyncAll*`, `WorkspaceFile`, `PlatformBootstrapEnv` (type-only), `AgentVaultedCredentials`
- `@x9-forge/contracts/model-router` — `ModelTier` ordered enum + `compareTiers`, `ModelTierMapping`, `ModelPolicy` (`min ≤ max` invariant), `PerAgentModelOverride` (branded `AgentIdentity` reuse), `ModelPushRequest/Response`, `ModelHotReloadNotification`, `pushModelConfigContract`
- `@x9-forge/contracts/memory` — Memory Engine v2 anticipated contracts: 4 enum schemas (`MemoryScope`, `MemoryType`, `MemoryStatus`, `MemoryCorrectiveAction`) + 5 envelope schemas (`TemporalSemantics`, `MemoryIdentityEnvelope`, `MemoryWriteCandidate`, `RecallBundle`, `RetentionPolicyMetadata`)
- Root `@x9-forge/contracts` — re-exports model-router only (intentional — README guides consumers to sub-paths)

### Changed

- **Bug #15 (post-call webhook 401 silent) closed at compile time** — `createBridgeClient<'secret'|'token'|'none'>` rejects mis-auth construction at TypeScript compile via `AuthForEndpoint<T>` mapping
- **Cross-repo drift guards operational** in agent-x9 + forge-v2 (contract tests catch bridge schema drift)

### Migration notes for consumers

- Consumer `package.json`: pin via `git+https://github.com/App-Templates/x9-forge-contract.git#1d709a1` (or later v1.0 tag/SHA)
- Sub-path imports preferred (`@x9-forge/contracts/<domain>`); root import only re-exports model-router
- Forge prerequisite: zod@4 + TypeScript 6.0.2 + `exactOptionalPropertyTypes: true` (Phase 0)
- agent-x9 already on bridge-compatible baseline since pre-v1.0

### Known v1.0 trade-offs (documented, not bugs)

- Legacy endpoint success responses (`InternalQueryResponseSchema`, `ListAgentsResponseSchema`, etc.) keep domain-specific shapes rather than uniform `{ok, data}` envelope. Standardized envelope IS wired into the error path (`BridgeHttpError` parses `BridgeErrorResponseSchema`). Standardization across success shapes is tracked for the next breaking SHA bump.
- `web/` workspace stuck on zod@3 (R-07 — MCP SDK upstream peer-dep chain). Web does NOT consume the bridge.
- Cosmetic: `HealthStatus` enum uses `'down'` value; original REQUIREMENTS.md said `'unhealthy'` — code is canonical (CAPA-06).

### Operator-deferred items (carried forward)

- 04-03-09: X9 staging deploy
- 04-04-09: Forge staging fixture capture
- 04-04-10: Forge e2e staging smoke (briefing + voice + webhook + internal/turn streaming)
- 05-03 vault sync-all live smoke (POST /api/vault/sync-all)
- MDRT-07 SC#7: agent-x9 Phase 35 ROADMAP cross-repo cite (operator action in agent-x9 repo)
- agent-x9 vendor re-sync via `scripts/sync-bridge.sh` on `fix/docker-bridge-build-context` branch

---

## v1.1 (planned)

**Scope:** Shim Removal + Final Consolidation + Bookkeeping cleanup

### Will add

- ESLint `no-restricted-imports` rule in agent-x9 + forge-v2 (MGRT-06)
- CODEOWNERS in 2 consumers for paths importing the bridge (OBS-05)
- JSDoc on every public export (OBS-04)
- (Optional) Standardize legacy endpoint success responses to `{ok, data}` envelope at next breaking SHA bump

### Will remove (breaking — atomic SHA bump in both consumers)

- `agent-x9/packages/types/capability.ts` compat shim
- `forge-v2/packages/types/src/x9.ts` compat shim
