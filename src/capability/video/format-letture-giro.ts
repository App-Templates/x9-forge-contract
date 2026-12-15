import { z } from 'zod';
import { VideoEngineIdSchema, VideoEngineRevisionSchema } from './engine.js';
import { VideoFormatIdSchema, VideoFormatDigestSchema } from './format-brief.js';
import {
  VideoFormatWorkIdSchema,
  VideoFormatResearcherSchema,
  VideoFormatResearcherQuoteSchema,
  VideoFormatAstraTariffSchema,
  VideoFormatResearchApprovalSchema,
  VideoFormatResearchFailureReasonSchema,
  VideoFormatResearchFailureSchema,
  VIDEO_FORMAT_REPORT_MAX_CHARS,
  VIDEO_FORMAT_ASTRA_MODEL,
  type VideoFormatResearcher,
} from './format-ricerche.js';
import { VideoFormatSecondSchema } from './format-opera.js';
import { VideoFormatReadingSchema, VIDEO_FORMAT_MAX_READINGS_PER_WORK } from './format-letture.js';
import { VIDEO_REGIA_RICERCA_MANDATE_MAX_CHARS } from './regia-ricerca.js';

/** The smaller of the two routes; cap-ricerca allows the same. */
export const VIDEO_FORMAT_READING_MANDATE_MAX_CHARS = VIDEO_REGIA_RICERCA_MANDATE_MAX_CHARS;
/** Bounds the number of mandates needed to cover a measured work. */
export const VIDEO_FORMAT_READING_MAX_PARTS = 8;
/** The regia does not report its model: the name says the route; the two names must differ for the cross-check. */
export const VIDEO_FORMAT_READER_MODELS = {
  astra: VIDEO_FORMAT_ASTRA_MODEL,
  fable: 'claude-regia',
} as const satisfies Record<VideoFormatResearcher, string>;

const TimestampSchema = z.string().min(1).max(40);

