import { z } from 'zod';
import { CapabilityAgentScopeSchema } from '../capability-call-identity.js';
import { VideoEngineIdSchema, VideoEngineRevisionSchema } from './engine.js';
import { VideoLongStepStatusSchema } from './lungo.js';
import { VideoLongDraftSchema } from './lungo-bozza.js';

/** Bounds the list of formats owned by one agent. */
export const VIDEO_FORMAT_MAX_FORMATS = 50;
/** Matches the long-project brief limit. */
export const VIDEO_FORMAT_BRIEF_MAX_CHARS = 6000;
/** Bounds the number of sections composed from a mandate template. */
export const VIDEO_FORMAT_MANDATE_MAX_SECTIONS = 20;
/** Bounds each section while allowing detailed research instructions. */
export const VIDEO_FORMAT_MANDATE_SECTION_MAX_CHARS = 4000;

export const VideoFormatIdSchema = VideoEngineIdSchema;
export type VideoFormatId = z.infer<typeof VideoFormatIdSchema>;

export const VideoFormatScopeQuerySchema = CapabilityAgentScopeSchema;
export type VideoFormatScopeQuery = z.infer<typeof VideoFormatScopeQuerySchema>;

export const VideoFormatDigestSchema = VideoLongDraftSchema.shape.digest;
export type VideoFormatDigest = z.infer<typeof VideoFormatDigestSchema>;

/** Declaration order is the progress board's five-step order. */
export const VideoFormatStepSchema = z.enum(['brief', 'ricerche', 'opere', 'misure', 'bibbia']);
export type VideoFormatStep = z.infer<typeof VideoFormatStepSchema>;

export const VideoFormatStepStateSchema = z.strictObject({
  step: VideoFormatStepSchema,
  status: VideoLongStepStatusSchema,
});
export type VideoFormatStepState = z.infer<typeof VideoFormatStepStateSchema>;

/**
 * Which analysis model a format or a measured video follows: it turns on a part of the one set of analyses
 * (analisi.ts). The models are data of the engine: a published version never changes.
 */
export const VideoAnalysisProfileRefSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/),
  version: z.number().int().min(1),
});
export type VideoAnalysisProfileRef = z.infer<typeof VideoAnalysisProfileRefSchema>;

/** A format is created before its first brief is written. */
export const VideoFormatCreateRequestSchema = z.strictObject({
  requestedBy: z.string().min(1).max(256),
  name: z.string().min(1).max(120),
  profile: VideoAnalysisProfileRefSchema.optional(),
});
export type VideoFormatCreateRequest = z.infer<typeof VideoFormatCreateRequestSchema>;

/** Null names the first brief; the engine rejects stale revisions as revisione_cambiata. */
export const VideoFormatBriefDocumentSchema = z.strictObject({
  text: z.string().min(1).max(VIDEO_FORMAT_BRIEF_MAX_CHARS),
  baseRevision: VideoEngineRevisionSchema.nullable(),
});
export type VideoFormatBriefDocument = z.infer<typeof VideoFormatBriefDocumentSchema>;

export const VideoFormatBriefSchema = z.strictObject({
  revision: VideoEngineRevisionSchema,
  text: z.string().min(1).max(VIDEO_FORMAT_BRIEF_MAX_CHARS),
  writtenBy: z.string().min(1).max(256),
  writtenAt: z.string().min(1).max(40),
});
export type VideoFormatBrief = z.infer<typeof VideoFormatBriefSchema>;

export const VideoFormatMandateSectionSchema = z.strictObject({
  title: z.string().min(1).max(120),
  body: z.string().min(1).max(VIDEO_FORMAT_MANDATE_SECTION_MAX_CHARS),
});
export type VideoFormatMandateSection = z.infer<typeof VideoFormatMandateSectionSchema>;

export const VideoFormatMandateTemplateSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/),
  version: z.number().int().min(1),
});
export type VideoFormatMandateTemplate = z.infer<typeof VideoFormatMandateTemplateSchema>;

export const VideoFormatMandateSchema = z.strictObject({
  revision: VideoEngineRevisionSchema,
  briefRevision: VideoEngineRevisionSchema,
  template: VideoFormatMandateTemplateSchema,
  sections: z.array(VideoFormatMandateSectionSchema).min(1).max(VIDEO_FORMAT_MANDATE_MAX_SECTIONS),
  digest: VideoFormatDigestSchema,
  composedAt: z.string().min(1).max(40),
});
export type VideoFormatMandate = z.infer<typeof VideoFormatMandateSchema>;

export const VideoFormatCountsSchema = z.strictObject({
  worksStudied: z.number().int().min(0),
  minutesMeasured: z.number().min(0).finite(),
  rulesWithMeasuredSource: z.number().int().min(0),
  rulesTotal: z.number().int().min(0),
});
export type VideoFormatCounts = z.infer<typeof VideoFormatCountsSchema>;

/**
 * The engine checks step order and uniqueness, requires a brief for a non-null
 * mandate, and checks mandate.briefRevision === brief.revision.
 */
export const VideoFormatSchema = z.strictObject({
  id: VideoFormatIdSchema,
  identity: CapabilityAgentScopeSchema,
  name: z.string().min(1).max(120),
  brief: VideoFormatBriefSchema.nullable(),
  mandate: VideoFormatMandateSchema.nullable(),
  /** Absent: every analysis, as for the formats made before the models. */
  profile: VideoAnalysisProfileRefSchema.optional(),
  steps: z.array(VideoFormatStepStateSchema).min(5).max(5),
  counts: VideoFormatCountsSchema,
  spentUsd: z.number().min(0).finite(),
  createdAt: z.string().min(1).max(40),
  updatedAt: z.string().min(1).max(40),
});
export type VideoFormat = z.infer<typeof VideoFormatSchema>;

export const VideoFormatListSchema = z.strictObject({
  formats: z.array(VideoFormatSchema).max(VIDEO_FORMAT_MAX_FORMATS),
});
export type VideoFormatList = z.infer<typeof VideoFormatListSchema>;

export const VideoFormatRefusalSchema = z.enum([
  'format_sconosciuto',
  'brief_mancante',
  'revisione_cambiata',
  'mandato_tipo_mancante',
  'troppi_format',
  'motore_non_disponibile',
]);
export type VideoFormatRefusal = z.infer<typeof VideoFormatRefusalSchema>;
