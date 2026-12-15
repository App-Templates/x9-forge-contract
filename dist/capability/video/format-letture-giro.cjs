"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideoFormatReadingRunRefusalSchema = exports.VideoFormatReadingDeliveryDocumentSchema = exports.VideoFormatReadingFailureDocumentSchema = exports.VideoFormatReadingLaunchDocumentSchema = exports.VideoFormatReadingRunSchema = exports.VideoFormatReadingRunStatusSchema = exports.VideoFormatReadingBoxSchema = exports.VideoFormatReadingBoxStateSchema = exports.VideoFormatReadingStartRequestSchema = exports.VideoFormatReadingQuoteSchema = exports.VideoFormatReadingQuoteRequestSchema = exports.VideoFormatReadingMandatesSchema = exports.VideoFormatReadingPartSchema = exports.VideoFormatReadingPartIndexSchema = exports.VideoFormatGivenReadingsDocumentSchema = exports.VideoFormatGivenReadingSchema = exports.VIDEO_FORMAT_READER_MODELS = exports.VIDEO_FORMAT_READING_MAX_PARTS = exports.VIDEO_FORMAT_READING_MANDATE_MAX_CHARS = void 0;
const zod_1 = require("zod");
const engine_js_1 = require("./engine.cjs");
const format_brief_js_1 = require("./format-brief.cjs");
const format_ricerche_js_1 = require("./format-ricerche.cjs");
const format_opera_js_1 = require("./format-opera.cjs");
const format_letture_js_1 = require("./format-letture.cjs");
const regia_ricerca_js_1 = require("./regia-ricerca.cjs");
/** The smaller of the two routes; cap-ricerca allows the same. */
exports.VIDEO_FORMAT_READING_MANDATE_MAX_CHARS = regia_ricerca_js_1.VIDEO_REGIA_RICERCA_MANDATE_MAX_CHARS;
/** Bounds the number of mandates needed to cover a measured work. */
exports.VIDEO_FORMAT_READING_MAX_PARTS = 8;
/** The regia does not report its model: the name says the route; the two names must differ for the cross-check. */
exports.VIDEO_FORMAT_READER_MODELS = {
    astra: format_ricerche_js_1.VIDEO_FORMAT_ASTRA_MODEL,
    fable: 'claude-regia',
};
const TimestampSchema = zod_1.z.string().min(1).max(40);
/** A reading as one model gives it: who checks it and the outcome are added by the engine. */
exports.VideoFormatGivenReadingSchema = format_letture_js_1.VideoFormatReadingSchema.pick({
    kind: true,
    label: true,
    text: true,
    span: true,
    block: true,
    hook: true,
    speakerId: true,
    role: true,
    evidence: true,
}).strict();
/** The JSON block each reader writes in its answer. */
exports.VideoFormatGivenReadingsDocumentSchema = zod_1.z.strictObject({
    readings: zod_1.z.array(exports.VideoFormatGivenReadingSchema).max(format_letture_js_1.VIDEO_FORMAT_MAX_READINGS_PER_WORK),
});
exports.VideoFormatReadingPartIndexSchema = zod_1.z.number().int().min(1).max(exports.VIDEO_FORMAT_READING_MAX_PARTS);
exports.VideoFormatReadingPartSchema = zod_1.z.strictObject({
    index: exports.VideoFormatReadingPartIndexSchema,
    fromS: format_opera_js_1.VideoFormatSecondSchema,
    toS: format_opera_js_1.VideoFormatSecondSchema,
    mandate: zod_1.z.string().min(1).max(exports.VIDEO_FORMAT_READING_MANDATE_MAX_CHARS),
    mandateDigest: format_brief_js_1.VideoFormatDigestSchema,
    shortened: zod_1.z.boolean(),
});
/** Same mandates for both readers; recomputed from the saved measures. */
exports.VideoFormatReadingMandatesSchema = zod_1.z.strictObject({
    formatId: format_brief_js_1.VideoFormatIdSchema,
    workId: format_ricerche_js_1.VideoFormatWorkIdSchema,
    workRevision: engine_js_1.VideoEngineRevisionSchema,
    parts: zod_1.z.array(exports.VideoFormatReadingPartSchema).min(1).max(exports.VIDEO_FORMAT_READING_MAX_PARTS),
    composedAt: TimestampSchema,
});
exports.VideoFormatReadingQuoteRequestSchema = zod_1.z.strictObject({
    workRevision: engine_js_1.VideoEngineRevisionSchema,
    astraTariff: format_ricerche_js_1.VideoFormatAstraTariffSchema.optional(),
});
exports.VideoFormatReadingQuoteSchema = zod_1.z.strictObject({
    id: engine_js_1.VideoEngineIdSchema,
    workId: format_ricerche_js_1.VideoFormatWorkIdSchema,
    workRevision: engine_js_1.VideoEngineRevisionSchema,
    parts: zod_1.z.number().int().min(1).max(exports.VIDEO_FORMAT_READING_MAX_PARTS),
    readers: zod_1.z.strictObject({
        astra: format_ricerche_js_1.VideoFormatResearcherQuoteSchema,
        fable: format_ricerche_js_1.VideoFormatResearcherQuoteSchema,
    }),
    estimatedUsd: zod_1.z.number().min(0).finite().nullable(),
    capUsd: zod_1.z.number().positive().finite(),
    tariffDate: zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    tariffFresh: zod_1.z.boolean(),
    expiresAt: TimestampSchema,
});
exports.VideoFormatReadingStartRequestSchema = zod_1.z.strictObject({
    quoteId: engine_js_1.VideoEngineIdSchema,
    workRevision: engine_js_1.VideoEngineRevisionSchema,
    approvedUsd: zod_1.z.number().positive().finite(),
    approvedBy: zod_1.z.string().min(1).max(256),
});
exports.VideoFormatReadingBoxStateSchema = zod_1.z.enum(['in-coda', 'lanciata', 'consegnata', 'fallita']);
exports.VideoFormatReadingBoxSchema = zod_1.z.strictObject({
    reader: format_ricerche_js_1.VideoFormatResearcherSchema,
    part: exports.VideoFormatReadingPartIndexSchema,
    state: exports.VideoFormatReadingBoxStateSchema,
    researchId: zod_1.z.string().min(1).max(100).nullable(),
    model: zod_1.z.string().min(1).max(120).nullable(),
    failure: format_ricerche_js_1.VideoFormatResearchFailureSchema.nullable(),
    readingsGiven: zod_1.z.number().int().min(0).nullable(),
    readingsDropped: zod_1.z.number().int().min(0).nullable(),
    spentUsd: zod_1.z.number().min(0).finite().nullable(),
    launchedAt: TimestampSchema.nullable(),
    finishedAt: TimestampSchema.nullable(),
});
/** una-sola: every part of one reader delivered, the other reader failed: readings stay unchecked and are not saved as cross-checked. */
exports.VideoFormatReadingRunStatusSchema = zod_1.z.enum(['in-corso', 'una-sola', 'complete', 'fallita']);
exports.VideoFormatReadingRunSchema = zod_1.z.strictObject({
    formatId: format_brief_js_1.VideoFormatIdSchema,
    workId: format_ricerche_js_1.VideoFormatWorkIdSchema,
    workRevision: engine_js_1.VideoEngineRevisionSchema,
    approval: format_ricerche_js_1.VideoFormatResearchApprovalSchema,
    boxes: zod_1.z.array(exports.VideoFormatReadingBoxSchema).min(2).max(2 * exports.VIDEO_FORMAT_READING_MAX_PARTS),
    status: exports.VideoFormatReadingRunStatusSchema,
    attempts: zod_1.z.number().int().min(1),
    startedAt: TimestampSchema,
    finishedAt: TimestampSchema.nullable(),
});
exports.VideoFormatReadingLaunchDocumentSchema = zod_1.z.strictObject({
    researchId: zod_1.z.string().min(1).max(100),
    model: zod_1.z.string().min(1).max(120),
});
exports.VideoFormatReadingFailureDocumentSchema = zod_1.z.strictObject({
    reason: format_ricerche_js_1.VideoFormatResearchFailureReasonSchema,
    detail: zod_1.z.string().min(1).max(300),
    /** What the reader spent before failing; null when the service does not say, absent when nothing was started. */
    spentUsd: zod_1.z.number().min(0).finite().nullable().optional(),
});
/** The engine finds and checks the readings block itself. */
exports.VideoFormatReadingDeliveryDocumentSchema = zod_1.z.strictObject({
    markdown: zod_1.z.string().min(1).max(format_ricerche_js_1.VIDEO_FORMAT_REPORT_MAX_CHARS),
    model: zod_1.z.string().min(1).max(120),
    spentUsd: zod_1.z.number().min(0).finite().nullable(),
});
exports.VideoFormatReadingRunRefusalSchema = zod_1.z.enum([
    'format_sconosciuto', 'opera_sconosciuta', 'misura_mancante', 'revisione_cambiata',
    'testo_mancante', 'testo_troppo_lungo', 'preventivo_scaduto', 'preventivo_diverso',
    'spesa_non_approvata', 'tetto_superato', 'tetto_mancante', 'tariffa_scaduta',
    'letture_gia_avviate', 'giro_non_avviato', 'esito_gia_registrato', 'consegna_doppia',
    'stesso_modello', 'motore_non_disponibile',
]);
//# sourceMappingURL=format-letture-giro.js.map