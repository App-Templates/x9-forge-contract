"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideoAnalysisRefusalSchema = exports.VideoAnalysisProfileChoiceSchema = exports.VideoAnalysisProfileRequestSchema = exports.VideoAnalysisCatalogSchema = exports.VideoAnalysisProfileSchema = exports.VideoAnalysisSchema = exports.VideoAnalysisMeasureSchema = exports.VideoAnalysisSourceSchema = exports.VideoAnalysisAppliesToSchema = exports.VideoAnalysisIdSchema = exports.VIDEO_ANALYSIS_MAX_PROFILES = exports.VIDEO_ANALYSIS_MAX_ANALYSES = void 0;
const zod_1 = require("zod");
const format_brief_js_1 = require("./format-brief.cjs");
const format_letture_js_1 = require("./format-letture.cjs");
const format_opera_js_1 = require("./format-opera.cjs");
/** Bounds the one set of analyses and the models built on it. */
exports.VIDEO_ANALYSIS_MAX_ANALYSES = 40;
exports.VIDEO_ANALYSIS_MAX_PROFILES = 40;
/** Every analysis Controtempo knows, for any video. A model turns some on and never adds its own. */
exports.VideoAnalysisIdSchema = zod_1.z.enum([
    'ritmo-immagine', 'suono', 'silenzi', 'chi-parla', 'parole-al-minuto', 'pause-del-parlato',
    'risposta-della-sala', 'battute-e-risate', 'attesa-fra-le-voci', 'coppie', 'musica',
    'apertura-a-freddo', 'spazio-protagonista', 'racconto', 'volto-in-scena', 'voce', 'racconto-comico',
]);
exports.VideoAnalysisAppliesToSchema = zod_1.z.enum(['tutti', 'parlato', 'dialogo', 'sala', 'persona', 'comico']);
exports.VideoAnalysisSourceSchema = zod_1.z.enum(['immagine', 'audio', 'parlato', 'letture', 'volto']);
/** The fields of a measured work, so that a page can tell which numbers an analysis owns. */
exports.VideoAnalysisMeasureSchema = format_opera_js_1.VideoFormatWorkMeasuresSchema.keyof();
/** `ready` is false while the analysis belongs to the set but is not built: a page never shows it as present. */
exports.VideoAnalysisSchema = zod_1.z.strictObject({
    id: exports.VideoAnalysisIdSchema,
    name: zod_1.z.string().min(1).max(80),
    summary: zod_1.z.string().min(1).max(200),
    appliesTo: exports.VideoAnalysisAppliesToSchema,
    source: exports.VideoAnalysisSourceSchema,
    paid: zod_1.z.boolean(),
    ready: zod_1.z.boolean(),
    tracks: zod_1.z.array(format_opera_js_1.VideoFormatTrackKindSchema).max(format_opera_js_1.VideoFormatTrackKindSchema.options.length),
    measures: zod_1.z.array(exports.VideoAnalysisMeasureSchema).max(exports.VideoAnalysisMeasureSchema.options.length),
    compared: zod_1.z.array(format_letture_js_1.VideoFormatComparedMeasureSchema).max(format_letture_js_1.VideoFormatComparedMeasureSchema.options.length),
});
exports.VideoAnalysisProfileSchema = format_brief_js_1.VideoAnalysisProfileRefSchema.extend({
    name: zod_1.z.string().min(1).max(80),
    summary: zod_1.z.string().min(1).max(200),
    analyses: zod_1.z.array(exports.VideoAnalysisIdSchema).min(1).max(exports.VIDEO_ANALYSIS_MAX_ANALYSES),
});
/** The engine checks that ids are unique and that every analysis of a model is in the set. */
exports.VideoAnalysisCatalogSchema = zod_1.z.strictObject({
    analyses: zod_1.z.array(exports.VideoAnalysisSchema).min(1).max(exports.VIDEO_ANALYSIS_MAX_ANALYSES),
    profiles: zod_1.z.array(exports.VideoAnalysisProfileSchema).min(1).max(exports.VIDEO_ANALYSIS_MAX_PROFILES),
});
exports.VideoAnalysisProfileRequestSchema = zod_1.z.strictObject({ profile: format_brief_js_1.VideoAnalysisProfileRefSchema });
/** formatId is the id of a format or of a measured video: they share the archive. */
exports.VideoAnalysisProfileChoiceSchema = zod_1.z.strictObject({
    formatId: format_brief_js_1.VideoFormatIdSchema,
    profile: format_brief_js_1.VideoAnalysisProfileRefSchema,
});
exports.VideoAnalysisRefusalSchema = zod_1.z.enum(['profilo_sconosciuto']);
//# sourceMappingURL=analisi.js.map