import { z } from 'zod';
import { ResearchIdSchema, ResearchStateSchema } from '../ricerca/research.js';
import { VideoEngineIdSchema, VideoEngineRevisionSchema } from './engine.js';
import { VideoFormatDigestSchema, VideoFormatIdSchema } from './format-brief.js';

/** Bounds each researcher's shortlist before comparison and selection. */
export const VIDEO_FORMAT_MAX_PROPOSED_WORKS = 40;
/** Allows detailed evidence while bounding stored research reports. */
export const VIDEO_FORMAT_REPORT_MAX_CHARS = 200000;

export const VideoFormatResearcherSchema = z.enum(['astra', 'fable']);
export type VideoFormatResearcher = z.infer<typeof VideoFormatResearcherSchema>;
export const VideoFormatResearchRouteSchema = z.enum(['cap-ricerca', 'regia']);
export type VideoFormatResearchRoute = z.infer<typeof VideoFormatResearchRouteSchema>;

/** Astra uses the cap-ricerca tariff catalogue; Fable starts through regia. */
export const VIDEO_FORMAT_RESEARCHER_ROUTES = {
  astra: 'cap-ricerca',
  fable: 'regia',
} as const satisfies Record<VideoFormatResearcher, VideoFormatResearchRoute>;

const TimestampSchema = z.string().min(1).max(40);

export const VideoFormatWorkIdSchema = z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/);
export type VideoFormatWorkId = z.infer<typeof VideoFormatWorkIdSchema>;
export const VideoFormatWorkAccessSchema = z.enum(['pubblica', 'protetta']);
export type VideoFormatWorkAccess = z.infer<typeof VideoFormatWorkAccessSchema>;

export const VideoFormatReportWorkSchema = z.strictObject({
  id: VideoFormatWorkIdSchema,
  title: z.string().min(1).max(200),
  whereToWatch: z.string().min(1).max(200),
  why: z.string().min(1).max(600),
  access: VideoFormatWorkAccessSchema,
  url: z.url().max(2000).nullable(),
});
export type VideoFormatReportWork = z.infer<typeof VideoFormatReportWorkSchema>;

/** An unknown tariff is null, never a zero-cost placeholder. */
export const VideoFormatResearcherQuoteSchema = z.strictObject({
  estimatedUsd: z.number().min(0).finite().nullable(),
  capUsd: z.number().positive().finite(),
});
export type VideoFormatResearcherQuote = z.infer<typeof VideoFormatResearcherQuoteSchema>;

export const VideoFormatResearchQuoteRequestSchema = z.strictObject({
  mandateRevision: VideoEngineRevisionSchema,
  mandateDigest: VideoFormatDigestSchema,
});
export type VideoFormatResearchQuoteRequest = z.infer<typeof VideoFormatResearchQuoteRequestSchema>;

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
export type VideoFormatResearchQuote = z.infer<typeof VideoFormatResearchQuoteSchema>;

export const VideoFormatResearchStartRequestSchema = z.strictObject({
  quoteId: VideoEngineIdSchema,
  mandateRevision: VideoEngineRevisionSchema,
  mandateDigest: VideoFormatDigestSchema,
  approvedUsd: z.number().positive().finite(),
  approvedBy: z.string().min(1).max(256),
});
export type VideoFormatResearchStartRequest = z.infer<typeof VideoFormatResearchStartRequestSchema>;

export const VideoFormatResearchApprovalSchema = z.strictObject({
  quoteId: VideoEngineIdSchema,
  approvedUsd: z.number().positive().finite(),
  approvedBy: z.string().min(1).max(256),
  approvedAt: TimestampSchema,
});
export type VideoFormatResearchApproval = z.infer<typeof VideoFormatResearchApprovalSchema>;

export const VideoFormatResearchReportStateSchema = z.strictObject({
  researcher: VideoFormatResearcherSchema,
  route: VideoFormatResearchRouteSchema,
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
});
export type VideoFormatResearchReportState = z.infer<typeof VideoFormatResearchReportStateSchema>;

/** The engine checks quote approval and mandate revisions/digests, rejecting
 * reports whose received mandate digest differs from the start as impronta_diversa.
 */
export const VideoFormatResearchSchema = z.strictObject({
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
export type VideoFormatResearch = z.infer<typeof VideoFormatResearchSchema>;

/** The researcher is supplied by the report route. */
export const VideoFormatResearchReportDocumentSchema = z.strictObject({
  mandateDigest: VideoFormatDigestSchema,
  markdown: z.string().min(1).max(VIDEO_FORMAT_REPORT_MAX_CHARS),
  works: z.array(VideoFormatReportWorkSchema).max(VIDEO_FORMAT_MAX_PROPOSED_WORKS),
  sourcesRead: z.number().int().min(0),
  spentUsd: z.number().min(0).finite().nullable(),
});
export type VideoFormatResearchReportDocument = z.infer<typeof VideoFormatResearchReportDocumentSchema>;

export const VideoFormatResearchReportFileSchema = VideoFormatResearchReportDocumentSchema.extend({
  researcher: VideoFormatResearcherSchema,
  digest: VideoFormatDigestSchema,
  recordedAt: TimestampSchema,
});
export type VideoFormatResearchReportFile = z.infer<typeof VideoFormatResearchReportFileSchema>;

export const VideoFormatResearchRefusalSchema = z.enum([
  'format_sconosciuto', 'mandato_mancante', 'revisione_cambiata', 'impronta_diversa',
  'preventivo_scaduto', 'preventivo_diverso', 'spesa_non_approvata', 'tetto_superato',
  'tariffa_scaduta', 'ricerca_gia_avviata', 'ricercatore_non_pronto',
  'rapporto_mancante', 'rapporto_doppio', 'motore_non_disponibile',
]);
export type VideoFormatResearchRefusal = z.infer<typeof VideoFormatResearchRefusalSchema>;
