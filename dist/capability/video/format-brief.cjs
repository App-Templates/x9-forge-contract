"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideoFormatRefusalSchema = exports.VideoFormatListSchema = exports.VideoFormatSchema = exports.VideoFormatCountsSchema = exports.VideoFormatMandateSchema = exports.VideoFormatMandateTemplateSchema = exports.VideoFormatMandateSectionSchema = exports.VideoFormatBriefSchema = exports.VideoFormatBriefDocumentSchema = exports.VideoFormatCreateRequestSchema = exports.VideoAnalysisProfileRefSchema = exports.VideoFormatStepStateSchema = exports.VideoFormatStepSchema = exports.VideoFormatDigestSchema = exports.VideoFormatScopeQuerySchema = exports.VideoFormatIdSchema = exports.VIDEO_FORMAT_MANDATE_SECTION_MAX_CHARS = exports.VIDEO_FORMAT_MANDATE_MAX_SECTIONS = exports.VIDEO_FORMAT_BRIEF_MAX_CHARS = exports.VIDEO_FORMAT_MAX_FORMATS = void 0;
const zod_1 = require("zod");
const capability_call_identity_js_1 = require("../capability-call-identity.cjs");
const engine_js_1 = require("./engine.cjs");
const lungo_js_1 = require("./lungo.cjs");
const lungo_bozza_js_1 = require("./lungo-bozza.cjs");
/** Bounds the list of formats owned by one agent. */
exports.VIDEO_FORMAT_MAX_FORMATS = 50;
/** Matches the long-project brief limit. */
exports.VIDEO_FORMAT_BRIEF_MAX_CHARS = 6000;
/** Bounds the number of sections composed from a mandate template. */
exports.VIDEO_FORMAT_MANDATE_MAX_SECTIONS = 20;
/** Bounds each section while allowing detailed research instructions. */
exports.VIDEO_FORMAT_MANDATE_SECTION_MAX_CHARS = 4000;
exports.VideoFormatIdSchema = engine_js_1.VideoEngineIdSchema;
exports.VideoFormatScopeQuerySchema = capability_call_identity_js_1.CapabilityAgentScopeSchema;
exports.VideoFormatDigestSchema = lungo_bozza_js_1.VideoLongDraftSchema.shape.digest;
/** Declaration order is the progress board's five-step order. */
exports.VideoFormatStepSchema = zod_1.z.enum(['brief', 'ricerche', 'opere', 'misure', 'bibbia']);
exports.VideoFormatStepStateSchema = zod_1.z.strictObject({
    step: exports.VideoFormatStepSchema,
    status: lungo_js_1.VideoLongStepStatusSchema,
});
/**
 * Which analysis model a format or a measured video follows: it turns on a part of the one set of analyses
 * (analisi.ts). The models are data of the engine: a published version never changes.
 */
exports.VideoAnalysisProfileRefSchema = zod_1.z.strictObject({
    id: zod_1.z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/),
    version: zod_1.z.number().int().min(1),
});
/** A format is created before its first brief is written. */
exports.VideoFormatCreateRequestSchema = zod_1.z.strictObject({
    requestedBy: zod_1.z.string().min(1).max(256),
    name: zod_1.z.string().min(1).max(120),
    profile: exports.VideoAnalysisProfileRefSchema.optional(),
});
/** Null names the first brief; the engine rejects stale revisions as revisione_cambiata. */
exports.VideoFormatBriefDocumentSchema = zod_1.z.strictObject({
    text: zod_1.z.string().min(1).max(exports.VIDEO_FORMAT_BRIEF_MAX_CHARS),
    baseRevision: engine_js_1.VideoEngineRevisionSchema.nullable(),
});
exports.VideoFormatBriefSchema = zod_1.z.strictObject({
    revision: engine_js_1.VideoEngineRevisionSchema,
    text: zod_1.z.string().min(1).max(exports.VIDEO_FORMAT_BRIEF_MAX_CHARS),
    writtenBy: zod_1.z.string().min(1).max(256),
    writtenAt: zod_1.z.string().min(1).max(40),
});
exports.VideoFormatMandateSectionSchema = zod_1.z.strictObject({
    title: zod_1.z.string().min(1).max(120),
    body: zod_1.z.string().min(1).max(exports.VIDEO_FORMAT_MANDATE_SECTION_MAX_CHARS),
});
exports.VideoFormatMandateTemplateSchema = zod_1.z.strictObject({
    id: zod_1.z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/),
    version: zod_1.z.number().int().min(1),
});
exports.VideoFormatMandateSchema = zod_1.z.strictObject({
    revision: engine_js_1.VideoEngineRevisionSchema,
    briefRevision: engine_js_1.VideoEngineRevisionSchema,
    template: exports.VideoFormatMandateTemplateSchema,
    sections: zod_1.z.array(exports.VideoFormatMandateSectionSchema).min(1).max(exports.VIDEO_FORMAT_MANDATE_MAX_SECTIONS),
    digest: exports.VideoFormatDigestSchema,
    composedAt: zod_1.z.string().min(1).max(40),
});
exports.VideoFormatCountsSchema = zod_1.z.strictObject({
    worksStudied: zod_1.z.number().int().min(0),
    minutesMeasured: zod_1.z.number().min(0).finite(),
    rulesWithMeasuredSource: zod_1.z.number().int().min(0),
    rulesTotal: zod_1.z.number().int().min(0),
});
/**
 * The engine checks step order and uniqueness, requires a brief for a non-null
 * mandate, and checks mandate.briefRevision === brief.revision.
 */
exports.VideoFormatSchema = zod_1.z.strictObject({
    id: exports.VideoFormatIdSchema,
    identity: capability_call_identity_js_1.CapabilityAgentScopeSchema,
    name: zod_1.z.string().min(1).max(120),
    brief: exports.VideoFormatBriefSchema.nullable(),
    mandate: exports.VideoFormatMandateSchema.nullable(),
    /** Absent: every analysis, as for the formats made before the models. */
    profile: exports.VideoAnalysisProfileRefSchema.optional(),
    steps: zod_1.z.array(exports.VideoFormatStepStateSchema).min(5).max(5),
    counts: exports.VideoFormatCountsSchema,
    spentUsd: zod_1.z.number().min(0).finite(),
    createdAt: zod_1.z.string().min(1).max(40),
    updatedAt: zod_1.z.string().min(1).max(40),
});
exports.VideoFormatListSchema = zod_1.z.strictObject({
    formats: zod_1.z.array(exports.VideoFormatSchema).max(exports.VIDEO_FORMAT_MAX_FORMATS),
});
exports.VideoFormatRefusalSchema = zod_1.z.enum([
    'format_sconosciuto',
    'brief_mancante',
    'revisione_cambiata',
    'mandato_tipo_mancante',
    'troppi_format',
    'motore_non_disponibile',
]);
//# sourceMappingURL=format-brief.js.map