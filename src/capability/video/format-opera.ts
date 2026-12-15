import { z } from 'zod';
import { CapabilityAgentScopeSchema } from '../capability-call-identity.js';
import { VideoEngineIdSchema, VideoEngineRevisionSchema } from './engine.js';
import { VideoFormatDigestSchema, VideoFormatIdSchema, VideoFormatScopeQuerySchema } from './format-brief.js';
import { VIDEO_FOOTAGE_MAX_BYTES } from './footage.js';
import {
  VIDEO_FORMAT_MAX_SELECTED_WORKS, VideoFormatResearchApprovalSchema, VideoFormatWorkAccessSchema,
  VideoFormatWorkIdSchema,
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
const SubtitleLanguageSchema = z.string().regex(/^[a-z]{2,3}(-[A-Z]{2})?$/);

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
  // 'file-caricato': a public work uploaded by a person when its page cannot be downloaded.
  method: z.enum(['scarico-pubblico', 'nostro-montato', 'file-caricato']),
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

export const VideoFormatSpeechPauseKindSchema = z.enum(['muta', 'con-la-sala']);
export type VideoFormatSpeechPauseKind = z.infer<typeof VideoFormatSpeechPauseKindSchema>;

/** Pauses of a voice that goes on talking; a change of voice is not one of them. */
export const VideoFormatSpeechPausesSchema = z.strictObject({
  minPauseS: z.number().positive().finite(),
  silentCount: CountSchema,
  medianSilentSeconds: AmountSchema.nullable(),
  longestSilentSeconds: AmountSchema.nullable(),
  withRoomCount: CountSchema,
  medianWithRoomSeconds: AmountSchema.nullable(),
  /** Laughs that follow a silence closely, and how long that silence is: the pause before the joke. */
  beforeLaughCount: CountSchema,
  medianBeforeLaughSeconds: AmountSchema.nullable(),
  moments: z.array(z.strictObject({
    startS: VideoFormatSecondSchema,
    endS: VideoFormatSecondSchema,
    kind: VideoFormatSpeechPauseKindSchema,
  })).max(VIDEO_FORMAT_TRACK_MAX_EVENTS),
});
export type VideoFormatSpeechPauses = z.infer<typeof VideoFormatSpeechPausesSchema>;

/** How the room answers; medianRestartSeconds counts from the start of the laugh. */
export const VideoFormatRoomSchema = z.strictObject({
  laughCount: CountSchema,
  laughSeconds: AmountSchema,
  laughSharePct: PercentSchema,
  medianLaughSeconds: AmountSchema.nullable(),
  longestLaughSeconds: AmountSchema.nullable(),
  applauseCount: CountSchema,
  applauseSeconds: AmountSchema,
  restartCount: CountSchema,
  medianRestartSeconds: AmountSchema.nullable(),
  restartsBeforeEnd: CountSchema,
});
export type VideoFormatRoom = z.infer<typeof VideoFormatRoomSchema>;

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
  /** Computed from the saved transcript when the work is read; absent or null: not computed, never zero. */
  speechPauses: VideoFormatSpeechPausesSchema.nullable().optional(),
  room: VideoFormatRoomSchema.nullable().optional(),
});
export type VideoFormatWorkMeasures = z.infer<typeof VideoFormatWorkMeasuresSchema>;

