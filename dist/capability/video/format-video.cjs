"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideoMeasuredVideoRefusalSchema = exports.VideoMeasuredVideoListSchema = exports.VideoMeasuredVideoSchema = exports.VideoMeasuredVideoStateSchema = exports.VideoMeasuredVideoCreateRequestSchema = exports.VideoMeasuredVideoSourceSchema = exports.VIDEO_MEASURED_MAX_VIDEOS = exports.VIDEO_MEASURED_WORK_ID = void 0;
const zod_1 = require("zod");
const capability_call_identity_js_1 = require("../capability-call-identity.cjs");
const engine_js_1 = require("./engine.cjs");
const format_brief_js_1 = require("./format-brief.cjs");
const format_opera_js_1 = require("./format-opera.cjs");
const preset_da_video_js_1 = require("./preset-da-video.cjs");
/** The only work of a measured video: every work route is called with this id. */
exports.VIDEO_MEASURED_WORK_ID = 'video';
/** Bounds the videos one agent measures without a format; formats have their own limit. */
exports.VIDEO_MEASURED_MAX_VIDEOS = 50;
const TitleSchema = zod_1.z.string().min(1).max(120);
const TimestampSchema = zod_1.z.string().min(1).max(40);
/** A link leads to a public page; a file is sent afterwards with the work upload route. */
exports.VideoMeasuredVideoSourceSchema = zod_1.z.discriminatedUnion('kind', [
    zod_1.z.strictObject({ kind: zod_1.z.literal('link'), url: preset_da_video_js_1.VideoPresetVideoUrlSchema }),
    zod_1.z.strictObject({ kind: zod_1.z.literal('file') }),
]);
exports.VideoMeasuredVideoCreateRequestSchema = zod_1.z.strictObject({
    requestedBy: zod_1.z.string().min(1).max(256),
    title: TitleSchema,
    source: exports.VideoMeasuredVideoSourceSchema,
    /** Absent: every analysis. */
    profile: format_brief_js_1.VideoAnalysisProfileRefSchema.optional(),
});
exports.VideoMeasuredVideoStateSchema = zod_1.z.enum([
    'attesa-file', 'in-scarico', 'scarico-fallito', ...format_opera_js_1.VideoFormatMeasureStatusSchema.options,
]);
/** A video measured without brief nor researches. Its id is the formatId of every work and measure route. */
exports.VideoMeasuredVideoSchema = zod_1.z.strictObject({
    id: format_brief_js_1.VideoFormatIdSchema,
    identity: capability_call_identity_js_1.CapabilityAgentScopeSchema,
    title: TitleSchema,
    workId: zod_1.z.literal(exports.VIDEO_MEASURED_WORK_ID),
    /** Sent back in the quote and start of the measure. */
    selectionRevision: engine_js_1.VideoEngineRevisionSchema,
    source: exports.VideoMeasuredVideoSourceSchema,
    profile: format_brief_js_1.VideoAnalysisProfileRefSchema,
    state: exports.VideoMeasuredVideoStateSchema,
    /** Set only with `scarico-fallito`. */
    failure: format_opera_js_1.VideoFormatWorkDownloadFailureSchema.nullable(),
    durationSeconds: format_opera_js_1.VideoFormatWorkSchema.options[0].shape.durationSeconds.nullable(),
    spentUsd: zod_1.z.number().min(0).finite(),
    createdAt: TimestampSchema,
    updatedAt: TimestampSchema,
});
exports.VideoMeasuredVideoListSchema = zod_1.z.strictObject({
    videos: zod_1.z.array(exports.VideoMeasuredVideoSchema).max(exports.VIDEO_MEASURED_MAX_VIDEOS),
});
exports.VideoMeasuredVideoRefusalSchema = zod_1.z.enum(['troppi_video', 'profilo_sconosciuto', 'motore_non_disponibile']);
//# sourceMappingURL=format-video.js.map