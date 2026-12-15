import { z } from 'zod';
import { CapabilityAgentScopeSchema } from '../capability-call-identity.js';
import { VideoEngineRevisionSchema } from './engine.js';
import { VideoAnalysisProfileRefSchema, VideoFormatIdSchema } from './format-brief.js';
import {
  VideoFormatMeasureStatusSchema, VideoFormatWorkDownloadFailureSchema, VideoFormatWorkSchema,
} from './format-opera.js';
import { VideoPresetVideoUrlSchema } from './preset-da-video.js';

/** The only work of a measured video: every work route is called with this id. */
export const VIDEO_MEASURED_WORK_ID = 'video' as const;
/** Bounds the videos one agent measures without a format; formats have their own limit. */
export const VIDEO_MEASURED_MAX_VIDEOS = 50;

const TitleSchema = z.string().min(1).max(120);
const TimestampSchema = z.string().min(1).max(40);

/** A link leads to a public page; a file is sent afterwards with the work upload route. */
export const VideoMeasuredVideoSourceSchema = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('link'), url: VideoPresetVideoUrlSchema }),
  z.strictObject({ kind: z.literal('file') }),
]);
export type VideoMeasuredVideoSource = z.infer<typeof VideoMeasuredVideoSourceSchema>;

export const VideoMeasuredVideoCreateRequestSchema = z.strictObject({
  requestedBy: z.string().min(1).max(256),
  title: TitleSchema,
  source: VideoMeasuredVideoSourceSchema,
  /** Absent: every analysis. */
  profile: VideoAnalysisProfileRefSchema.optional(),
});
export type VideoMeasuredVideoCreateRequest = z.infer<typeof VideoMeasuredVideoCreateRequestSchema>;

export const VideoMeasuredVideoStateSchema = z.enum([
  'attesa-file', 'in-scarico', 'scarico-fallito', ...VideoFormatMeasureStatusSchema.options,
]);
export type VideoMeasuredVideoState = z.infer<typeof VideoMeasuredVideoStateSchema>;

/** A video measured without brief nor researches. Its id is the formatId of every work and measure route. */
export const VideoMeasuredVideoSchema = z.strictObject({
  id: VideoFormatIdSchema,
  identity: CapabilityAgentScopeSchema,
  title: TitleSchema,
  workId: z.literal(VIDEO_MEASURED_WORK_ID),
  /** Sent back in the quote and start of the measure. */
  selectionRevision: VideoEngineRevisionSchema,
  source: VideoMeasuredVideoSourceSchema,
  profile: VideoAnalysisProfileRefSchema,
  state: VideoMeasuredVideoStateSchema,
  /** Set only with `scarico-fallito`. */
  failure: VideoFormatWorkDownloadFailureSchema.nullable(),
  durationSeconds: VideoFormatWorkSchema.options[0].shape.durationSeconds.nullable(),
  spentUsd: z.number().min(0).finite(),
  createdAt: TimestampSchema,
  updatedAt: TimestampSchema,
});
export type VideoMeasuredVideo = z.infer<typeof VideoMeasuredVideoSchema>;

export const VideoMeasuredVideoListSchema = z.strictObject({
  videos: z.array(VideoMeasuredVideoSchema).max(VIDEO_MEASURED_MAX_VIDEOS),
});
export type VideoMeasuredVideoList = z.infer<typeof VideoMeasuredVideoListSchema>;

export const VideoMeasuredVideoRefusalSchema = z.enum(['troppi_video', 'profilo_sconosciuto', 'motore_non_disponibile']);
export type VideoMeasuredVideoRefusal = z.infer<typeof VideoMeasuredVideoRefusalSchema>;