/** The measures that need the audio stay empty on a protected work. */
export const VideoFormatProtectedMeasuresSchema = VideoFormatWorkMeasuresSchema.extend({
  meanPauseBeforeLineSeconds: z.null(),
  musicSharePct: z.null(),
  speechPauses: z.null().optional(),
  room: z.null().optional(),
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

export const VideoFormatWorkDownloadFailureSchema = z.enum([
  'url_non_valida', 'host_non_risolto', 'rete_interna', 'tempo_scaduto',
  'troppi_redirect', 'errore_http', 'non_e_un_video', 'sito_non_ammesso',
  'pagina_non_scaricabile', 'video_troppo_grande', 'video_troppo_lungo',
  'scarico_fallito', 'limiti_non_validi', 'niente_audio', 'errore_interno',
]);
export type VideoFormatWorkDownloadFailure = z.infer<typeof VideoFormatWorkDownloadFailureSchema>;

export const VideoFormatWorkPreparationSchema = z.discriminatedUnion('state', [
  z.strictObject({
    workId: VideoFormatWorkIdSchema,
    state: z.literal('in-corso'),
  }),
  z.strictObject({
    workId: VideoFormatWorkIdSchema,
    state: z.literal('fallita'),
    failure: VideoFormatWorkDownloadFailureSchema,
  }),
]);
export type VideoFormatWorkPreparation = z.infer<typeof VideoFormatWorkPreparationSchema>;

export const VideoFormatWorkListSchema = z.strictObject({
  formatId: VideoFormatIdSchema,
  works: z.array(VideoFormatWorkSummarySchema).max(VIDEO_FORMAT_MAX_MEASURED_WORKS),
  /** Selected public works not downloaded yet; absent from engines before this field */
  preparations: z.array(VideoFormatWorkPreparationSchema).max(VIDEO_FORMAT_MAX_SELECTED_WORKS).optional(),
});
export type VideoFormatWorkList = z.infer<typeof VideoFormatWorkListSchema>;

export const VideoFormatWorkRefusalSchema = z.enum([
  'format_sconosciuto', 'opera_sconosciuta', 'opera_non_scelta', 'misura_mancante',
  'immagine_sconosciuta', 'motore_non_disponibile',
]);
export type VideoFormatWorkRefusal = z.infer<typeof VideoFormatWorkRefusalSchema>;

/** Bounds the subtitles of one package to a manifest that stays reviewable. */
export const VIDEO_FORMAT_PACKAGE_MAX_CUES = 5000;
/** One frame every two seconds over a 20 minute episode. */
export const VIDEO_FORMAT_PACKAGE_MAX_FRAMES = 600;
/** A still picture taken from a screen fits well within this; each frame is uploaded alone. */
export const VIDEO_FORMAT_PACKAGE_FRAME_MAX_BYTES = 2 * 1024 * 1024;
/** A frame is a still image: no video or audio type is ever accepted. */
export const VIDEO_FORMAT_PACKAGE_FRAME_MEDIA_TYPES = VIDEO_FORMAT_IMAGE_MEDIA_TYPES;

export const VideoFormatSubtitleCueSchema = z.strictObject({
  startS: VideoFormatSecondSchema,
  endS: VideoFormatSecondSchema,
  text: z.string().min(1).max(500),
  /** Who speaks, when the subtitles say it. */
  speaker: z.string().min(1).max(80).nullable(),
});
export type VideoFormatSubtitleCue = z.infer<typeof VideoFormatSubtitleCueSchema>;

export const VideoFormatPackageFrameSchema = z.strictObject({
  name: VideoFormatImageNameSchema,
  atS: VideoFormatSecondSchema,
  sha256: z.string().regex(/^[a-f0-9]{64}$/),
  bytes: z.number().int().min(1).max(VIDEO_FORMAT_PACKAGE_FRAME_MAX_BYTES),
  mediaType: z.enum(VIDEO_FORMAT_PACKAGE_FRAME_MEDIA_TYPES),
  widthPx: z.number().int().min(1).max(8000),
  heightPx: z.number().int().min(1).max(8000),
});
export type VideoFormatPackageFrame = z.infer<typeof VideoFormatPackageFrameSchema>;

/** The written procedure followed to take the package. */
export const VideoFormatPackageProcedureSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/),
  version: z.number().int().min(1),
});
export type VideoFormatPackageProcedure = z.infer<typeof VideoFormatPackageProcedureSchema>;

