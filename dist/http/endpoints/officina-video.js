import { VideoFormatBibleSchema, VideoFormatSaidRuleRequestSchema, VideoFormatRuleDecisionRequestSchema, VideoFormatRuleIdSchema } from "../../capability/video/format-regole.js";
import { VideoFormatReadingsDocumentSchema, VideoFormatReadingsSchema, VideoFormatWorksComparisonSchema } from "../../capability/video/format-letture.js";
import { VideoFormatReadingMandatesSchema, VideoFormatReadingQuoteRequestSchema, VideoFormatReadingQuoteSchema, VideoFormatReadingStartRequestSchema, VideoFormatReadingRunSchema, VideoFormatReadingLaunchDocumentSchema, VideoFormatReadingFailureDocumentSchema, VideoFormatReadingDeliveryDocumentSchema } from "../../capability/video/format-letture-giro.js";
import { VideoFormatManualResearchStartRequestSchema, VideoFormatResearchLaunchDocumentSchema, VideoFormatResearchFailureDocumentSchema, VideoFormatResearchQuoteRequestSchema, VideoFormatResearchQuoteSchema, VideoFormatResearchStartRequestSchema, VideoFormatResearchSchema, VideoFormatResearchReportDocumentSchema, VideoFormatResearchReportFileSchema, VideoFormatResearcherSchema, VideoFormatComparisonDocumentSchema, VideoFormatComparisonSchema, VideoFormatSelectionRequestSchema, VideoFormatSelectionSchema, VideoFormatWorkIdSchema } from "../../capability/video/format-ricerche.js";
import { VideoFormatWorkListSchema, VideoFormatWorkSchema, VideoFormatMeasureQuoteRequestSchema, VideoFormatMeasureQuoteSchema, VideoFormatMeasureStartRequestSchema, VideoFormatMeasureRunSchema, VideoFormatImageNameSchema, VIDEO_FORMAT_IMAGE_MEDIA_TYPES, VideoFormatListenQuerySchema, VIDEO_FORMAT_LISTEN_MEDIA_TYPES, VideoFormatProtectedPackageDocumentSchema, VideoFormatProtectedPackageSchema, VIDEO_FORMAT_PACKAGE_FRAME_MEDIA_TYPES, VIDEO_FORMAT_PACKAGE_FRAME_MAX_BYTES, VIDEO_FORMAT_UPLOAD_MEDIA_TYPES, VIDEO_FORMAT_UPLOAD_MAX_BYTES, VideoFormatWorkUploadQuerySchema, VideoFormatPackageFromCaptureRequestSchema, VideoFormatPackageFromCaptureResultSchema } from "../../capability/video/format-opera.js";
import { VideoAnalysisCatalogSchema, VideoAnalysisProfileRequestSchema, VideoAnalysisProfileChoiceSchema } from "../../capability/video/analisi.js";
import { VideoMeasuredVideoCreateRequestSchema, VideoMeasuredVideoSchema, VideoMeasuredVideoListSchema } from "../../capability/video/format-video.js";
import { VideoTariffEntryListSchema, VideoTariffConfirmRequestSchema } from "../../capability/video/listino.js";
import { VideoFormatScopeQuerySchema, VideoFormatIdSchema, VideoFormatCreateRequestSchema, VideoFormatSchema, VideoFormatListSchema, VideoFormatBriefDocumentSchema } from "../../capability/video/format-brief.js";
import { z } from 'zod';
import { VideoLongFramesDocumentSchema, VideoLongFramesSchema, VideoLongFramesApproveRequestSchema } from "../../capability/video/lungo-fotogrammi.js";
import { VideoLongProductionSettingsSchema, VideoLongProductionSchema, VideoLongRunQuoteRequestSchema, VideoLongRunQuoteSchema, VideoLongRunRequestSchema, VideoLongChapterRunSchema, VideoLongChapterFramesSchema, VideoLongChapterFramesApproveRequestSchema, VideoLongJoinRequestSchema, VideoLongFinalVideoSchema, VideoLongFrameImageSchema } from "../../capability/video/lungo-produzione.js";
import { VideoLongResearchStartRequestSchema, VideoLongResearchSchema, VideoLongDossierDocumentSchema, VideoLongDossierSchema, VideoLongChaptersDocumentSchema, VideoLongChaptersSchema, VideoLongChaptersApproveRequestSchema } from "../../capability/video/lungo-ricerca.js";
import { VideoLongScopeQuerySchema, VideoLongProjectIdSchema, VideoLongCreateRequestSchema, VideoLongProjectSchema, VideoLongProjectListSchema } from "../../capability/video/lungo.js";
import { VideoLongDraftDocumentSchema, VideoLongDraftSchema, VideoLongDraftApproveRequestSchema } from "../../capability/video/lungo-bozza.js";
import { VideoCostByStepSchema } from "../../capability/video/costo-passi.js";
import { VideoEngineStoryRequestSchema, VideoEngineStoryEstimateSchema } from "../../capability/video/story.js";
import { VideoEngineErrorSchema, VideoEngineHealthSchema, VideoEngineJobSchema, VideoEngineJobResponseSchema, VideoEngineProjectSchema, VideoEngineRoutePlanRequestSchema, VideoEngineRouteApproveRequestSchema, VideoEngineRouteRunRequestSchema, VideoEngineMediaPathSchema } from "../../capability/video/engine.js";
import { VIDEO_FOOTAGE_MAX_BYTES, VIDEO_FOOTAGE_MEDIA_TYPES, VideoFootageAddQuerySchema, VideoFootageJobAcceptedSchema, VideoFootageJobIdSchema, VideoFootageJobQuerySchema, VideoFootageJobSchema, VideoEngineFootageRejectedSchema, VideoFootageListQuerySchema, VideoFootageListSchema } from "../../capability/video/footage.js";
import { VIDEO_MODEL_REF_MEDIA_TYPES, VIDEO_MODEL_REF_MAX_BYTES, VideoModelScopeQuerySchema, VideoModelRefAddQuerySchema, VideoModelCreateRequestSchema, VideoModelVersionCreateRequestSchema, VideoModelApproveRequestSchema, VideoModelSchema, VideoModelListSchema, VideoModelVersionSchema, VideoModelIdSchema, VideoModelVersionParamSchema, VideoModelRefKindSchema } from "../../capability/video/modella.js";
import { VideoEnvironmentIdSchema, VideoEnvironmentVersionParamSchema, VideoEnvironmentAngleNameSchema, VideoEnvironmentScopeQuerySchema, VideoEnvironmentCreateRequestSchema, VideoEnvironmentVersionCreateRequestSchema, VideoEnvironmentAngleRequestSchema, VideoEnvironmentApproveRequestSchema, VideoEnvironmentSchema, VideoEnvironmentListSchema, VideoEnvironmentVersionSchema } from "../../capability/video/ambiente.js";
import { VIDEO_OUTFIT_MEDIA_TYPES, VIDEO_OUTFIT_MAX_BYTES, VideoOutfitProductionQuerySchema, VideoOutfitProductionCreatedSchema } from "../../capability/video/abito.js";
import { VideoModelProductionQuerySchema, VideoModelProductionCreatedSchema, VideoModelProductionStateSchema, VideoModelFrameRequestSchema, VideoModelFrameApproveRequestSchema } from "../../capability/video/produzione-modella.js";
import { VideoPresetFromVideoStartQuerySchema, VideoPresetFromVideoStartRequestSchema, VideoPresetFromVideoJobSchema, VideoPresetSaveRequestSchema, VideoUserPresetSchema, VideoUserPresetListSchema, VideoUserPresetIdSchema } from "../../capability/video/preset-da-video.js";
import { VideoModelRegiaDocumentSchema } from "../../capability/video/regia.js";
import { VideoOutfitStyleRequestSchema, VideoOutfitStyleResultSchema } from "../../capability/video/abito-stile.js";
/** cap-video -> Officina video engine. Internal calls only, authenticated with INTERNAL_SECRET_HEADER. */
export const officinaVideoJobContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/jobs',
    paramsSchema: z.object({}).strict(),
    requestSchema: VideoEngineJobSchema,
    responseSchema: VideoEngineJobResponseSchema,
};
/** cap-video -> Officina video engine health probe. Internal calls only, authenticated with INTERNAL_SECRET_HEADER. */
export const officinaVideoHealthContract = {
    errorSchema: VideoEngineErrorSchema,
    responseSchema: VideoEngineHealthSchema,
    responseStatus: 200,
    method: 'GET',
    path: '/api/health',
    paramsSchema: z.object({}).strict(),
};
/** cap-video -> engine: read one project. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoProjectGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/projects/:engineProjectId',
    paramsSchema: z.object({ engineProjectId: VideoEngineProjectSchema.shape.id }).strict(),
    responseSchema: VideoEngineProjectSchema,
};
/** cap-video -> engine: write the plan of a project. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoPlanContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/projects/:engineProjectId/plan',
    paramsSchema: z.object({ engineProjectId: VideoEngineProjectSchema.shape.id }).strict(),
    requestSchema: VideoEngineRoutePlanRequestSchema,
    responseSchema: VideoEngineProjectSchema,
    responseStatus: 200,
};
/** cap-video -> engine: approve a stage at the revision that was shown. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoApproveContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/projects/:engineProjectId/approve',
    paramsSchema: z.object({ engineProjectId: VideoEngineProjectSchema.shape.id }).strict(),
    requestSchema: VideoEngineRouteApproveRequestSchema,
    responseSchema: VideoEngineProjectSchema,
    responseStatus: 200,
};
/** cap-video -> engine: start a production stage (asynchronous, 202). Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoRunContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/projects/:engineProjectId/run',
    paramsSchema: z.object({ engineProjectId: VideoEngineProjectSchema.shape.id }).strict(),
    requestSchema: VideoEngineRouteRunRequestSchema,
    responseSchema: VideoEngineProjectSchema,
    responseStatus: 202,
};
/**
 * cap-video -> engine: produce the story of a preset (voice, lip sync, graphic capture, montage) from the approved
 * regia. Asynchronous (202) and idempotent on `revision`; the state is read with GET project. Internal, INTERNAL_SECRET_HEADER.
 */
