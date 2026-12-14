"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideoFormatResearchFailureDocumentSchema = exports.VideoFormatResearchLaunchDocumentSchema = exports.VideoFormatSelectionRefusalSchema = exports.VideoFormatSelectionSchema = exports.VideoFormatSelectionRequestSchema = exports.VideoFormatPointDecisionSchema = exports.VideoFormatDecisionSchema = exports.VideoFormatComparisonSchema = exports.VideoFormatComparisonDocumentSchema = exports.VideoFormatComparisonPointSchema = exports.VideoFormatComparisonPositionSchema = exports.VideoFormatComparisonSectionSchema = exports.VideoFormatProposedWorkSchema = exports.VIDEO_FORMAT_MAX_COMPARISON_POINTS = exports.VIDEO_FORMAT_MAX_USER_WORKS = exports.VIDEO_FORMAT_MAX_SELECTED_WORKS = exports.VideoFormatEngineRequestErrorSchema = exports.VideoFormatResearchRefusalSchema = exports.VideoFormatResearchReportFileSchema = exports.VideoFormatResearchReportDocumentSchema = exports.VideoFormatManualResearchStartRequestSchema = exports.VideoFormatResearchSchema = exports.VideoFormatManualResearchSchema = exports.VideoFormatAutomaticResearchSchema = exports.VideoFormatResearchReportStateSchema = exports.VideoFormatResearchFailureSchema = exports.VideoFormatResearchFailureReasonSchema = exports.VideoFormatResearchApprovalSchema = exports.VideoFormatResearchStartRequestSchema = exports.VideoFormatResearchQuoteSchema = exports.VideoFormatResearchQuoteRequestSchema = exports.VideoFormatAstraTariffSchema = exports.VIDEO_FORMAT_ASTRA_MODEL = exports.VideoFormatResearcherQuoteSchema = exports.VideoFormatReportWorkSchema = exports.VideoFormatWorkAccessSchema = exports.VideoFormatWorkIdSchema = exports.VideoFormatResearchOriginSchema = exports.VIDEO_FORMAT_RESEARCHER_ROUTES = exports.VideoFormatResearchRouteSchema = exports.VideoFormatResearcherSchema = exports.VIDEO_FORMAT_REPORT_MAX_CHARS = exports.VIDEO_FORMAT_MAX_PROPOSED_WORKS = void 0;
const zod_1 = require("zod");
const research_js_1 = require("../ricerca/research.cjs");
const engine_js_1 = require("./engine.cjs");
const format_brief_js_1 = require("./format-brief.cjs");
/** Bounds each researcher's shortlist before comparison and selection. */
exports.VIDEO_FORMAT_MAX_PROPOSED_WORKS = 40;
/** Allows detailed evidence while bounding stored research reports. */
exports.VIDEO_FORMAT_REPORT_MAX_CHARS = 200000;
exports.VideoFormatResearcherSchema = zod_1.z.enum(['astra', 'fable']);
exports.VideoFormatResearchRouteSchema = zod_1.z.enum(['cap-ricerca', 'regia']);
/** Astra uses the cap-ricerca tariff catalogue; Fable starts through regia. */
exports.VIDEO_FORMAT_RESEARCHER_ROUTES = {
    astra: 'cap-ricerca',
    fable: 'regia',
};
/** «manuale» is a report launched outside the product and uploaded by a person. */
exports.VideoFormatResearchOriginSchema = zod_1.z.enum([...exports.VideoFormatResearchRouteSchema.options, 'manuale']);
const TimestampSchema = zod_1.z.string().min(1).max(40);
exports.VideoFormatWorkIdSchema = zod_1.z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/);
exports.VideoFormatWorkAccessSchema = zod_1.z.enum(['pubblica', 'protetta']);
exports.VideoFormatReportWorkSchema = zod_1.z.strictObject({
    id: exports.VideoFormatWorkIdSchema,
    title: zod_1.z.string().min(1).max(200),
    whereToWatch: zod_1.z.string().min(1).max(200),
    why: zod_1.z.string().min(1).max(600),
    access: exports.VideoFormatWorkAccessSchema,
    url: zod_1.z.url().max(2000).nullable(),
});
/** An unknown tariff is null, never a zero-cost placeholder. */
exports.VideoFormatResearcherQuoteSchema = zod_1.z.strictObject({
    estimatedUsd: zod_1.z.number().min(0).finite().nullable(),
    capUsd: zod_1.z.number().positive().finite(),
});
/** The price remains unconfirmed until Stefano approves it. */
exports.VIDEO_FORMAT_ASTRA_MODEL = 'gpt-6-astra';
exports.VideoFormatAstraTariffSchema = zod_1.z.strictObject({
    tariffDate: zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    confirmed: zod_1.z.boolean(),
    minimumUsd: zod_1.z.number().positive().finite(),
});
exports.VideoFormatResearchQuoteRequestSchema = zod_1.z.strictObject({
    mandateRevision: engine_js_1.VideoEngineRevisionSchema,
    mandateDigest: format_brief_js_1.VideoFormatDigestSchema,
    astraTariff: exports.VideoFormatAstraTariffSchema.optional(),
});
exports.VideoFormatResearchQuoteSchema = zod_1.z.strictObject({
    id: engine_js_1.VideoEngineIdSchema,
    mandateRevision: engine_js_1.VideoEngineRevisionSchema,
    mandateDigest: format_brief_js_1.VideoFormatDigestSchema,
    researchers: zod_1.z.strictObject({
        astra: exports.VideoFormatResearcherQuoteSchema,
        fable: exports.VideoFormatResearcherQuoteSchema,
    }),
    estimatedUsd: zod_1.z.number().min(0).finite().nullable(),
    capUsd: zod_1.z.number().positive().finite(),
    tariffDate: zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    tariffFresh: zod_1.z.boolean(),
    expiresAt: TimestampSchema,
});
exports.VideoFormatResearchStartRequestSchema = zod_1.z.strictObject({
    quoteId: engine_js_1.VideoEngineIdSchema,
    mandateRevision: engine_js_1.VideoEngineRevisionSchema,
    mandateDigest: format_brief_js_1.VideoFormatDigestSchema,
    approvedUsd: zod_1.z.number().positive().finite(),
    approvedBy: zod_1.z.string().min(1).max(256),
});
exports.VideoFormatResearchApprovalSchema = zod_1.z.strictObject({
    quoteId: engine_js_1.VideoEngineIdSchema,
    approvedUsd: zod_1.z.number().positive().finite(),
    approvedBy: zod_1.z.string().min(1).max(256),
    approvedAt: TimestampSchema,
});
exports.VideoFormatResearchFailureReasonSchema = zod_1.z.enum([
    'tetto_esaurito', 'ricerca_fallita', 'tempo_scaduto', 'via_non_disponibile', 'rapporto_non_valido',
]);
exports.VideoFormatResearchFailureSchema = zod_1.z.strictObject({
    reason: exports.VideoFormatResearchFailureReasonSchema,
    detail: zod_1.z.string().min(1).max(300),
    failedAt: TimestampSchema,
});
exports.VideoFormatResearchReportStateSchema = zod_1.z.strictObject({
    researcher: exports.VideoFormatResearcherSchema,
    route: exports.VideoFormatResearchOriginSchema,
    mandateRevision: engine_js_1.VideoEngineRevisionSchema,
    mandateDigest: format_brief_js_1.VideoFormatDigestSchema,
    state: research_js_1.ResearchStateSchema,
    researchId: research_js_1.ResearchIdSchema.nullable(),
    summary: zod_1.z.string().min(1).max(600).nullable(),
    worksProposed: zod_1.z.number().int().min(0).max(exports.VIDEO_FORMAT_MAX_PROPOSED_WORKS),
    sourcesRead: zod_1.z.number().int().min(0),
    spentUsd: zod_1.z.number().min(0).finite().nullable(),
    hasReport: zod_1.z.boolean(),
    startedAt: TimestampSchema,
    finishedAt: TimestampSchema.nullable(),
    /** The engine sets state to failed or budget_exhausted together with failure. */
    failure: exports.VideoFormatResearchFailureSchema.nullable().optional(),
});
exports.VideoFormatAutomaticResearchSchema = zod_1.z.strictObject({
    formatId: format_brief_js_1.VideoFormatIdSchema,
    mandateRevision: engine_js_1.VideoEngineRevisionSchema,
    mandateDigest: format_brief_js_1.VideoFormatDigestSchema,
    approval: exports.VideoFormatResearchApprovalSchema,
    reports: zod_1.z.strictObject({
        astra: exports.VideoFormatResearchReportStateSchema.extend({
            researcher: zod_1.z.literal('astra'),
            route: zod_1.z.literal('cap-ricerca'),
        }),
        fable: exports.VideoFormatResearchReportStateSchema.extend({
            researcher: zod_1.z.literal('fable'),
            route: zod_1.z.literal('regia'),
        }),
    }),
    startedAt: TimestampSchema,
    finishedAt: TimestampSchema.nullable(),
});
/** Both reports are uploaded by a person: no quote, approval or research id. */
exports.VideoFormatManualResearchSchema = zod_1.z.strictObject({
    formatId: format_brief_js_1.VideoFormatIdSchema,
    mandateRevision: engine_js_1.VideoEngineRevisionSchema,
    mandateDigest: format_brief_js_1.VideoFormatDigestSchema,
    approval: zod_1.z.null(),
    startedBy: zod_1.z.string().min(1).max(256),
    reports: zod_1.z.strictObject({
        astra: exports.VideoFormatResearchReportStateSchema.extend({
            researcher: zod_1.z.literal('astra'),
            route: zod_1.z.literal('manuale'),
            researchId: zod_1.z.null(),
        }),
        fable: exports.VideoFormatResearchReportStateSchema.extend({
            researcher: zod_1.z.literal('fable'),
            route: zod_1.z.literal('manuale'),
            researchId: zod_1.z.null(),
        }),
    }),
    startedAt: TimestampSchema,
    finishedAt: TimestampSchema.nullable(),
});
/** The engine checks quote approval and mandate revisions/digests, rejecting
 * reports whose received mandate digest differs from the start as impronta_diversa.
 * The automatic and manual forms cannot be mixed.
 */