export const VideoFormatPackageProvenanceSchema = z.strictObject({
  service: z.string().min(1).max(80),
  title: TitleSchema,
  capturedFrom: z.literal('browser-di-chi-guarda'),
  capturedAt: TimestampSchema,
  capturedBy: AuthorSchema,
  procedure: VideoFormatPackageProcedureSchema,
});
export type VideoFormatPackageProvenance = z.infer<typeof VideoFormatPackageProvenanceSchema>;

/**
 * Nessun campo per video o audio: le puntate protette non si scaricano e non si
 * registrano (Stefano, 12/12).
 */
export const VideoFormatProtectedPackageDocumentSchema = z.strictObject({
  durationSeconds: DurationSchema,
  provenance: VideoFormatPackageProvenanceSchema,
  subtitles: z.strictObject({
    language: SubtitleLanguageSchema,
    cues: z.array(VideoFormatSubtitleCueSchema).min(1).max(VIDEO_FORMAT_PACKAGE_MAX_CUES),
  }),
  frames: z.array(VideoFormatPackageFrameSchema).min(1).max(VIDEO_FORMAT_PACKAGE_MAX_FRAMES),
});
export type VideoFormatProtectedPackageDocument = z.infer<typeof VideoFormatProtectedPackageDocumentSchema>;

/** The stored package: the engine refuses black frames and counts them. */
export const VideoFormatProtectedPackageSchema = VideoFormatProtectedPackageDocumentSchema.extend({
  formatId: VideoFormatIdSchema,
  workId: VideoFormatWorkIdSchema,
  digest: VideoFormatDigestSchema,
  recordedAt: TimestampSchema,
  framesReceived: CountSchema,
  framesRejectedBlack: CountSchema,
});
export type VideoFormatProtectedPackage = z.infer<typeof VideoFormatProtectedPackageSchema>;

export const VideoFormatPackageRefusalSchema = z.enum([
  'format_sconosciuto', 'opera_sconosciuta', 'opera_non_protetta', 'pacchetto_doppio',
  'pacchetto_incompleto', 'fotogramma_sconosciuto', 'fotogramma_diverso', 'fotogramma_nero',
  'motore_non_disponibile',
]);
export type VideoFormatPackageRefusal = z.infer<typeof VideoFormatPackageRefusalSchema>;

/** The one slot of our own episode in a format; measured with the same tool as the works. */
export const VIDEO_FORMAT_OUR_WORK_ID = 'nostra-puntata' as const;
export const VIDEO_FORMAT_UPLOAD_MEDIA_TYPES = ['video/mp4'] as const;
/** Same ceiling as the footage upload, already carried by cap-video. */
export const VIDEO_FORMAT_UPLOAD_MAX_BYTES = VIDEO_FOOTAGE_MAX_BYTES;

export const VideoFormatWorkUploadQuerySchema = VideoFormatScopeQuerySchema.extend({
  title: TitleSchema,
}).strict();
export type VideoFormatWorkUploadQuery = z.infer<typeof VideoFormatWorkUploadQuerySchema>;

export const VideoFormatWorkUploadRefusalSchema = z.enum([
  'format_sconosciuto', 'scelta_mancante', 'opera_non_ammessa', 'opera_gia_caricata',
  'video_non_valido', 'video_troppo_lungo', 'niente_audio', 'motore_non_disponibile',
]);
export type VideoFormatWorkUploadRefusal = z.infer<typeof VideoFormatWorkUploadRefusalSchema>;

/** Leaves room for the frame list inside a 1 MiB body. */
export const VIDEO_FORMAT_CAPTURE_SUBTITLES_MAX_CHARS = 900_000;

export const VideoFormatCaptureFrameSchema = z.strictObject({
  fileName: z.string().min(1).max(200),
  bytes: VideoFormatPackageFrameSchema.shape.bytes,
  sha256: VideoFormatPackageFrameSchema.shape.sha256,
  mediaType: VideoFormatPackageFrameSchema.shape.mediaType,
  widthPx: VideoFormatPackageFrameSchema.shape.widthPx,
  heightPx: VideoFormatPackageFrameSchema.shape.heightPx,
});
export type VideoFormatCaptureFrame = z.infer<typeof VideoFormatCaptureFrameSchema>;