export const officinaVideoStoryContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/projects/:engineProjectId/story',
    paramsSchema: z.object({ engineProjectId: VideoEngineProjectSchema.shape.id }).strict(),
    requestSchema: VideoEngineStoryRequestSchema,
    responseStatus: 202,
};
/**
 * cap-video -> engine: upper estimate of a story, before email 1. Same body as the story (validated by the same contract),
 * no side effect, nothing paid: answers the figure the story start compares with the budget. Internal, INTERNAL_SECRET_HEADER.
 */
export const officinaVideoStoryEstimateContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/projects/:engineProjectId/story/estimate',
    paramsSchema: z.object({ engineProjectId: VideoEngineProjectSchema.shape.id }).strict(),
    requestSchema: VideoEngineStoryRequestSchema,
    responseSchema: VideoEngineStoryEstimateSchema,
    responseStatus: 200,
};
/** cap-video -> engine: one media file of a project. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoMediaContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    pathSchema: VideoEngineMediaPathSchema,
};
/**
 * cap-video -> engine: add one shot to the footage archive. The body is the video itself (binary), the metadata and the
 * identity are in the query. Checks that are fast answer now (422 with the reason in `code`, e.g. a duplicate); the rest
 * runs in a job (202 + id), read with GET job. Internal, INTERNAL_SECRET_HEADER.
 */
