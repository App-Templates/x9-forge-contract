"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideoFormatReadingRefusalSchema = exports.VideoFormatWorksComparisonSchema = exports.VideoFormatComparedRowSchema = exports.VideoFormatComparisonCellSchema = exports.VideoFormatBandSchema = exports.VideoFormatMeasureUnitSchema = exports.VideoFormatComparedMeasureSchema = exports.VideoFormatReadingsSchema = exports.VideoFormatReadingsCountsSchema = exports.VideoFormatReadingsDocumentSchema = exports.VideoFormatReadingSchema = exports.VideoFormatReaderSchema = exports.VideoFormatReadingOutcomeSchema = exports.VideoFormatCharacterRoleSchema = exports.VideoFormatHookSchema = exports.VideoFormatStoryBlockSchema = exports.VideoFormatReadingKindSchema = exports.VIDEO_FORMAT_MAX_COMPARED_MEASURES = exports.VIDEO_FORMAT_MAX_READINGS_PER_WORK = void 0;
const zod_1 = require("zod");
const engine_js_1 = require("./engine.cjs");
const format_brief_js_1 = require("./format-brief.cjs");
const format_ricerche_js_1 = require("./format-ricerche.cjs");
const format_opera_js_1 = require("./format-opera.cjs");
/** Bounds the cross-checked readings to a reviewable document per work. */
exports.VIDEO_FORMAT_MAX_READINGS_PER_WORK = 200;
/** Keeps the comparison table small enough to read across all selected works. */
exports.VIDEO_FORMAT_MAX_COMPARED_MEASURES = 30;
const TimestampSchema = zod_1.z.string().min(1).max(40);
const AmountSchema = zod_1.z.number().min(0).finite();
const CountSchema = zod_1.z.number().int().min(0);
exports.VideoFormatReadingKindSchema = zod_1.z.enum(['blocco', 'gancio', 'ruolo']);
/** Option order follows the typical episode. */
exports.VideoFormatStoryBlockSchema = zod_1.z.enum([
    'apertura-a-freddo', 'problema', 'peggiora', 'si-risolve', 'coda',
]);
exports.VideoFormatHookSchema = zod_1.z.enum(['apertura', 'meta', 'chiusura', 'nessuno']);
exports.VideoFormatCharacterRoleSchema = zod_1.z.enum(['protagonista', 'spalla', 'guastafeste', 'altro']);
exports.VideoFormatReadingOutcomeSchema = zod_1.z.enum(['confermata', 'smentita', 'da-rileggere']);
exports.VideoFormatReaderSchema = zod_1.z.strictObject({
    model: zod_1.z.string().min(1).max(120),
    route: format_ricerche_js_1.VideoFormatResearchRouteSchema,
    at: TimestampSchema,
});
/** The engine checks distinct models (stesso_modello) and fields by kind:
 * block only for blocco; hook for blocco/gancio; speakerId and role only for ruolo.
 */
exports.VideoFormatReadingSchema = zod_1.z.strictObject({
    id: format_ricerche_js_1.VideoFormatWorkIdSchema,
    kind: exports.VideoFormatReadingKindSchema,
    label: zod_1.z.string().min(1).max(80),
    text: zod_1.z.string().min(1).max(300),
    span: format_opera_js_1.VideoFormatSpanSchema,
    block: exports.VideoFormatStoryBlockSchema.nullable(),
    hook: exports.VideoFormatHookSchema.nullable(),
    speakerId: format_opera_js_1.VideoFormatSpeakerIdSchema.nullable(),
    role: exports.VideoFormatCharacterRoleSchema.nullable(),
    givenBy: exports.VideoFormatReaderSchema,
    checkedBy: exports.VideoFormatReaderSchema,
    outcome: exports.VideoFormatReadingOutcomeSchema,
    outcomeNote: zod_1.z.string().min(1).max(300).nullable(),
    evidence: zod_1.z.strictObject({
        track: format_opera_js_1.VideoFormatTrackKindSchema,
        span: format_opera_js_1.VideoFormatSpanSchema,
    }).nullable(),
});
/** The work identity comes from the route, as for the research comparison. */
exports.VideoFormatReadingsDocumentSchema = zod_1.z.strictObject({
    workRevision: engine_js_1.VideoEngineRevisionSchema,
    readings: zod_1.z.array(exports.VideoFormatReadingSchema).max(exports.VIDEO_FORMAT_MAX_READINGS_PER_WORK),
});
exports.VideoFormatReadingsCountsSchema = zod_1.z.strictObject({
    given: CountSchema,
    confirmed: CountSchema,
    refuted: CountSchema,
    toReread: CountSchema,
});
exports.VideoFormatReadingsSchema = exports.VideoFormatReadingsDocumentSchema.extend({
    formatId: format_brief_js_1.VideoFormatIdSchema,
    workId: format_ricerche_js_1.VideoFormatWorkIdSchema,
    revision: engine_js_1.VideoEngineRevisionSchema,
    digest: format_brief_js_1.VideoFormatDigestSchema,
    composedAt: TimestampSchema,
    counts: exports.VideoFormatReadingsCountsSchema,
});
/** Option order is the order of the comparison table rows. */
exports.VideoFormatComparedMeasureSchema = zod_1.z.enum([
    'durata-media-piani', 'parole-al-minuto', 'pausa-prima-battuta', 'battuta-ogni',
    'apertura-a-freddo', 'spazio-protagonista', 'musica-sul-totale',
]);
exports.VideoFormatMeasureUnitSchema = zod_1.z.enum(['secondi', 'parole-al-minuto', 'percento']);
exports.VideoFormatBandSchema = zod_1.z.strictObject({
    min: AmountSchema.nullable(),
    max: AmountSchema.nullable(),
});
exports.VideoFormatComparisonCellSchema = zod_1.z.strictObject({
    workId: format_ricerche_js_1.VideoFormatWorkIdSchema,
    value: AmountSchema.nullable(),
    missing: zod_1.z.enum(['niente-audio', 'non-c-e', 'da-misurare']).nullable(),
    inBand: zod_1.z.boolean().nullable(),
});
exports.VideoFormatComparedRowSchema = zod_1.z.strictObject({
    measure: exports.VideoFormatComparedMeasureSchema,
    unit: exports.VideoFormatMeasureUnitSchema,
    band: exports.VideoFormatBandSchema.nullable(),
    cells: zod_1.z.array(exports.VideoFormatComparisonCellSchema).max(format_opera_js_1.VIDEO_FORMAT_MAX_MEASURED_WORKS),
});
exports.VideoFormatWorksComparisonSchema = zod_1.z.strictObject({
    formatId: format_brief_js_1.VideoFormatIdSchema,
    ourWorkId: format_ricerche_js_1.VideoFormatWorkIdSchema.nullable(),
    workIds: zod_1.z.array(format_ricerche_js_1.VideoFormatWorkIdSchema).max(format_opera_js_1.VIDEO_FORMAT_MAX_MEASURED_WORKS),
    rows: zod_1.z.array(exports.VideoFormatComparedRowSchema).max(exports.VIDEO_FORMAT_MAX_COMPARED_MEASURES),
    composedAt: TimestampSchema,
});
exports.VideoFormatReadingRefusalSchema = zod_1.z.enum([
    'format_sconosciuto', 'opera_sconosciuta', 'misura_mancante', 'revisione_cambiata',
    'stesso_modello', 'letture_mancanti', 'motore_non_disponibile',
]);
//# sourceMappingURL=format-letture.js.map