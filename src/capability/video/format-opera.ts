import { z } from 'zod';
import { CapabilityAgentScopeSchema } from '../capability-call-identity.js';
import { VideoEngineRevisionSchema } from './engine.js';
import { VideoFormatDigestSchema, VideoFormatIdSchema } from './format-brief.js';
import {
  VIDEO_FORMAT_MAX_SELECTED_WORKS, VideoFormatWorkAccessSchema, VideoFormatWorkIdSchema,
} from './format-ricerche.js';
import { VIDEO_MODEL_REF_MEDIA_TYPES } from './modella.js';

/** A whole work up to three hours; the engine measures it in pieces. */
export const VIDEO_FORMAT_WORK_MAX_SECONDS = 10800;
/** Bounds one track's timeline to a stored document that can still be browsed. */
export const VIDEO_FORMAT_TRACK_MAX_EVENTS = 5000;
/** Bounds the voices told apart in one work. */
export const VIDEO_FORMAT_MAX_SPEAKERS = 20;
/** Keeps only the exchanges between voices that can be reviewed. */
export const VIDEO_FORMAT_MAX_SPEAKER_PAIRS = 50;
/** The selected works plus our own episode. */
export const VIDEO_FORMAT_MAX_MEASURED_WORKS = VIDEO_FORMAT_MAX_SELECTED_WORKS + 1;
/** Track images are the same kinds of image the engine already takes. */
export const VIDEO_FORMAT_IMAGE_MEDIA_TYPES = VIDEO_MODEL_REF_MEDIA_TYPES;

const TimestampSchema = z.string().min(1).max(40);
const AuthorSchema = z.string().min(1).max(256);
const OriginSchema = z.string().min(1).max(200);
const TitleSchema = z.string().min(1).max(200);
const AmountSchema = z.number().min(0).finite();
const CountSchema = z.number().int().min(0);
const PercentSchema = z.number().min(0).max(100);
const DurationSchema = z.number().positive().max(VIDEO_FORMAT_WORK_MAX_SECONDS);

export const VideoFormatSecondSchema = z.number().min(0).max(VIDEO_FORMAT_WORK_MAX_SECONDS);
export type VideoFormatSecond = z.infer<typeof VideoFormatSecondSchema>;

/** The engine checks endS >= startS. */
export const VideoFormatSpanSchema = z.strictObject({
  startS: VideoFormatSecondSchema,
  endS: VideoFormatSecondSchema,
});
export type VideoFormatSpan = z.infer<typeof VideoFormatSpanSchema>;

export const VideoFormatWorkKindSchema = z.enum(['opera', 'nostra-puntata']);
export type VideoFormatWorkKind = z.infer<typeof VideoFormatWorkKindSchema>;
export const VideoFormatMeasureStatusSchema = z.enum(['da-misurare', 'in-corso', 'misurata', 'fallita']);
export type VideoFormatMeasureStatus = z.infer<typeof VideoFormatMeasureStatusSchema>;

/** Two works are comparable when measured with the same tool and version. */
export const VideoFormatToolSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/),
  version: z.number().int().min(1),
});
export type VideoFormatTool = z.infer<typeof VideoFormatToolSchema>;

export const VideoFormatPublicSourceSchema = z.strictObject({
  method: z.enum(['scarico-pubblico', 'nostro-montato']),
  origin: OriginSchema,
  url: z.url().max(2000).nullable(),
  takenAt: TimestampSchema,
  takenBy: AuthorSchema,
});
export type VideoFormatPublicSource = z.infer<typeof VideoFormatPublicSourceSchema>;

/** A protected work arrives as a browser package: there is no address to fetch. */
export const VideoFormatProtectedSourceSchema = z.strictObject({
  method: z.literal('pacchetto-browser'),
  origin: OriginSchema,
  takenAt: TimestampSchema,
  takenBy: AuthorSchema,
  packageDigest: VideoFormatDigestSchema,
});
export type VideoFormatProtectedSource = z.infer<typeof VideoFormatProtectedSourceSchema>;

/** Option order is the order of the timeline tracks. */
export const VideoFormatTrackKindSchema = z.enum([
  'fotogrammi', 'forma-onda', 'spettro', 'pause', 'chi-parla', 'battute-risate', 'musica',
]);
export type VideoFormatTrackKind = z.infer<typeof VideoFormatTrackKindSchema>;
export const VideoFormatTrackSourceSchema = z.enum(['audio', 'fotogrammi', 'trascrizione', 'sottotitoli']);
export type VideoFormatTrackSource = z.infer<typeof VideoFormatTrackSourceSchema>;
export const VideoFormatEventKindSchema = z.enum(['piano', 'pausa', 'parlato', 'battuta', 'risata', 'musica']);
export type VideoFormatEventKind = z.infer<typeof VideoFormatEventKindSchema>;