/** A reading as one model gives it: who checks it and the outcome are added by the engine. */
export const VideoFormatGivenReadingSchema = VideoFormatReadingSchema.pick({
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
export type VideoFormatGivenReading = z.infer<typeof VideoFormatGivenReadingSchema>;

/** The JSON block each reader writes in its answer. */
export const VideoFormatGivenReadingsDocumentSchema = z.strictObject({
  readings: z.array(VideoFormatGivenReadingSchema).max(VIDEO_FORMAT_MAX_READINGS_PER_WORK),
});
export type VideoFormatGivenReadingsDocument = z.infer<typeof VideoFormatGivenReadingsDocumentSchema>;

export const VideoFormatReadingPartIndexSchema = z.number().int().min(1).max(VIDEO_FORMAT_READING_MAX_PARTS);
export type VideoFormatReadingPartIndex = z.infer<typeof VideoFormatReadingPartIndexSchema>;

export const VideoFormatReadingPartSchema = z.strictObject({
  index: VideoFormatReadingPartIndexSchema,
  fromS: VideoFormatSecondSchema,
  toS: VideoFormatSecondSchema,
  mandate: z.string().min(1).max(VIDEO_FORMAT_READING_MANDATE_MAX_CHARS),
  mandateDigest: VideoFormatDigestSchema,
  shortened: z.boolean(),
});
export type VideoFormatReadingPart = z.infer<typeof VideoFormatReadingPartSchema>;

/** Same mandates for both readers; recomputed from the saved measures. */
export const VideoFormatReadingMandatesSchema = z.strictObject({
  formatId: VideoFormatIdSchema,
  workId: VideoFormatWorkIdSchema,
  workRevision: VideoEngineRevisionSchema,
  parts: z.array(VideoFormatReadingPartSchema).min(1).max(VIDEO_FORMAT_READING_MAX_PARTS),
  composedAt: TimestampSchema,
});
export type VideoFormatReadingMandates = z.infer<typeof VideoFormatReadingMandatesSchema>;

export const VideoFormatReadingQuoteRequestSchema = z.strictObject({
  workRevision: VideoEngineRevisionSchema,
  astraTariff: VideoFormatAstraTariffSchema.optional(),
});
export type VideoFormatReadingQuoteRequest = z.infer<typeof VideoFormatReadingQuoteRequestSchema>;

export const VideoFormatReadingQuoteSchema = z.strictObject({
  id: VideoEngineIdSchema,
  workId: VideoFormatWorkIdSchema,
  workRevision: VideoEngineRevisionSchema,
  parts: z.number().int().min(1).max(VIDEO_FORMAT_READING_MAX_PARTS),
  readers: z.strictObject({
    astra: VideoFormatResearcherQuoteSchema,
    fable: VideoFormatResearcherQuoteSchema,
  }),
  estimatedUsd: z.number().min(0).finite().nullable(),
  capUsd: z.number().positive().finite(),
  tariffDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  tariffFresh: z.boolean(),
  expiresAt: TimestampSchema,
});
export type VideoFormatReadingQuote = z.infer<typeof VideoFormatReadingQuoteSchema>;

export const VideoFormatReadingStartRequestSchema = z.strictObject({
  quoteId: VideoEngineIdSchema,
  workRevision: VideoEngineRevisionSchema,
  approvedUsd: z.number().positive().finite(),
  approvedBy: z.string().min(1).max(256),
});
export type VideoFormatReadingStartRequest = z.infer<typeof VideoFormatReadingStartRequestSchema>;

export const VideoFormatReadingBoxStateSchema = z.enum(['in-coda', 'lanciata', 'consegnata', 'fallita']);
export type VideoFormatReadingBoxState = z.infer<typeof VideoFormatReadingBoxStateSchema>;

export const VideoFormatReadingBoxSchema = z.strictObject({
  reader: VideoFormatResearcherSchema,
  part: VideoFormatReadingPartIndexSchema,
  state: VideoFormatReadingBoxStateSchema,
  researchId: z.string().min(1).max(100).nullable(),
  model: z.string().min(1).max(120).nullable(),
  failure: VideoFormatResearchFailureSchema.nullable(),
  readingsGiven: z.number().int().min(0).nullable(),
  readingsDropped: z.number().int().min(0).nullable(),
  spentUsd: z.number().min(0).finite().nullable(),
  launchedAt: TimestampSchema.nullable(),
  finishedAt: TimestampSchema.nullable(),
});
export type VideoFormatReadingBox = z.infer<typeof VideoFormatReadingBoxSchema>;

/** una-sola: every part of one reader delivered, the other reader failed: readings stay unchecked and are not saved as cross-checked. */
export const VideoFormatReadingRunStatusSchema = z.enum(['in-corso', 'una-sola', 'complete', 'fallita']);
export type VideoFormatReadingRunStatus = z.infer<typeof VideoFormatReadingRunStatusSchema>;

export const VideoFormatReadingRunSchema = z.strictObject({
  formatId: VideoFormatIdSchema,
  workId: VideoFormatWorkIdSchema,
  workRevision: VideoEngineRevisionSchema,
  approval: VideoFormatResearchApprovalSchema,
  boxes: z.array(VideoFormatReadingBoxSchema).min(2).max(2 * VIDEO_FORMAT_READING_MAX_PARTS),
  status: VideoFormatReadingRunStatusSchema,
  attempts: z.number().int().min(1),
  startedAt: TimestampSchema,
  finishedAt: TimestampSchema.nullable(),
});
export type VideoFormatReadingRun = z.infer<typeof VideoFormatReadingRunSchema>;

export const VideoFormatReadingLaunchDocumentSchema = z.strictObject({
  researchId: z.string().min(1).max(100),
  model: z.string().min(1).max(120),
});
export type VideoFormatReadingLaunchDocument = z.infer<typeof VideoFormatReadingLaunchDocumentSchema>;

export const VideoFormatReadingFailureDocumentSchema = z.strictObject({
  reason: VideoFormatResearchFailureReasonSchema,
  detail: z.string().min(1).max(300),
  /** What the reader spent before failing; null when the service does not say, absent when nothing was started. */
  spentUsd: z.number().min(0).finite().nullable().optional(),
});
export type VideoFormatReadingFailureDocument = z.infer<typeof VideoFormatReadingFailureDocumentSchema>;

/** The engine finds and checks the readings block itself. */
export const VideoFormatReadingDeliveryDocumentSchema = z.strictObject({
  markdown: z.string().min(1).max(VIDEO_FORMAT_REPORT_MAX_CHARS),
  model: z.string().min(1).max(120),
  spentUsd: z.number().min(0).finite().nullable(),
});
export type VideoFormatReadingDeliveryDocument = z.infer<typeof VideoFormatReadingDeliveryDocumentSchema>;

export const VideoFormatReadingRunRefusalSchema = z.enum([
  'format_sconosciuto', 'opera_sconosciuta', 'misura_mancante', 'revisione_cambiata',
  'testo_mancante', 'testo_troppo_lungo', 'preventivo_scaduto', 'preventivo_diverso',
  'spesa_non_approvata', 'tetto_superato', 'tetto_mancante', 'tariffa_scaduta',
  'letture_gia_avviate', 'giro_non_avviato', 'esito_gia_registrato', 'consegna_doppia',
  'stesso_modello', 'motore_non_disponibile',
]);
export type VideoFormatReadingRunRefusal = z.infer<typeof VideoFormatReadingRunRefusalSchema>;