export const officinaVideoFootageAddContract = {
    errorSchema: VideoEngineErrorSchema,
    rejectedSchema: VideoEngineFootageRejectedSchema,
    method: 'POST',
    path: '/api/footage',
    paramsSchema: z.object({}).strict(),
    querySchema: VideoFootageAddQuerySchema,
    bodyMediaTypes: VIDEO_FOOTAGE_MEDIA_TYPES,
    maxBodyBytes: VIDEO_FOOTAGE_MAX_BYTES,
    responseSchema: VideoFootageJobAcceptedSchema,
    responseStatus: 202,
};
/** cap-video -> engine: state of one footage job. The job of another tenant is 404. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFootageJobGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/footage/jobs/:jobId',
    paramsSchema: z.object({ jobId: VideoFootageJobIdSchema }).strict(),
    querySchema: VideoFootageJobQuerySchema,
    responseSchema: VideoFootageJobSchema,
    responseStatus: 200,
};
/**
 * cap-video -> engine: the footage archive of one person of the tenant. A person without an archive is `shots: []`.
 * Internal, INTERNAL_SECRET_HEADER only.
 */
export const officinaVideoFootageListContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/footage',
    paramsSchema: z.object({}).strict(),
    querySchema: VideoFootageListQuerySchema,
    responseSchema: VideoFootageListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: model Create. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export const officinaVideoModelCreateContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/modelle',
    paramsSchema: z.object({}).strict(),
    querySchema: VideoModelScopeQuerySchema,
    requestSchema: VideoModelCreateRequestSchema,
    responseSchema: VideoModelSchema,
    responseStatus: 201,
};
/** cap-video -> engine: model List. An empty scope returns models: []. Internal, INTERNAL_SECRET_HEADER only. */
export const officinaVideoModelListContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/modelle',
    paramsSchema: z.object({}).strict(),
    querySchema: VideoModelScopeQuerySchema,
    responseSchema: VideoModelListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: model Get. A model belonging to another tenant or agent is 404. Internal, INTERNAL_SECRET_HEADER only. */
export const officinaVideoModelGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/modelle/:modelId',
    paramsSchema: z.object({ modelId: VideoModelIdSchema }).strict(),
    querySchema: VideoModelScopeQuerySchema,
    responseSchema: VideoModelSchema,
    responseStatus: 200,
};
/**
 * cap-video -> engine: compose an outfit in the imported character's style, without creating a resource.
 * Errors use VideoEngineErrorSchema.code: non_da_parallel, richiesta_non_valida, modello_non_trovato.
 * A model belonging to another tenant or agent is 404. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only.
 */
export const officinaVideoModelOutfitStyleContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/modelle/:modelId/abito-stile',
    paramsSchema: z.object({ modelId: VideoModelIdSchema }).strict(),
    querySchema: VideoModelScopeQuerySchema,
    requestSchema: VideoOutfitStyleRequestSchema,
    responseSchema: VideoOutfitStyleResultSchema,
    responseStatus: 200,
};
/** cap-video -> engine: model VersionCreate. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export const officinaVideoModelVersionCreateContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/modelle/:modelId/versioni',
    paramsSchema: z.object({ modelId: VideoModelIdSchema }).strict(),
    querySchema: VideoModelScopeQuerySchema,
    requestSchema: VideoModelVersionCreateRequestSchema,
    responseSchema: VideoModelVersionSchema,
    responseStatus: 201,
};
/** cap-video -> engine: model RefAdd. The image is binary; identity and kind are in the query. Internal, INTERNAL_SECRET_HEADER only. */
export const officinaVideoModelRefAddContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/modelle/:modelId/versioni/:version/riferimenti',
    paramsSchema: z.object({ modelId: VideoModelIdSchema, version: VideoModelVersionParamSchema }).strict(),
    querySchema: VideoModelRefAddQuerySchema,
    bodyMediaTypes: VIDEO_MODEL_REF_MEDIA_TYPES,
    maxBodyBytes: VIDEO_MODEL_REF_MAX_BYTES,
    responseSchema: VideoModelVersionSchema,
    responseStatus: 200,
};
/** cap-video -> engine: model RefGet. The response is a binary image. Internal, INTERNAL_SECRET_HEADER only. */
export const officinaVideoModelRefGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/modelle/:modelId/versioni/:version/riferimenti/:kind',
    paramsSchema: z.object({ modelId: VideoModelIdSchema, version: VideoModelVersionParamSchema, kind: VideoModelRefKindSchema }).strict(),
    querySchema: VideoModelScopeQuerySchema,
    responseMediaTypes: VIDEO_MODEL_REF_MEDIA_TYPES,
    responseStatus: 200,
};
/** cap-video -> engine: model Approve. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export const officinaVideoModelApproveContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/modelle/:modelId/versioni/:version/approva',
    paramsSchema: z.object({ modelId: VideoModelIdSchema, version: VideoModelVersionParamSchema }).strict(),
    querySchema: VideoModelScopeQuerySchema,
    requestSchema: VideoModelApproveRequestSchema,
    responseSchema: VideoModelVersionSchema,
    responseStatus: 200,
};
/** cap-video -> engine: environment Create. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export const officinaVideoEnvironmentCreateContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/ambienti',
    paramsSchema: z.object({}).strict(),
    querySchema: VideoEnvironmentScopeQuerySchema,
    requestSchema: VideoEnvironmentCreateRequestSchema,
    responseSchema: VideoEnvironmentSchema,
    responseStatus: 201,
};
/** cap-video -> engine: environment List. An empty scope returns environments: []. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export const officinaVideoEnvironmentListContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/ambienti',
    paramsSchema: z.object({}).strict(),
    querySchema: VideoEnvironmentScopeQuerySchema,
    responseSchema: VideoEnvironmentListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: environment Get. An environment of another tenant or agent is 404. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export const officinaVideoEnvironmentGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/ambienti/:environmentId',
    paramsSchema: z.object({ environmentId: VideoEnvironmentIdSchema }).strict(),
    querySchema: VideoEnvironmentScopeQuerySchema,
    responseSchema: VideoEnvironmentSchema,
    responseStatus: 200,
};
/** cap-video -> engine: environment VersionCreate. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export const officinaVideoEnvironmentVersionCreateContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/ambienti/:environmentId/versioni',
    paramsSchema: z.object({ environmentId: VideoEnvironmentIdSchema }).strict(),
    querySchema: VideoEnvironmentScopeQuerySchema,
    requestSchema: VideoEnvironmentVersionCreateRequestSchema,
    responseSchema: VideoEnvironmentVersionSchema,
    responseStatus: 201,
};
/** cap-video -> engine: environment AngleAdd. The generation happens inside the call. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export const officinaVideoEnvironmentAngleAddContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/ambienti/:environmentId/versioni/:version/angolazioni',
    paramsSchema: z.object({ environmentId: VideoEnvironmentIdSchema, version: VideoEnvironmentVersionParamSchema }).strict(),
    querySchema: VideoEnvironmentScopeQuerySchema,
    requestSchema: VideoEnvironmentAngleRequestSchema,
    responseSchema: VideoEnvironmentVersionSchema,
    responseStatus: 201,
};
/** cap-video -> engine: environment AngleGet. The response is a binary image. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export const officinaVideoEnvironmentAngleGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/ambienti/:environmentId/versioni/:version/angolazioni/:angle',
    paramsSchema: z.object({ environmentId: VideoEnvironmentIdSchema, version: VideoEnvironmentVersionParamSchema, angle: VideoEnvironmentAngleNameSchema }).strict(),
    querySchema: VideoEnvironmentScopeQuerySchema,
    responseMediaTypes: VIDEO_MODEL_REF_MEDIA_TYPES,
    responseStatus: 200,
};
/** cap-video -> engine: environment Approve. Identity is in the query only. Internal, INTERNAL_SECRET_HEADER only. */
export const officinaVideoEnvironmentApproveContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/ambienti/:environmentId/versioni/:version/approva',
    paramsSchema: z.object({ environmentId: VideoEnvironmentIdSchema, version: VideoEnvironmentVersionParamSchema }).strict(),
    querySchema: VideoEnvironmentScopeQuerySchema,
    requestSchema: VideoEnvironmentApproveRequestSchema,
    responseSchema: VideoEnvironmentVersionSchema,
    responseStatus: 200,
};
/** cap-video -> engine: create a production from the approved model and binary look image. */
export const officinaVideoModelProductionCreateContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/produzioni-modella',
    paramsSchema: z.object({}).strict(),
    querySchema: VideoModelProductionQuerySchema,
    bodyMediaTypes: VIDEO_MODEL_REF_MEDIA_TYPES,
    maxBodyBytes: VIDEO_MODEL_REF_MAX_BYTES,
    responseSchema: VideoModelProductionCreatedSchema,
    responseStatus: 201,
};
/** cap-video -> engine: create an outfit-change production from the person's own video (binary body). */
export const officinaVideoOutfitProductionCreateContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/produzioni-abito',
    paramsSchema: z.object({}).strict(),
    querySchema: VideoOutfitProductionQuerySchema,
    bodyMediaTypes: VIDEO_OUTFIT_MEDIA_TYPES,
    maxBodyBytes: VIDEO_OUTFIT_MAX_BYTES,
    responseSchema: VideoOutfitProductionCreatedSchema,
    responseStatus: 201,
};
/** cap-video -> engine: model production RegiaApply. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoModelRegiaApplyContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/projects/:engineProjectId/regia-modella',
    paramsSchema: z.object({ engineProjectId: VideoEngineProjectSchema.shape.id }).strict(),
    requestSchema: VideoModelRegiaDocumentSchema,
    responseSchema: VideoModelProductionStateSchema,
    responseStatus: 200,
};
/** cap-video -> engine: model production State. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoModelStateContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/projects/:engineProjectId/modella',
    paramsSchema: z.object({ engineProjectId: VideoEngineProjectSchema.shape.id }).strict(),
    responseSchema: VideoModelProductionStateSchema,
    responseStatus: 200,
};
/** cap-video -> engine: model production Frame. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoModelFrameContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/projects/:engineProjectId/frame-campione',
    paramsSchema: z.object({ engineProjectId: VideoEngineProjectSchema.shape.id }).strict(),
    requestSchema: VideoModelFrameRequestSchema,
    responseSchema: VideoModelProductionStateSchema,
    responseStatus: 202,
};
/** cap-video -> engine: model production FrameApprove. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoModelFrameApproveContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/projects/:engineProjectId/frame-campione/approva',
    paramsSchema: z.object({ engineProjectId: VideoEngineProjectSchema.shape.id }).strict(),
    requestSchema: VideoModelFrameApproveRequestSchema,
    responseSchema: VideoModelProductionStateSchema,
    responseStatus: 200,
};
/** cap-video -> engine: start a preset from an example video (URL). Identity in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoPresetFromVideoStartContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/preset-da-video',
    paramsSchema: z.object({}).strict(),
    querySchema: VideoPresetFromVideoStartQuerySchema,
    requestSchema: VideoPresetFromVideoStartRequestSchema,
    responseSchema: VideoPresetFromVideoJobSchema,
    responseStatus: 202,
};
/** cap-video -> engine: state of one preset job. The job of another tenant is 404. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoPresetFromVideoJobGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/preset-da-video/jobs/:jobId',
    paramsSchema: z.object({ jobId: VideoPresetFromVideoJobSchema.shape.jobId }).strict(),
    querySchema: VideoPresetFromVideoStartQuerySchema,
    responseSchema: VideoPresetFromVideoJobSchema,
    responseStatus: 200,
};
/** cap-video -> engine: the presets of the tenant. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoUserPresetListContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/preset-utente',
    paramsSchema: z.object({}).strict(),
    querySchema: VideoPresetFromVideoStartQuerySchema,
    responseSchema: VideoUserPresetListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: one preset of the tenant. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoUserPresetGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/preset-utente/:presetId',
    paramsSchema: z.object({ presetId: VideoUserPresetIdSchema }).strict(),
    querySchema: VideoPresetFromVideoStartQuerySchema,
    responseSchema: VideoUserPresetSchema,
    responseStatus: 200,
};
/** cap-video -> engine: save the user's correction of a preset (status becomes `salvato`). Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoUserPresetSaveContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/preset-utente/:presetId',
    paramsSchema: z.object({ presetId: VideoUserPresetIdSchema }).strict(),
    querySchema: VideoPresetFromVideoStartQuerySchema,
    requestSchema: VideoPresetSaveRequestSchema,
    responseSchema: VideoUserPresetSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project Create. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongCreateContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/lunghi',
    paramsSchema: z.object({}).strict(),
    querySchema: VideoLongScopeQuerySchema,
    requestSchema: VideoLongCreateRequestSchema,
    responseSchema: VideoLongProjectSchema,
    responseStatus: 201,
};
/** cap-video -> engine: long project List. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongListContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi',
    paramsSchema: z.object({}).strict(),
    querySchema: VideoLongScopeQuerySchema,
    responseSchema: VideoLongProjectListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project Get. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    responseSchema: VideoLongProjectSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project DraftPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongDraftPutContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/lunghi/:projectId/bozza',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    requestSchema: VideoLongDraftDocumentSchema,
    responseSchema: VideoLongDraftSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project DraftGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongDraftGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/bozza',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    responseSchema: VideoLongDraftSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project DraftApprove. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongDraftApproveContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/lunghi/:projectId/bozza/approva',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    requestSchema: VideoLongDraftApproveRequestSchema,
    responseSchema: VideoLongDraftSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project CostGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongCostGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/costi',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    responseSchema: VideoCostByStepSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project ResearchStart. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongResearchStartContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/lunghi/:projectId/ricerca',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    requestSchema: VideoLongResearchStartRequestSchema,
    responseSchema: VideoLongResearchSchema,
    responseStatus: 202,
};
/** cap-video -> engine: long project ResearchGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongResearchGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/ricerca',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    responseSchema: VideoLongResearchSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project DossierPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongDossierPutContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/lunghi/:projectId/dossier',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    requestSchema: VideoLongDossierDocumentSchema,
    responseSchema: VideoLongDossierSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project DossierGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongDossierGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/dossier',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    responseSchema: VideoLongDossierSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project ChaptersPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongChaptersPutContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/lunghi/:projectId/capitoli',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    requestSchema: VideoLongChaptersDocumentSchema,
    responseSchema: VideoLongChaptersSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project ChaptersGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongChaptersGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/capitoli',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    responseSchema: VideoLongChaptersSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project ChaptersApprove. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongChaptersApproveContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/lunghi/:projectId/capitoli/approva',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    requestSchema: VideoLongChaptersApproveRequestSchema,
    responseSchema: VideoLongChaptersSchema,
    responseStatus: 200,
};
// Keep chapter parameters portable while rejecting indexes outside the production range.
const LongChapterIndexParamSchema = z.string().regex(/^[1-9][0-9]?$/).regex(/^(?:[1-9]|1[0-9]|2[0-4])$/);
/** cap-video -> engine: long project FramesPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongFramesPutContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/lunghi/:projectId/fotogrammi',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    requestSchema: VideoLongFramesDocumentSchema,
    responseSchema: VideoLongFramesSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project FramesGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongFramesGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/fotogrammi',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    responseSchema: VideoLongFramesSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project FramesApprove. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongFramesApproveContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/lunghi/:projectId/fotogrammi/approva',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    requestSchema: VideoLongFramesApproveRequestSchema,
    responseSchema: VideoLongFramesSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project ProductionSettingsPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongProductionSettingsPutContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/lunghi/:projectId/produzione/impostazioni',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    requestSchema: VideoLongProductionSettingsSchema,
    responseSchema: VideoLongProductionSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project ProductionGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongProductionGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/produzione',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    responseSchema: VideoLongProductionSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project RunQuote. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongRunQuoteContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/lunghi/:projectId/produzione/preventivo',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    requestSchema: VideoLongRunQuoteRequestSchema,
    responseSchema: VideoLongRunQuoteSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project RunStart. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongRunStartContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/lunghi/:projectId/produzione/avvia',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    requestSchema: VideoLongRunRequestSchema,
    responseSchema: VideoLongChapterRunSchema,
    responseStatus: 202,
};
/** cap-video -> engine: long project ChapterFramesGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongChapterFramesGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/capitoli/:chapterIndex/fotogrammi',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema, chapterIndex: LongChapterIndexParamSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    responseSchema: VideoLongChapterFramesSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project ChapterFramesApprove. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongChapterFramesApproveContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/lunghi/:projectId/capitoli/:chapterIndex/fotogrammi/approva',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema, chapterIndex: LongChapterIndexParamSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    requestSchema: VideoLongChapterFramesApproveRequestSchema,
    responseSchema: VideoLongChapterFramesSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project ChapterFrameImageGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongChapterFrameImageGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/capitoli/:chapterIndex/fotogrammi/:file',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema, chapterIndex: LongChapterIndexParamSchema, file: VideoLongFrameImageSchema.shape.imagePath }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    responseMediaTypes: VIDEO_MODEL_REF_MEDIA_TYPES,
    responseStatus: 200,
};
/** cap-video -> engine: long project Join. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongJoinContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/lunghi/:projectId/unione',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    requestSchema: VideoLongJoinRequestSchema,
    responseSchema: VideoLongProductionSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project VideoGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongVideoGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/video',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    responseSchema: VideoLongFinalVideoSchema,
    responseStatus: 200,
};
/** cap-video -> engine: long project VideoFileGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoLongVideoFileGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/lunghi/:projectId/video/file',
    paramsSchema: z.object({ projectId: VideoLongProjectIdSchema }).strict(),
    querySchema: VideoLongScopeQuerySchema,
    responseMediaTypes: ['video/mp4'],
    responseStatus: 200,
};
/** cap-video -> engine: read the analyses and the models built on them. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoAnalysisCatalogGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/analisi',
    paramsSchema: z.object({}).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoAnalysisCatalogSchema,
    responseStatus: 200,
};
/** cap-video -> engine: choose the analysis model of a format or of a measured video. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoAnalysisProfilePutContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/profilo',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoAnalysisProfileRequestSchema,
    responseSchema: VideoAnalysisProfileChoiceSchema,
    responseStatus: 200,
};
/** cap-video -> engine: create a video measured without a format. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoMeasuredVideoCreateContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/video',
    paramsSchema: z.object({}).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoMeasuredVideoCreateRequestSchema,
    responseSchema: VideoMeasuredVideoSchema,
    responseStatus: 201,
};
/** cap-video -> engine: list the videos measured without a format. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoMeasuredVideoListContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/video',
    paramsSchema: z.object({}).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoMeasuredVideoListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: read one video measured without a format. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoMeasuredVideoGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/video/:formatId',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoMeasuredVideoSchema,
    responseStatus: 200,
};
/** cap-video -> engine: read the price list with its prices. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoTariffListContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/listino',
    paramsSchema: z.object({}).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoTariffEntryListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: confirm or renew a price of the price list. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoTariffConfirmContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/listino',
    paramsSchema: z.object({}).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoTariffConfirmRequestSchema,
    responseSchema: VideoTariffEntryListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: create a format. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatCreateContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format',
    paramsSchema: z.object({}).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatCreateRequestSchema,
    responseSchema: VideoFormatSchema,
    responseStatus: 201,
};
/** cap-video -> engine: list formats. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatListContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format',
    paramsSchema: z.object({}).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoFormatListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: read one format. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoFormatSchema,
    responseStatus: 200,
};
/** cap-video -> engine: save the brief and compose its mandate. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatBriefPutContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/brief',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatBriefDocumentSchema,
    responseSchema: VideoFormatSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format research Quote. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatResearchQuoteContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/ricerche/preventivo',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatResearchQuoteRequestSchema,
    responseSchema: VideoFormatResearchQuoteSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format research Start. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatResearchStartContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/ricerche',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatResearchStartRequestSchema,
    responseSchema: VideoFormatResearchSchema,
    responseStatus: 202,
};
/**
 * cap-video -> engine: start both researchers manually. Identity is in the query.
 * Internal, INTERNAL_SECRET_HEADER. The engine rejects mandato_mancante,
 * revisione_cambiata, impronta_diversa and ricerca_gia_avviata (including an
 * existing automatic research). Quote, start, launch and failure on a manual
 * research are rejected as ricerca_a_mano.
 */
export const officinaVideoFormatResearchManualStartContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/ricerche/a-mano',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatManualResearchStartRequestSchema,
    responseSchema: VideoFormatResearchSchema,
    responseStatus: 201,
};
/** cap-video -> engine: format research Get. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatResearchGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/ricerche',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoFormatResearchSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format research ReportPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatResearchReportPutContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/ricerche/:researcher/rapporto',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, researcher: VideoFormatResearcherSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatResearchReportDocumentSchema,
    responseSchema: VideoFormatResearchSchema,
    responseStatus: 200,
};
/** cap-video -> engine: record research launch. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatResearchLaunchPutContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/ricerche/:researcher/lancio',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, researcher: VideoFormatResearcherSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatResearchLaunchDocumentSchema,
    responseSchema: VideoFormatResearchSchema,
    responseStatus: 200,
};
/** cap-video -> engine: record research failure. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatResearchFailurePutContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/ricerche/:researcher/fallimento',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, researcher: VideoFormatResearcherSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatResearchFailureDocumentSchema,
    responseSchema: VideoFormatResearchSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format research ReportGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatResearchReportGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/ricerche/:researcher/rapporto',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, researcher: VideoFormatResearcherSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoFormatResearchReportFileSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format ComparisonPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatComparisonPutContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/confronto',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatComparisonDocumentSchema,
    responseSchema: VideoFormatComparisonSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format ComparisonGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatComparisonGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/confronto',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoFormatComparisonSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format SelectionPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatSelectionPutContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/scelta',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatSelectionRequestSchema,
    responseSchema: VideoFormatSelectionSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format SelectionGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatSelectionGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/scelta',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoFormatSelectionSchema,
    responseStatus: 200,
};
/** cap-video -> engine: list works. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatWorkListContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoFormatWorkListSchema,
    responseStatus: 200,
};
/** cap-video -> engine: read one work. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatWorkGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere/:workId',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoFormatWorkSchema,
    responseStatus: 200,
};
/** cap-video -> engine: retry the failed download of a selected public work; answers the work list. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatWorkDownloadRetryContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/opere/:workId/scarico',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoFormatWorkListSchema,
    responseStatus: 202,
};
/** cap-video -> engine: quote the measure of a work. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatMeasureQuoteContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/opere/:workId/misura/preventivo',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatMeasureQuoteRequestSchema,
    responseSchema: VideoFormatMeasureQuoteSchema,
    responseStatus: 200,
};
/** cap-video -> engine: start the approved measure of a work. The engine refuses spesa_non_approvata, tetto_superato and preventivo_scaduto. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatMeasureStartContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/opere/:workId/misura',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatMeasureStartRequestSchema,
    responseSchema: VideoFormatMeasureRunSchema,
    responseStatus: 202,
};
/** cap-video -> engine: read the measure of a work. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatMeasureGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere/:workId/misura',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoFormatMeasureRunSchema,
    responseStatus: 200,
};
/** cap-video -> engine: image of a track of a work. The response is a binary image. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatWorkImageGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere/:workId/immagini/:image',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema, image: VideoFormatImageNameSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseMediaTypes: VIDEO_FORMAT_IMAGE_MEDIA_TYPES,
    responseStatus: 200,
};
/** cap-video -> engine: listen to a stretch of a public work; a protected work is refused with niente_audio. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatWorkListenContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere/:workId/ascolto',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema }).strict(),
    querySchema: VideoFormatListenQuerySchema,
    responseMediaTypes: VIDEO_FORMAT_LISTEN_MEDIA_TYPES,
    responseStatus: 200,
};
/** cap-video -> engine: manifest of the package of a protected work, sent before its frames. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatPackagePutContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/opere/:workId/pacchetto',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatProtectedPackageDocumentSchema,
    responseSchema: VideoFormatProtectedPackageSchema,
    responseStatus: 200,
};
/** cap-video -> engine: one frame of the package as a binary image; a name outside the manifest, a different digest and black frames are refused. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatPackageFramePutContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/opere/:workId/pacchetto/fotogrammi/:image',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema, image: VideoFormatImageNameSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    bodyMediaTypes: VIDEO_FORMAT_PACKAGE_FRAME_MEDIA_TYPES,
    maxBodyBytes: VIDEO_FORMAT_PACKAGE_FRAME_MAX_BYTES,
    responseSchema: VideoFormatProtectedPackageSchema,
    responseStatus: 200,
};
/** cap-video -> engine: read the package of a protected work. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatPackageGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere/:workId/pacchetto',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoFormatProtectedPackageSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format ReadingsPut. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatReadingsPutContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/opere/:workId/letture',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatReadingsDocumentSchema,
    responseSchema: VideoFormatReadingsSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format ReadingsGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatReadingsGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere/:workId/letture',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoFormatReadingsSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format WorksComparisonGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatWorksComparisonGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere-a-confronto',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoFormatWorksComparisonSchema,
    responseStatus: 200,
};
/** cap-video -> engine: the mandates of the readings of a measured work (same for both readers). Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatReadingMandatesGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere/:workId/letture/mandati',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoFormatReadingMandatesSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format reading round Quote. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatReadingQuoteContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/opere/:workId/letture/preventivo',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatReadingQuoteRequestSchema,
    responseSchema: VideoFormatReadingQuoteSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format reading round Start. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatReadingStartContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/opere/:workId/letture/giro',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatReadingStartRequestSchema,
    responseSchema: VideoFormatReadingRunSchema,
    responseStatus: 202,
};
/** cap-video -> engine: format reading round Get. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatReadingRunGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/opere/:workId/letture/giro',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoFormatReadingRunSchema,
    responseStatus: 200,
};
/** The part of a reading round as a path segment: text, like every path parameter; the engine and the studio convert it. */
const VideoFormatReadingPartParamSchema = z.string().regex(/^[1-8]$/);
/** cap-video -> engine: record the launch of one box (reader and part) of a reading round. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatReadingLaunchPutContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/opere/:workId/letture/giro/:reader/:part/lancio',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema, reader: VideoFormatResearcherSchema, part: VideoFormatReadingPartParamSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatReadingLaunchDocumentSchema,
    responseSchema: VideoFormatReadingRunSchema,
    responseStatus: 200,
};
/** cap-video -> engine: record the failure of one box (reader and part) of a reading round. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatReadingFailurePutContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/opere/:workId/letture/giro/:reader/:part/fallimento',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema, reader: VideoFormatResearcherSchema, part: VideoFormatReadingPartParamSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatReadingFailureDocumentSchema,
    responseSchema: VideoFormatReadingRunSchema,
    responseStatus: 200,
};
/** cap-video -> engine: deliver the answer of one box (reader and part) of a reading round; the engine finds and checks the readings block. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatReadingDeliveryPutContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/opere/:workId/letture/giro/:reader/:part/consegna',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema, reader: VideoFormatResearcherSchema, part: VideoFormatReadingPartParamSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatReadingDeliveryDocumentSchema,
    responseSchema: VideoFormatReadingRunSchema,
    responseStatus: 200,
};
/**
 * cap-video -> engine: upload the video file of our own episode (binary body; the title and the identity are in the query).
 * The engine accepts `nostra-puntata`; any other work is refused with opera_non_ammessa unless the engine allows an uploaded public work.
 * Internal, INTERNAL_SECRET_HEADER.
 */
export const officinaVideoFormatWorkUploadPutContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'PUT',
    path: '/api/format/:formatId/opere/:workId/file',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema }).strict(),
    querySchema: VideoFormatWorkUploadQuerySchema,
    bodyMediaTypes: VIDEO_FORMAT_UPLOAD_MEDIA_TYPES,
    maxBodyBytes: VIDEO_FORMAT_UPLOAD_MAX_BYTES,
    responseSchema: VideoFormatWorkSchema,
    responseStatus: 201,
};
/**
 * browser -> cap-video only: the studio builds the manifest from the session and sends it with PackagePut; the engine has no such route.
 * Subtitles and frame facts in, the package and the names under which the browser uploads each frame out. No identity in the query: the studio takes it from the session.
 */
export const officinaVideoFormatPackageFromCaptureContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/opere/:workId/pacchetto/da-cattura',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, workId: VideoFormatWorkIdSchema }).strict(),
    querySchema: z.object({}).strict(),
    requestSchema: VideoFormatPackageFromCaptureRequestSchema,
    responseSchema: VideoFormatPackageFromCaptureResultSchema,
    responseStatus: 201,
};
/** cap-video -> engine: format BibleGet. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatBibleGetContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'GET',
    path: '/api/format/:formatId/bibbia',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    responseSchema: VideoFormatBibleSchema,
    responseStatus: 200,
};
/** cap-video -> engine: format SaidRuleAdd. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatSaidRuleAddContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/bibbia/regole',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatSaidRuleRequestSchema,
    responseSchema: VideoFormatBibleSchema,
    responseStatus: 201,
};
/** cap-video -> engine: format RuleDecide. Identity is in the query. Internal, INTERNAL_SECRET_HEADER. */
export const officinaVideoFormatRuleDecideContract = {
    errorSchema: VideoEngineErrorSchema,
    method: 'POST',
    path: '/api/format/:formatId/bibbia/regole/:ruleId/decisione',
    paramsSchema: z.object({ formatId: VideoFormatIdSchema, ruleId: VideoFormatRuleIdSchema }).strict(),
    querySchema: VideoFormatScopeQuerySchema,
    requestSchema: VideoFormatRuleDecisionRequestSchema,
    responseSchema: VideoFormatBibleSchema,
    responseStatus: 200,
};
//# sourceMappingURL=officina-video.js.map