/** Where each frame's second comes from: written in the file name, or one every N seconds in name order. */
export const VideoFormatCaptureFrameTimesSchema = z.discriminatedUnion('from', [
  z.strictObject({ from: z.literal('nome') }),
  z.strictObject({
    from: z.literal('intervallo'),
    everyS: z.number().min(0.5).max(60),
    startS: VideoFormatSecondSchema,
  }),
]);
export type VideoFormatCaptureFrameTimes = z.infer<typeof VideoFormatCaptureFrameTimesSchema>;

export const VideoFormatPackageFromCaptureRequestSchema = z.strictObject({
  service: z.string().min(1).max(80),
  title: TitleSchema,
  durationSeconds: DurationSchema,
  language: SubtitleLanguageSchema,
  subtitles: z.strictObject({
    fileName: z.string().regex(/\.(vtt|srt)$/i).max(200),
    text: z.string().min(1).max(VIDEO_FORMAT_CAPTURE_SUBTITLES_MAX_CHARS),
  }),
  frames: z.array(VideoFormatCaptureFrameSchema).min(1).max(VIDEO_FORMAT_PACKAGE_MAX_FRAMES),
  frameTimes: VideoFormatCaptureFrameTimesSchema,
});
export type VideoFormatPackageFromCaptureRequest = z.infer<typeof VideoFormatPackageFromCaptureRequestSchema>;

/** The browser uploads each file under the name the studio gave it. */
export const VideoFormatPackageFromCaptureResultSchema = z.strictObject({
  package: VideoFormatProtectedPackageSchema,
  frameNames: z.array(z.strictObject({
    fileName: z.string().min(1).max(200),
    name: VideoFormatImageNameSchema,
  })).max(VIDEO_FORMAT_PACKAGE_MAX_FRAMES),
});
export type VideoFormatPackageFromCaptureResult = z.infer<typeof VideoFormatPackageFromCaptureResultSchema>;

export const VideoFormatCaptureRefusalSchema = z.enum([
  'sottotitoli_non_leggibili', 'sottotitoli_vuoti', 'tempo_del_fotogramma_mancante',
  'fotogrammi_fuori_durata', 'fotogrammi_stesso_secondo', 'durata_troppo_corta',
]);
export type VideoFormatCaptureRefusal = z.infer<typeof VideoFormatCaptureRefusalSchema>;

/** The written procedure the studio page shows; the studio stamps it on the package. */
export const VIDEO_FORMAT_CAPTURE_PROCEDURE = { id: 'ov-ril-8881', version: 1 } as const satisfies VideoFormatPackageProcedure;

/** The only kind of audio served when listening to a point of a public work. */
export const VIDEO_FORMAT_LISTEN_MEDIA_TYPES = ['audio/mpeg'] as const;

/** Picture and sound are measured by the engine; speech by the paid transcription service. */
export const VideoFormatMeasurePartSchema = z.enum(['immagine', 'audio', 'parlato']);
export type VideoFormatMeasurePart = z.infer<typeof VideoFormatMeasurePartSchema>;

/** An unknown tariff is null, never a zero-cost placeholder. */
export const VideoFormatMeasurePartQuoteSchema = z.strictObject({
  estimatedUsd: AmountSchema.nullable(),
  paid: z.boolean(),
  /** true: the speech of this same audio is already saved from an earlier run; nothing is spent again and estimatedUsd is 0. */
  alreadyPaid: z.boolean().optional(),
});
export type VideoFormatMeasurePartQuote = z.infer<typeof VideoFormatMeasurePartQuoteSchema>;

export const VideoFormatMeasureQuoteRequestSchema = z.strictObject({
  selectionRevision: VideoEngineRevisionSchema,
});
export type VideoFormatMeasureQuoteRequest = z.infer<typeof VideoFormatMeasureQuoteRequestSchema>;

