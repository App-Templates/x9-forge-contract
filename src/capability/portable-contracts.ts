import { VideoAnalysisCatalogSchema, VideoAnalysisProfileRequestSchema, VideoAnalysisProfileChoiceSchema } from './video/analisi.js';
import { VideoMeasuredVideoCreateRequestSchema, VideoMeasuredVideoSchema, VideoMeasuredVideoListSchema } from './video/format-video.js';
import { VideoTariffEntryListSchema, VideoTariffConfirmRequestSchema } from './video/listino.js';
import { officinaVideoAnalysisCatalogGetContract, officinaVideoAnalysisProfilePutContract, officinaVideoMeasuredVideoCreateContract, officinaVideoMeasuredVideoListContract, officinaVideoMeasuredVideoGetContract, officinaVideoTariffListContract, officinaVideoTariffConfirmContract } from '../http/endpoints/officina-video.js';
import { VideoFormatBibleSchema, VideoFormatSaidRuleRequestSchema, VideoFormatRuleDecisionRequestSchema } from './video/format-regole.js';
import { officinaVideoFormatBibleGetContract, officinaVideoFormatSaidRuleAddContract, officinaVideoFormatRuleDecideContract } from '../http/endpoints/officina-video.js';
import { VideoFormatReadingsDocumentSchema, VideoFormatReadingsSchema, VideoFormatWorksComparisonSchema } from './video/format-letture.js';
import { officinaVideoFormatReadingsPutContract, officinaVideoFormatReadingsGetContract, officinaVideoFormatWorksComparisonGetContract } from '../http/endpoints/officina-video.js';
import { VideoFormatReadingMandatesSchema, VideoFormatReadingQuoteRequestSchema, VideoFormatReadingQuoteSchema, VideoFormatReadingStartRequestSchema, VideoFormatReadingRunSchema, VideoFormatReadingLaunchDocumentSchema, VideoFormatReadingFailureDocumentSchema, VideoFormatReadingDeliveryDocumentSchema, VideoFormatGivenReadingsDocumentSchema } from './video/format-letture-giro.js';
import { officinaVideoFormatReadingMandatesGetContract, officinaVideoFormatReadingQuoteContract, officinaVideoFormatReadingStartContract, officinaVideoFormatReadingRunGetContract, officinaVideoFormatReadingLaunchPutContract, officinaVideoFormatReadingFailurePutContract, officinaVideoFormatReadingDeliveryPutContract, officinaVideoFormatWorkUploadPutContract } from '../http/endpoints/officina-video.js';
import { VideoFormatWorkListSchema, VideoFormatWorkSchema, VideoFormatMeasureQuoteRequestSchema, VideoFormatMeasureQuoteSchema, VideoFormatMeasureStartRequestSchema, VideoFormatMeasureRunSchema, VideoFormatListenQuerySchema, VideoFormatProtectedPackageDocumentSchema, VideoFormatProtectedPackageSchema, VideoFormatWorkUploadQuerySchema } from './video/format-opera.js';
import { officinaVideoFormatWorkListContract, officinaVideoFormatWorkGetContract, officinaVideoFormatWorkDownloadRetryContract, officinaVideoFormatMeasureQuoteContract, officinaVideoFormatMeasureStartContract, officinaVideoFormatMeasureGetContract, officinaVideoFormatWorkImageGetContract, officinaVideoFormatWorkListenContract, officinaVideoFormatPackagePutContract, officinaVideoFormatPackageFramePutContract, officinaVideoFormatPackageGetContract } from '../http/endpoints/officina-video.js';
import { VideoFormatComparisonDocumentSchema, VideoFormatComparisonSchema, VideoFormatSelectionRequestSchema, VideoFormatSelectionSchema } from './video/format-ricerche.js';
import { officinaVideoFormatComparisonPutContract, officinaVideoFormatComparisonGetContract, officinaVideoFormatSelectionPutContract, officinaVideoFormatSelectionGetContract } from '../http/endpoints/officina-video.js';
import { VideoFormatManualResearchStartRequestSchema, VideoFormatResearchLaunchDocumentSchema, VideoFormatResearchFailureDocumentSchema, VideoFormatResearchQuoteRequestSchema, VideoFormatResearchQuoteSchema, VideoFormatResearchStartRequestSchema, VideoFormatResearchSchema, VideoFormatResearchReportDocumentSchema, VideoFormatResearchReportFileSchema } from './video/format-ricerche.js';
import { officinaVideoFormatResearchManualStartContract, officinaVideoFormatResearchLaunchPutContract, officinaVideoFormatResearchFailurePutContract, officinaVideoFormatResearchQuoteContract, officinaVideoFormatResearchStartContract, officinaVideoFormatResearchGetContract, officinaVideoFormatResearchReportPutContract, officinaVideoFormatResearchReportGetContract } from '../http/endpoints/officina-video.js';
import { VideoFormatCreateRequestSchema, VideoFormatSchema, VideoFormatListSchema, VideoFormatBriefDocumentSchema } from './video/format-brief.js';
import { officinaVideoFormatCreateContract, officinaVideoFormatListContract, officinaVideoFormatGetContract, officinaVideoFormatBriefPutContract } from '../http/endpoints/officina-video.js';
import { z } from 'zod';
import { VideoLongFramesDocumentSchema, VideoLongFramesSchema, VideoLongFramesApproveRequestSchema } from './video/lungo-fotogrammi.js';
import { VideoLongProductionSettingsSchema, VideoLongProductionSchema, VideoLongRunQuoteRequestSchema, VideoLongRunQuoteSchema, VideoLongRunRequestSchema, VideoLongChapterRunSchema, VideoLongChapterFramesSchema, VideoLongChapterFramesApproveRequestSchema, VideoLongJoinRequestSchema, VideoLongFinalVideoSchema } from './video/lungo-produzione.js';
import { officinaVideoLongFramesPutContract, officinaVideoLongFramesGetContract, officinaVideoLongFramesApproveContract, officinaVideoLongProductionSettingsPutContract, officinaVideoLongProductionGetContract, officinaVideoLongRunQuoteContract, officinaVideoLongRunStartContract, officinaVideoLongChapterFramesGetContract, officinaVideoLongChapterFramesApproveContract, officinaVideoLongChapterFrameImageGetContract, officinaVideoLongJoinContract, officinaVideoLongVideoGetContract, officinaVideoLongVideoFileGetContract } from '../http/endpoints/officina-video.js';
import { VideoLongResearchStartRequestSchema, VideoLongResearchSchema, VideoLongDossierDocumentSchema, VideoLongDossierSchema, VideoLongChaptersDocumentSchema, VideoLongChaptersSchema, VideoLongChaptersApproveRequestSchema } from './video/lungo-ricerca.js';
import { officinaVideoLongResearchStartContract, officinaVideoLongResearchGetContract, officinaVideoLongDossierPutContract, officinaVideoLongDossierGetContract, officinaVideoLongChaptersPutContract, officinaVideoLongChaptersGetContract, officinaVideoLongChaptersApproveContract } from '../http/endpoints/officina-video.js';
import { parallelCharacterExportContract, officinaVideoParallelImportContract } from '../http/endpoints/parallel-personaggi.js';
import { VideoParallelExportQuerySchema, VideoParallelExportSchema, VideoParallelExportErrorSchema } from './video/personaggio-parallel.js';
import { VideoParallelImportRequestSchema, VideoParallelImportResultSchema } from './video/personaggio-parallel-import.js';
import { VideoOutfitStyleRequestSchema, VideoOutfitStyleResultSchema } from './video/abito-stile.js';
import { officinaVideoModelOutfitStyleContract } from '../http/endpoints/officina-video.js';
import { VideoLongScopeQuerySchema, VideoLongCreateRequestSchema, VideoLongProjectSchema, VideoLongProjectListSchema } from './video/lungo.js';
import { VideoLongDraftDocumentSchema, VideoLongDraftSchema, VideoLongDraftApproveRequestSchema } from './video/lungo-bozza.js';
import { VideoCostByStepSchema } from './video/costo-passi.js';
import { officinaVideoLongCreateContract, officinaVideoLongListContract, officinaVideoLongGetContract, officinaVideoLongDraftPutContract, officinaVideoLongDraftGetContract, officinaVideoLongDraftApproveContract, officinaVideoLongCostGetContract } from '../http/endpoints/officina-video.js';
import { CapabilityOrdinaryCallSnapshotSchema, CapabilityOrdinaryConfigurationSchema, CapabilityOrdinaryConfigStateSchema, CapabilityOrdinaryAppliedSchema, sameOrdinaryData } from './ordinary-configuration.js';
import { CapabilityParameterKeySchema, CapabilityParameterValueSchema } from './parameters.js';
import { ToolCallRequestSchema } from './tool-call.js';
import { RagQueryRequestSchema, RagQueryResponseSchema } from '../rag/rag-query.js';
import { VideoEngineJobSchema, VideoEngineJobResponseSchema, VideoEngineProjectSchema, VideoEngineRoutePlanRequestSchema, VideoEngineRouteApproveRequestSchema, VideoEngineRouteRunRequestSchema, VideoEngineErrorSchema, VideoEngineHealthSchema, VideoEngineIdSchema } from './video/engine.js';
import { VideoEngineStoryRequestSchema, VideoEngineStoryEstimateSchema } from './video/story.js';
import { VideoFootageAddQuerySchema, VideoFootageJobAcceptedSchema, VideoEngineFootageRejectedSchema, VideoFootageJobQuerySchema, VideoFootageJobSchema, VideoFootageListQuerySchema, VideoFootageListSchema } from './video/footage.js';
import { AgentOrdinaryAuthorityQuerySchema, AgentOrdinaryAuthoritySchema, parseAgentOrdinaryAuthorityResponse } from '../agent/ordinary-authority.js';
import { CapabilityOrdinaryBundleReferenceSchema, CapabilityOrdinaryLifecycleRequestSchema, CapabilityOrdinaryLifecycleReceiptSchema, CapabilityOrdinaryLifecycleTransactionSchema, parseCapabilityOrdinaryLifecycle, parseCapabilityOrdinaryLifecycleReceipt } from './ordinary-lifecycle.js';
import { agentOrdinaryAuthorityContract } from '../http/endpoints/internal-agents-ordinary-authority.js';
import { ordinaryCapabilityLifecyclePutContract, ordinaryCapabilityAgentConfigGetContract } from '../http/endpoints/internal-capability-agent.js';
import { capToolCallContract } from '../http/endpoints/cap-tool-call.js';
import { officinaVideoJobContract, officinaVideoHealthContract, officinaVideoStoryContract, officinaVideoStoryEstimateContract, officinaVideoProjectGetContract, officinaVideoPlanContract, officinaVideoApproveContract, officinaVideoRunContract, officinaVideoFootageAddContract, officinaVideoFootageJobGetContract, officinaVideoFootageListContract, officinaVideoModelCreateContract, officinaVideoModelListContract, officinaVideoModelGetContract, officinaVideoModelVersionCreateContract, officinaVideoModelRefAddContract, officinaVideoModelRefGetContract, officinaVideoModelApproveContract, officinaVideoModelProductionCreateContract, officinaVideoOutfitProductionCreateContract, officinaVideoModelRegiaApplyContract, officinaVideoModelStateContract, officinaVideoModelFrameContract, officinaVideoModelFrameApproveContract, officinaVideoPresetFromVideoStartContract, officinaVideoPresetFromVideoJobGetContract, officinaVideoUserPresetListContract, officinaVideoUserPresetGetContract, officinaVideoUserPresetSaveContract } from '../http/endpoints/officina-video.js';
import { officinaVideoEnvironmentCreateContract, officinaVideoEnvironmentListContract, officinaVideoEnvironmentGetContract, officinaVideoEnvironmentVersionCreateContract, officinaVideoEnvironmentAngleAddContract, officinaVideoEnvironmentAngleGetContract, officinaVideoEnvironmentApproveContract } from '../http/endpoints/officina-video.js';
import { VideoModelScopeQuerySchema, VideoModelRefAddQuerySchema, VideoModelCreateRequestSchema, VideoModelVersionCreateRequestSchema, VideoModelApproveRequestSchema, VideoModelSchema, VideoModelListSchema, VideoModelVersionSchema } from './video/modella.js';
import { VideoEnvironmentScopeQuerySchema, VideoEnvironmentCreateRequestSchema, VideoEnvironmentSchema, VideoEnvironmentListSchema, VideoEnvironmentVersionSchema, VideoEnvironmentAngleRequestSchema, VideoEnvironmentApproveRequestSchema, VideoEnvironmentVersionCreateRequestSchema } from './video/ambiente.js';
import { VideoOutfitProductionQuerySchema, VideoOutfitProductionCreatedSchema } from './video/abito.js';
import { VideoModelProductionQuerySchema, VideoModelProductionCreatedSchema, VideoModelProductionStateSchema, VideoModelFrameRequestSchema, VideoModelFrameApproveRequestSchema } from './video/produzione-modella.js';
import { VideoPresetFromVideoStartQuerySchema, VideoPresetFromVideoStartRequestSchema, VideoPresetFromVideoJobSchema, VideoUserPresetListSchema, VideoUserPresetSchema, VideoPresetSaveRequestSchema } from './video/preset-da-video.js';
import { VideoModelRegiaDocumentSchema } from './video/regia.js';
import { INTERNAL_SECRET_HEADER } from '../auth/auth-headers.js';

