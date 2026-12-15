"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.officinaVideoLongChaptersPutContract = exports.officinaVideoLongDossierGetContract = exports.officinaVideoLongDossierPutContract = exports.officinaVideoLongResearchGetContract = exports.officinaVideoLongResearchStartContract = exports.officinaVideoLongCostGetContract = exports.officinaVideoLongDraftApproveContract = exports.officinaVideoLongDraftGetContract = exports.officinaVideoLongDraftPutContract = exports.officinaVideoLongGetContract = exports.officinaVideoLongListContract = exports.officinaVideoLongCreateContract = exports.officinaVideoUserPresetSaveContract = exports.officinaVideoUserPresetGetContract = exports.officinaVideoUserPresetListContract = exports.officinaVideoPresetFromVideoJobGetContract = exports.officinaVideoPresetFromVideoStartContract = exports.officinaVideoModelFrameApproveContract = exports.officinaVideoModelFrameContract = exports.officinaVideoModelStateContract = exports.officinaVideoModelRegiaApplyContract = exports.officinaVideoOutfitProductionCreateContract = exports.officinaVideoModelProductionCreateContract = exports.officinaVideoEnvironmentApproveContract = exports.officinaVideoEnvironmentAngleGetContract = exports.officinaVideoEnvironmentAngleAddContract = exports.officinaVideoEnvironmentVersionCreateContract = exports.officinaVideoEnvironmentGetContract = exports.officinaVideoEnvironmentListContract = exports.officinaVideoEnvironmentCreateContract = exports.officinaVideoModelApproveContract = exports.officinaVideoModelRefGetContract = exports.officinaVideoModelRefAddContract = exports.officinaVideoModelVersionCreateContract = exports.officinaVideoModelOutfitStyleContract = exports.officinaVideoModelGetContract = exports.officinaVideoModelListContract = exports.officinaVideoModelCreateContract = exports.officinaVideoFootageListContract = exports.officinaVideoFootageJobGetContract = exports.officinaVideoFootageAddContract = exports.officinaVideoMediaContract = exports.officinaVideoStoryEstimateContract = exports.officinaVideoStoryContract = exports.officinaVideoRunContract = exports.officinaVideoApproveContract = exports.officinaVideoPlanContract = exports.officinaVideoProjectGetContract = exports.officinaVideoHealthContract = exports.officinaVideoJobContract = void 0;
exports.officinaVideoFormatReadingsPutContract = exports.officinaVideoFormatPackageGetContract = exports.officinaVideoFormatPackageFramePutContract = exports.officinaVideoFormatPackagePutContract = exports.officinaVideoFormatWorkListenContract = exports.officinaVideoFormatWorkImageGetContract = exports.officinaVideoFormatMeasureGetContract = exports.officinaVideoFormatMeasureStartContract = exports.officinaVideoFormatMeasureQuoteContract = exports.officinaVideoFormatWorkDownloadRetryContract = exports.officinaVideoFormatWorkGetContract = exports.officinaVideoFormatWorkListContract = exports.officinaVideoFormatSelectionGetContract = exports.officinaVideoFormatSelectionPutContract = exports.officinaVideoFormatComparisonGetContract = exports.officinaVideoFormatComparisonPutContract = exports.officinaVideoFormatResearchReportGetContract = exports.officinaVideoFormatResearchFailurePutContract = exports.officinaVideoFormatResearchLaunchPutContract = exports.officinaVideoFormatResearchReportPutContract = exports.officinaVideoFormatResearchGetContract = exports.officinaVideoFormatResearchManualStartContract = exports.officinaVideoFormatResearchStartContract = exports.officinaVideoFormatResearchQuoteContract = exports.officinaVideoFormatBriefPutContract = exports.officinaVideoFormatGetContract = exports.officinaVideoFormatListContract = exports.officinaVideoFormatCreateContract = exports.officinaVideoTariffConfirmContract = exports.officinaVideoTariffListContract = exports.officinaVideoMeasuredVideoGetContract = exports.officinaVideoMeasuredVideoListContract = exports.officinaVideoMeasuredVideoCreateContract = exports.officinaVideoAnalysisProfilePutContract = exports.officinaVideoAnalysisCatalogGetContract = exports.officinaVideoLongVideoFileGetContract = exports.officinaVideoLongVideoGetContract = exports.officinaVideoLongJoinContract = exports.officinaVideoLongChapterFrameImageGetContract = exports.officinaVideoLongChapterFramesApproveContract = exports.officinaVideoLongChapterFramesGetContract = exports.officinaVideoLongRunStartContract = exports.officinaVideoLongRunQuoteContract = exports.officinaVideoLongProductionGetContract = exports.officinaVideoLongProductionSettingsPutContract = exports.officinaVideoLongFramesApproveContract = exports.officinaVideoLongFramesGetContract = exports.officinaVideoLongFramesPutContract = exports.officinaVideoLongChaptersApproveContract = exports.officinaVideoLongChaptersGetContract = void 0;
exports.officinaVideoFormatRuleDecideContract = exports.officinaVideoFormatSaidRuleAddContract = exports.officinaVideoFormatBibleGetContract = exports.officinaVideoFormatPackageFromCaptureContract = exports.officinaVideoFormatWorkUploadPutContract = exports.officinaVideoFormatReadingDeliveryPutContract = exports.officinaVideoFormatReadingFailurePutContract = exports.officinaVideoFormatReadingLaunchPutContract = exports.officinaVideoFormatReadingRunGetContract = exports.officinaVideoFormatReadingStartContract = exports.officinaVideoFormatReadingQuoteContract = exports.officinaVideoFormatReadingMandatesGetContract = exports.officinaVideoFormatWorksComparisonGetContract = exports.officinaVideoFormatReadingsGetContract = void 0;
const format_regole_js_1 = require("../../capability/video/format-regole.cjs");
const format_letture_js_1 = require("../../capability/video/format-letture.cjs");
const format_letture_giro_js_1 = require("../../capability/video/format-letture-giro.cjs");
const format_ricerche_js_1 = require("../../capability/video/format-ricerche.cjs");
const format_opera_js_1 = require("../../capability/video/format-opera.cjs");
const analisi_js_1 = require("../../capability/video/analisi.cjs");
const format_video_js_1 = require("../../capability/video/format-video.cjs");
const listino_js_1 = require("../../capability/video/listino.cjs");
const format_brief_js_1 = require("../../capability/video/format-brief.cjs");
const zod_1 = require("zod");
const lungo_fotogrammi_js_1 = require("../../capability/video/lungo-fotogrammi.cjs");
const lungo_produzione_js_1 = require("../../capability/video/lungo-produzione.cjs");
const lungo_ricerca_js_1 = require("../../capability/video/lungo-ricerca.cjs");
const lungo_js_1 = require("../../capability/video/lungo.cjs");
const lungo_bozza_js_1 = require("../../capability/video/lungo-bozza.cjs");
const costo_passi_js_1 = require("../../capability/video/costo-passi.cjs");
const story_js_1 = require("../../capability/video/story.cjs");
const engine_js_1 = require("../../capability/video/engine.cjs");
const footage_js_1 = require("../../capability/video/footage.cjs");
const modella_js_1 = require("../../capability/video/modella.cjs");
const ambiente_js_1 = require("../../capability/video/ambiente.cjs");
const abito_js_1 = require("../../capability/video/abito.cjs");
const produzione_modella_js_1 = require("../../capability/video/produzione-modella.cjs");
const preset_da_video_js_1 = require("../../capability/video/preset-da-video.cjs");
const regia_js_1 = require("../../capability/video/regia.cjs");
const abito_stile_js_1 = require("../../capability/video/abito-stile.cjs");
/** cap-video -> Officina video engine. Internal calls only, authenticated with INTERNAL_SECRET_HEADER. */
exports.officinaVideoJobContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/jobs',
    paramsSchema: zod_1.z.object({}).strict(),
    requestSchema: engine_js_1.VideoEngineJobSchema,
    responseSchema: engine_js_1.VideoEngineJobResponseSchema,
};
/** cap-video -> Officina video engine health probe. Internal calls only, authenticated with INTERNAL_SECRET_HEADER. */
exports.officinaVideoHealthContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    responseSchema: engine_js_1.VideoEngineHealthSchema,
    responseStatus: 200,
    method: 'GET',
    path: '/api/health',
    paramsSchema: zod_1.z.object({}).strict(),
};
/** cap-video -> engine: read one project. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoProjectGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/projects/:engineProjectId',
    paramsSchema: zod_1.z.object({ engineProjectId: engine_js_1.VideoEngineProjectSchema.shape.id }).strict(),
    responseSchema: engine_js_1.VideoEngineProjectSchema,
};
/** cap-video -> engine: write the plan of a project. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoPlanContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/projects/:engineProjectId/plan',
    paramsSchema: zod_1.z.object({ engineProjectId: engine_js_1.VideoEngineProjectSchema.shape.id }).strict(),
    requestSchema: engine_js_1.VideoEngineRoutePlanRequestSchema,
    responseSchema: engine_js_1.VideoEngineProjectSchema,
    responseStatus: 200,
};
/** cap-video -> engine: approve a stage at the revision that was shown. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoApproveContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/projects/:engineProjectId/approve',
    paramsSchema: zod_1.z.object({ engineProjectId: engine_js_1.VideoEngineProjectSchema.shape.id }).strict(),
    requestSchema: engine_js_1.VideoEngineRouteApproveRequestSchema,
    responseSchema: engine_js_1.VideoEngineProjectSchema,
    responseStatus: 200,
};
/** cap-video -> engine: start a production stage (asynchronous, 202). Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoRunContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/projects/:engineProjectId/run',
    paramsSchema: zod_1.z.object({ engineProjectId: engine_js_1.VideoEngineProjectSchema.shape.id }).strict(),
    requestSchema: engine_js_1.VideoEngineRouteRunRequestSchema,
    responseSchema: engine_js_1.VideoEngineProjectSchema,
    responseStatus: 202,
};
/**
 * cap-video -> engine: produce the story of a preset (voice, lip sync, graphic capture, montage) from the approved
 * regia. Asynchronous (202) and idempotent on `revision`; the state is read with GET project. Internal, INTERNAL_SECRET_HEADER.
 */
