import { z } from 'zod';
import { ResearchIdSchema, ResearchStateSchema } from "../ricerca/research.js";
import { VideoEngineIdSchema, VideoEngineRevisionSchema } from "./engine.js";
import { VideoFormatDigestSchema, VideoFormatIdSchema } from "./format-brief.js";
/** Bounds each researcher's shortlist before comparison and selection. */
export const VIDEO_FORMAT_MAX_PROPOSED_WORKS = 40;
/** Allows detailed evidence while bounding stored research reports. */
export const VIDEO_FORMAT_REPORT_MAX_CHARS = 200000;
export const VideoFormatResearcherSchema = z.enum(['astra', 'fable']);
export const VideoFormatResearchRouteSchema = z.enum(['cap-ricerca', 'regia']);
/** Astra uses the cap-ricerca tariff catalogue; Fable starts through regia. */
export const VIDEO_FORMAT_RESEARCHER_ROUTES = {
    astra: 'cap-ricerca',
    fable: 'regia',
};
/** «manuale» is a report launched outside the product and uploaded by a person. */
export const VideoFormatResearchOriginSchema = z.enum([...VideoFormatResearchRouteSchema.options, 'manuale']);
const TimestampSchema = z.string().min(1).max(40);
export const VideoFormatWorkIdSchema = z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/);
export const VideoFormatWorkAccessSchema = z.enum(['pubblica', 'protetta']);
export const VideoFormatReportWorkSchema = z.strictObject({
    id: VideoFormatWorkIdSchema,
    title: z.string().min(1).max(200),
    whereToWatch: z.string().min(1).max(200),
    why: z.string().min(1).max(600),
    access: VideoFormatWorkAccessSchema,
    url: z.url().max(2000).nullable(),
});
/** An unknown tariff is null, never a zero-cost placeholder. */
export const VideoFormatResearcherQuoteSchema = z.strictObject({
    estimatedUsd: z.number().min(0).finite().nullable(),
    capUsd: z.number().positive().finite(),
});
/** The price remains unconfirmed until Stefano approves it. */
export const VIDEO_FORMAT_ASTRA_MODEL = 'gpt-6-astra';
export const VideoFormatAstraTariffSchema = z.strictObject({
    tariffDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    confirmed: z.boolean(),
    minimumUsd: z.number().positive().finite(),
});
export const VideoFormatResearchQuoteRequestSchema = z.strictObject({
    mandateRevision: VideoEngineRevisionSchema,
    mandateDigest: VideoFormatDigestSchema,
    astraTariff: VideoFormatAstraTariffSchema.optional(),
});
export const VideoFormatResearchQuoteSchema = z.strictObject({
    id: VideoEngineIdSchema,
    mandateRevision: VideoEngineRevisionSchema,
    mandateDigest: VideoFormatDigestSchema,
    researchers: z.strictObject({
        astra: VideoFormatResearcherQuoteSchema,
        fable: VideoFormatResearcherQuoteSchema,
    }),
    estimatedUsd: z.number().min(0).finite().nullable(),
    capUsd: z.number().positive().finite(),
    tariffDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    tariffFresh: z.boolean(),
    expiresAt: TimestampSchema,
});
export const VideoFormatResearchStartRequestSchema = z.strictObject({
    quoteId: VideoEngineIdSchema,
    mandateRevision: VideoEngineRevisionSchema,
    mandateDigest: VideoFormatDigestSchema,
    approvedUsd: z.number().positive().finite(),
    approvedBy: z.string().min(1).max(256),
});
export const VideoFormatResearchApprovalSchema = z.strictObject({
    quoteId: VideoEngineIdSchema,
    approvedUsd: z.number().positive().finite(),
    approvedBy: z.string().min(1).max(256),
    approvedAt: TimestampSchema,
});
export const VideoFormatResearchFailureReasonSchema = z.enum([
    'tetto_esaurito', 'ricerca_fallita', 'tempo_scaduto', 'via_non_disponibile', 'rapporto_non_valido',
]);
export const VideoFormatResearchFailureSchema = z.strictObject({
    reason: VideoFormatResearchFailureReasonSchema,
    detail: z.string().min(1).max(300),
    failedAt: TimestampSchema,
});
export const VideoFormatResearchReportStateSchema = z.strictObject({
    researcher: VideoFormatResearcherSchema,
    route: VideoFormatResearchOriginSchema,
    mandateRevision: VideoEngineRevisionSchema,
    mandateDigest: VideoFormatDigestSchema,
    state: ResearchStateSchema,
    researchId: ResearchIdSchema.nullable(),
    summary: z.string().min(1).max(600).nullable(),
    worksProposed: z.number().int().min(0).max(VIDEO_FORMAT_MAX_PROPOSED_WORKS),
    sourcesRead: z.number().int().min(0),
    spentUsd: z.number().min(0).finite().nullable(),
    hasReport: z.boolean(),
    startedAt: TimestampSchema,
    finishedAt: TimestampSchema.nullable(),
    /** The engine sets state to failed or budget_exhausted together with failure. */
    failure: VideoFormatResearchFailureSchema.nullable().optional(),
});
export const VideoFormatAutomaticResearchSchema = z.strictObject({
    formatId: VideoFormatIdSchema,
    mandateRevision: VideoEngineRevisionSchema,
    mandateDigest: VideoFormatDigestSchema,
    approval: VideoFormatResearchApprovalSchema,
    reports: z.strictObject({
        astra: VideoFormatResearchReportStateSchema.extend({
            researcher: z.literal('astra'),
            route: z.literal('cap-ricerca'),
        }),
        fable: VideoFormatResearchReportStateSchema.extend({
            researcher: z.literal('fable'),
            route: z.literal('regia'),
        }),
    }),
    startedAt: TimestampSchema,
    finishedAt: TimestampSchema.nullable(),
});
/** Both reports are uploaded by a person: no quote, approval or research id. */
export const VideoFormatManualResearchSchema = z.strictObject({
    formatId: VideoFormatIdSchema,
    mandateRevision: VideoEngineRevisionSchema,
    mandateDigest: VideoFormatDigestSchema,
    approval: z.null(),
    startedBy: z.string().min(1).max(256),
    reports: z.strictObject({
        astra: VideoFormatResearchReportStateSchema.extend({
            researcher: z.literal('astra'),
            route: z.literal('manuale'),
            researchId: z.null(),
        }),
        fable: VideoFormatResearchReportStateSchema.extend({
            researcher: z.literal('fable'),
            route: z.literal('manuale'),
            researchId: z.null(),
        }),
    }),
    startedAt: TimestampSchema,
    finishedAt: TimestampSchema.nullable(),
});
/** The engine checks quote approval and mandate revisions/digests, rejecting
 * reports whose received mandate digest differs from the start as impronta_diversa.
 * The automatic and manual forms cannot be mixed.
 */
