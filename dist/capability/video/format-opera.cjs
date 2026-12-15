"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideoFormatPackageRefusalSchema = exports.VideoFormatProtectedPackageSchema = exports.VideoFormatProtectedPackageDocumentSchema = exports.VideoFormatPackageProvenanceSchema = exports.VideoFormatPackageProcedureSchema = exports.VideoFormatPackageFrameSchema = exports.VideoFormatSubtitleCueSchema = exports.VIDEO_FORMAT_PACKAGE_FRAME_MEDIA_TYPES = exports.VIDEO_FORMAT_PACKAGE_FRAME_MAX_BYTES = exports.VIDEO_FORMAT_PACKAGE_MAX_FRAMES = exports.VIDEO_FORMAT_PACKAGE_MAX_CUES = exports.VideoFormatWorkRefusalSchema = exports.VideoFormatWorkListSchema = exports.VideoFormatWorkPreparationSchema = exports.VideoFormatWorkDownloadFailureSchema = exports.VideoFormatWorkSummarySchema = exports.VideoFormatWorkSchema = exports.VideoFormatProtectedWorkSchema = exports.VideoFormatPublicWorkSchema = exports.VideoFormatProtectedMeasuresSchema = exports.VideoFormatWorkMeasuresSchema = exports.VideoFormatRoomSchema = exports.VideoFormatSpeechPausesSchema = exports.VideoFormatSpeechPauseKindSchema = exports.VideoFormatSpeakerPairSchema = exports.VideoFormatSpeakerSchema = exports.VideoFormatProtectedTracksSchema = exports.VideoFormatPublicTracksSchema = exports.VideoFormatAbsentTrackSchema = exports.VideoFormatMeasuredTrackSchema = exports.VideoFormatTrackImageSchema = exports.VideoFormatTrackEventSchema = exports.VideoFormatImageNameSchema = exports.VideoFormatSpeakerIdSchema = exports.VideoFormatEventKindSchema = exports.VideoFormatTrackSourceSchema = exports.VideoFormatTrackKindSchema = exports.VideoFormatProtectedSourceSchema = exports.VideoFormatPublicSourceSchema = exports.VideoFormatToolSchema = exports.VideoFormatMeasureStatusSchema = exports.VideoFormatWorkKindSchema = exports.VideoFormatSpanSchema = exports.VideoFormatSecondSchema = exports.VIDEO_FORMAT_IMAGE_MEDIA_TYPES = exports.VIDEO_FORMAT_MAX_MEASURED_WORKS = exports.VIDEO_FORMAT_MAX_SPEAKER_PAIRS = exports.VIDEO_FORMAT_MAX_SPEAKERS = exports.VIDEO_FORMAT_TRACK_MAX_EVENTS = exports.VIDEO_FORMAT_WORK_MAX_SECONDS = void 0;
exports.VideoFormatMeasureSetupRefusalSchema = exports.VideoFormatMeasureRefusalSchema = exports.VideoFormatListenQuerySchema = exports.VideoFormatMeasureRunSchema = exports.VideoFormatMeasurePartStatusSchema = exports.VideoFormatMeasureStartRequestSchema = exports.VideoFormatMeasureQuoteSchema = exports.VideoFormatMeasureQuoteRequestSchema = exports.VideoFormatMeasurePartQuoteSchema = exports.VideoFormatMeasurePartSchema = exports.VIDEO_FORMAT_LISTEN_MEDIA_TYPES = exports.VIDEO_FORMAT_CAPTURE_PROCEDURE = exports.VideoFormatCaptureRefusalSchema = exports.VideoFormatPackageFromCaptureResultSchema = exports.VideoFormatPackageFromCaptureRequestSchema = exports.VideoFormatCaptureFrameTimesSchema = exports.VideoFormatCaptureFrameSchema = exports.VIDEO_FORMAT_CAPTURE_SUBTITLES_MAX_CHARS = exports.VideoFormatWorkUploadRefusalSchema = exports.VideoFormatWorkUploadQuerySchema = exports.VIDEO_FORMAT_UPLOAD_MAX_BYTES = exports.VIDEO_FORMAT_UPLOAD_MEDIA_TYPES = exports.VIDEO_FORMAT_OUR_WORK_ID = void 0;
const zod_1 = require("zod");
const capability_call_identity_js_1 = require("../capability-call-identity.cjs");
const engine_js_1 = require("./engine.cjs");
const format_brief_js_1 = require("./format-brief.cjs");
const footage_js_1 = require("./footage.cjs");
const format_ricerche_js_1 = require("./format-ricerche.cjs");
const modella_js_1 = require("./modella.cjs");
/** A whole work up to three hours; the engine measures it in pieces. */
exports.VIDEO_FORMAT_WORK_MAX_SECONDS = 10800;
/** Bounds one track's timeline to a stored document that can still be browsed. */
exports.VIDEO_FORMAT_TRACK_MAX_EVENTS = 5000;
/** Bounds the voices told apart in one work. */
exports.VIDEO_FORMAT_MAX_SPEAKERS = 20;
/** Keeps only the exchanges between voices that can be reviewed. */
exports.VIDEO_FORMAT_MAX_SPEAKER_PAIRS = 50;
/** The selected works plus our own episode. */
exports.VIDEO_FORMAT_MAX_MEASURED_WORKS = format_ricerche_js_1.VIDEO_FORMAT_MAX_SELECTED_WORKS + 1;
/** Track images are the same kinds of image the engine already takes. */
exports.VIDEO_FORMAT_IMAGE_MEDIA_TYPES = modella_js_1.VIDEO_MODEL_REF_MEDIA_TYPES;
const TimestampSchema = zod_1.z.string().min(1).max(40);
const AuthorSchema = zod_1.z.string().min(1).max(256);
const OriginSchema = zod_1.z.string().min(1).max(200);
const TitleSchema = zod_1.z.string().min(1).max(200);
const AmountSchema = zod_1.z.number().min(0).finite();
const CountSchema = zod_1.z.number().int().min(0);
const PercentSchema = zod_1.z.number().min(0).max(100);
const DurationSchema = zod_1.z.number().positive().max(exports.VIDEO_FORMAT_WORK_MAX_SECONDS);
const SubtitleLanguageSchema = zod_1.z.string().regex(/^[a-z]{2,3}(-[A-Z]{2})?$/);
exports.VideoFormatSecondSchema = zod_1.z.number().min(0).max(exports.VIDEO_FORMAT_WORK_MAX_SECONDS);
/** The engine checks endS >= startS. */
exports.VideoFormatSpanSchema = zod_1.z.strictObject({
    startS: exports.VideoFormatSecondSchema,
    endS: exports.VideoFormatSecondSchema,
});
exports.VideoFormatWorkKindSchema = zod_1.z.enum(['opera', 'nostra-puntata']);
exports.VideoFormatMeasureStatusSchema = zod_1.z.enum(['da-misurare', 'in-corso', 'misurata', 'fallita']);
/** Two works are comparable when measured with the same tool and version. */
exports.VideoFormatToolSchema = zod_1.z.strictObject({
    id: zod_1.z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/),
    version: zod_1.z.number().int().min(1),
});
exports.VideoFormatPublicSourceSchema = zod_1.z.strictObject({
    // 'file-caricato': a public work uploaded by a person when its page cannot be downloaded.
    method: zod_1.z.enum(['scarico-pubblico', 'nostro-montato', 'file-caricato']),
    origin: OriginSchema,
    url: zod_1.z.url().max(2000).nullable(),
    takenAt: TimestampSchema,
    takenBy: AuthorSchema,
});
/** A protected work arrives as a browser package: there is no address to fetch. */
exports.VideoFormatProtectedSourceSchema = zod_1.z.strictObject({
    method: zod_1.z.literal('pacchetto-browser'),
    origin: OriginSchema,
    takenAt: TimestampSchema,
    takenBy: AuthorSchema,
    packageDigest: format_brief_js_1.VideoFormatDigestSchema,
});
/** Option order is the order of the timeline tracks. */
exports.VideoFormatTrackKindSchema = zod_1.z.enum([
    'fotogrammi', 'forma-onda', 'spettro', 'pause', 'chi-parla', 'battute-risate', 'musica',
]);
exports.VideoFormatTrackSourceSchema = zod_1.z.enum(['audio', 'fotogrammi', 'trascrizione', 'sottotitoli']);
exports.VideoFormatEventKindSchema = zod_1.z.enum(['piano', 'pausa', 'parlato', 'battuta', 'risata', 'musica']);
exports.VideoFormatSpeakerIdSchema = zod_1.z.string().regex(/^voce-[0-9]{1,2}$/);
/** A bare file name, never a path. */
exports.VideoFormatImageNameSchema = zod_1.z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}\.(png|jpg)$/);
exports.VideoFormatTrackEventSchema = zod_1.z.strictObject({
    startS: exports.VideoFormatSecondSchema,
    endS: exports.VideoFormatSecondSchema,
    kind: exports.VideoFormatEventKindSchema,
    speakerId: exports.VideoFormatSpeakerIdSchema.nullable(),
    frame: exports.VideoFormatImageNameSchema.nullable(),
});
exports.VideoFormatTrackImageSchema = zod_1.z.strictObject({
    name: exports.VideoFormatImageNameSchema,
    fromS: exports.VideoFormatSecondSchema,
    toS: exports.VideoFormatSecondSchema,
    widthPx: zod_1.z.number().int().min(1).max(20000),
    heightPx: zod_1.z.number().int().min(1).max(4000),
});
exports.VideoFormatMeasuredTrackSchema = zod_1.z.strictObject({
    status: zod_1.z.enum(['misurata', 'da-misurare', 'fallita']),
    source: exports.VideoFormatTrackSourceSchema.nullable(),
    events: zod_1.z.array(exports.VideoFormatTrackEventSchema).max(exports.VIDEO_FORMAT_TRACK_MAX_EVENTS),
    images: zod_1.z.array(exports.VideoFormatTrackImageSchema).max(200),
    bandHz: zod_1.z.strictObject({
        minHz: zod_1.z.number().positive().finite(),
        maxHz: zod_1.z.number().positive().finite(),
    }).nullable(),
    minPauseS: zod_1.z.number().positive().finite().nullable(),
});
exports.VideoFormatAbsentTrackSchema = zod_1.z.strictObject({
    status: zod_1.z.literal('assente-opera-protetta'),
});
exports.VideoFormatPublicTracksSchema = zod_1.z.strictObject({
    fotogrammi: exports.VideoFormatMeasuredTrackSchema,
    formaOnda: exports.VideoFormatMeasuredTrackSchema,
    spettro: exports.VideoFormatMeasuredTrackSchema,
    pause: exports.VideoFormatMeasuredTrackSchema,
    chiParla: exports.VideoFormatMeasuredTrackSchema,
    battuteRisate: exports.VideoFormatMeasuredTrackSchema,
    musica: exports.VideoFormatMeasuredTrackSchema,
});
/** A protected work has no audio tracks: protections are never bypassed. */
exports.VideoFormatProtectedTracksSchema = exports.VideoFormatPublicTracksSchema.extend({
    formaOnda: exports.VideoFormatAbsentTrackSchema,
    spettro: exports.VideoFormatAbsentTrackSchema,
    musica: exports.VideoFormatAbsentTrackSchema,
});
exports.VideoFormatSpeakerSchema = zod_1.z.strictObject({
    id: exports.VideoFormatSpeakerIdSchema,
    label: zod_1.z.string().min(1).max(80),
    name: zod_1.z.string().min(1).max(80).nullable(),
    nameSource: zod_1.z.enum(['sottotitoli', 'scritto-da-te']).nullable(),
    speakingSeconds: AmountSchema,
    sharePct: PercentSchema,
});
exports.VideoFormatSpeakerPairSchema = zod_1.z.strictObject({
    a: exports.VideoFormatSpeakerIdSchema,
    b: exports.VideoFormatSpeakerIdSchema,
    exchanges: CountSchema,
    sharePct: PercentSchema,
});
exports.VideoFormatSpeechPauseKindSchema = zod_1.z.enum(['muta', 'con-la-sala']);
/** Pauses of a voice that goes on talking; a change of voice is not one of them. */
exports.VideoFormatSpeechPausesSchema = zod_1.z.strictObject({
    minPauseS: zod_1.z.number().positive().finite(),
    silentCount: CountSchema,
    medianSilentSeconds: AmountSchema.nullable(),
    longestSilentSeconds: AmountSchema.nullable(),
    withRoomCount: CountSchema,
    medianWithRoomSeconds: AmountSchema.nullable(),
    /** Laughs that follow a silence closely, and how long that silence is: the pause before the joke. */
    beforeLaughCount: CountSchema,
    medianBeforeLaughSeconds: AmountSchema.nullable(),
    moments: zod_1.z.array(zod_1.z.strictObject({
        startS: exports.VideoFormatSecondSchema,
        endS: exports.VideoFormatSecondSchema,
        kind: exports.VideoFormatSpeechPauseKindSchema,
    })).max(exports.VIDEO_FORMAT_TRACK_MAX_EVENTS),
});
/** How the room answers; medianRestartSeconds counts from the start of the laugh. */
exports.VideoFormatRoomSchema = zod_1.z.strictObject({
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
/** Null means not measured, or "not there" for the cold open. */
exports.VideoFormatWorkMeasuresSchema = zod_1.z.strictObject({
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
    speakers: zod_1.z.array(exports.VideoFormatSpeakerSchema).max(exports.VIDEO_FORMAT_MAX_SPEAKERS),
    pairs: zod_1.z.array(exports.VideoFormatSpeakerPairSchema).max(exports.VIDEO_FORMAT_MAX_SPEAKER_PAIRS),
    /** Computed from the saved transcript when the work is read; absent or null: not computed, never zero. */
    speechPauses: exports.VideoFormatSpeechPausesSchema.nullable().optional(),
    room: exports.VideoFormatRoomSchema.nullable().optional(),
});
/** The measures that need the audio stay empty on a protected work. */
exports.VideoFormatProtectedMeasuresSchema = exports.VideoFormatWorkMeasuresSchema.extend({
    meanPauseBeforeLineSeconds: zod_1.z.null(),
    musicSharePct: zod_1.z.null(),
    speechPauses: zod_1.z.null().optional(),
    room: zod_1.z.null().optional(),
});
const workBase = {
    identity: capability_call_identity_js_1.CapabilityAgentScopeSchema,
    formatId: format_brief_js_1.VideoFormatIdSchema,
    workId: format_ricerche_js_1.VideoFormatWorkIdSchema,
    kind: exports.VideoFormatWorkKindSchema,
    title: TitleSchema,
    durationSeconds: DurationSchema,
    status: exports.VideoFormatMeasureStatusSchema,
    measuredWith: exports.VideoFormatToolSchema.nullable(),
    measuredAt: TimestampSchema.nullable(),
    revision: engine_js_1.VideoEngineRevisionSchema,
};
exports.VideoFormatPublicWorkSchema = zod_1.z.strictObject({
    ...workBase,
    access: zod_1.z.literal('pubblica'),
    source: exports.VideoFormatPublicSourceSchema,
    tracks: exports.VideoFormatPublicTracksSchema,
    measures: exports.VideoFormatWorkMeasuresSchema.nullable(),
});
exports.VideoFormatProtectedWorkSchema = zod_1.z.strictObject({
    ...workBase,
    access: zod_1.z.literal('protetta'),
    source: exports.VideoFormatProtectedSourceSchema,
    tracks: exports.VideoFormatProtectedTracksSchema,
    measures: exports.VideoFormatProtectedMeasuresSchema.nullable(),
});
exports.VideoFormatWorkSchema = zod_1.z.discriminatedUnion('access', [
    exports.VideoFormatPublicWorkSchema,
    exports.VideoFormatProtectedWorkSchema,
]);
exports.VideoFormatWorkSummarySchema = zod_1.z.strictObject({
    workId: format_ricerche_js_1.VideoFormatWorkIdSchema,
    kind: exports.VideoFormatWorkKindSchema,
    title: TitleSchema,
    access: format_ricerche_js_1.VideoFormatWorkAccessSchema,
    origin: OriginSchema,
    durationSeconds: DurationSchema,
    measuredSeconds: AmountSchema,
    status: exports.VideoFormatMeasureStatusSchema,
    tracksMeasured: zod_1.z.number().int().min(0).max(exports.VideoFormatTrackKindSchema.options.length),
});
exports.VideoFormatWorkDownloadFailureSchema = zod_1.z.enum([
    'url_non_valida', 'host_non_risolto', 'rete_interna', 'tempo_scaduto',
    'troppi_redirect', 'errore_http', 'non_e_un_video', 'sito_non_ammesso',
    'pagina_non_scaricabile', 'video_troppo_grande', 'video_troppo_lungo',
    'scarico_fallito', 'limiti_non_validi', 'niente_audio', 'errore_interno',
]);
exports.VideoFormatWorkPreparationSchema = zod_1.z.discriminatedUnion('state', [
    zod_1.z.strictObject({
        workId: format_ricerche_js_1.VideoFormatWorkIdSchema,
        state: zod_1.z.literal('in-corso'),
    }),
    zod_1.z.strictObject({
        workId: format_ricerche_js_1.VideoFormatWorkIdSchema,
        state: zod_1.z.literal('fallita'),
        failure: exports.VideoFormatWorkDownloadFailureSchema,
    }),
]);
exports.VideoFormatWorkListSchema = zod_1.z.strictObject({
    formatId: format_brief_js_1.VideoFormatIdSchema,
    works: zod_1.z.array(exports.VideoFormatWorkSummarySchema).max(exports.VIDEO_FORMAT_MAX_MEASURED_WORKS),
    /** Selected public works not downloaded yet; absent from engines before this field */
    preparations: zod_1.z.array(exports.VideoFormatWorkPreparationSchema).max(format_ricerche_js_1.VIDEO_FORMAT_MAX_SELECTED_WORKS).optional(),
});
exports.VideoFormatWorkRefusalSchema = zod_1.z.enum([
    'format_sconosciuto', 'opera_sconosciuta', 'opera_non_scelta', 'misura_mancante',
    'immagine_sconosciuta', 'motore_non_disponibile',
]);
/** Bounds the subtitles of one package to a manifest that stays reviewable. */
exports.VIDEO_FORMAT_PACKAGE_MAX_CUES = 5000;
/** One frame every two seconds over a 20 minute episode. */
exports.VIDEO_FORMAT_PACKAGE_MAX_FRAMES = 600;
/** A still picture taken from a screen fits well within this; each frame is uploaded alone. */
exports.VIDEO_FORMAT_PACKAGE_FRAME_MAX_BYTES = 2 * 1024 * 1024;
/** A frame is a still image: no video or audio type is ever accepted. */
exports.VIDEO_FORMAT_PACKAGE_FRAME_MEDIA_TYPES = exports.VIDEO_FORMAT_IMAGE_MEDIA_TYPES;
exports.VideoFormatSubtitleCueSchema = zod_1.z.strictObject({
    startS: exports.VideoFormatSecondSchema,
    endS: exports.VideoFormatSecondSchema,
    text: zod_1.z.string().min(1).max(500),
    /** Who speaks, when the subtitles say it. */
    speaker: zod_1.z.string().min(1).max(80).nullable(),
});
exports.VideoFormatPackageFrameSchema = zod_1.z.strictObject({
    name: exports.VideoFormatImageNameSchema,
    atS: exports.VideoFormatSecondSchema,
    sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/),
    bytes: zod_1.z.number().int().min(1).max(exports.VIDEO_FORMAT_PACKAGE_FRAME_MAX_BYTES),
    mediaType: zod_1.z.enum(exports.VIDEO_FORMAT_PACKAGE_FRAME_MEDIA_TYPES),
    widthPx: zod_1.z.number().int().min(1).max(8000),
    heightPx: zod_1.z.number().int().min(1).max(8000),
});
/** The written procedure followed to take the package. */
exports.VideoFormatPackageProcedureSchema = zod_1.z.strictObject({
    id: zod_1.z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/),
    version: zod_1.z.number().int().min(1),
});
exports.VideoFormatPackageProvenanceSchema = zod_1.z.strictObject({
    service: zod_1.z.string().min(1).max(80),
    title: TitleSchema,
    capturedFrom: zod_1.z.literal('browser-di-chi-guarda'),
    capturedAt: TimestampSchema,
    capturedBy: AuthorSchema,
    procedure: exports.VideoFormatPackageProcedureSchema,
});
/**
 * Nessun campo per video o audio: le puntate protette non si scaricano e non si
 * registrano (Stefano, 12/12).
 */