// Narrow using canonical schemas, never copied definitions. Structured refinement portability is gated.
const snapshot = CapabilityOrdinaryCallSnapshotSchema.safeExtend({ values: z.record(CapabilityParameterKeySchema, CapabilityParameterValueSchema) });
const ordinaryCall = ToolCallRequestSchema.safeExtend({
  tenantId: ToolCallRequestSchema.shape.tenantId.unwrap(), ownerId: ToolCallRequestSchema.shape.ownerId.unwrap(),
  ordinaryConfiguration: snapshot,
}).strict();
const emptyConfiguration = CapabilityOrdinaryConfigurationSchema.safeExtend({ parameters: z.array(z.never()).max(0) });
const authorityResponse = AgentOrdinaryAuthoritySchema.safeExtend({ configuration: emptyConfiguration.nullable() });
const ragCall = ToolCallRequestSchema.safeExtend({
  tenantId: ToolCallRequestSchema.shape.tenantId.unwrap(), ownerId: ToolCallRequestSchema.shape.ownerId.unwrap(), ordinaryConfiguration: snapshot.optional(),
}).strict();
const lifecycleRequest = CapabilityOrdinaryLifecycleRequestSchema.safeExtend({ configuration: emptyConfiguration.optional() });
const emptyState = CapabilityOrdinaryConfigStateSchema.safeExtend({ desired: emptyConfiguration.nullable(), applied: CapabilityOrdinaryAppliedSchema.safeExtend({ configuration: emptyConfiguration }).nullable(), failed: z.null(), effectiveParameters: z.array(z.never()).max(0) });
const lifecycleReceipt = CapabilityOrdinaryLifecycleReceiptSchema.safeExtend({ request: lifecycleRequest, ordinaryState: emptyState });
const lifecycleTransaction = CapabilityOrdinaryLifecycleTransactionSchema.safeExtend({
  request: lifecycleRequest, previousState: emptyState, receipts: z.array(lifecycleReceipt).max(4),
});
const lifecycleAuthority = authorityResponse.safeExtend({ current: CapabilityOrdinaryBundleReferenceSchema.nullable(), transaction: lifecycleTransaction.nullable() });

export type PortableCapabilityRule =
  | { op: 'empty_configuration_target' }
  | { op: 'ordinary_empty_state' }
  | { op: 'max_properties'; path: string; max: number }
  | { op: 'equal_paths'; left: string; right: string }
  | { op: 'equal_paths_if_present'; left: string; right: string }
  | { op: 'timestamp_after_if_present'; earlier: string; later: string }
  | { op: 'authority_equal'; path: string }
  | { op: 'normalize_integer'; path: string; schema: Record<string, unknown> }
  | { op: 'authority_lookup'; identitySchema: Record<string, unknown>; bindings: Array<{ path: string; authorityPath: string }> }
  | { op: 'membership_call'; capability: string }
  | { op: 'lifecycle_request'; sameBundleActions: string[]; reloadActions: string[]; phaseOrder: Record<string, string[]>; runtimeBinding: [string, string];
    authorityBindings: Array<[string, string]>; nullishBindingFields: string[]; ignoredBindingFields: string[];
    previousStateBindings: Array<[string, string]>; receiptFenceFields: string[]; ambiguousStates: string[] }
  | { op: 'lifecycle_receipt'; targetBindings: Array<[string, string]>; runtimeBinding: [string, string];
    preparationPhases: string[]; inactiveMemberships: string[]; fenceFields: string[] };
export interface PortableCapabilityContract {
  supported: boolean;
  schema: Record<string, unknown> | null;
  rules: PortableCapabilityRule[];
  gates: string[];
  customRefinements: number;
  limitations: string[];
}
export interface PortableCapabilityCatalog {
  format: 'x9-capability-portable-v1';
  contracts: Record<string, PortableCapabilityContract>;
  transports: Record<string, { method: string; path: string; authHeader: string; paramsSchema: Record<string, unknown>; queryContract?: string; requestContract?: string; responseContract?: string; errorContract?: string; bodyMediaTypes?: readonly string[]; maxBodyBytes?: number }>;
}

/** Probes on which `String.prototype.trim` is the only plausible overwrite: whitespace of every JS class, case, inner spaces. */
const TRIM_PROBES = [' a B ', '\t\n\u000b\f\r x\u00a0', '\ufeff\u1680\u2000\u200a\u2028\u2029\u202f\u205f\u3000y z\u3000', '\u001c q \u001c', 'Ab', ''];

/** True when a zod check is an overwrite that behaves exactly as `trim()` (portable as the `x-trim` keyword). */
function isTrimCheck(check: unknown): boolean {
  const def = (check as { _zod?: { def?: { check?: string; tx?: unknown } } } | undefined)?._zod?.def;
  if (def?.check !== 'overwrite' || typeof def.tx !== 'function') return false;
  const tx = def.tx as (value: string) => unknown;
  return TRIM_PROBES.every(probe => tx(probe) === probe.trim());
}

/** A string schema whose first check is trim: zod trims before every length/pattern check, as `x-trim` says. */
function hasLeadingTrim(schema: unknown): boolean {
  const def = (schema as { _zod?: { def?: { type?: string; checks?: unknown[] } } } | undefined)?._zod?.def;
  return def?.type === 'string' && isTrimCheck(def.checks?.[0]);
}

/**
 * JSON Schema of a canonical zod schema for the portable catalog. `trim()` has no standard keyword: it is carried
 * as `x-trim: true` (strip JS whitespace first, then check and return the trimmed text), so the generated Python
 * runtime admits exactly what zod admits.
 */