export const VideoFormatResearchSchema = z.union([VideoFormatAutomaticResearchSchema, VideoFormatManualResearchSchema]);
/** The engine checks revision and digest as for a quoted start. */
export const VideoFormatManualResearchStartRequestSchema = z.strictObject({
    mandateRevision: VideoEngineRevisionSchema,
    mandateDigest: VideoFormatDigestSchema,
    startedBy: z.string().min(1).max(256),
});
/** The researcher is supplied by the report route. */
export const VideoFormatResearchReportDocumentSchema = z.strictObject({
    mandateDigest: VideoFormatDigestSchema,
    markdown: z.string().min(1).max(VIDEO_FORMAT_REPORT_MAX_CHARS),
    works: z.array(VideoFormatReportWorkSchema).max(VIDEO_FORMAT_MAX_PROPOSED_WORKS),
    sourcesRead: z.number().int().min(0),
    spentUsd: z.number().min(0).finite().nullable(),
});
export const VideoFormatResearchReportFileSchema = VideoFormatResearchReportDocumentSchema.extend({
    researcher: VideoFormatResearcherSchema,
    digest: VideoFormatDigestSchema,
    recordedAt: TimestampSchema,
});
export const VideoFormatResearchRefusalSchema = z.enum([
    'format_sconosciuto', 'mandato_mancante', 'revisione_cambiata', 'impronta_diversa',
    'preventivo_scaduto', 'preventivo_diverso', 'spesa_non_approvata', 'tetto_superato',
    'tariffa_scaduta', 'ricerca_gia_avviata', 'ricercatore_non_pronto',
    'rapporto_mancante', 'rapporto_doppio', 'motore_non_disponibile',
    'ricerca_non_avviata', 'esito_gia_registrato', 'ricerca_a_mano',
]);
/** Generic engine codes of every format route, answered 400: not refusals of the format */
export const VideoFormatEngineRequestErrorSchema = z.enum(['identita_non_valida', 'richiesta_non_valida']);
/** Keeps the works to study within what one selection can realistically cover. */
export const VIDEO_FORMAT_MAX_SELECTED_WORKS = 12;
/** User additions complement the researched shortlist without replacing it. */
export const VIDEO_FORMAT_MAX_USER_WORKS = 5;
/** Bounds the comparison, and its decisions, to a reviewable stored document. */
export const VIDEO_FORMAT_MAX_COMPARISON_POINTS = 60;
/** The engine rejects duplicate proposedBy values and allows none only for user additions. */
export const VideoFormatProposedWorkSchema = VideoFormatReportWorkSchema.extend({
    proposedBy: z.array(VideoFormatResearcherSchema).max(2),
    addedByUser: z.boolean(),
});
/** Option order is the order of the four comparison sections. */
export const VideoFormatComparisonSectionSchema = z.enum(['concordano', 'solo-uno', 'divergono', 'da-verificare']);
export const VideoFormatComparisonPositionSchema = z.strictObject({
    says: z.string().min(1).max(200),
    why: z.string().min(1).max(300),
});
export const VideoFormatComparisonPointSchema = z.strictObject({
    id: VideoFormatWorkIdSchema,
    section: VideoFormatComparisonSectionSchema,
    topic: z.string().min(1).max(120),
    question: z.string().min(1).max(300),
    positions: z.strictObject({
        astra: VideoFormatComparisonPositionSchema.nullable(),
        fable: VideoFormatComparisonPositionSchema.nullable(),
    }),
    workIds: z.array(VideoFormatWorkIdSchema).max(VIDEO_FORMAT_MAX_PROPOSED_WORKS),
});
/** Both report digests are required: one researcher alone cannot form a comparison. */
export const VideoFormatComparisonDocumentSchema = z.strictObject({
    mandateDigest: VideoFormatDigestSchema,
    reportDigests: z.strictObject({
        astra: VideoFormatDigestSchema,
        fable: VideoFormatDigestSchema,
    }),
    works: z.array(VideoFormatProposedWorkSchema).max(VIDEO_FORMAT_MAX_PROPOSED_WORKS),
    points: z.array(VideoFormatComparisonPointSchema).max(VIDEO_FORMAT_MAX_COMPARISON_POINTS),
});
export const VideoFormatComparisonSchema = VideoFormatComparisonDocumentSchema.extend({
    formatId: VideoFormatIdSchema,
    revision: VideoEngineRevisionSchema,
    digest: VideoFormatDigestSchema,
    composedAt: TimestampSchema,
});
export const VideoFormatDecisionSchema = z.enum(['da-decidere', 'deciso-da-te', 'lo-dicono-le-misure']);
export const VideoFormatPointDecisionSchema = z.strictObject({
    pointId: VideoFormatWorkIdSchema,
    decision: VideoFormatDecisionSchema,
    note: z.string().min(1).max(600).nullable(),
});
/** The engine rejects a missing comparison as confronto_mancante and a stale
 * revision or digest as confronto_cambiato.
 */