exports.officinaVideoStoryContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/projects/:engineProjectId/story',
    paramsSchema: zod_1.z.object({ engineProjectId: engine_js_1.VideoEngineProjectSchema.shape.id }).strict(),
    requestSchema: story_js_1.VideoEngineStoryRequestSchema,
    responseStatus: 202,
};
/**
 * cap-video -> engine: upper estimate of a story, before email 1. Same body as the story (validated by the same contract),
 * no side effect, nothing paid: answers the figure the story start compares with the budget. Internal, INTERNAL_SECRET_HEADER.
 */
exports.officinaVideoStoryEstimateContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/projects/:engineProjectId/story/estimate',
    paramsSchema: zod_1.z.object({ engineProjectId: engine_js_1.VideoEngineProjectSchema.shape.id }).strict(),
    requestSchema: story_js_1.VideoEngineStoryRequestSchema,
    responseSchema: story_js_1.VideoEngineStoryEstimateSchema,
    responseStatus: 200,
};
/** cap-video -> engine: one media file of a project. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoMediaContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    pathSchema: engine_js_1.VideoEngineMediaPathSchema,
};
/**
 * cap-video -> engine: add one shot to the footage archive. The body is the video itself (binary), the metadata and the
 * identity are in the query. Checks that are fast answer now (422 with the reason in `code`, e.g. a duplicate); the rest
 * runs in a job (202 + id), read with GET job. Internal, INTERNAL_SECRET_HEADER.
 */