export function portableJsonSchema(schema: z.ZodType): Record<string, unknown> {
  return z.toJSONSchema(schema, {
    io: 'input', target: 'draft-2020-12',
    override: (ctx) => { if (hasLeadingTrim(ctx.zodSchema)) (ctx.jsonSchema as Record<string, unknown>)['x-trim'] = true; },
  }) as Record<string, unknown>;
}

/** Count non-JSON custom checks so a newly added refinement cannot silently become portable. */
function customRefinements(schema: z.ZodType, seen = new Set<object>()): number {
  if (seen.has(schema)) return 0;
  seen.add(schema);
  const def = schema._zod.def as unknown as Record<string, unknown>;
  const checks = (def.checks ?? []) as Array<{ _zod: { def: { check: string } } }>;
  // A custom check, or an overwrite other than a leading trim, has no JSON Schema form: it must be gated, never dropped.
  let count = checks.filter((check, index) => check._zod.def.check === 'custom'
    || (check._zod.def.check === 'overwrite' && !(index === 0 && isTrimCheck(check)))).length;
  const visit = (value: unknown): void => {
    if (value && typeof value === 'object' && '_zod' in value) count += customRefinements(value as z.ZodType, seen);
    else if (Array.isArray(value)) value.forEach(visit);
  };
  for (const key of ['innerType', 'element', 'keyType', 'valueType', 'in', 'out', 'catchall']) visit(def[key]);
  visit(def.options);
  if (def.shape) Object.values(def.shape).forEach(visit);
  if (def.type === 'lazy') visit((def.getter as () => z.ZodType)());
  return count;
}

const organizationRunRule: PortableCapabilityRule = { op: 'equal_paths_if_present', left: 'organization.attempt.runId', right: 'organization.organizationRun.runId' };
const organizationExpiryRule: PortableCapabilityRule = { op: 'timestamp_after_if_present', earlier: 'organization.organizationRun.issuedAt', later: 'organization.organizationRun.expiresAt' };
const callRules: PortableCapabilityRule[] = [
  { op: 'max_properties', path: 'ordinaryConfiguration.values', max: 100 },
  ...['tenantId', 'ownerId', 'agentId'].map(key => ({ op: 'equal_paths' as const, left: `ordinaryConfiguration.scope.${key}`, right: key })),
  { op: 'authority_equal', path: 'ordinaryConfiguration' },
  organizationRunRule,
  organizationExpiryRule,
];
const authorityRules: PortableCapabilityRule[] = [
  { op: 'empty_configuration_target' },
  { op: 'equal_paths', left: 'scope.agentId', right: 'identity.runtimeAgentId' },
  { op: 'authority_lookup', identitySchema: z.toJSONSchema(AgentOrdinaryAuthoritySchema.shape.identity), bindings: [
    { path: 'scope.tenantId', authorityPath: 'lookup.tenantId' },
    { path: 'scope.ownerId', authorityPath: 'lookup.ownerId' },
    { path: 'scope.agentId', authorityPath: 'lookup.runtimeAgentId' },
    { path: 'capability', authorityPath: 'lookup.capability' },
    { path: 'requestId', authorityPath: 'lookup.requestId' },
    { path: 'bundle.appliedVersion', authorityPath: 'lookup.bundleVersion' },
    { path: 'bundle.sha256', authorityPath: 'lookup.bundleSha256' },
    { path: 'identity', authorityPath: 'identity' },
  ] },
];
const receiptRule: PortableCapabilityRule = { op: 'lifecycle_receipt',
  targetBindings: [['request.scope', 'ordinaryState.scope'], ['request.capability', 'ordinaryState.capability']],
  runtimeBinding: ['request.scope.agentId', 'request.identity.runtimeAgentId'],
  preparationPhases: ['prepare', 'suspend'], inactiveMemberships: ['disabled', 'removed'], fenceFields: ['operationId', 'fence'],
};
const lifecycleRules: PortableCapabilityRule[] = [{ op: 'lifecycle_request', sameBundleActions: ['start', 'stop', 'restart'], reloadActions: ['reload'], phaseOrder: {
  prepare: [], suspend: ['prepared'], activate: ['suspended'], rollback: ['prepared', 'suspended', 'activated'],
}, runtimeBinding: ['scope.agentId', 'identity.runtimeAgentId'],
authorityBindings: [['scope', 'scope'], ['identity', 'identity'], ['capability', 'capability'], ['requestId', 'requestId'], ['transition.to', 'bundle'], ['targetMembership', 'membership'], ['operation', 'operation'], ['configuration', 'configuration']],
nullishBindingFields: ['configuration', 'operation'],
ignoredBindingFields: ['phase'], previousStateBindings: [['previousState.scope', 'scope'], ['previousState.capability', 'capability']],
receiptFenceFields: ['operationId', 'fence'], ambiguousStates: ['pending', 'ambiguous'],
}];

