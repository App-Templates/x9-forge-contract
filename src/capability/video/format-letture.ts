import { z } from 'zod';
import { VideoEngineRevisionSchema } from './engine.js';
import { VideoFormatDigestSchema, VideoFormatIdSchema } from './format-brief.js';
import { VideoFormatResearchRouteSchema, VideoFormatWorkIdSchema } from './format-ricerche.js';
import {
  VIDEO_FORMAT_MAX_MEASURED_WORKS, VideoFormatSpanSchema,
  VideoFormatSpeakerIdSchema, VideoFormatTrackKindSchema,
} from './format-opera.js';

/** Bounds the cross-checked readings to a reviewable document per work. */
export const VIDEO_FORMAT_MAX_READINGS_PER_WORK = 200;
/** Keeps the comparison table small enough to read across all selected works. */
export const VIDEO_FORMAT_MAX_COMPARED_MEASURES = 30;

const TimestampSchema = z.string().min(1).max(40);
const AmountSchema = z.number().min(0).finite();
const CountSchema = z.number().int().min(0);

export const VideoFormatReadingKindSchema = z.enum(['blocco', 'gancio', 'ruolo']);
export type VideoFormatReadingKind = z.infer<typeof VideoFormatReadingKindSchema>;
/** Option order follows the typical episode. */
export const VideoFormatStoryBlockSchema = z.enum([
  'apertura-a-freddo', 'problema', 'peggiora', 'si-risolve', 'coda',
]);
export type VideoFormatStoryBlock = z.infer<typeof VideoFormatStoryBlockSchema>;
export const VideoFormatHookSchema = z.enum(['apertura', 'meta', 'chiusura', 'nessuno']);
export type VideoFormatHook = z.infer<typeof VideoFormatHookSchema>;
export const VideoFormatCharacterRoleSchema = z.enum(['protagonista', 'spalla', 'guastafeste', 'altro']);
export type VideoFormatCharacterRole = z.infer<typeof VideoFormatCharacterRoleSchema>;
export const VideoFormatReadingOutcomeSchema = z.enum(['confermata', 'smentita', 'da-rileggere']);
export type VideoFormatReadingOutcome = z.infer<typeof VideoFormatReadingOutcomeSchema>;

export const VideoFormatReaderSchema = z.strictObject({
  model: z.string().min(1).max(120),
  route: VideoFormatResearchRouteSchema,
  at: TimestampSchema,
});
export type VideoFormatReader = z.infer<typeof VideoFormatReaderSchema>;

/** The engine checks distinct models (stesso_modello) and fields by kind:
 * block only for blocco; hook for blocco/gancio; speakerId and role only for ruolo.
 */
export const VideoFormatReadingSchema = z.strictObject({
  id: VideoFormatWorkIdSchema,
  kind: VideoFormatReadingKindSchema,
  label: z.string().min(1).max(80),
  text: z.string().min(1).max(300),
  span: VideoFormatSpanSchema,
  block: VideoFormatStoryBlockSchema.nullable(),
  hook: VideoFormatHookSchema.nullable(),
  speakerId: VideoFormatSpeakerIdSchema.nullable(),
  role: VideoFormatCharacterRoleSchema.nullable(),
  givenBy: VideoFormatReaderSchema,
  checkedBy: VideoFormatReaderSchema,
  outcome: VideoFormatReadingOutcomeSchema,
  outcomeNote: z.string().min(1).max(300).nullable(),
  evidence: z.strictObject({
    track: VideoFormatTrackKindSchema,
    span: VideoFormatSpanSchema,
  }).nullable(),
});
export type VideoFormatReading = z.infer<typeof VideoFormatReadingSchema>;

/** The work identity comes from the route, as for the research comparison. */
export const VideoFormatReadingsDocumentSchema = z.strictObject({
  workRevision: VideoEngineRevisionSchema,
  readings: z.array(VideoFormatReadingSchema).max(VIDEO_FORMAT_MAX_READINGS_PER_WORK),
});
export type VideoFormatReadingsDocument = z.infer<typeof VideoFormatReadingsDocumentSchema>;

export const VideoFormatReadingsCountsSchema = z.strictObject({
  given: CountSchema,
  confirmed: CountSchema,
  refuted: CountSchema,
  toReread: CountSchema,
});
export type VideoFormatReadingsCounts = z.infer<typeof VideoFormatReadingsCountsSchema>;

export const VideoFormatReadingsSchema = VideoFormatReadingsDocumentSchema.extend({
  formatId: VideoFormatIdSchema,
  workId: VideoFormatWorkIdSchema,
  revision: VideoEngineRevisionSchema,
  digest: VideoFormatDigestSchema,
  composedAt: TimestampSchema,
  counts: VideoFormatReadingsCountsSchema,
});
export type VideoFormatReadings = z.infer<typeof VideoFormatReadingsSchema>;

/** Option order is the order of the comparison table rows. */
export const VideoFormatComparedMeasureSchema = z.enum([
  'durata-media-piani', 'parole-al-minuto', 'pausa-prima-battuta', 'battuta-ogni',
  'apertura-a-freddo', 'spazio-protagonista', 'musica-sul-totale',
]);
export type VideoFormatComparedMeasure = z.infer<typeof VideoFormatComparedMeasureSchema>;
export const VideoFormatMeasureUnitSchema = z.enum(['secondi', 'parole-al-minuto', 'percento']);
export type VideoFormatMeasureUnit = z.infer<typeof VideoFormatMeasureUnitSchema>;

export const VideoFormatBandSchema = z.strictObject({
  min: AmountSchema.nullable(),
  max: AmountSchema.nullable(),
});
export type VideoFormatBand = z.infer<typeof VideoFormatBandSchema>;

export const VideoFormatComparisonCellSchema = z.strictObject({
  workId: VideoFormatWorkIdSchema,
  value: AmountSchema.nullable(),
  missing: z.enum(['niente-audio', 'non-c-e', 'da-misurare']).nullable(),
  inBand: z.boolean().nullable(),
});
export type VideoFormatComparisonCell = z.infer<typeof VideoFormatComparisonCellSchema>;

export const VideoFormatComparedRowSchema = z.strictObject({
  measure: VideoFormatComparedMeasureSchema,
  unit: VideoFormatMeasureUnitSchema,
  band: VideoFormatBandSchema.nullable(),
  cells: z.array(VideoFormatComparisonCellSchema).max(VIDEO_FORMAT_MAX_MEASURED_WORKS),
});
export type VideoFormatComparedRow = z.infer<typeof VideoFormatComparedRowSchema>;

export const VideoFormatWorksComparisonSchema = z.strictObject({
  formatId: VideoFormatIdSchema,
  ourWorkId: VideoFormatWorkIdSchema.nullable(),
  workIds: z.array(VideoFormatWorkIdSchema).max(VIDEO_FORMAT_MAX_MEASURED_WORKS),
  rows: z.array(VideoFormatComparedRowSchema).max(VIDEO_FORMAT_MAX_COMPARED_MEASURES),
  composedAt: TimestampSchema,
});
export type VideoFormatWorksComparison = z.infer<typeof VideoFormatWorksComparisonSchema>;

export const VideoFormatReadingRefusalSchema = z.enum([
  'format_sconosciuto', 'opera_sconosciuta', 'misura_mancante', 'revisione_cambiata',
  'stesso_modello', 'letture_mancanti', 'motore_non_disponibile',
]);
export type VideoFormatReadingRefusal = z.infer<typeof VideoFormatReadingRefusalSchema>;