exports.VideoFormatResearchSchema = zod_1.z.union([exports.VideoFormatAutomaticResearchSchema, exports.VideoFormatManualResearchSchema]);
/** The engine checks revision and digest as for a quoted start. */
exports.VideoFormatManualResearchStartRequestSchema = zod_1.z.strictObject({
    mandateRevision: engine_js_1.VideoEngineRevisionSchema,
    mandateDigest: format_brief_js_1.VideoFormatDigestSchema,
    startedBy: zod_1.z.string().min(1).max(256),
});
/** The researcher is supplied by the report route. */
exports.VideoFormatResearchReportDocumentSchema = zod_1.z.strictObject({
    mandateDigest: format_brief_js_1.VideoFormatDigestSchema,
    markdown: zod_1.z.string().min(1).max(exports.VIDEO_FORMAT_REPORT_MAX_CHARS),
    works: zod_1.z.array(exports.VideoFormatReportWorkSchema).max(exports.VIDEO_FORMAT_MAX_PROPOSED_WORKS),
    sourcesRead: zod_1.z.number().int().min(0),
    spentUsd: zod_1.z.number().min(0).finite().nullable(),
});
exports.VideoFormatResearchReportFileSchema = exports.VideoFormatResearchReportDocumentSchema.extend({
    researcher: exports.VideoFormatResearcherSchema,
    digest: format_brief_js_1.VideoFormatDigestSchema,
    recordedAt: TimestampSchema,
});
exports.VideoFormatResearchRefusalSchema = zod_1.z.enum([
    'format_sconosciuto', 'mandato_mancante', 'revisione_cambiata', 'impronta_diversa',
    'preventivo_scaduto', 'preventivo_diverso', 'spesa_non_approvata', 'tetto_superato',
    'tariffa_scaduta', 'ricerca_gia_avviata', 'ricercatore_non_pronto',
    'rapporto_mancante', 'rapporto_doppio', 'motore_non_disponibile',
    'ricerca_non_avviata', 'esito_gia_registrato', 'ricerca_a_mano',
]);
/** Generic engine codes of every format route, answered 400: not refusals of the format */
exports.VideoFormatEngineRequestErrorSchema = zod_1.z.enum(['identita_non_valida', 'richiesta_non_valida']);
/** Keeps the works to study within what one selection can realistically cover. */
exports.VIDEO_FORMAT_MAX_SELECTED_WORKS = 12;
/** User additions complement the researched shortlist without replacing it. */
exports.VIDEO_FORMAT_MAX_USER_WORKS = 5;
/** Bounds the comparison, and its decisions, to a reviewable stored document. */
exports.VIDEO_FORMAT_MAX_COMPARISON_POINTS = 60;
/** The engine rejects duplicate proposedBy values and allows none only for user additions. */
exports.VideoFormatProposedWorkSchema = exports.VideoFormatReportWorkSchema.extend({
    proposedBy: zod_1.z.array(exports.VideoFormatResearcherSchema).max(2),
    addedByUser: zod_1.z.boolean(),
});
/** Option order is the order of the four comparison sections. */
exports.VideoFormatComparisonSectionSchema = zod_1.z.enum(['concordano', 'solo-uno', 'divergono', 'da-verificare']);
exports.VideoFormatComparisonPositionSchema = zod_1.z.strictObject({
    says: zod_1.z.string().min(1).max(200),
    why: zod_1.z.string().min(1).max(300),
});
exports.VideoFormatComparisonPointSchema = zod_1.z.strictObject({
    id: exports.VideoFormatWorkIdSchema,
    section: exports.VideoFormatComparisonSectionSchema,
    topic: zod_1.z.string().min(1).max(120),
    question: zod_1.z.string().min(1).max(300),
    positions: zod_1.z.strictObject({
        astra: exports.VideoFormatComparisonPositionSchema.nullable(),
        fable: exports.VideoFormatComparisonPositionSchema.nullable(),
    }),
    workIds: zod_1.z.array(exports.VideoFormatWorkIdSchema).max(exports.VIDEO_FORMAT_MAX_PROPOSED_WORKS),
});
/** Both report digests are required: one researcher alone cannot form a comparison. */
exports.VideoFormatComparisonDocumentSchema = zod_1.z.strictObject({
    mandateDigest: format_brief_js_1.VideoFormatDigestSchema,
    reportDigests: zod_1.z.strictObject({
        astra: format_brief_js_1.VideoFormatDigestSchema,
        fable: format_brief_js_1.VideoFormatDigestSchema,
    }),
    works: zod_1.z.array(exports.VideoFormatProposedWorkSchema).max(exports.VIDEO_FORMAT_MAX_PROPOSED_WORKS),
    points: zod_1.z.array(exports.VideoFormatComparisonPointSchema).max(exports.VIDEO_FORMAT_MAX_COMPARISON_POINTS),
});
exports.VideoFormatComparisonSchema = exports.VideoFormatComparisonDocumentSchema.extend({
    formatId: format_brief_js_1.VideoFormatIdSchema,
    revision: engine_js_1.VideoEngineRevisionSchema,
    digest: format_brief_js_1.VideoFormatDigestSchema,
    composedAt: TimestampSchema,
});
exports.VideoFormatDecisionSchema = zod_1.z.enum(['da-decidere', 'deciso-da-te', 'lo-dicono-le-misure']);
exports.VideoFormatPointDecisionSchema = zod_1.z.strictObject({
    pointId: exports.VideoFormatWorkIdSchema,
    decision: exports.VideoFormatDecisionSchema,
    note: zod_1.z.string().min(1).max(600).nullable(),
});
/** The engine rejects a missing comparison as confronto_mancante and a stale
 * revision or digest as confronto_cambiato.
 */