exports.VideoFormatProtectedPackageDocumentSchema = zod_1.z.strictObject({
    durationSeconds: DurationSchema,
    provenance: exports.VideoFormatPackageProvenanceSchema,
    subtitles: zod_1.z.strictObject({
        language: SubtitleLanguageSchema,
        cues: zod_1.z.array(exports.VideoFormatSubtitleCueSchema).min(1).max(exports.VIDEO_FORMAT_PACKAGE_MAX_CUES),
    }),
    frames: zod_1.z.array(exports.VideoFormatPackageFrameSchema).min(1).max(exports.VIDEO_FORMAT_PACKAGE_MAX_FRAMES),
});
/** The stored package: the engine refuses black frames and counts them. */
exports.VideoFormatProtectedPackageSchema = exports.VideoFormatProtectedPackageDocumentSchema.extend({
    formatId: format_brief_js_1.VideoFormatIdSchema,
    workId: format_ricerche_js_1.VideoFormatWorkIdSchema,
    digest: format_brief_js_1.VideoFormatDigestSchema,
    recordedAt: TimestampSchema,
    framesReceived: CountSchema,
    framesRejectedBlack: CountSchema,
});
exports.VideoFormatPackageRefusalSchema = zod_1.z.enum([
    'format_sconosciuto', 'opera_sconosciuta', 'opera_non_protetta', 'pacchetto_doppio',
    'pacchetto_incompleto', 'fotogramma_sconosciuto', 'fotogramma_diverso', 'fotogramma_nero',
    'motore_non_disponibile',
]);
/** The one slot of our own episode in a format; measured with the same tool as the works. */
exports.VIDEO_FORMAT_OUR_WORK_ID = 'nostra-puntata';
exports.VIDEO_FORMAT_UPLOAD_MEDIA_TYPES = ['video/mp4'];
/** Same ceiling as the footage upload, already carried by cap-video. */
exports.VIDEO_FORMAT_UPLOAD_MAX_BYTES = footage_js_1.VIDEO_FOOTAGE_MAX_BYTES;
exports.VideoFormatWorkUploadQuerySchema = format_brief_js_1.VideoFormatScopeQuerySchema.extend({
    title: TitleSchema,
}).strict();
exports.VideoFormatWorkUploadRefusalSchema = zod_1.z.enum([
    'format_sconosciuto', 'scelta_mancante', 'opera_non_ammessa', 'opera_gia_caricata',
    'video_non_valido', 'video_troppo_lungo', 'niente_audio', 'motore_non_disponibile',
]);
/** Leaves room for the frame list inside a 1 MiB body. */
exports.VIDEO_FORMAT_CAPTURE_SUBTITLES_MAX_CHARS = 900_000;
exports.VideoFormatCaptureFrameSchema = zod_1.z.strictObject({
    fileName: zod_1.z.string().min(1).max(200),
    bytes: exports.VideoFormatPackageFrameSchema.shape.bytes,
    sha256: exports.VideoFormatPackageFrameSchema.shape.sha256,
    mediaType: exports.VideoFormatPackageFrameSchema.shape.mediaType,
    widthPx: exports.VideoFormatPackageFrameSchema.shape.widthPx,
    heightPx: exports.VideoFormatPackageFrameSchema.shape.heightPx,
});
/** Where each frame's second comes from: written in the file name, or one every N seconds in name order. */
exports.VideoFormatCaptureFrameTimesSchema = zod_1.z.discriminatedUnion('from', [
    zod_1.z.strictObject({ from: zod_1.z.literal('nome') }),
    zod_1.z.strictObject({
        from: zod_1.z.literal('intervallo'),
        everyS: zod_1.z.number().min(0.5).max(60),
        startS: exports.VideoFormatSecondSchema,
    }),
]);
exports.VideoFormatPackageFromCaptureRequestSchema = zod_1.z.strictObject({
    service: zod_1.z.string().min(1).max(80),
    title: TitleSchema,
    durationSeconds: DurationSchema,
    language: SubtitleLanguageSchema,
    subtitles: zod_1.z.strictObject({
        fileName: zod_1.z.string().regex(/\.(vtt|srt)$/i).max(200),
        text: zod_1.z.string().min(1).max(exports.VIDEO_FORMAT_CAPTURE_SUBTITLES_MAX_CHARS),
    }),
    frames: zod_1.z.array(exports.VideoFormatCaptureFrameSchema).min(1).max(exports.VIDEO_FORMAT_PACKAGE_MAX_FRAMES),
    frameTimes: exports.VideoFormatCaptureFrameTimesSchema,
});
/** The browser uploads each file under the name the studio gave it. */
exports.VideoFormatPackageFromCaptureResultSchema = zod_1.z.strictObject({
    package: exports.VideoFormatProtectedPackageSchema,
    frameNames: zod_1.z.array(zod_1.z.strictObject({
        fileName: zod_1.z.string().min(1).max(200),
        name: exports.VideoFormatImageNameSchema,
    })).max(exports.VIDEO_FORMAT_PACKAGE_MAX_FRAMES),
});
exports.VideoFormatCaptureRefusalSchema = zod_1.z.enum([
    'sottotitoli_non_leggibili', 'sottotitoli_vuoti', 'tempo_del_fotogramma_mancante',
    'fotogrammi_fuori_durata', 'fotogrammi_stesso_secondo', 'durata_troppo_corta',
]);
/** The written procedure the studio page shows; the studio stamps it on the package. */
exports.VIDEO_FORMAT_CAPTURE_PROCEDURE = { id: 'ov-ril-8881', version: 1 };
/** The only kind of audio served when listening to a point of a public work. */
exports.VIDEO_FORMAT_LISTEN_MEDIA_TYPES = ['audio/mpeg'];
/** Picture and sound are measured by the engine; speech by the paid transcription service. */
exports.VideoFormatMeasurePartSchema = zod_1.z.enum(['immagine', 'audio', 'parlato']);
/** An unknown tariff is null, never a zero-cost placeholder. */
exports.VideoFormatMeasurePartQuoteSchema = zod_1.z.strictObject({
    estimatedUsd: AmountSchema.nullable(),
    paid: zod_1.z.boolean(),
    /** true: the speech of this same audio is already saved from an earlier run; nothing is spent again and estimatedUsd is 0. */
    alreadyPaid: zod_1.z.boolean().optional(),
});
exports.VideoFormatMeasureQuoteRequestSchema = zod_1.z.strictObject({
    selectionRevision: engine_js_1.VideoEngineRevisionSchema,
});
/** The cap per work comes from the engine; audio is null on a protected work. */
exports.VideoFormatMeasureQuoteSchema = zod_1.z.strictObject({
    id: engine_js_1.VideoEngineIdSchema,
    workId: format_ricerche_js_1.VideoFormatWorkIdSchema,
    selectionRevision: engine_js_1.VideoEngineRevisionSchema,
    durationSeconds: DurationSchema,
    parts: zod_1.z.strictObject({
        immagine: exports.VideoFormatMeasurePartQuoteSchema,
        audio: exports.VideoFormatMeasurePartQuoteSchema.nullable(),
        parlato: exports.VideoFormatMeasurePartQuoteSchema,
    }),
    estimatedUsd: AmountSchema.nullable(),
    capUsd: zod_1.z.number().positive().finite(),
    tariffDate: zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    tariffFresh: zod_1.z.boolean(),
    expiresAt: TimestampSchema,
});
exports.VideoFormatMeasureStartRequestSchema = zod_1.z.strictObject({
    quoteId: engine_js_1.VideoEngineIdSchema,
    selectionRevision: engine_js_1.VideoEngineRevisionSchema,
    approvedUsd: zod_1.z.number().positive().finite(),
    approvedBy: AuthorSchema,
});
exports.VideoFormatMeasurePartStatusSchema = zod_1.z.enum(['da-fare', 'in-corso', 'fatta', 'fallita']);
/** A stored measure always carries the approval of its spend. */
exports.VideoFormatMeasureRunSchema = zod_1.z.strictObject({
    formatId: format_brief_js_1.VideoFormatIdSchema,
    workId: format_ricerche_js_1.VideoFormatWorkIdSchema,
    selectionRevision: engine_js_1.VideoEngineRevisionSchema,
    approval: format_ricerche_js_1.VideoFormatResearchApprovalSchema,
    status: exports.VideoFormatMeasureStatusSchema,
    parts: zod_1.z.strictObject({
        immagine: exports.VideoFormatMeasurePartStatusSchema,
        audio: exports.VideoFormatMeasurePartStatusSchema.nullable(),
        parlato: exports.VideoFormatMeasurePartStatusSchema,
    }),
    spentUsd: AmountSchema.nullable(),
    error: zod_1.z.string().min(1).max(300).nullable(),
    startedAt: TimestampSchema,
    finishedAt: TimestampSchema.nullable(),
});
/** Seconds as text because they travel in the query. */
const ListenSecondSchema = zod_1.z.string().regex(/^\d{1,5}(\.\d{1,3})?$/);
/** The engine refuses a protected work and a stretch over 60 seconds. */
exports.VideoFormatListenQuerySchema = zod_1.z.strictObject({
    ...capability_call_identity_js_1.CapabilityAgentScopeSchema.shape,
    fromS: ListenSecondSchema,
    toS: ListenSecondSchema,
});
exports.VideoFormatMeasureRefusalSchema = zod_1.z.enum([
    'format_sconosciuto', 'opera_sconosciuta', 'opera_non_scelta', 'scelta_cambiata',
    'preventivo_scaduto', 'preventivo_diverso', 'spesa_non_approvata', 'tetto_superato',
    'tariffa_scaduta', 'misura_gia_avviata', 'chiave_mancante', 'niente_audio',
    'motore_non_disponibile',
]);
/** The engine is missing a non-secret setting of the measure; a separate enum so that consumers that map every measure refusal keep compiling. */
exports.VideoFormatMeasureSetupRefusalSchema = zod_1.z.enum(['tetto_mancante']);
//# sourceMappingURL=format-opera.js.map