export const VideoFormatSpeakerIdSchema = z.string().regex(/^voce-[0-9]{1,2}$/);
export type VideoFormatSpeakerId = z.infer<typeof VideoFormatSpeakerIdSchema>;
/** A bare file name, never a path. */
export const VideoFormatImageNameSchema = z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}\.(png|jpg)$/);
export type VideoFormatImageName = z.infer<typeof VideoFormatImageNameSchema>;

export const VideoFormatTrackEventSchema = z.strictObject({
  startS: VideoFormatSecondSchema,
  endS: VideoFormatSecondSchema,
  kind: VideoFormatEventKindSchema,
  speakerId: VideoFormatSpeakerIdSchema.nullable(),
  frame: VideoFormatImageNameSchema.nullable(),
});
export type VideoFormatTrackEvent = z.infer<typeof VideoFormatTrackEventSchema>;

export const VideoFormatTrackImageSchema = z.strictObject({
  name: VideoFormatImageNameSchema,
  fromS: VideoFormatSecondSchema,
  toS: VideoFormatSecondSchema,
  widthPx: z.number().int().min(1).max(20000),
  heightPx: z.number().int().min(1).max(4000),
});
export type VideoFormatTrackImage = z.infer<typeof VideoFormatTrackImageSchema>;

export const VideoFormatMeasuredTrackSchema = z.strictObject({
  status: z.enum(['misurata', 'da-misurare', 'fallita']),
  source: VideoFormatTrackSourceSchema.nullable(),
  events: z.array(VideoFormatTrackEventSchema).max(VIDEO_FORMAT_TRACK_MAX_EVENTS),
  images: z.array(VideoFormatTrackImageSchema).max(200),
  bandHz: z.strictObject({
    minHz: z.number().positive().finite(),
    maxHz: z.number().positive().finite(),
  }).nullable(),
  minPauseS: z.number().positive().finite().nullable(),
});
export type VideoFormatMeasuredTrack = z.infer<typeof VideoFormatMeasuredTrackSchema>;

export const VideoFormatAbsentTrackSchema = z.strictObject({
  status: z.literal('assente-opera-protetta'),
});
export type VideoFormatAbsentTrack = z.infer<typeof VideoFormatAbsentTrackSchema>;

export const VideoFormatPublicTracksSchema = z.strictObject({
  fotogrammi: VideoFormatMeasuredTrackSchema,
  formaOnda: VideoFormatMeasuredTrackSchema,
  spettro: VideoFormatMeasuredTrackSchema,
  pause: VideoFormatMeasuredTrackSchema,
  chiParla: VideoFormatMeasuredTrackSchema,
  battuteRisate: VideoFormatMeasuredTrackSchema,
  musica: VideoFormatMeasuredTrackSchema,
});
export type VideoFormatPublicTracks = z.infer<typeof VideoFormatPublicTracksSchema>;

/** A protected work has no audio tracks: protections are never bypassed. */
export const VideoFormatProtectedTracksSchema = VideoFormatPublicTracksSchema.extend({
  formaOnda: VideoFormatAbsentTrackSchema,
  spettro: VideoFormatAbsentTrackSchema,
  musica: VideoFormatAbsentTrackSchema,
});
export type VideoFormatProtectedTracks = z.infer<typeof VideoFormatProtectedTracksSchema>;

export const VideoFormatSpeakerSchema = z.strictObject({
  id: VideoFormatSpeakerIdSchema,
  label: z.string().min(1).max(80),
  name: z.string().min(1).max(80).nullable(),
  nameSource: z.enum(['sottotitoli', 'scritto-da-te']).nullable(),
  speakingSeconds: AmountSchema,
  sharePct: PercentSchema,
});
export type VideoFormatSpeaker = z.infer<typeof VideoFormatSpeakerSchema>;

export const VideoFormatSpeakerPairSchema = z.strictObject({
  a: VideoFormatSpeakerIdSchema,
  b: VideoFormatSpeakerIdSchema,
  exchanges: CountSchema,
  sharePct: PercentSchema,
});
export type VideoFormatSpeakerPair = z.infer<typeof VideoFormatSpeakerPairSchema>;