exports.VideoFormatSelectionRequestSchema = zod_1.z.strictObject({
    comparisonRevision: engine_js_1.VideoEngineRevisionSchema,
    comparisonDigest: format_brief_js_1.VideoFormatDigestSchema,
    workIds: zod_1.z.array(exports.VideoFormatWorkIdSchema).min(1).max(exports.VIDEO_FORMAT_MAX_SELECTED_WORKS),
    userWorks: zod_1.z.array(exports.VideoFormatReportWorkSchema).max(exports.VIDEO_FORMAT_MAX_USER_WORKS),
    decisions: zod_1.z.array(exports.VideoFormatPointDecisionSchema).max(exports.VIDEO_FORMAT_MAX_COMPARISON_POINTS),
    confirmedBy: zod_1.z.string().min(1).max(256),
});
exports.VideoFormatSelectionSchema = zod_1.z.strictObject({
    formatId: format_brief_js_1.VideoFormatIdSchema,
    revision: engine_js_1.VideoEngineRevisionSchema,
    mandateDigest: format_brief_js_1.VideoFormatDigestSchema,
    ...exports.VideoFormatSelectionRequestSchema.shape,
    confirmedAt: TimestampSchema,
});
/** Selection refusals are separate from the research refusals. */
exports.VideoFormatSelectionRefusalSchema = zod_1.z.enum([
    'format_sconosciuto', 'rapporto_mancante', 'confronto_mancante', 'confronto_cambiato',
    'opera_sconosciuta', 'troppe_opere', 'motore_non_disponibile',
    'scelta_mancante',
]);
/** The engine rejects a route that differs from VIDEO_FORMAT_RESEARCHER_ROUTES[researcher]. */
exports.VideoFormatResearchLaunchDocumentSchema = zod_1.z.strictObject({
    mandateDigest: format_brief_js_1.VideoFormatDigestSchema,
    route: exports.VideoFormatResearchRouteSchema,
    researchId: research_js_1.ResearchIdSchema,
});
exports.VideoFormatResearchFailureDocumentSchema = zod_1.z.strictObject({
    mandateDigest: format_brief_js_1.VideoFormatDigestSchema,
    reason: exports.VideoFormatResearchFailureReasonSchema,
    detail: zod_1.z.string().min(1).max(300),
    spentUsd: zod_1.z.number().min(0).finite().nullable(),
});
//# sourceMappingURL=format-ricerche.js.map