/** The cap per work comes from the engine; audio is null on a protected work. */
export const VideoFormatMeasureQuoteSchema = z.strictObject({
  id: VideoEngineIdSchema,
  workId: VideoFormatWorkIdSchema,
  selectionRevision: VideoEngineRevisionSchema,
  durationSeconds: DurationSchema,
  parts: z.strictObject({
    immagine: VideoFormatMeasurePartQuoteSchema,
    audio: VideoFormatMeasurePartQuoteSchema.nullable(),
    parlato: VideoFormatMeasurePartQuoteSchema,
  }),
  estimatedUsd: AmountSchema.nullable(),
  capUsd: z.number().positive().finite(),
  tariffDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  tariffFresh: z.boolean(),
  expiresAt: TimestampSchema,
});
export type VideoFormatMeasureQuote = z.infer<typeof VideoFormatMeasureQuoteSchema>;

export const VideoFormatMeasureStartRequestSchema = z.strictObject({
  quoteId: VideoEngineIdSchema,
  selectionRevision: VideoEngineRevisionSchema,
  approvedUsd: z.number().positive().finite(),
  approvedBy: AuthorSchema,
});
export type VideoFormatMeasureStartRequest = z.infer<typeof VideoFormatMeasureStartRequestSchema>;

export const VideoFormatMeasurePartStatusSchema = z.enum(['da-fare', 'in-corso', 'fatta', 'fallita']);
export type VideoFormatMeasurePartStatus = z.infer<typeof VideoFormatMeasurePartStatusSchema>;

/** A stored measure always carries the approval of its spend. */
export const VideoFormatMeasureRunSchema = z.strictObject({
  formatId: VideoFormatIdSchema,
  workId: VideoFormatWorkIdSchema,
  selectionRevision: VideoEngineRevisionSchema,
  approval: VideoFormatResearchApprovalSchema,
  status: VideoFormatMeasureStatusSchema,
  parts: z.strictObject({
    immagine: VideoFormatMeasurePartStatusSchema,
    audio: VideoFormatMeasurePartStatusSchema.nullable(),
    parlato: VideoFormatMeasurePartStatusSchema,
  }),
  spentUsd: AmountSchema.nullable(),
  error: z.string().min(1).max(300).nullable(),
  startedAt: TimestampSchema,
  finishedAt: TimestampSchema.nullable(),
});
export type VideoFormatMeasureRun = z.infer<typeof VideoFormatMeasureRunSchema>;

/** Seconds as text because they travel in the query. */
const ListenSecondSchema = z.string().regex(/^\d{1,5}(\.\d{1,3})?$/);

/** The engine refuses a protected work and a stretch over 60 seconds. */
export const VideoFormatListenQuerySchema = z.strictObject({
  ...CapabilityAgentScopeSchema.shape,
  fromS: ListenSecondSchema,
  toS: ListenSecondSchema,
});
export type VideoFormatListenQuery = z.infer<typeof VideoFormatListenQuerySchema>;

export const VideoFormatMeasureRefusalSchema = z.enum([
  'format_sconosciuto', 'opera_sconosciuta', 'opera_non_scelta', 'scelta_cambiata',
  'preventivo_scaduto', 'preventivo_diverso', 'spesa_non_approvata', 'tetto_superato',
  'tariffa_scaduta', 'misura_gia_avviata', 'chiave_mancante', 'niente_audio',
  'motore_non_disponibile',
]);
export type VideoFormatMeasureRefusal = z.infer<typeof VideoFormatMeasureRefusalSchema>;

/** The engine is missing a non-secret setting of the measure; a separate enum so that consumers that map every measure refusal keep compiling. */
export const VideoFormatMeasureSetupRefusalSchema = z.enum(['tetto_mancante']);
export type VideoFormatMeasureSetupRefusal = z.infer<typeof VideoFormatMeasureSetupRefusalSchema>;