export const VideoFormatSelectionRequestSchema = z.strictObject({
    comparisonRevision: VideoEngineRevisionSchema,
    comparisonDigest: VideoFormatDigestSchema,
    workIds: z.array(VideoFormatWorkIdSchema).min(1).max(VIDEO_FORMAT_MAX_SELECTED_WORKS),
    userWorks: z.array(VideoFormatReportWorkSchema).max(VIDEO_FORMAT_MAX_USER_WORKS),
    decisions: z.array(VideoFormatPointDecisionSchema).max(VIDEO_FORMAT_MAX_COMPARISON_POINTS),
    confirmedBy: z.string().min(1).max(256),
});
export const VideoFormatSelectionSchema = z.strictObject({
    formatId: VideoFormatIdSchema,
    revision: VideoEngineRevisionSchema,
    mandateDigest: VideoFormatDigestSchema,
    ...VideoFormatSelectionRequestSchema.shape,
    confirmedAt: TimestampSchema,
});
/** Selection refusals are separate from the research refusals. */
export const VideoFormatSelectionRefusalSchema = z.enum([
    'format_sconosciuto', 'rapporto_mancante', 'confronto_mancante', 'confronto_cambiato',
    'opera_sconosciuta', 'troppe_opere', 'motore_non_disponibile',
    'scelta_mancante',
]);
/** The engine rejects a route that differs from VIDEO_FORMAT_RESEARCHER_ROUTES[researcher]. */
export const VideoFormatResearchLaunchDocumentSchema = z.strictObject({
    mandateDigest: VideoFormatDigestSchema,
    route: VideoFormatResearchRouteSchema,
    researchId: ResearchIdSchema,
});
export const VideoFormatResearchFailureDocumentSchema = z.strictObject({
    mandateDigest: VideoFormatDigestSchema,
    reason: VideoFormatResearchFailureReasonSchema,
    detail: z.string().min(1).max(300),
    spentUsd: z.number().min(0).finite().nullable(),
});
//# sourceMappingURL=format-ricerche.js.map