/** Null means not measured, or "not there" for the cold open. */
export const VideoFormatWorkMeasuresSchema = z.strictObject({
  measuredSeconds: AmountSchema,
  shotCount: CountSchema,
  meanShotSeconds: AmountSchema.nullable(),
  wordsPerMinute: AmountSchema.nullable(),
  pauseCount: CountSchema.nullable(),
  longestPauseSeconds: AmountSchema.nullable(),
  meanPauseBeforeLineSeconds: AmountSchema.nullable(),
  laughsPerMinute: AmountSchema.nullable(),
  secondsBetweenJokes: AmountSchema.nullable(),
  coldOpenSeconds: AmountSchema.nullable(),
  musicSharePct: PercentSchema.nullable(),
  speakers: z.array(VideoFormatSpeakerSchema).max(VIDEO_FORMAT_MAX_SPEAKERS),
  pairs: z.array(VideoFormatSpeakerPairSchema).max(VIDEO_FORMAT_MAX_SPEAKER_PAIRS),
});
export type VideoFormatWorkMeasures = z.infer<typeof VideoFormatWorkMeasuresSchema>;

/** The measures that need the audio stay empty on a protected work. */
export const VideoFormatProtectedMeasuresSchema = VideoFormatWorkMeasuresSchema.extend({
  meanPauseBeforeLineSeconds: z.null(),
  musicSharePct: z.null(),
});
export type VideoFormatProtectedMeasures = z.infer<typeof VideoFormatProtectedMeasuresSchema>;

const workBase = {
  identity: CapabilityAgentScopeSchema,
  formatId: VideoFormatIdSchema,
  workId: VideoFormatWorkIdSchema,
  kind: VideoFormatWorkKindSchema,
  title: TitleSchema,
  durationSeconds: DurationSchema,
  status: VideoFormatMeasureStatusSchema,
  measuredWith: VideoFormatToolSchema.nullable(),
  measuredAt: TimestampSchema.nullable(),
  revision: VideoEngineRevisionSchema,
};

export const VideoFormatPublicWorkSchema = z.strictObject({
  ...workBase,
  access: z.literal('pubblica'),
  source: VideoFormatPublicSourceSchema,
  tracks: VideoFormatPublicTracksSchema,
  measures: VideoFormatWorkMeasuresSchema.nullable(),
});
export type VideoFormatPublicWork = z.infer<typeof VideoFormatPublicWorkSchema>;

export const VideoFormatProtectedWorkSchema = z.strictObject({
  ...workBase,
  access: z.literal('protetta'),
  source: VideoFormatProtectedSourceSchema,
  tracks: VideoFormatProtectedTracksSchema,
  measures: VideoFormatProtectedMeasuresSchema.nullable(),
});
export type VideoFormatProtectedWork = z.infer<typeof VideoFormatProtectedWorkSchema>;

export const VideoFormatWorkSchema = z.discriminatedUnion('access', [
  VideoFormatPublicWorkSchema,
  VideoFormatProtectedWorkSchema,
]);
export type VideoFormatWork = z.infer<typeof VideoFormatWorkSchema>;

export const VideoFormatWorkSummarySchema = z.strictObject({
  workId: VideoFormatWorkIdSchema,
  kind: VideoFormatWorkKindSchema,
  title: TitleSchema,
  access: VideoFormatWorkAccessSchema,
  origin: OriginSchema,
  durationSeconds: DurationSchema,
  measuredSeconds: AmountSchema,
  status: VideoFormatMeasureStatusSchema,
  tracksMeasured: z.number().int().min(0).max(VideoFormatTrackKindSchema.options.length),
});
export type VideoFormatWorkSummary = z.infer<typeof VideoFormatWorkSummarySchema>;

export const VideoFormatWorkListSchema = z.strictObject({
  formatId: VideoFormatIdSchema,
  works: z.array(VideoFormatWorkSummarySchema).max(VIDEO_FORMAT_MAX_MEASURED_WORKS),
});
export type VideoFormatWorkList = z.infer<typeof VideoFormatWorkListSchema>;

export const VideoFormatWorkRefusalSchema = z.enum([
  'format_sconosciuto', 'opera_sconosciuta', 'opera_non_scelta', 'misura_mancante',
  'immagine_sconosciuta', 'motore_non_disponibile',
]);
export type VideoFormatWorkRefusal = z.infer<typeof VideoFormatWorkRefusalSchema>;