exports.officinaVideoFootageAddContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    rejectedSchema: footage_js_1.VideoEngineFootageRejectedSchema,
    method: 'POST',
    path: '/api/footage',
    paramsSchema: zod_1.z.object({}).strict(),
    querySchema: footage_js_1.VideoFootageAddQuerySchema,
    bodyMediaTypes: footage_js_1.VIDEO_FOOTAGE_MEDIA_TYPES,
    maxBodyBytes: footage_js_1.VIDEO_FOOTAGE_MAX_BYTES,
    responseSchema: footage_js_1.VideoFootageJobAcceptedSchema,
    responseStatus: 202,
};
/** cap-video -> engine: state of one footage job. The job of another tenant is 404. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFootageJobGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/footage/jobs/:jobId',
    paramsSchema: zod_1.z.object({ jobId: footage_js_1.VideoFootageJobIdSchema }).strict(),
    querySchema: footage_js_1.VideoFootageJobQuerySchema,
    responseSchema: footage_js_1.VideoFootageJobSchema,
    responseStatus: 200,
};
/**
 * cap-video -> engine: the footage archive of one person of the tenant. A person without an archive is `shots: []`.
 * Internal, INTERNAL_SECRET_HEADER only.
 */
exports.officinaVideoFootageListContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/footage',
    paramsSchema: zod_1.z.object({}).strict(),
    querySchema: footage_js_1.VideoFootageListQuerySchema,
    responseSchema: footage_js_1.VideoFootageListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: model Create. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
exports.officinaVideoModelCreateContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/modelle',
    paramsSchema: zod_1.z.object({}).strict(),
    querySchema: modella_js_1.VideoModelScopeQuerySchema,
    requestSchema: modella_js_1.VideoModelCreateRequestSchema,
    responseSchema: modella_js_1.VideoModelSchema,
    responseStatus: 201,
};
/** cap-video -> engine: model List. An empty scope returns models: []. Internal, INTERNAL_SECRET_HEADER only. */
exports.officinaVideoModelListContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/modelle',
    paramsSchema: zod_1.z.object({}).strict(),
    querySchema: modella_js_1.VideoModelScopeQuerySchema,
    responseSchema: modella_js_1.VideoModelListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: model Get. A model belonging to another tenant or agent is 404. Internal, INTERNAL_SECRET_HEADER only. */
exports.officinaVideoModelGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/modelle/:modelId',
    paramsSchema: zod_1.z.object({ modelId: modella_js_1.VideoModelIdSchema }).strict(),
    querySchema: modella_js_1.VideoModelScopeQuerySchema,
    responseSchema: modella_js_1.VideoModelSchema,
    responseStatus: 200,
};
/**
 * cap-video -> engine: compose an outfit in the imported character's style, without creating a resource.
 * Errors use VideoEngineErrorSchema.code: non_da_parallel, richiesta_non_valida, modello_non_trovato.
 * A model belonging to another tenant or agent is 404. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only.
 */
exports.officinaVideoModelOutfitStyleContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/modelle/:modelId/abito-stile',
    paramsSchema: zod_1.z.object({ modelId: modella_js_1.VideoModelIdSchema }).strict(),
    querySchema: modella_js_1.VideoModelScopeQuerySchema,
    requestSchema: abito_stile_js_1.VideoOutfitStyleRequestSchema,
    responseSchema: abito_stile_js_1.VideoOutfitStyleResultSchema,
    responseStatus: 200,
};
/** cap-video -> engine: model VersionCreate. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
exports.officinaVideoModelVersionCreateContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/modelle/:modelId/versioni',
    paramsSchema: zod_1.z.object({ modelId: modella_js_1.VideoModelIdSchema }).strict(),
    querySchema: modella_js_1.VideoModelScopeQuerySchema,
    requestSchema: modella_js_1.VideoModelVersionCreateRequestSchema,
    responseSchema: modella_js_1.VideoModelVersionSchema,
    responseStatus: 201,
};
/** cap-video -> engine: model RefAdd. The image is binary; identity and kind are in the query. Internal, INTERNAL_SECRET_HEADER only. */
exports.officinaVideoModelRefAddContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/modelle/:modelId/versioni/:version/riferimenti',
    paramsSchema: zod_1.z.object({ modelId: modella_js_1.VideoModelIdSchema, version: modella_js_1.VideoModelVersionParamSchema }).strict(),
    querySchema: modella_js_1.VideoModelRefAddQuerySchema,
    bodyMediaTypes: modella_js_1.VIDEO_MODEL_REF_MEDIA_TYPES,
    maxBodyBytes: modella_js_1.VIDEO_MODEL_REF_MAX_BYTES,
    responseSchema: modella_js_1.VideoModelVersionSchema,
    responseStatus: 200,
};
/** cap-video -> engine: model RefGet. The response is a binary image. Internal, INTERNAL_SECRET_HEADER only. */
exports.officinaVideoModelRefGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/modelle/:modelId/versioni/:version/riferimenti/:kind',
    paramsSchema: zod_1.z.object({ modelId: modella_js_1.VideoModelIdSchema, version: modella_js_1.VideoModelVersionParamSchema, kind: modella_js_1.VideoModelRefKindSchema }).strict(),
    querySchema: modella_js_1.VideoModelScopeQuerySchema,
    responseMediaTypes: modella_js_1.VIDEO_MODEL_REF_MEDIA_TYPES,
    responseStatus: 200,
};
/** cap-video -> engine: model Approve. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
exports.officinaVideoModelApproveContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/modelle/:modelId/versioni/:version/approva',
    paramsSchema: zod_1.z.object({ modelId: modella_js_1.VideoModelIdSchema, version: modella_js_1.VideoModelVersionParamSchema }).strict(),
    querySchema: modella_js_1.VideoModelScopeQuerySchema,
    requestSchema: modella_js_1.VideoModelApproveRequestSchema,
    responseSchema: modella_js_1.VideoModelVersionSchema,
    responseStatus: 200,
};
/** cap-video -> engine: environment Create. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
exports.officinaVideoEnvironmentCreateContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/ambienti',
    paramsSchema: zod_1.z.object({}).strict(),
    querySchema: ambiente_js_1.VideoEnvironmentScopeQuerySchema,
    requestSchema: ambiente_js_1.VideoEnvironmentCreateRequestSchema,
    responseSchema: ambiente_js_1.VideoEnvironmentSchema,
    responseStatus: 201,
};
/** cap-video -> engine: environment List. An empty scope returns environments: []. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
exports.officinaVideoEnvironmentListContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/ambienti',
    paramsSchema: zod_1.z.object({}).strict(),
    querySchema: ambiente_js_1.VideoEnvironmentScopeQuerySchema,
    responseSchema: ambiente_js_1.VideoEnvironmentListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: environment Get. An environment of another tenant or agent is 404. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
exports.officinaVideoEnvironmentGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/ambienti/:environmentId',
    paramsSchema: zod_1.z.object({ environmentId: ambiente_js_1.VideoEnvironmentIdSchema }).strict(),
    querySchema: ambiente_js_1.VideoEnvironmentScopeQuerySchema,
    responseSchema: ambiente_js_1.VideoEnvironmentSchema,
    responseStatus: 200,
};
/** cap-video -> engine: environment VersionCreate. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
exports.officinaVideoEnvironmentVersionCreateContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/ambienti/:environmentId/versioni',
    paramsSchema: zod_1.z.object({ environmentId: ambiente_js_1.VideoEnvironmentIdSchema }).strict(),
    querySchema: ambiente_js_1.VideoEnvironmentScopeQuerySchema,
    requestSchema: ambiente_js_1.VideoEnvironmentVersionCreateRequestSchema,
    responseSchema: ambiente_js_1.VideoEnvironmentVersionSchema,
    responseStatus: 201,
};
/** cap-video -> engine: environment AngleAdd. The generation happens inside the call. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
exports.officinaVideoEnvironmentAngleAddContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/ambienti/:environmentId/versioni/:version/angolazioni',
    paramsSchema: zod_1.z.object({ environmentId: ambiente_js_1.VideoEnvironmentIdSchema, version: ambiente_js_1.VideoEnvironmentVersionParamSchema }).strict(),
    querySchema: ambiente_js_1.VideoEnvironmentScopeQuerySchema,
    requestSchema: ambiente_js_1.VideoEnvironmentAngleRequestSchema,
    responseSchema: ambiente_js_1.VideoEnvironmentVersionSchema,
    responseStatus: 201,
};
/** cap-video -> engine: environment AngleGet. The response is a binary image. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
exports.officinaVideoEnvironmentAngleGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/ambienti/:environmentId/versioni/:version/angolazioni/:angle',
    paramsSchema: zod_1.z.object({ environmentId: ambiente_js_1.VideoEnvironmentIdSchema, version: ambiente_js_1.VideoEnvironmentVersionParamSchema, angle: ambiente_js_1.VideoEnvironmentAngleNameSchema }).strict(),
    querySchema: ambiente_js_1.VideoEnvironmentScopeQuerySchema,
    responseMediaTypes: modella_js_1.VIDEO_MODEL_REF_MEDIA_TYPES,
    responseStatus: 200,
};
/** cap-video -> engine: environment Approve. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
exports.officinaVideoEnvironmentApproveContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/ambienti/:environmentId/versioni/:version/approva',
    paramsSchema: zod_1.z.object({ environmentId: ambiente_js_1.VideoEnvironmentIdSchema, version: ambiente_js_1.VideoEnvironmentVersionParamSchema }).strict(),
    querySchema: ambiente_js_1.VideoEnvironmentScopeQuerySchema,
    requestSchema: ambiente_js_1.VideoEnvironmentApproveRequestSchema,
    responseSchema: ambiente_js_1.VideoEnvironmentVersionSchema,
    responseStatus: 200,
};
/** cap-video -> engine: create a production from the approved model and binary look image. */
exports.officinaVideoModelProductionCreateContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/produzioni-modella',
    paramsSchema: zod_1.z.object({}).strict(),
    querySchema: produzione_modella_js_1.VideoModelProductionQuerySchema,
    bodyMediaTypes: modella_js_1.VIDEO_MODEL_REF_MEDIA_TYPES,
    maxBodyBytes: modella_js_1.VIDEO_MODEL_REF_MAX_BYTES,
    responseSchema: produzione_modella_js_1.VideoModelProductionCreatedSchema,
    responseStatus: 201,
};
/** cap-video -> engine: create an outfit-change production from the person's own video (binary body). */
exports.officinaVideoOutfitProductionCreateContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/produzioni-abito',
    paramsSchema: zod_1.z.object({}).strict(),
    querySchema: abito_js_1.VideoOutfitProductionQuerySchema,
    bodyMediaTypes: abito_js_1.VIDEO_OUTFIT_MEDIA_TYPES,
    maxBodyBytes: abito_js_1.VIDEO_OUTFIT_MAX_BYTES,
    responseSchema: abito_js_1.VideoOutfitProductionCreatedSchema,
    responseStatus: 201,
};
/** cap-video -> engine: model production RegiaApply. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoModelRegiaApplyContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/projects/:engineProjectId/regia-modella',
    paramsSchema: zod_1.z.object({ engineProjectId: engine_js_1.VideoEngineProjectSchema.shape.id }).strict(),
    requestSchema: regia_js_1.VideoModelRegiaDocumentSchema,
    responseSchema: produzione_modella_js_1.VideoModelProductionStateSchema,
    responseStatus: 200,
};
/** cap-video -> engine: model production State. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoModelStateContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/projects/:engineProjectId/modella',
    paramsSchema: zod_1.z.object({ engineProjectId: engine_js_1.VideoEngineProjectSchema.shape.id }).strict(),
    responseSchema: produzione_modella_js_1.VideoModelProductionStateSchema,
    responseStatus: 200,
};
/** cap-video -> engine: model production Frame. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoModelFrameContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/projects/:engineProjectId/frame-campione',
    paramsSchema: zod_1.z.object({ engineProjectId: engine_js_1.VideoEngineProjectSchema.shape.id }).strict(),
    requestSchema: produzione_modella_js_1.VideoModelFrameRequestSchema,
    responseSchema: produzione_modella_js_1.VideoModelProductionStateSchema,
    responseStatus: 202,
};
/** cap-video -> engine: model production FrameApprove. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoModelFrameApproveContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/projects/:engineProjectId/frame-campione/approva',
    paramsSchema: zod_1.z.object({ engineProjectId: engine_js_1.VideoEngineProjectSchema.shape.id }).strict(),
    requestSchema: produzione_modella_js_1.VideoModelFrameApproveRequestSchema,
    responseSchema: produzione_modella_js_1.VideoModelProductionStateSchema,
    responseStatus: 200,
};
/** cap-video -> engine: start a preset from an example video (URL). Identity in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoPresetFromVideoStartContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/preset-da-video',
    paramsSchema: zod_1.z.object({}).strict(),
    querySchema: preset_da_video_js_1.VideoPresetFromVideoStartQuerySchema,
    requestSchema: preset_da_video_js_1.VideoPresetFromVideoStartRequestSchema,
    responseSchema: preset_da_video_js_1.VideoPresetFromVideoJobSchema,
    responseStatus: 202,
};
/** cap-video -> engine: state of one preset job. The job of another tenant is 404. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoPresetFromVideoJobGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/preset-da-video/jobs/:jobId',
    paramsSchema: zod_1.z.object({ jobId: preset_da_video_js_1.VideoPresetFromVideoJobSchema.shape.jobId }).strict(),
    querySchema: preset_da_video_js_1.VideoPresetFromVideoStartQuerySchema,
    responseSchema: preset_da_video_js_1.VideoPresetFromVideoJobSchema,
    responseStatus: 200,
};
/** cap-video -> engine: the presets of the tenant. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoUserPresetListContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/preset-utente',
    paramsSchema: zod_1.z.object({}).strict(),
    querySchema: preset_da_video_js_1.VideoPresetFromVideoStartQuerySchema,
    responseSchema: preset_da_video_js_1.VideoUserPresetListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: one preset of the tenant. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoUserPresetGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/preset-utente/:presetId',
    paramsSchema: zod_1.z.object({ presetId: preset_da_video_js_1.VideoUserPresetIdSchema }).strict(),
    querySchema: preset_da_video_js_1.VideoPresetFromVideoStartQuerySchema,
    responseSchema: preset_da_video_js_1.VideoUserPresetSchema,
    responseStatus: 200,
};
/** cap-video -> engine: save the user's correction of a preset (status becomes `salvato`). Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoUserPresetSaveContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/preset-utente/:presetId',
    paramsSchema: zod_1.z.object({ presetId: preset_da_video_js_1.VideoUserPresetIdSchema }).strict(),
    querySchema: preset_da_video_js_1.VideoPresetFromVideoStartQuerySchema,
    requestSchema: preset_da_video_js_1.VideoPresetSaveRequestSchema,
    responseSchema: preset_da_video_js_1.VideoUserPresetSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project Create. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongCreateContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/lunghi',
    paramsSchema: zod_1.z.object({}).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    requestSchema: lungo_js_1.VideoLongCreateRequestSchema,
    responseSchema: lungo_js_1.VideoLongProjectSchema,
    responseStatus: 201,
};
/** cap-video -> engine: long project List. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongListContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi',
    paramsSchema: zod_1.z.object({}).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    responseSchema: lungo_js_1.VideoLongProjectListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project Get. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    responseSchema: lungo_js_1.VideoLongProjectSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project DraftPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongDraftPutContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/lunghi/:projectId/bozza',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    requestSchema: lungo_bozza_js_1.VideoLongDraftDocumentSchema,
    responseSchema: lungo_bozza_js_1.VideoLongDraftSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project DraftGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongDraftGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/bozza',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    responseSchema: lungo_bozza_js_1.VideoLongDraftSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project DraftApprove. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongDraftApproveContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/lunghi/:projectId/bozza/approva',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    requestSchema: lungo_bozza_js_1.VideoLongDraftApproveRequestSchema,
    responseSchema: lungo_bozza_js_1.VideoLongDraftSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project CostGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongCostGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/costi',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    responseSchema: costo_passi_js_1.VideoCostByStepSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project ResearchStart. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongResearchStartContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/lunghi/:projectId/ricerca',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    requestSchema: lungo_ricerca_js_1.VideoLongResearchStartRequestSchema,
    responseSchema: lungo_ricerca_js_1.VideoLongResearchSchema,
    responseStatus: 202,
};
/** cap-video -> engine: long project ResearchGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongResearchGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/ricerca',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    responseSchema: lungo_ricerca_js_1.VideoLongResearchSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project DossierPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongDossierPutContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/lunghi/:projectId/dossier',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    requestSchema: lungo_ricerca_js_1.VideoLongDossierDocumentSchema,
    responseSchema: lungo_ricerca_js_1.VideoLongDossierSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project DossierGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongDossierGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/dossier',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    responseSchema: lungo_ricerca_js_1.VideoLongDossierSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project ChaptersPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongChaptersPutContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/lunghi/:projectId/capitoli',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    requestSchema: lungo_ricerca_js_1.VideoLongChaptersDocumentSchema,
    responseSchema: lungo_ricerca_js_1.VideoLongChaptersSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project ChaptersGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongChaptersGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/capitoli',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    responseSchema: lungo_ricerca_js_1.VideoLongChaptersSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project ChaptersApprove. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongChaptersApproveContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/lunghi/:projectId/capitoli/approva',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    requestSchema: lungo_ricerca_js_1.VideoLongChaptersApproveRequestSchema,
    responseSchema: lungo_ricerca_js_1.VideoLongChaptersSchema,
    responseStatus: 200,
};
// Keep chapter parameters portable while rejecting indexes outside the production range.
const LongChapterIndexParamSchema = zod_1.z.string().regex(/^[1-9][0-9]?$/).regex(/^(?:[1-9]|1[0-9]|2[0-4])$/);
/** cap-video -> engine: long project FramesPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongFramesPutContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/lunghi/:projectId/fotogrammi',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    requestSchema: lungo_fotogrammi_js_1.VideoLongFramesDocumentSchema,
    responseSchema: lungo_fotogrammi_js_1.VideoLongFramesSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project FramesGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongFramesGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/fotogrammi',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    responseSchema: lungo_fotogrammi_js_1.VideoLongFramesSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project FramesApprove. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongFramesApproveContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/lunghi/:projectId/fotogrammi/approva',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    requestSchema: lungo_fotogrammi_js_1.VideoLongFramesApproveRequestSchema,
    responseSchema: lungo_fotogrammi_js_1.VideoLongFramesSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project ProductionSettingsPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongProductionSettingsPutContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/lunghi/:projectId/produzione/impostazioni',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    requestSchema: lungo_produzione_js_1.VideoLongProductionSettingsSchema,
    responseSchema: lungo_produzione_js_1.VideoLongProductionSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project ProductionGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongProductionGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/produzione',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    responseSchema: lungo_produzione_js_1.VideoLongProductionSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project RunQuote. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongRunQuoteContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/lunghi/:projectId/produzione/preventivo',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    requestSchema: lungo_produzione_js_1.VideoLongRunQuoteRequestSchema,
    responseSchema: lungo_produzione_js_1.VideoLongRunQuoteSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project RunStart. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongRunStartContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/lunghi/:projectId/produzione/avvia',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    requestSchema: lungo_produzione_js_1.VideoLongRunRequestSchema,
    responseSchema: lungo_produzione_js_1.VideoLongChapterRunSchema,
    responseStatus: 202,
};
/** cap-video -> engine: long project ChapterFramesGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongChapterFramesGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/capitoli/:chapterIndex/fotogrammi',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema, chapterIndex: LongChapterIndexParamSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    responseSchema: lungo_produzione_js_1.VideoLongChapterFramesSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project ChapterFramesApprove. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongChapterFramesApproveContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/lunghi/:projectId/capitoli/:chapterIndex/fotogrammi/approva',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema, chapterIndex: LongChapterIndexParamSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    requestSchema: lungo_produzione_js_1.VideoLongChapterFramesApproveRequestSchema,
    responseSchema: lungo_produzione_js_1.VideoLongChapterFramesSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project ChapterFrameImageGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongChapterFrameImageGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/capitoli/:chapterIndex/fotogrammi/:file',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema, chapterIndex: LongChapterIndexParamSchema, file: lungo_produzione_js_1.VideoLongFrameImageSchema.shape.imagePath }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    responseMediaTypes: modella_js_1.VIDEO_MODEL_REF_MEDIA_TYPES,
    responseStatus: 200,
};
/** cap-video -> engine: long project Join. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongJoinContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/lunghi/:projectId/unione',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    requestSchema: lungo_produzione_js_1.VideoLongJoinRequestSchema,
    responseSchema: lungo_produzione_js_1.VideoLongProductionSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project VideoGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongVideoGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/video',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    responseSchema: lungo_produzione_js_1.VideoLongFinalVideoSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project VideoFileGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoLongVideoFileGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/video/file',
    paramsSchema: zod_1.z.object({ projectId: lungo_js_1.VideoLongProjectIdSchema }).strict(),
    querySchema: lungo_js_1.VideoLongScopeQuerySchema,
    responseMediaTypes: ['video/mp4'],
    responseStatus: 200,
};
/** cap-video -> engine: read the analyses and the models built on them. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoAnalysisCatalogGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/analisi',
    paramsSchema: zod_1.z.object({}).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: analisi_js_1.VideoAnalysisCatalogSchema,
    responseStatus: 200,
};
/** cap-video -> engine: choose the analysis model of a format or of a measured video. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoAnalysisProfilePutContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/profilo',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: analisi_js_1.VideoAnalysisProfileRequestSchema,
    responseSchema: analisi_js_1.VideoAnalysisProfileChoiceSchema,
    responseStatus: 200,
};
/** cap-video -> engine: create a video measured without a format. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoMeasuredVideoCreateContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/video',
    paramsSchema: zod_1.z.object({}).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_video_js_1.VideoMeasuredVideoCreateRequestSchema,
    responseSchema: format_video_js_1.VideoMeasuredVideoSchema,
    responseStatus: 201,
};
/** cap-video -> engine: list the videos measured without a format. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoMeasuredVideoListContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/video',
    paramsSchema: zod_1.z.object({}).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: format_video_js_1.VideoMeasuredVideoListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: read one video measured without a format. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoMeasuredVideoGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/video/:formatId',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: format_video_js_1.VideoMeasuredVideoSchema,
    responseStatus: 200,
};
/** cap-video -> engine: read the price list with its prices. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoTariffListContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/listino',
    paramsSchema: zod_1.z.object({}).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: listino_js_1.VideoTariffEntryListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: confirm or renew a price of the price list. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoTariffConfirmContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/listino',
    paramsSchema: zod_1.z.object({}).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: listino_js_1.VideoTariffConfirmRequestSchema,
    responseSchema: listino_js_1.VideoTariffEntryListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: create a format. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatCreateContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format',
    paramsSchema: zod_1.z.object({}).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_brief_js_1.VideoFormatCreateRequestSchema,
    responseSchema: format_brief_js_1.VideoFormatSchema,
    responseStatus: 201,
};
/** cap-video -> engine: list formats. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatListContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format',
    paramsSchema: zod_1.z.object({}).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: format_brief_js_1.VideoFormatListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: read one format. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: format_brief_js_1.VideoFormatSchema,
    responseStatus: 200,
};
/** cap-video -> engine: save the brief and compose its mandate. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatBriefPutContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/brief',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_brief_js_1.VideoFormatBriefDocumentSchema,
    responseSchema: format_brief_js_1.VideoFormatSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format research Quote. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatResearchQuoteContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/ricerche/preventivo',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_ricerche_js_1.VideoFormatResearchQuoteRequestSchema,
    responseSchema: format_ricerche_js_1.VideoFormatResearchQuoteSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format research Start. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatResearchStartContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/ricerche',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_ricerche_js_1.VideoFormatResearchStartRequestSchema,
    responseSchema: format_ricerche_js_1.VideoFormatResearchSchema,
    responseStatus: 202,
};
/**
 * cap-video -> engine: start both researchers manually. Identity is in the query.
 * Internal, INTERNAL_SECRET_HEADER. The engine rejects mandato_mancante,
 * revisione_cambiata, impronta_diversa and ricerca_gia_avviata (including an
 * existing automatic research). Quote, start, launch and failure on a manual
 * research are rejected as ricerca_a_mano.
 */
exports.officinaVideoFormatResearchManualStartContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/ricerche/a-mano',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_ricerche_js_1.VideoFormatManualResearchStartRequestSchema,
    responseSchema: format_ricerche_js_1.VideoFormatResearchSchema,
    responseStatus: 201,
};
/** cap-video -> engine: format research Get. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatResearchGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/ricerche',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: format_ricerche_js_1.VideoFormatResearchSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format research ReportPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatResearchReportPutContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/ricerche/:researcher/rapporto',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, researcher: format_ricerche_js_1.VideoFormatResearcherSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_ricerche_js_1.VideoFormatResearchReportDocumentSchema,
    responseSchema: format_ricerche_js_1.VideoFormatResearchSchema,
    responseStatus: 200,
};
/** cap-video -> engine: record research launch. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatResearchLaunchPutContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/ricerche/:researcher/lancio',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, researcher: format_ricerche_js_1.VideoFormatResearcherSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_ricerche_js_1.VideoFormatResearchLaunchDocumentSchema,
    responseSchema: format_ricerche_js_1.VideoFormatResearchSchema,
    responseStatus: 200,
};
/** cap-video -> engine: record research failure. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatResearchFailurePutContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/ricerche/:researcher/fallimento',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, researcher: format_ricerche_js_1.VideoFormatResearcherSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_ricerche_js_1.VideoFormatResearchFailureDocumentSchema,
    responseSchema: format_ricerche_js_1.VideoFormatResearchSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format research ReportGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatResearchReportGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/ricerche/:researcher/rapporto',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, researcher: format_ricerche_js_1.VideoFormatResearcherSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: format_ricerche_js_1.VideoFormatResearchReportFileSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format ComparisonPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatComparisonPutContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/confronto',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_ricerche_js_1.VideoFormatComparisonDocumentSchema,
    responseSchema: format_ricerche_js_1.VideoFormatComparisonSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format ComparisonGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatComparisonGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/confronto',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: format_ricerche_js_1.VideoFormatComparisonSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format SelectionPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatSelectionPutContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/scelta',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_ricerche_js_1.VideoFormatSelectionRequestSchema,
    responseSchema: format_ricerche_js_1.VideoFormatSelectionSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format SelectionGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatSelectionGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/scelta',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: format_ricerche_js_1.VideoFormatSelectionSchema,
    responseStatus: 200,
};
/** cap-video -> engine: list works. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatWorkListContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: format_opera_js_1.VideoFormatWorkListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: read one work. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatWorkGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere/:workId',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: format_opera_js_1.VideoFormatWorkSchema,
    responseStatus: 200,
};
/** cap-video -> engine: retry the failed download of a selected public work; answers the work list. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatWorkDownloadRetryContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/opere/:workId/scarico',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: format_opera_js_1.VideoFormatWorkListSchema,
    responseStatus: 202,
};
/** cap-video -> engine: quote the measure of a work. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatMeasureQuoteContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/opere/:workId/misura/preventivo',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_opera_js_1.VideoFormatMeasureQuoteRequestSchema,
    responseSchema: format_opera_js_1.VideoFormatMeasureQuoteSchema,
    responseStatus: 200,
};
/** cap-video -> engine: start the approved measure of a work. The engine refuses spesa_non_approvata, tetto_superato and preventivo_scaduto. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatMeasureStartContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/opere/:workId/misura',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_opera_js_1.VideoFormatMeasureStartRequestSchema,
    responseSchema: format_opera_js_1.VideoFormatMeasureRunSchema,
    responseStatus: 202,
};
/** cap-video -> engine: read the measure of a work. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatMeasureGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere/:workId/misura',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: format_opera_js_1.VideoFormatMeasureRunSchema,
    responseStatus: 200,
};
/** cap-video -> engine: image of a track of a work. The response is a binary image. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatWorkImageGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere/:workId/immagini/:image',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema, image: format_opera_js_1.VideoFormatImageNameSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseMediaTypes: format_opera_js_1.VIDEO_FORMAT_IMAGE_MEDIA_TYPES,
    responseStatus: 200,
};
/** cap-video -> engine: listen to a stretch of a public work; a protected work is refused with niente_audio. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatWorkListenContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere/:workId/ascolto',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema }).strict(),
    querySchema: format_opera_js_1.VideoFormatListenQuerySchema,
    responseMediaTypes: format_opera_js_1.VIDEO_FORMAT_LISTEN_MEDIA_TYPES,
    responseStatus: 200,
};
/** cap-video -> engine: manifest of the package of a protected work, sent before its frames. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatPackagePutContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/opere/:workId/pacchetto',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_opera_js_1.VideoFormatProtectedPackageDocumentSchema,
    responseSchema: format_opera_js_1.VideoFormatProtectedPackageSchema,
    responseStatus: 200,
};
/** cap-video -> engine: one frame of the package as a binary image; a name outside the manifest, a different digest and black frames are refused. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatPackageFramePutContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/opere/:workId/pacchetto/fotogrammi/:image',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema, image: format_opera_js_1.VideoFormatImageNameSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    bodyMediaTypes: format_opera_js_1.VIDEO_FORMAT_PACKAGE_FRAME_MEDIA_TYPES,
    maxBodyBytes: format_opera_js_1.VIDEO_FORMAT_PACKAGE_FRAME_MAX_BYTES,
    responseSchema: format_opera_js_1.VideoFormatProtectedPackageSchema,
    responseStatus: 200,
};
/** cap-video -> engine: read the package of a protected work. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatPackageGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere/:workId/pacchetto',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: format_opera_js_1.VideoFormatProtectedPackageSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format ReadingsPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatReadingsPutContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/opere/:workId/letture',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_letture_js_1.VideoFormatReadingsDocumentSchema,
    responseSchema: format_letture_js_1.VideoFormatReadingsSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format ReadingsGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatReadingsGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere/:workId/letture',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: format_letture_js_1.VideoFormatReadingsSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format WorksComparisonGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatWorksComparisonGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere-a-confronto',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: format_letture_js_1.VideoFormatWorksComparisonSchema,
    responseStatus: 200,
};
/** cap-video -> engine: the mandates of the readings of a measured work (same for both readers). Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatReadingMandatesGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere/:workId/letture/mandati',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: format_letture_giro_js_1.VideoFormatReadingMandatesSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format reading round Quote. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatReadingQuoteContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/opere/:workId/letture/preventivo',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_letture_giro_js_1.VideoFormatReadingQuoteRequestSchema,
    responseSchema: format_letture_giro_js_1.VideoFormatReadingQuoteSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format reading round Start. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatReadingStartContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/opere/:workId/letture/giro',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_letture_giro_js_1.VideoFormatReadingStartRequestSchema,
    responseSchema: format_letture_giro_js_1.VideoFormatReadingRunSchema,
    responseStatus: 202,
};
/** cap-video -> engine: format reading round Get. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatReadingRunGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere/:workId/letture/giro',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: format_letture_giro_js_1.VideoFormatReadingRunSchema,
    responseStatus: 200,
};
/** The part of a reading round as a path segment: text, like every path parameter; the engine and the studio convert it. */
const VideoFormatReadingPartParamSchema = zod_1.z.string().regex(/^[1-8]$/);
/** cap-video -> engine: record the launch of one box (reader and part) of a reading round. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatReadingLaunchPutContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/opere/:workId/letture/giro/:reader/:part/lancio',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema, reader: format_ricerche_js_1.VideoFormatResearcherSchema, part: VideoFormatReadingPartParamSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_letture_giro_js_1.VideoFormatReadingLaunchDocumentSchema,
    responseSchema: format_letture_giro_js_1.VideoFormatReadingRunSchema,
    responseStatus: 200,
};
/** cap-video -> engine: record the failure of one box (reader and part) of a reading round. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatReadingFailurePutContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/opere/:workId/letture/giro/:reader/:part/fallimento',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema, reader: format_ricerche_js_1.VideoFormatResearcherSchema, part: VideoFormatReadingPartParamSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_letture_giro_js_1.VideoFormatReadingFailureDocumentSchema,
    responseSchema: format_letture_giro_js_1.VideoFormatReadingRunSchema,
    responseStatus: 200,
};
/** cap-video -> engine: deliver the answer of one box (reader and part) of a reading round; the engine finds and checks the readings block. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatReadingDeliveryPutContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/opere/:workId/letture/giro/:reader/:part/consegna',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema, reader: format_ricerche_js_1.VideoFormatResearcherSchema, part: VideoFormatReadingPartParamSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_letture_giro_js_1.VideoFormatReadingDeliveryDocumentSchema,
    responseSchema: format_letture_giro_js_1.VideoFormatReadingRunSchema,
    responseStatus: 200,
};
/**
 * cap-video -> engine: upload the video file of our own episode (binary body; the title and the identity are in the query).
 * The engine accepts `nostra-puntata`; any other work is refused with opera_non_ammessa unless the engine allows an uploaded public work.
 * Internal, INTERNAL_SECRET_HEADER.
 */
exports.officinaVideoFormatWorkUploadPutContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/opere/:workId/file',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema }).strict(),
    querySchema: format_opera_js_1.VideoFormatWorkUploadQuerySchema,
    bodyMediaTypes: format_opera_js_1.VIDEO_FORMAT_UPLOAD_MEDIA_TYPES,
    maxBodyBytes: format_opera_js_1.VIDEO_FORMAT_UPLOAD_MAX_BYTES,
    responseSchema: format_opera_js_1.VideoFormatWorkSchema,
    responseStatus: 201,
};
/**
 * browser -> cap-video only: the studio builds the manifest from the session and sends it with PackagePut; the engine has no such route.
 * Subtitles and frame facts in, the package and the names under which the browser uploads each frame out. No identity in the query: the studio takes it from the session.
 */
exports.officinaVideoFormatPackageFromCaptureContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/opere/:workId/pacchetto/da-cattura',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, workId: format_ricerche_js_1.VideoFormatWorkIdSchema }).strict(),
    querySchema: zod_1.z.object({}).strict(),
    requestSchema: format_opera_js_1.VideoFormatPackageFromCaptureRequestSchema,
    responseSchema: format_opera_js_1.VideoFormatPackageFromCaptureResultSchema,
    responseStatus: 201,
};
/** cap-video -> engine: format BibleGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatBibleGetContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/bibbia',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    responseSchema: format_regole_js_1.VideoFormatBibleSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format SaidRuleAdd. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatSaidRuleAddContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/bibbia/regole',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_regole_js_1.VideoFormatSaidRuleRequestSchema,
    responseSchema: format_regole_js_1.VideoFormatBibleSchema,
    responseStatus: 201,
};
/** cap-video -> engine: format RuleDecide. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
exports.officinaVideoFormatRuleDecideContract = {
    errorSchema: engine_js_1.VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/bibbia/regole/:ruleId/decisione',
    paramsSchema: zod_1.z.object({ formatId: format_brief_js_1.VideoFormatIdSchema, ruleId: format_regole_js_1.VideoFormatRuleIdSchema }).strict(),
    querySchema: format_brief_js_1.VideoFormatScopeQuerySchema,
    requestSchema: format_regole_js_1.VideoFormatRuleDecisionRequestSchema,
    responseSchema: format_regole_js_1.VideoFormatBibleSchema,
    responseStatus: 200,
};
//# sourceMappingURL=officina-video.js.map