/** Export data consumed by the compiled generator. Gated schemas are documentation, never admission. */
export function getPortableCapabilityContracts(): PortableCapabilityCatalog {
  const contracts: Record<string, PortableCapabilityContract> = {};
  const add = (name: string, schema: z.ZodType, rules: PortableCapabilityRule[], expectedChecks: number | null, gates: string[] = []): void => {
    const count = customRefinements(schema);
    if (expectedChecks !== null && count !== expectedChecks) throw new Error(`Uncovered refinement in portable contract ${name}`);
    let json: Record<string, unknown> | null = null;
    try { json = portableJsonSchema(schema); }
    catch {
      if (gates.length === 0) throw new Error(`Nonportable schema in ${name}`);
      gates = [...gates, 'JSON Schema conversion requires an explicit transform/recursive codec'];
    }
    contracts[name] = { supported: gates.length === 0, schema: json, rules, gates, customRefinements: count, limitations: [] };
  };
  add('ordinarySnapshot', snapshot, [{ op: 'max_properties', path: 'values', max: 100 }, { op: 'authority_equal', path: '' }], 1);
  add('ordinaryToolCall', ordinaryCall, callRules, 4);
  add('ragToolCall', ragCall, [{ op: 'membership_call', capability: 'rag' }, organizationRunRule, organizationExpiryRule], 4);
  add('ragQueryRequest', RagQueryRequestSchema, [], 0);
  add('ragQueryResponse', RagQueryResponseSchema, [], 0);
  add('videoEngineJob', VideoEngineJobSchema, [], 0);
  add('videoEngineJobResponse', VideoEngineJobResponseSchema, [], 0);
  add('videoEngineStoryRequest', VideoEngineStoryRequestSchema, [], 0);
  add('videoEngineStoryEstimate', VideoEngineStoryEstimateSchema, [], 0);
  add('videoEngineProject', VideoEngineProjectSchema, [], 0);
  add('videoEnginePlanRequest', VideoEngineRoutePlanRequestSchema, [], 0);
  add('videoEngineApproveRequest', VideoEngineRouteApproveRequestSchema, [], 0);
  add('videoEngineRunRequest', VideoEngineRouteRunRequestSchema, [], 0);
  add('videoEngineError', VideoEngineErrorSchema, [], 0);
  add('videoEngineHealth', VideoEngineHealthSchema, [], 0);
  add('videoEngineFootageAddQuery', VideoFootageAddQuerySchema, [], 0);
  add('videoEngineFootageJobAccepted', VideoFootageJobAcceptedSchema, [], 0);
  add('videoEngineFootageRejected', VideoEngineFootageRejectedSchema, [], 0);
  add('videoEngineFootageJobQuery', VideoFootageJobQuerySchema, [], 0);
  add('videoEngineFootageJob', VideoFootageJobSchema, [], 0);
  add('videoEngineFootageListQuery', VideoFootageListQuerySchema, [], 0);
  add('videoEngineFootageList', VideoFootageListSchema, [], 0);
  add('videoEngineModelQuery', VideoModelScopeQuerySchema, [], 0);
  add('parallelCharacterExportQuery', VideoParallelExportQuerySchema, [], 0);
  add('parallelCharacterExport', VideoParallelExportSchema, [], 0);
  add('parallelCharacterExportError', VideoParallelExportErrorSchema, [], 0);
  add('videoEngineParallelImportRequest', VideoParallelImportRequestSchema, [], 0);
  add('videoEngineParallelImportResult', VideoParallelImportResultSchema, [], 0);
  add('videoEngineOutfitStyleRequest', VideoOutfitStyleRequestSchema, [], 0);
  add('videoEngineOutfitStyleResult', VideoOutfitStyleResultSchema, [], 0);
  add('videoEngineModelRefAddQuery', VideoModelRefAddQuerySchema, [], 0);
  add('videoEngineModelCreateRequest', VideoModelCreateRequestSchema, [], 0);
  add('videoEngineModelVersionCreateRequest', VideoModelVersionCreateRequestSchema, [], 0);
  add('videoEngineModelApproveRequest', VideoModelApproveRequestSchema, [], 0);
  add('videoEngineModel', VideoModelSchema, [], 0);
  add('videoEngineModelList', VideoModelListSchema, [], 0);
  add('videoEngineModelVersion', VideoModelVersionSchema, [], 0);
  add('videoEngineModelProductionQuery', VideoModelProductionQuerySchema, [], 0);
  add('videoEngineModelProductionCreated', VideoModelProductionCreatedSchema, [], 0);
  add('videoEngineOutfitProductionQuery', VideoOutfitProductionQuerySchema, [], 0);
  add('videoEngineOutfitProductionCreated', VideoOutfitProductionCreatedSchema, [], 0);
  add('videoEngineLongQuery', VideoLongScopeQuerySchema, [], 0);
  add('videoEngineAnalysisCatalog', VideoAnalysisCatalogSchema, [], 0);
  add('videoEngineAnalysisProfileRequest', VideoAnalysisProfileRequestSchema, [], 0);
  add('videoEngineAnalysisProfileChoice', VideoAnalysisProfileChoiceSchema, [], 0);
  add('videoEngineMeasuredVideoCreateRequest', VideoMeasuredVideoCreateRequestSchema, [], 0);
  add('videoEngineMeasuredVideo', VideoMeasuredVideoSchema, [], 0);
  add('videoEngineMeasuredVideoList', VideoMeasuredVideoListSchema, [], 0);
  add('videoEngineTariffEntryList', VideoTariffEntryListSchema, [], 0);
  add('videoEngineTariffConfirmRequest', VideoTariffConfirmRequestSchema, [], 0);
  add('videoEngineFormatCreateRequest', VideoFormatCreateRequestSchema, [], 0);
  add('videoEngineFormat', VideoFormatSchema, [], 0);
  add('videoEngineFormatList', VideoFormatListSchema, [], 0);
  add('videoEngineFormatBriefDocument', VideoFormatBriefDocumentSchema, [], 0);
  add('videoEngineFormatResearchQuoteRequest', VideoFormatResearchQuoteRequestSchema, [], 0);
  add('videoEngineFormatResearchQuote', VideoFormatResearchQuoteSchema, [], 0);
  add('videoEngineFormatResearchStartRequest', VideoFormatResearchStartRequestSchema, [], 0);
  add('videoEngineFormatManualResearchStartRequest', VideoFormatManualResearchStartRequestSchema, [], 0);
  add('videoEngineFormatResearch', VideoFormatResearchSchema, [], 0);
  add('videoEngineFormatResearchLaunchDocument', VideoFormatResearchLaunchDocumentSchema, [], 0);
  add('videoEngineFormatResearchFailureDocument', VideoFormatResearchFailureDocumentSchema, [], 0);
  add('videoEngineFormatResearchReportDocument', VideoFormatResearchReportDocumentSchema, [], 0);
  add('videoEngineFormatResearchReportFile', VideoFormatResearchReportFileSchema, [], 0);
  add('videoEngineFormatComparisonDocument', VideoFormatComparisonDocumentSchema, [], 0);
  add('videoEngineFormatComparison', VideoFormatComparisonSchema, [], 0);
  add('videoEngineFormatSelectionRequest', VideoFormatSelectionRequestSchema, [], 0);
  add('videoEngineFormatSelection', VideoFormatSelectionSchema, [], 0);
  add('videoEngineFormatWorkList', VideoFormatWorkListSchema, [], 0);
  add('videoEngineFormatWork', VideoFormatWorkSchema, [], 0);
  add('videoEngineFormatMeasureQuoteRequest', VideoFormatMeasureQuoteRequestSchema, [], 0);
  add('videoEngineFormatMeasureQuote', VideoFormatMeasureQuoteSchema, [], 0);
  add('videoEngineFormatMeasureStartRequest', VideoFormatMeasureStartRequestSchema, [], 0);
  add('videoEngineFormatMeasureRun', VideoFormatMeasureRunSchema, [], 0);
  add('videoEngineFormatListenQuery', VideoFormatListenQuerySchema, [], 0);
  add('videoEngineFormatPackageDocument', VideoFormatProtectedPackageDocumentSchema, [], 0);
  add('videoEngineFormatPackage', VideoFormatProtectedPackageSchema, [], 0);
  add('videoEngineFormatReadingsDocument', VideoFormatReadingsDocumentSchema, [], 0);
  add('videoEngineFormatReadings', VideoFormatReadingsSchema, [], 0);
  add('videoEngineFormatWorksComparison', VideoFormatWorksComparisonSchema, [], 0);
  add('videoEngineFormatReadingMandates', VideoFormatReadingMandatesSchema, [], 0);
  add('videoEngineFormatReadingQuoteRequest', VideoFormatReadingQuoteRequestSchema, [], 0);
  add('videoEngineFormatReadingQuote', VideoFormatReadingQuoteSchema, [], 0);
  add('videoEngineFormatReadingStartRequest', VideoFormatReadingStartRequestSchema, [], 0);
  add('videoEngineFormatReadingRun', VideoFormatReadingRunSchema, [], 0);
  add('videoEngineFormatReadingLaunchDocument', VideoFormatReadingLaunchDocumentSchema, [], 0);
  add('videoEngineFormatReadingFailureDocument', VideoFormatReadingFailureDocumentSchema, [], 0);
  add('videoEngineFormatReadingDeliveryDocument', VideoFormatReadingDeliveryDocumentSchema, [], 0);
  add('videoEngineFormatGivenReadingsDocument', VideoFormatGivenReadingsDocumentSchema, [], 0);
  add('videoEngineFormatWorkUploadQuery', VideoFormatWorkUploadQuerySchema, [], 0);
  add('videoEngineFormatBible', VideoFormatBibleSchema, [], 0);
  add('videoEngineFormatSaidRuleRequest', VideoFormatSaidRuleRequestSchema, [], 0);
  add('videoEngineFormatRuleDecisionRequest', VideoFormatRuleDecisionRequestSchema, [], 0);
  add('videoEngineLongFramesDocument', VideoLongFramesDocumentSchema, [], 0);
  add('videoEngineLongFrames', VideoLongFramesSchema, [], 0);
  add('videoEngineLongFramesApproveRequest', VideoLongFramesApproveRequestSchema, [], 0);
  add('videoEngineLongProductionSettings', VideoLongProductionSettingsSchema, [], 0);
  add('videoEngineLongProduction', VideoLongProductionSchema, [], 0);
  add('videoEngineLongRunQuoteRequest', VideoLongRunQuoteRequestSchema, [], 0);
  add('videoEngineLongRunQuote', VideoLongRunQuoteSchema, [], 0);
  add('videoEngineLongRunRequest', VideoLongRunRequestSchema, [], 0);
  add('videoEngineLongChapterRun', VideoLongChapterRunSchema, [], 0);
  add('videoEngineLongChapterFrames', VideoLongChapterFramesSchema, [], 0);
  add('videoEngineLongChapterFramesApproveRequest', VideoLongChapterFramesApproveRequestSchema, [], 0);
  add('videoEngineLongJoinRequest', VideoLongJoinRequestSchema, [], 0);
  add('videoEngineLongFinalVideo', VideoLongFinalVideoSchema, [], 0);
  add('videoEngineLongResearchStartRequest', VideoLongResearchStartRequestSchema, [], 0);
  add('videoEngineLongResearch', VideoLongResearchSchema, [], 0);
  add('videoEngineLongDossierDocument', VideoLongDossierDocumentSchema, [], 0);
  add('videoEngineLongDossier', VideoLongDossierSchema, [], 0);
  add('videoEngineLongChaptersDocument', VideoLongChaptersDocumentSchema, [], 0);
  add('videoEngineLongChapters', VideoLongChaptersSchema, [], 0);
  add('videoEngineLongChaptersApproveRequest', VideoLongChaptersApproveRequestSchema, [], 0);
  add('videoEngineLongCreateRequest', VideoLongCreateRequestSchema, [], 0);
  add('videoEngineLongProject', VideoLongProjectSchema, [], 0);
  add('videoEngineLongProjectList', VideoLongProjectListSchema, [], 0);
  add('videoEngineLongDraftDocument', VideoLongDraftDocumentSchema, [], 0);
  add('videoEngineLongDraft', VideoLongDraftSchema, [], 0);
  add('videoEngineLongDraftApproveRequest', VideoLongDraftApproveRequestSchema, [], 0);
  add('videoEngineLongCostByStep', VideoCostByStepSchema, [], 0);
  add('videoEnginePresetFromVideoQuery', VideoPresetFromVideoStartQuerySchema, [], 0);
  add('videoEnginePresetFromVideoStartRequest', VideoPresetFromVideoStartRequestSchema, [], 0);
  add('videoEnginePresetFromVideoJob', VideoPresetFromVideoJobSchema, [], 0);
  add('videoEngineUserPresetList', VideoUserPresetListSchema, [], 0);
  add('videoEngineUserPreset', VideoUserPresetSchema, [], 0);
  add('videoEnginePresetSaveRequest', VideoPresetSaveRequestSchema, [], 0);
  add('videoEngineEnvironmentQuery', VideoEnvironmentScopeQuerySchema, [], 0);
  add('videoEngineEnvironmentCreateRequest', VideoEnvironmentCreateRequestSchema, [], 0);
  add('videoEngineEnvironment', VideoEnvironmentSchema, [], 0);
  add('videoEngineEnvironmentList', VideoEnvironmentListSchema, [], 0);
  add('videoEngineEnvironmentVersionCreateRequest', VideoEnvironmentVersionCreateRequestSchema, [], 0);
  add('videoEngineEnvironmentVersion', VideoEnvironmentVersionSchema, [], 0);
  add('videoEngineEnvironmentAngleRequest', VideoEnvironmentAngleRequestSchema, [], 0);
  add('videoEngineEnvironmentApproveRequest', VideoEnvironmentApproveRequestSchema, [], 0);
  add('videoEngineModelRegia', VideoModelRegiaDocumentSchema, [], 0);
  add('videoEngineModelState', VideoModelProductionStateSchema, [], 0);
  add('videoEngineModelFrameRequest', VideoModelFrameRequestSchema, [], 0);
  add('videoEngineModelFrameApproveRequest', VideoModelFrameApproveRequestSchema, [], 0);
  add('authorityQuery', AgentOrdinaryAuthorityQuerySchema, [{ op: 'normalize_integer', path: 'bundleVersion', schema: z.toJSONSchema(CapabilityOrdinaryBundleReferenceSchema.shape.appliedVersion) }], 0);
  add('authorityResponse', authorityResponse, authorityRules, 2);
  contracts.authorityResponse!.limitations = ['Only null or frozen configurations with zero parameters; parameter/Master/structured semantics remain gated'];
  contracts.ordinaryToolCall!.limitations = ['Only B1 primitive values; structured values require qualified portable codecs'];
  add('configuration', CapabilityOrdinaryConfigurationSchema, [], null, ['Parameter declarations/resolutions/structured/Master semantics are not yet portable']);
  add('emptyConfiguration', emptyConfiguration, [], 1);
  add('ordinaryQuery', ordinaryCapabilityAgentConfigGetContract.querySchema, [], 0);
  add('ordinaryState', emptyState, [{ op: 'ordinary_empty_state' }], 2);
  add('lifecycleRequest', lifecycleRequest, lifecycleRules, 2);
  add('lifecycleReceipt', lifecycleReceipt, [receiptRule], 4);
  add('lifecycleTransaction', lifecycleTransaction, [], 4, ['Internal shape: use lifecycle request/receipt admission for semantic validation']);
  add('lifecycleAuthority', lifecycleAuthority, [], 5, ['Internal shape: use lifecycle request admission for semantic validation']);
  for (const name of ['lifecycleRequest', 'lifecycleReceipt', 'lifecycleTransaction', 'lifecycleAuthority']) {
    contracts[name]!.limitations = ['Only null or frozen configurations with zero parameters; durable effects and reconciliation are consumer-owned'];
  }
  const transport = (contract: typeof officinaVideoFormatBibleGetContract | typeof officinaVideoFormatSaidRuleAddContract | typeof officinaVideoFormatRuleDecideContract | typeof officinaVideoFormatResearchManualStartContract | typeof officinaVideoFormatReadingsPutContract | typeof officinaVideoFormatReadingsGetContract | typeof officinaVideoFormatWorksComparisonGetContract | typeof officinaVideoFormatReadingMandatesGetContract | typeof officinaVideoFormatReadingQuoteContract | typeof officinaVideoFormatReadingStartContract | typeof officinaVideoFormatReadingRunGetContract | typeof officinaVideoFormatReadingLaunchPutContract | typeof officinaVideoFormatReadingFailurePutContract | typeof officinaVideoFormatReadingDeliveryPutContract | typeof officinaVideoFormatWorkUploadPutContract | typeof officinaVideoFormatWorkImageGetContract | typeof officinaVideoFormatWorkListenContract | typeof officinaVideoFormatPackagePutContract | typeof officinaVideoFormatPackageFramePutContract | typeof officinaVideoFormatPackageGetContract | typeof officinaVideoFormatWorkListContract | typeof officinaVideoFormatWorkGetContract | typeof officinaVideoFormatWorkDownloadRetryContract | typeof officinaVideoFormatMeasureQuoteContract | typeof officinaVideoFormatMeasureStartContract | typeof officinaVideoFormatMeasureGetContract | typeof officinaVideoFormatResearchLaunchPutContract | typeof officinaVideoFormatResearchFailurePutContract | typeof officinaVideoFormatComparisonPutContract | typeof officinaVideoFormatComparisonGetContract | typeof officinaVideoFormatSelectionPutContract | typeof officinaVideoFormatSelectionGetContract | typeof officinaVideoFormatResearchQuoteContract | typeof officinaVideoFormatResearchStartContract | typeof officinaVideoFormatResearchGetContract | typeof officinaVideoFormatResearchReportPutContract | typeof officinaVideoFormatResearchReportGetContract | typeof officinaVideoAnalysisCatalogGetContract | typeof officinaVideoAnalysisProfilePutContract | typeof officinaVideoMeasuredVideoCreateContract | typeof officinaVideoMeasuredVideoListContract | typeof officinaVideoMeasuredVideoGetContract | typeof officinaVideoTariffListContract | typeof officinaVideoTariffConfirmContract | typeof officinaVideoFormatCreateContract | typeof officinaVideoFormatListContract | typeof officinaVideoFormatGetContract | typeof officinaVideoFormatBriefPutContract | typeof officinaVideoLongFramesPutContract | typeof officinaVideoLongFramesGetContract | typeof officinaVideoLongFramesApproveContract | typeof officinaVideoLongProductionSettingsPutContract | typeof officinaVideoLongProductionGetContract | typeof officinaVideoLongRunQuoteContract | typeof officinaVideoLongRunStartContract | typeof officinaVideoLongChapterFramesGetContract | typeof officinaVideoLongChapterFramesApproveContract | typeof officinaVideoLongChapterFrameImageGetContract | typeof officinaVideoLongJoinContract | typeof officinaVideoLongVideoGetContract | typeof officinaVideoLongVideoFileGetContract | typeof officinaVideoModelOutfitStyleContract | typeof officinaVideoEnvironmentCreateContract | typeof officinaVideoEnvironmentListContract | typeof officinaVideoEnvironmentGetContract | typeof officinaVideoEnvironmentVersionCreateContract | typeof officinaVideoEnvironmentAngleAddContract | typeof officinaVideoEnvironmentAngleGetContract | typeof officinaVideoEnvironmentApproveContract | typeof officinaVideoLongResearchStartContract | typeof officinaVideoLongResearchGetContract | typeof officinaVideoLongDossierPutContract | typeof officinaVideoLongDossierGetContract | typeof officinaVideoLongChaptersPutContract | typeof officinaVideoLongChaptersGetContract | typeof officinaVideoLongChaptersApproveContract | typeof parallelCharacterExportContract | typeof officinaVideoParallelImportContract | typeof officinaVideoLongCreateContract | typeof officinaVideoLongListContract | typeof officinaVideoLongGetContract | typeof officinaVideoLongDraftPutContract | typeof officinaVideoLongDraftGetContract | typeof officinaVideoLongDraftApproveContract | typeof officinaVideoLongCostGetContract | typeof agentOrdinaryAuthorityContract | typeof ordinaryCapabilityLifecyclePutContract | typeof ordinaryCapabilityAgentConfigGetContract | typeof capToolCallContract | typeof officinaVideoJobContract | typeof officinaVideoHealthContract | typeof officinaVideoStoryContract | typeof officinaVideoStoryEstimateContract | typeof officinaVideoProjectGetContract | typeof officinaVideoPlanContract | typeof officinaVideoApproveContract | typeof officinaVideoRunContract | typeof officinaVideoFootageAddContract | typeof officinaVideoFootageJobGetContract | typeof officinaVideoFootageListContract | typeof officinaVideoModelCreateContract | typeof officinaVideoModelListContract | typeof officinaVideoModelGetContract | typeof officinaVideoModelVersionCreateContract | typeof officinaVideoModelRefAddContract | typeof officinaVideoModelRefGetContract | typeof officinaVideoModelApproveContract | typeof officinaVideoModelProductionCreateContract | typeof officinaVideoOutfitProductionCreateContract | typeof officinaVideoPresetFromVideoStartContract | typeof officinaVideoPresetFromVideoJobGetContract | typeof officinaVideoUserPresetListContract | typeof officinaVideoUserPresetGetContract | typeof officinaVideoUserPresetSaveContract | typeof officinaVideoModelRegiaApplyContract | typeof officinaVideoModelStateContract | typeof officinaVideoModelFrameContract | typeof officinaVideoModelFrameApproveContract) => ({
    method: contract.method, path: contract.path, authHeader: INTERNAL_SECRET_HEADER, paramsSchema: z.toJSONSchema(contract.paramsSchema),
  });
  return { format: 'x9-capability-portable-v1', contracts, transports: {
    authority: { ...transport(agentOrdinaryAuthorityContract), queryContract: 'authorityQuery' },
    ordinaryGet: { ...transport(ordinaryCapabilityAgentConfigGetContract), queryContract: 'ordinaryQuery' },
    lifecycle: transport(ordinaryCapabilityLifecyclePutContract), call: transport(capToolCallContract),
    videoEngineJob: { ...transport(officinaVideoJobContract), errorContract: 'videoEngineError' },
    videoEngineHealth: { ...transport(officinaVideoHealthContract), responseContract: 'videoEngineHealth', errorContract: 'videoEngineError' },
    videoEngineStory: { ...transport(officinaVideoStoryContract), requestContract: 'videoEngineStoryRequest', errorContract: 'videoEngineError' },
    videoEngineStoryEstimate: { ...transport(officinaVideoStoryEstimateContract), requestContract: 'videoEngineStoryRequest', responseContract: 'videoEngineStoryEstimate', errorContract: 'videoEngineError' },
    videoEngineProjectGet: { ...transport(officinaVideoProjectGetContract), responseContract: 'videoEngineProject', errorContract: 'videoEngineError' },
    videoEnginePlan: { ...transport(officinaVideoPlanContract), requestContract: 'videoEnginePlanRequest', responseContract: 'videoEngineProject', errorContract: 'videoEngineError' },
    videoEngineApprove: { ...transport(officinaVideoApproveContract), requestContract: 'videoEngineApproveRequest', responseContract: 'videoEngineProject', errorContract: 'videoEngineError' },
    videoEngineRun: { ...transport(officinaVideoRunContract), requestContract: 'videoEngineRunRequest', responseContract: 'videoEngineProject', errorContract: 'videoEngineError' },
    videoEngineFootageAdd: {
      ...transport(officinaVideoFootageAddContract), queryContract: 'videoEngineFootageAddQuery', responseContract: 'videoEngineFootageJobAccepted', errorContract: 'videoEngineError',
      bodyMediaTypes: officinaVideoFootageAddContract.bodyMediaTypes, maxBodyBytes: officinaVideoFootageAddContract.maxBodyBytes,
    },
    videoEngineFootageJobGet: { ...transport(officinaVideoFootageJobGetContract), queryContract: 'videoEngineFootageJobQuery', responseContract: 'videoEngineFootageJob', errorContract: 'videoEngineError' },
    videoEngineFootageList: { ...transport(officinaVideoFootageListContract), queryContract: 'videoEngineFootageListQuery', responseContract: 'videoEngineFootageList', errorContract: 'videoEngineError' },
    videoEngineModelCreate: { ...transport(officinaVideoModelCreateContract), queryContract: 'videoEngineModelQuery', requestContract: 'videoEngineModelCreateRequest', responseContract: 'videoEngineModel', errorContract: 'videoEngineError' },
    videoEngineModelList: { ...transport(officinaVideoModelListContract), queryContract: 'videoEngineModelQuery', responseContract: 'videoEngineModelList', errorContract: 'videoEngineError' },
    videoEngineModelGet: { ...transport(officinaVideoModelGetContract), queryContract: 'videoEngineModelQuery', responseContract: 'videoEngineModel', errorContract: 'videoEngineError' },
    videoEngineModelVersionCreate: { ...transport(officinaVideoModelVersionCreateContract), queryContract: 'videoEngineModelQuery', requestContract: 'videoEngineModelVersionCreateRequest', responseContract: 'videoEngineModelVersion', errorContract: 'videoEngineError' },
    videoEngineModelRefAdd: { ...transport(officinaVideoModelRefAddContract), queryContract: 'videoEngineModelRefAddQuery', responseContract: 'videoEngineModelVersion', errorContract: 'videoEngineError', bodyMediaTypes: officinaVideoModelRefAddContract.bodyMediaTypes, maxBodyBytes: officinaVideoModelRefAddContract.maxBodyBytes },
    videoEngineModelRefGet: { ...transport(officinaVideoModelRefGetContract), queryContract: 'videoEngineModelQuery', errorContract: 'videoEngineError' },
    videoEngineModelApprove: { ...transport(officinaVideoModelApproveContract), queryContract: 'videoEngineModelQuery', requestContract: 'videoEngineModelApproveRequest', responseContract: 'videoEngineModelVersion', errorContract: 'videoEngineError' },
    videoEngineModelProductionCreate: {
      ...transport(officinaVideoModelProductionCreateContract), queryContract: 'videoEngineModelProductionQuery', responseContract: 'videoEngineModelProductionCreated', errorContract: 'videoEngineError',
      bodyMediaTypes: officinaVideoModelProductionCreateContract.bodyMediaTypes, maxBodyBytes: officinaVideoModelProductionCreateContract.maxBodyBytes,
    },
    videoEngineOutfitProductionCreate: {
      ...transport(officinaVideoOutfitProductionCreateContract), queryContract: 'videoEngineOutfitProductionQuery', responseContract: 'videoEngineOutfitProductionCreated', errorContract: 'videoEngineError',
      bodyMediaTypes: officinaVideoOutfitProductionCreateContract.bodyMediaTypes, maxBodyBytes: officinaVideoOutfitProductionCreateContract.maxBodyBytes,
    },
    videoEngineLongResearchStart: { ...transport(officinaVideoLongResearchStartContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineLongResearchStartRequest', responseContract: 'videoEngineLongResearch', errorContract: 'videoEngineError' },
    videoEngineLongResearchGet: { ...transport(officinaVideoLongResearchGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineLongResearch', errorContract: 'videoEngineError' },
    videoEngineLongDossierPut: { ...transport(officinaVideoLongDossierPutContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineLongDossierDocument', responseContract: 'videoEngineLongDossier', errorContract: 'videoEngineError' },
    videoEngineLongDossierGet: { ...transport(officinaVideoLongDossierGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineLongDossier', errorContract: 'videoEngineError' },
    videoEngineLongChaptersPut: { ...transport(officinaVideoLongChaptersPutContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineLongChaptersDocument', responseContract: 'videoEngineLongChapters', errorContract: 'videoEngineError' },
    videoEngineLongChaptersGet: { ...transport(officinaVideoLongChaptersGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineLongChapters', errorContract: 'videoEngineError' },
    videoEngineLongChaptersApprove: { ...transport(officinaVideoLongChaptersApproveContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineLongChaptersApproveRequest', responseContract: 'videoEngineLongChapters', errorContract: 'videoEngineError' },
    videoEngineLongFramesPut: { ...transport(officinaVideoLongFramesPutContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineLongFramesDocument', responseContract: 'videoEngineLongFrames', errorContract: 'videoEngineError' },
    videoEngineLongFramesGet: { ...transport(officinaVideoLongFramesGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineLongFrames', errorContract: 'videoEngineError' },
    videoEngineLongFramesApprove: { ...transport(officinaVideoLongFramesApproveContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineLongFramesApproveRequest', responseContract: 'videoEngineLongFrames', errorContract: 'videoEngineError' },
    videoEngineLongProductionSettingsPut: { ...transport(officinaVideoLongProductionSettingsPutContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineLongProductionSettings', responseContract: 'videoEngineLongProduction', errorContract: 'videoEngineError' },
    videoEngineLongProductionGet: { ...transport(officinaVideoLongProductionGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineLongProduction', errorContract: 'videoEngineError' },
    videoEngineLongRunQuote: { ...transport(officinaVideoLongRunQuoteContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineLongRunQuoteRequest', responseContract: 'videoEngineLongRunQuote', errorContract: 'videoEngineError' },
    videoEngineLongRunStart: { ...transport(officinaVideoLongRunStartContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineLongRunRequest', responseContract: 'videoEngineLongChapterRun', errorContract: 'videoEngineError' },
    videoEngineLongChapterFramesGet: { ...transport(officinaVideoLongChapterFramesGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineLongChapterFrames', errorContract: 'videoEngineError' },
    videoEngineLongChapterFramesApprove: { ...transport(officinaVideoLongChapterFramesApproveContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineLongChapterFramesApproveRequest', responseContract: 'videoEngineLongChapterFrames', errorContract: 'videoEngineError' },
    videoEngineLongChapterFrameImageGet: { ...transport(officinaVideoLongChapterFrameImageGetContract), queryContract: 'videoEngineLongQuery', errorContract: 'videoEngineError' },
    videoEngineLongJoin: { ...transport(officinaVideoLongJoinContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineLongJoinRequest', responseContract: 'videoEngineLongProduction', errorContract: 'videoEngineError' },
    videoEngineLongVideoGet: { ...transport(officinaVideoLongVideoGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineLongFinalVideo', errorContract: 'videoEngineError' },
    videoEngineLongVideoFileGet: { ...transport(officinaVideoLongVideoFileGetContract), queryContract: 'videoEngineLongQuery', errorContract: 'videoEngineError' },
    videoEngineFormatResearchQuote: { ...transport(officinaVideoFormatResearchQuoteContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatResearchQuoteRequest', responseContract: 'videoEngineFormatResearchQuote', errorContract: 'videoEngineError' },
    videoEngineFormatResearchStart: { ...transport(officinaVideoFormatResearchStartContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatResearchStartRequest', responseContract: 'videoEngineFormatResearch', errorContract: 'videoEngineError' },
    videoEngineFormatResearchManualStart: { ...transport(officinaVideoFormatResearchManualStartContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatManualResearchStartRequest', responseContract: 'videoEngineFormatResearch', errorContract: 'videoEngineError' },
    videoEngineFormatResearchLaunchPut: { ...transport(officinaVideoFormatResearchLaunchPutContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatResearchLaunchDocument', responseContract: 'videoEngineFormatResearch', errorContract: 'videoEngineError' },
    videoEngineFormatResearchFailurePut: { ...transport(officinaVideoFormatResearchFailurePutContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatResearchFailureDocument', responseContract: 'videoEngineFormatResearch', errorContract: 'videoEngineError' },
    videoEngineFormatResearchGet: { ...transport(officinaVideoFormatResearchGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineFormatResearch', errorContract: 'videoEngineError' },
    videoEngineFormatResearchReportPut: { ...transport(officinaVideoFormatResearchReportPutContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatResearchReportDocument', responseContract: 'videoEngineFormatResearch', errorContract: 'videoEngineError' },
    videoEngineFormatResearchReportGet: { ...transport(officinaVideoFormatResearchReportGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineFormatResearchReportFile', errorContract: 'videoEngineError' },
    videoEngineFormatComparisonPut: { ...transport(officinaVideoFormatComparisonPutContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatComparisonDocument', responseContract: 'videoEngineFormatComparison', errorContract: 'videoEngineError' },
    videoEngineFormatComparisonGet: { ...transport(officinaVideoFormatComparisonGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineFormatComparison', errorContract: 'videoEngineError' },
    videoEngineFormatSelectionPut: { ...transport(officinaVideoFormatSelectionPutContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatSelectionRequest', responseContract: 'videoEngineFormatSelection', errorContract: 'videoEngineError' },
    videoEngineFormatSelectionGet: { ...transport(officinaVideoFormatSelectionGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineFormatSelection', errorContract: 'videoEngineError' },
    videoEngineFormatWorkList: { ...transport(officinaVideoFormatWorkListContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineFormatWorkList', errorContract: 'videoEngineError' },
    videoEngineFormatWorkGet: { ...transport(officinaVideoFormatWorkGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineFormatWork', errorContract: 'videoEngineError' },
    videoEngineFormatWorkDownloadRetry: { ...transport(officinaVideoFormatWorkDownloadRetryContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineFormatWorkList', errorContract: 'videoEngineError' },
    videoEngineFormatMeasureQuote: { ...transport(officinaVideoFormatMeasureQuoteContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatMeasureQuoteRequest', responseContract: 'videoEngineFormatMeasureQuote', errorContract: 'videoEngineError' },
    videoEngineFormatMeasureStart: { ...transport(officinaVideoFormatMeasureStartContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatMeasureStartRequest', responseContract: 'videoEngineFormatMeasureRun', errorContract: 'videoEngineError' },
    videoEngineFormatMeasureGet: { ...transport(officinaVideoFormatMeasureGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineFormatMeasureRun', errorContract: 'videoEngineError' },
    videoEngineFormatWorkImageGet: { ...transport(officinaVideoFormatWorkImageGetContract), queryContract: 'videoEngineLongQuery', errorContract: 'videoEngineError' },
    videoEngineFormatWorkListen: { ...transport(officinaVideoFormatWorkListenContract), queryContract: 'videoEngineFormatListenQuery', errorContract: 'videoEngineError' },
    videoEngineFormatPackagePut: { ...transport(officinaVideoFormatPackagePutContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatPackageDocument', responseContract: 'videoEngineFormatPackage', errorContract: 'videoEngineError' },
    videoEngineFormatPackageFramePut: { ...transport(officinaVideoFormatPackageFramePutContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineFormatPackage', errorContract: 'videoEngineError', bodyMediaTypes: officinaVideoFormatPackageFramePutContract.bodyMediaTypes, maxBodyBytes: officinaVideoFormatPackageFramePutContract.maxBodyBytes },
    videoEngineFormatPackageGet: { ...transport(officinaVideoFormatPackageGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineFormatPackage', errorContract: 'videoEngineError' },
    videoEngineFormatReadingsPut: { ...transport(officinaVideoFormatReadingsPutContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatReadingsDocument', responseContract: 'videoEngineFormatReadings', errorContract: 'videoEngineError' },
    videoEngineFormatReadingsGet: { ...transport(officinaVideoFormatReadingsGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineFormatReadings', errorContract: 'videoEngineError' },
    videoEngineFormatWorksComparisonGet: { ...transport(officinaVideoFormatWorksComparisonGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineFormatWorksComparison', errorContract: 'videoEngineError' },
    videoEngineFormatReadingMandatesGet: { ...transport(officinaVideoFormatReadingMandatesGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineFormatReadingMandates', errorContract: 'videoEngineError' },
    videoEngineFormatReadingQuote: { ...transport(officinaVideoFormatReadingQuoteContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatReadingQuoteRequest', responseContract: 'videoEngineFormatReadingQuote', errorContract: 'videoEngineError' },
    videoEngineFormatReadingStart: { ...transport(officinaVideoFormatReadingStartContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatReadingStartRequest', responseContract: 'videoEngineFormatReadingRun', errorContract: 'videoEngineError' },
    videoEngineFormatReadingRunGet: { ...transport(officinaVideoFormatReadingRunGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineFormatReadingRun', errorContract: 'videoEngineError' },
    videoEngineFormatReadingLaunchPut: { ...transport(officinaVideoFormatReadingLaunchPutContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatReadingLaunchDocument', responseContract: 'videoEngineFormatReadingRun', errorContract: 'videoEngineError' },
    videoEngineFormatReadingFailurePut: { ...transport(officinaVideoFormatReadingFailurePutContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatReadingFailureDocument', responseContract: 'videoEngineFormatReadingRun', errorContract: 'videoEngineError' },
    videoEngineFormatReadingDeliveryPut: { ...transport(officinaVideoFormatReadingDeliveryPutContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatReadingDeliveryDocument', responseContract: 'videoEngineFormatReadingRun', errorContract: 'videoEngineError' },
    videoEngineFormatWorkUploadPut: { ...transport(officinaVideoFormatWorkUploadPutContract), queryContract: 'videoEngineFormatWorkUploadQuery', responseContract: 'videoEngineFormatWork', errorContract: 'videoEngineError', bodyMediaTypes: officinaVideoFormatWorkUploadPutContract.bodyMediaTypes, maxBodyBytes: officinaVideoFormatWorkUploadPutContract.maxBodyBytes },
    videoEngineFormatBibleGet: { ...transport(officinaVideoFormatBibleGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineFormatBible', errorContract: 'videoEngineError' },
    videoEngineFormatSaidRuleAdd: { ...transport(officinaVideoFormatSaidRuleAddContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatSaidRuleRequest', responseContract: 'videoEngineFormatBible', errorContract: 'videoEngineError' },
    videoEngineFormatRuleDecide: { ...transport(officinaVideoFormatRuleDecideContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatRuleDecisionRequest', responseContract: 'videoEngineFormatBible', errorContract: 'videoEngineError' },
    videoEngineAnalysisCatalogGet: { ...transport(officinaVideoAnalysisCatalogGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineAnalysisCatalog', errorContract: 'videoEngineError' },
    videoEngineAnalysisProfilePut: { ...transport(officinaVideoAnalysisProfilePutContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineAnalysisProfileRequest', responseContract: 'videoEngineAnalysisProfileChoice', errorContract: 'videoEngineError' },
    videoEngineMeasuredVideoCreate: { ...transport(officinaVideoMeasuredVideoCreateContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineMeasuredVideoCreateRequest', responseContract: 'videoEngineMeasuredVideo', errorContract: 'videoEngineError' },
    videoEngineMeasuredVideoList: { ...transport(officinaVideoMeasuredVideoListContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineMeasuredVideoList', errorContract: 'videoEngineError' },
    videoEngineMeasuredVideoGet: { ...transport(officinaVideoMeasuredVideoGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineMeasuredVideo', errorContract: 'videoEngineError' },
    videoEngineTariffList: { ...transport(officinaVideoTariffListContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineTariffEntryList', errorContract: 'videoEngineError' },
    videoEngineTariffConfirm: { ...transport(officinaVideoTariffConfirmContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineTariffConfirmRequest', responseContract: 'videoEngineTariffEntryList', errorContract: 'videoEngineError' },
    videoEngineFormatCreate: { ...transport(officinaVideoFormatCreateContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatCreateRequest', responseContract: 'videoEngineFormat', errorContract: 'videoEngineError' },
    videoEngineFormatList: { ...transport(officinaVideoFormatListContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineFormatList', errorContract: 'videoEngineError' },
    videoEngineFormatGet: { ...transport(officinaVideoFormatGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineFormat', errorContract: 'videoEngineError' },
    videoEngineFormatBriefPut: { ...transport(officinaVideoFormatBriefPutContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatBriefDocument', responseContract: 'videoEngineFormat', errorContract: 'videoEngineError' },
    videoEngineLongCreate: { ...transport(officinaVideoLongCreateContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineLongCreateRequest', responseContract: 'videoEngineLongProject', errorContract: 'videoEngineError' },
    videoEngineLongList: { ...transport(officinaVideoLongListContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineLongProjectList', errorContract: 'videoEngineError' },
    videoEngineLongGet: { ...transport(officinaVideoLongGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineLongProject', errorContract: 'videoEngineError' },
    videoEngineLongDraftPut: { ...transport(officinaVideoLongDraftPutContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineLongDraftDocument', responseContract: 'videoEngineLongDraft', errorContract: 'videoEngineError' },
    videoEngineLongDraftGet: { ...transport(officinaVideoLongDraftGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineLongDraft', errorContract: 'videoEngineError' },
    videoEngineLongDraftApprove: { ...transport(officinaVideoLongDraftApproveContract), queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineLongDraftApproveRequest', responseContract: 'videoEngineLongDraft', errorContract: 'videoEngineError' },
    videoEngineLongCostGet: { ...transport(officinaVideoLongCostGetContract), queryContract: 'videoEngineLongQuery', responseContract: 'videoEngineLongCostByStep', errorContract: 'videoEngineError' },
    parallelCharacterExport: { ...transport(parallelCharacterExportContract), queryContract: 'parallelCharacterExportQuery', responseContract: 'parallelCharacterExport', errorContract: 'parallelCharacterExportError' },
    videoEngineParallelImport: { ...transport(officinaVideoParallelImportContract), queryContract: 'videoEngineModelQuery', requestContract: 'videoEngineParallelImportRequest', responseContract: 'videoEngineParallelImportResult', errorContract: 'videoEngineError' },
    videoEngineOutfitStyle: { ...transport(officinaVideoModelOutfitStyleContract), queryContract: 'videoEngineModelQuery', requestContract: 'videoEngineOutfitStyleRequest', responseContract: 'videoEngineOutfitStyleResult', errorContract: 'videoEngineError' },
    videoEnginePresetFromVideoStart: { ...transport(officinaVideoPresetFromVideoStartContract), queryContract: 'videoEnginePresetFromVideoQuery', requestContract: 'videoEnginePresetFromVideoStartRequest', responseContract: 'videoEnginePresetFromVideoJob', errorContract: 'videoEngineError' },
    videoEnginePresetFromVideoJobGet: { ...transport(officinaVideoPresetFromVideoJobGetContract), queryContract: 'videoEnginePresetFromVideoQuery', responseContract: 'videoEnginePresetFromVideoJob', errorContract: 'videoEngineError' },
    videoEngineUserPresetList: { ...transport(officinaVideoUserPresetListContract), queryContract: 'videoEnginePresetFromVideoQuery', responseContract: 'videoEngineUserPresetList', errorContract: 'videoEngineError' },
    videoEngineUserPresetGet: { ...transport(officinaVideoUserPresetGetContract), queryContract: 'videoEnginePresetFromVideoQuery', responseContract: 'videoEngineUserPreset', errorContract: 'videoEngineError' },
    videoEngineUserPresetSave: { ...transport(officinaVideoUserPresetSaveContract), queryContract: 'videoEnginePresetFromVideoQuery', requestContract: 'videoEnginePresetSaveRequest', responseContract: 'videoEngineUserPreset', errorContract: 'videoEngineError' },
    videoEngineEnvironmentCreate: { ...transport(officinaVideoEnvironmentCreateContract), queryContract: 'videoEngineEnvironmentQuery', requestContract: 'videoEngineEnvironmentCreateRequest', responseContract: 'videoEngineEnvironment', errorContract: 'videoEngineError' },
    videoEngineEnvironmentList: { ...transport(officinaVideoEnvironmentListContract), queryContract: 'videoEngineEnvironmentQuery', responseContract: 'videoEngineEnvironmentList', errorContract: 'videoEngineError' },
    videoEngineEnvironmentGet: { ...transport(officinaVideoEnvironmentGetContract), queryContract: 'videoEngineEnvironmentQuery', responseContract: 'videoEngineEnvironment', errorContract: 'videoEngineError' },
    videoEngineEnvironmentVersionCreate: { ...transport(officinaVideoEnvironmentVersionCreateContract), queryContract: 'videoEngineEnvironmentQuery', requestContract: 'videoEngineEnvironmentVersionCreateRequest', responseContract: 'videoEngineEnvironmentVersion', errorContract: 'videoEngineError' },
    videoEngineEnvironmentAngleAdd: { ...transport(officinaVideoEnvironmentAngleAddContract), queryContract: 'videoEngineEnvironmentQuery', requestContract: 'videoEngineEnvironmentAngleRequest', responseContract: 'videoEngineEnvironmentVersion', errorContract: 'videoEngineError' },
    videoEngineEnvironmentAngleGet: { ...transport(officinaVideoEnvironmentAngleGetContract), queryContract: 'videoEngineEnvironmentQuery', errorContract: 'videoEngineError' },
    videoEngineEnvironmentApprove: { ...transport(officinaVideoEnvironmentApproveContract), queryContract: 'videoEngineEnvironmentQuery', requestContract: 'videoEngineEnvironmentApproveRequest', responseContract: 'videoEngineEnvironmentVersion', errorContract: 'videoEngineError' },
    videoEngineModelRegiaApply: { ...transport(officinaVideoModelRegiaApplyContract), requestContract: 'videoEngineModelRegia', responseContract: 'videoEngineModelState', errorContract: 'videoEngineError' },
    videoEngineModelState: { ...transport(officinaVideoModelStateContract), responseContract: 'videoEngineModelState', errorContract: 'videoEngineError' },
    videoEngineModelFrame: { ...transport(officinaVideoModelFrameContract), requestContract: 'videoEngineModelFrameRequest', responseContract: 'videoEngineModelState', errorContract: 'videoEngineError' },
    videoEngineModelFrameApprove: { ...transport(officinaVideoModelFrameApproveContract), requestContract: 'videoEngineModelFrameApproveRequest', responseContract: 'videoEngineModelState', errorContract: 'videoEngineError' },
    videoEngineMedia: {
      method: 'GET', path: '/media/:engineProjectId/:file', authHeader: INTERNAL_SECRET_HEADER, errorContract: 'videoEngineError',
      paramsSchema: z.toJSONSchema(z.object({ engineProjectId: VideoEngineIdSchema, file: z.string().regex(/^[A-Za-z0-9_-]+\.(png|jpg|jpeg|mp4|mov|srt|wav|mp3|m4a|aac|zip)$/) }).strict()),
    },
  } };
}

function at(value: unknown, path: string): unknown {
  return path === '' ? value : path.split('.').reduce<unknown>((current, key) => current !== null && typeof current === 'object' ? (current as Record<string, unknown>)[key] : undefined, value);
}

/** Pure IR binding used by TS and generated Python; authority must come from the authenticated loaded consumer. */
export function applyPortableCapabilityRules(value: unknown, rules: readonly PortableCapabilityRule[], authority?: unknown): void {
  for (const rule of rules) {
    switch (rule.op) {
      case 'empty_configuration_target':
        authorityResponse.parse(value);
        break;
      case 'ordinary_empty_state':
        emptyState.parse(value);
        break;
      case 'max_properties': {
        const target = at(value, rule.path);
        if (!target || typeof target !== 'object' || Array.isArray(target) || Object.keys(target).length > rule.max) throw new Error('Portable ordinary key count mismatch');
        break;
      }
      case 'equal_paths':
        if (at(value, rule.left) === undefined || !sameOrdinaryData(at(value, rule.left), at(value, rule.right))) throw new Error('Portable ordinary scope mismatch');
        break;
      case 'equal_paths_if_present':
        if (at(value, rule.left) !== undefined && (at(value, rule.right) === undefined || !sameOrdinaryData(at(value, rule.left), at(value, rule.right)))) throw new Error('Portable ordinary scope mismatch');
        break;
      case 'timestamp_after_if_present': {
        const earlier = at(value, rule.earlier);
        if (earlier !== undefined && !(Date.parse(String(at(value, rule.later))) > Date.parse(String(earlier)))) throw new Error('Portable ordinary time window mismatch');
        break;
      }
      case 'authority_equal':
        if (authority === undefined || !sameOrdinaryData(at(value, rule.path), snapshot.parse(authority))) throw new Error('Portable ordinary loaded authority mismatch');
        break;
      case 'normalize_integer':
        CapabilityOrdinaryBundleReferenceSchema.shape.appliedVersion.parse(at(value, rule.path));
        break;
      case 'authority_lookup': {
        if (!authority || typeof authority !== 'object') throw new Error('Authenticated lookup authority is required');
        const context = authority as { lookup: unknown; identity: unknown };
        const checked = { lookup: AgentOrdinaryAuthorityQuerySchema.parse(context.lookup), identity: AgentOrdinaryAuthoritySchema.shape.identity.parse(context.identity) };
        for (const binding of rule.bindings) if (at(value, binding.path) === undefined || !sameOrdinaryData(at(value, binding.path), at(checked, binding.authorityPath))) throw new Error('Portable authority lookup binding mismatch');
        break;
      }
      case 'membership_call': {
        const context = authority as { lookup?: unknown; identity?: unknown; response?: unknown } | undefined;
        if (!context) throw new Error('Authenticated membership authority is required');
        const reply = parsePortableAuthorityResponse(context.response, context.lookup, context.identity);
        const call = value as z.infer<typeof ragCall>;
        if (reply.membership !== 'enabled' || reply.capability !== rule.capability || call.ordinaryConfiguration !== undefined
          || call.tenantId !== reply.scope.tenantId || call.ownerId !== reply.scope.ownerId || call.agentId !== reply.scope.agentId) throw new Error('RAG membership or call scope mismatch');
        break;
      }
      case 'lifecycle_request':
        parseCapabilityOrdinaryLifecycle(lifecycleRequest.parse(value), lifecycleAuthority.parse(authority));
        break;
      case 'lifecycle_receipt': {
        const context = authority as { request?: unknown; transaction?: unknown } | undefined;
        if (!context) throw new Error('Lifecycle receipt binding authority required');
        parseCapabilityOrdinaryLifecycleReceipt(lifecycleReceipt.parse(value), lifecycleRequest.parse(context.request), lifecycleTransaction.parse(context.transaction));
        break;
      }
      default: throw new Error('Unsupported portable semantic rule');
    }
  }
}

export function parsePortableAuthorityResponse(response: unknown, lookup: unknown, expectedIdentity: unknown): z.infer<typeof authorityResponse> {
  const parsed = authorityResponse.parse(response);
  parseAgentOrdinaryAuthorityResponse(parsed, lookup, expectedIdentity);
  applyPortableCapabilityRules(parsed, authorityRules, { lookup, identity: expectedIdentity });
  return parsed;
}

export function parsePortableRagToolCall(value: unknown, authority: unknown): z.infer<typeof ragCall> {
  const parsed = ragCall.parse(value);
  applyPortableCapabilityRules(parsed, [{ op: 'membership_call', capability: 'rag' }, organizationRunRule, organizationExpiryRule], authority);
  return parsed;
}

export function parsePortableLifecycleRequest(value: unknown, authority: unknown): ReturnType<typeof parseCapabilityOrdinaryLifecycle> {
  return parseCapabilityOrdinaryLifecycle(lifecycleRequest.parse(value), lifecycleAuthority.parse(authority));
}

export function parsePortableOrdinaryToolCall(value: unknown, authoritativeLoadedSnapshot: unknown): z.infer<typeof ordinaryCall> {
  const parsed = ordinaryCall.parse(value);
  applyPortableCapabilityRules(parsed, callRules, authoritativeLoadedSnapshot);
  return parsed;
}
