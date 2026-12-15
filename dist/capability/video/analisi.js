import { z } from 'zod';
import { VideoAnalysisProfileRefSchema, VideoFormatIdSchema } from "./format-brief.js";
import { VideoFormatComparedMeasureSchema } from "./format-letture.js";
import { VideoFormatTrackKindSchema, VideoFormatWorkMeasuresSchema } from "./format-opera.js";
/** Bounds the one set of analyses and the models built on it. */
export const VIDEO_ANALYSIS_MAX_ANALYSES = 40;
export const VIDEO_ANALYSIS_MAX_PROFILES = 40;
/** Every analysis Controtempo knows, for any video. A model turns some on and never adds its own. */
export const VideoAnalysisIdSchema = z.enum([
    'ritmo-immagine', 'suono', 'silenzi', 'chi-parla', 'parole-al-minuto', 'pause-del-parlato',
    'risposta-della-sala', 'battute-e-risate', 'attesa-fra-le-voci', 'coppie', 'musica',
    'apertura-a-freddo', 'spazio-protagonista', 'racconto', 'volto-in-scena', 'voce', 'racconto-comico',
]);
export const VideoAnalysisAppliesToSchema = z.enum(['tutti', 'parlato', 'dialogo', 'sala', 'persona', 'comico']);
export const VideoAnalysisSourceSchema = z.enum(['immagine', 'audio', 'parlato', 'letture', 'volto']);
/** The fields of a measured work, so that a page can tell which numbers an analysis owns. */
export const VideoAnalysisMeasureSchema = VideoFormatWorkMeasuresSchema.keyof();
/** `ready` is false while the analysis belongs to the set but is not built: a page never shows it as present. */
export const VideoAnalysisSchema = z.strictObject({
    id: VideoAnalysisIdSchema,
    name: z.string().min(1).max(80),
    summary: z.string().min(1).max(200),
    appliesTo: VideoAnalysisAppliesToSchema,
    source: VideoAnalysisSourceSchema,
    paid: z.boolean(),
    ready: z.boolean(),
    tracks: z.array(VideoFormatTrackKindSchema).max(VideoFormatTrackKindSchema.options.length),
    measures: z.array(VideoAnalysisMeasureSchema).max(VideoAnalysisMeasureSchema.options.length),
    compared: z.array(VideoFormatComparedMeasureSchema).max(VideoFormatComparedMeasureSchema.options.length),
});
export const VideoAnalysisProfileSchema = VideoAnalysisProfileRefSchema.extend({
    name: z.string().min(1).max(80),
    summary: z.string().min(1).max(200),
    analyses: z.array(VideoAnalysisIdSchema).min(1).max(VIDEO_ANALYSIS_MAX_ANALYSES),
});
/** The engine checks that ids are unique and that every analysis of a model is in the set. */
export const VideoAnalysisCatalogSchema = z.strictObject({
    analyses: z.array(VideoAnalysisSchema).min(1).max(VIDEO_ANALYSIS_MAX_ANALYSES),
    profiles: z.array(VideoAnalysisProfileSchema).min(1).max(VIDEO_ANALYSIS_MAX_PROFILES),
});
export const VideoAnalysisProfileRequestSchema = z.strictObject({ profile: VideoAnalysisProfileRefSchema });
/** formatId is the id of a format or of a measured video: they share the archive. */
export const VideoAnalysisProfileChoiceSchema = z.strictObject({
    formatId: VideoFormatIdSchema,
    profile: VideoAnalysisProfileRefSchema,
});
export const VideoAnalysisRefusalSchema = z.enum(['profilo_sconosciuto']);
//# sourceMappingURL=analisi.js.map