import * as V from '../../../src/capability/video/index.js';
import { VideoOutfitProductionQuerySchema, VideoOutfitProductionCreatedSchema } from '../../../src/capability/video/abito.js';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { ZodType } from 'zod';
import {
  VIDEO_MODEL_REF_MEDIA_TYPES, VIDEO_MODEL_REF_MAX_BYTES,
  VideoModelProductionQuerySchema, VideoModelProductionCreatedSchema, VideoModelRegiaDocumentSchema,
  VideoModelProductionStateSchema, VideoModelFrameRequestSchema, VideoModelFrameApproveRequestSchema,
  VideoEngineJobSchema, VideoEngineJobResponseSchema, VideoEngineProjectSchema,
  VideoEngineRoutePlanRequestSchema, VideoEngineRouteApproveRequestSchema,
  VideoEngineRouteRunRequestSchema, VideoEngineErrorSchema, VideoEngineHealthSchema,
  VideoEngineStoryRequestSchema, VideoEngineStoryEstimateSchema,
  VideoModelScopeQuerySchema, VideoModelRefAddQuerySchema, VideoModelCreateRequestSchema,
  VideoModelVersionCreateRequestSchema, VideoModelApproveRequestSchema, VideoModelVersionSchema, VideoModelSchema, VideoModelListSchema,
  VideoFootageAddQuerySchema, VideoFootageJobAcceptedSchema, VideoEngineFootageRejectedSchema,
  VideoFootageJobQuerySchema, VideoFootageJobSchema, VideoFootageListQuerySchema, VideoFootageListSchema,
} from '../../../src/capability/video/index.js';
import { INTERNAL_SECRET_HEADER } from '../../../src/auth/auth-headers.js';
import {
  officinaVideoModelProductionCreateContract, officinaVideoModelRegiaApplyContract,
  officinaVideoModelStateContract, officinaVideoModelFrameContract, officinaVideoModelFrameApproveContract,
} from '../../../src/http/endpoints/officina-video.js';
import { getPortableCapabilityContracts } from '../../../src/capability/portable-contracts.js';

const ID = 'a'.repeat(32);
const media = `/media/${ID}`;
const project = {
  id: ID, status: 'draft', revision: 1,
  scenes: [{ id: 'scene-1', title: 'Plants', narration: 'Plants speak.',
    frame_prompt: 'A garden', frame_url: `${media}/frame-1.png`, clip_url: null }],
  jobs: [{ stage: 'frames', status: 'completed', error: null, id: 'job-1' }],
};
const job = {
  videoProjectId: 'video-1',
  identity: { tenantId: 't-1', ownerId: 'o-2', agentId: 'agent-7' },
  requestedBy: 'editor-3', presetId: 'story-split-sync',
  settings: { aspectRatio: '9:16', provider: 'demo', durationSeconds: 30, sceneCount: 3 },
  budgetUsd: 12.5, mode: 'approval', name: 'Product introduction',
  brief: 'Create a short video introducing the new product.', externalRef: 'campaign-4',
};
const portraitRef = { engineProjectId: ID, fileName: 'ritratto-1.png', sha256: 'b'.repeat(64) };
const episode = {
  seriesId: '123e4567-e89b-42d3-a456-426614174000', seriesTitle: 'Notte a Roma', logline: 'Una notte, tre segreti.',
  language: 'it', episodeNumber: 2, totalEpisodes: 30, paywallEpisode: 10,
  previousEnding: { type: 'incoming-threat', text: 'La porta si apre.' },
  hooks: [{ id: 'chiave', description: 'La chiave sparita.', plantedEpisode: 1, lastTouchedEpisode: 1,
    status: 'open', isMain: true, paidEpisode: null }],
  characters: [{ id: 'anna', name: 'Anna', description: 'Fotografa di strada.', portrait: portraitRef }],
};
const episodeEstimate = { framesUsd: 0.5, clipsUsd: 3, totalUsd: 3.5, availableUsd: 12.5, fitsBudget: true, source: 'plan' };
const estimate = {
  estimateUsd: 1.2, voiceUsd: 0.2, lipSyncUsd: 1, estimatedSeconds: 30,
  characters: 250, availableUsd: 12.5, serverAvailableUsd: null,
  fitsBudget: false, source: 'story estimate',
};
const story = {
  scenes: [{ text: 'Plants speak.' }], graphicHtml: '<script>function render(t){}</script>',
  outro: { title: 'In practice', line: 'Each plant has a rhythm.' }, revision: 3,
};
const footageQuery = {
  ...job.identity, person: 'stefano', place: 'piscina', outfit: 'maglietta grigia',
  framing: 'largo', fileName: 'IMG_0412 (1).MOV',
};
const footageJob = { jobId: ID, fileName: 'clip.mp4' };
const footageRejection = { error: 'Ripresa rifiutata.', operation_state: 'rejected', code: 'doppione' };


const modelDescription = { face: 'Oval face', body: 'Tall', hair: 'Long brown hair' };
const modelGeneration = { model: 'img-model-1', seed: 42, parameters: [{ name: 'steps', value: '30' }] };
const modelRef = { kind: 'frontale', fileName: 'frontale.png', sha256: 'b'.repeat(64), width: 1024, height: 1536, sizeBytes: 5000 };
const modelVersion = {
  version: 1, status: 'approvata', description: modelDescription, refs: [modelRef], generation: modelGeneration,
  createdAt: '2026-11-17T10:00:00Z', approvedAt: '2026-11-17T10:05:00.123Z', digest: 'c'.repeat(64),
};
const model = { id: 'giulia-1', name: 'Giulia', identity: job.identity, versions: [modelVersion], currentVersion: 1 };

const productionQuery = {
  ...job.identity, videoProjectId: 'video-1', modelId: model.id, modelVersion: '1',
  purpose: 'Show the summer collection', name: 'Summer look', durationSeconds: '30',
  budgetUsd: '12.50', fileName: 'Look (1).JPG',
};
const productionCreated = { engineProjectId: ID, lookSha256: 'd'.repeat(64), modelDigest: modelVersion.digest };
const modelShot = {
  title: 'Arrival', location: 'Rome', environment: 'A sunny street', interior: false,
  action: 'Walk towards the camera', camera: 'Medium shot', wardrobe: 'look', durationSeconds: 6,
};
const modelRegia = { version: 2, shots: Array.from({ length: 3 }, () => ({ ...modelShot })), caption: 'Summer in Rome' };
const modelFrame = {
  status: 'pronto', frameUrl: `${media}/campione.png`, frameSha256: 'e'.repeat(64),
  similarity: { outcome: 'da_rivedere', reason: 'volto_non_rilevato', score: null, threshold: 0.363 },
  approvedAt: null, approvedBy: null, reviewConfirmed: false, error: null,
};
const productionState = {
  modelId: model.id, modelVersion: 1, modelDigest: modelVersion.digest,
  lookSha256: productionCreated.lookSha256, purpose: productionQuery.purpose, regiaApplied: true, frame: modelFrame,
};
const frameApproval = { revision: 1, frameSha256: modelFrame.frameSha256, confirmReview: true };

// Verdicts come from the canonical schema: a shared contract change is not a parity failure.
// Gate counterchecks: remove Error.strict() to check shared evolution; change a pattern
// only in the temporary catalog to check divergence detection. Compare parsed values too:
// accepting the same input is insufficient if one runtime strips fields the other preserves.
const outfitQuery = {
  tenantId: 'tenant-1', ownerId: 'owner-1', agentId: 'agent-1', videoProjectId: 'video-1', name: 'Camminata',
  model: 'kling-4-edit', resolution: '720p', budgetUsd: '8', fileName: 'clip.mp4',
};
const outfitCreated = { engineProjectId: 'a'.repeat(32), sourceSha256: 'b'.repeat(64), durationSeconds: 12 };
const without = (o: Record<string, unknown>, key: string) => Object.fromEntries(Object.entries(o).filter(([k]) => k !== key));
const sha = (c: string) => c.repeat(64);
const scope = job.identity;
const communityId = '01HZX3K9M2Q7R5T8V4W6Y0B1CD';
// SUMMARY 9424: adds the supplied corpus for 23 engine contracts without changing existing cases.
// Gate mutation (not run here): set envDescription.room to ''. The 'has enough accepted
// and refused examples' checks must fail for videoEngineEnvironmentCreateRequest,
// videoEngineEnvironment, videoEngineEnvironmentVersionCreateRequest and
// videoEngineEnvironmentVersion, even though Zod and Python still agree on rejection.
// Restore the room description after the mutation. Acceptance and type checks run at the gate.
const envDescription = { room: 'Studio con pareti bianche', furniture: 'Due poltrone e un tavolino', light: 'Luce morbida dalla finestra' };
const envAngle = { name: 'frontale', framing: 'Inquadratura larga dalla porta', imagePath: 'angolo-1.png', sha256: sha('a') };
const envVersion = {
  number: 1, status: 'approvata', description: envDescription, angles: [envAngle],
  createdAt: '2026-11-25T10:00:00Z', approvedAt: '2026-11-25T10:05:00.123Z', digest: sha('c'),
};
const environment = { id: 'studio-podcast', name: 'Studio podcast', kind: 'studio', identity: scope, versions: [envVersion], currentVersion: 1 };
const presetScene = { index: 0, durationSeconds: 4, framing: 'largo', movement: 'fissa', transitionIn: 'taglio', role: 'gancio', roleSource: 'stimato' };
const userPreset = {
  id: 'utente-intervista-breve', name: 'Intervista breve', identity: scope, status: 'bozza', revision: 1, basedOn: 'singola',
  source: { durationSeconds: 45, aspectRatio: '9:16', sceneCount: 2 },
  scenes: [presetScene, { ...presetScene, index: 1, durationSeconds: 6.5, framing: 'stretto', role: 'conclusione', roleSource: 'corretto' }],
  createdAt: '2026-11-23T10:00:00Z', updatedAt: '2026-11-23T10:30:00.000Z',
};
const presetSave = { revision: 1, name: 'Intervista breve', basedOn: 'singola', scenes: [presetScene] };
const longFields = {
  name: 'Le piante parlano', family: 'essay', presetId: 'singola', aspectRatio: '16:9', durationSeconds: 600,
  modelId: null, brief: 'Un saggio sulle piante.', budgetUsd: 25,
};
const longCreate = { requestedBy: 'editor-3', ...longFields };
const longSteps = ['bozza', 'ricerca', 'capitoli', 'fotogrammi', 'video'].map(step => ({ step, status: 'da-fare' }));
const longProject = { id: ID, identity: scope, ...longFields, steps: longSteps, createdAt: '2026-11-25T10:00:00Z' };
const costModel = { step: 'bozza', provider: 'anthropic', model: 'modello-1', quantity: 1200, unit: 'token', costUsd: 0.35, basis: 'misurato' };
const costStep = { step: 'bozza', estimatedUsd: 0.4, confirmedUsd: 0.35, entries: [{ ...costModel, chapterIndex: 1, at: '2026-11-25T10:00:00Z' }] };
const costChapter = { chapterIndex: 1, costUsd: 0.35, seconds: 60, usdPerMinute: 0.35 };
const costMinimal = { projectId: ID, steps: [], totalUsd: 0, finishedSeconds: null, usdPerMinute: null };

// SUMMARY 9425: copied the supplied constants and 23 long-production corpus entries.
// Full engine-parity.test.ts run via qrun passed, including catalog coverage: 79/79 entries.
// Acceptance, type checks and mutations remain with the gate.
// Requested gate mutation (not run here): change shot.seconds from 6 to 1, then restore it.
// Caveat: videoEngineLongFramesDocument still has an accepted still-image case with
// seconds: 2, so its 'has enough accepted and refused examples' check will not turn red.
// The supplied corpus is preserved; videoEngineLongFrames loses its accepted examples.
const chapter = { index: 1, title: 'Le radici', summary: 'Come le piante sentono il suolo.', targetSeconds: 60 };
const usage = { provider: 'anthropic', model: 'modello-1', inputTokens: 1000, outputTokens: 500, measured: true };
const draftDoc = { logline: 'Le piante parlano.', thesis: 'Le piante comunicano.', paragraphs: ['Le radici si parlano.'], chapters: [chapter], usage: null };
const draft = { ...draftDoc, revision: 1, status: 'bozza', totalSeconds: 60, digest: sha('d'), approvedAt: null };
const approval = { revision: 1, digest: sha('d') };
const source = {
  id: 'src-1', title: 'Le radici', url: 'https://example.com/radici', publisher: null,
  excerpt: 'Le radici scambiano segnali chimici.', origin: 'web', labPageSlug: 'piante-radici', retrievedAt: '2026-11-25T10:00:00Z',
};
const claim = { id: 'c-1', text: 'Le radici scambiano segnali.', sourceIds: ['src-1'], attributed: true };
const dossierDoc = { draftRevision: 1, researchIds: ['r-1'], sources: [source], claims: [claim], costUsd: 0.42 };
const dossier = { ...dossierDoc, revision: 1, digest: sha('e'), recordedAt: '2026-11-25T10:10:00Z' };
const researchStart = { draftRevision: 1, draftDigest: sha('d'), questions: ['Come comunicano le piante?'], labClientId: 'studio', labProjectId: 'piante' };
const research = {
  projectId: ID, draftRevision: 1, draftDigest: sha('d'), state: 'running', gapsRef: null, researchIds: ['r-1'],
  startedAt: '2026-11-25T10:00:00Z', finishedAt: null,
};
const researched = { ...chapter, sourceIds: ['src-1'], frameHypotheses: [{ description: 'Radici sotto terra', framing: 'immagini', sourceId: null }] };
const chaptersDoc = { draftRevision: 1, dossierRevision: 1, chapters: [researched], usage: null };
const chaptersRead = { ...chaptersDoc, revision: 1, status: 'da-approvare', totalSeconds: 60, digest: sha('f'), approvedAt: null };
const shot = {
  index: 1, framing: 'intervista', description: 'Ospite in poltrona', motion: 'Lenta spinta in avanti', seconds: 6, render: 'clip',
  narration: 'Le radici ascoltano.', environmentAngle: 'frontale', withCharacter: true, sourceId: null,
};
const framesDoc = { chaptersRevision: 1, chapters: [{ chapterIndex: 1, shots: [shot] }], usage: null };
const framesRead = { ...framesDoc, revision: 1, status: 'da-approvare', totalSeconds: 60, shotCount: 1, interviewShare: 0.1, warnings: [], digest: sha('a'), approvedAt: null };
const prodSettings = {
  frameProvider: 'fal', frameModel: null, clipProvider: 'minimax', clipModel: 'hailuo-02',
  voice: { provider: 'elevenlabs', model: 'eleven-v3', voice: 'Lauren' }, subtitles: 'morbidi',
};
const runQuote = {
  id: ID, chapterIndex: 1, stage: 'clip', units: 10, unit: 'clip', estimatedUsd: 3.5, reserveUsd: 0.875,
  remainingBudgetUsd: 20, tariffDate: '2026-11-25', tariffFresh: true, expiresAt: '2026-11-25T10:15:00Z',
};
const runRequest = { chapterIndex: 1, stage: 'clip', quoteId: ID, framesRevision: 1 };
const stageState = { stage: 'fotogrammi', status: 'completo', done: 3, total: 3, reused: 0, estimatedUsd: 1.2, confirmedUsd: 1.1 };
const stages = ['fotogrammi', 'voce', 'clip', 'montaggio'].map(stage => ({ ...stageState, stage }));
const chapterVideo = { path: 'capitolo-1.mp4', sha256: sha('b'), seconds: 60.5 };
const chapterRun = { chapterIndex: 1, batches: 1, stages, chapterVideo: null };
const frameImage = { shotIndex: 1, imagePath: 'foto-1.png', sha256: sha('b'), similarity: null, status: 'generato' };
const chapterFrames = { chapterIndex: 1, revision: 1, status: 'da-approvare', digest: sha('a'), frames: [frameImage], approvedAt: null };
const finalVideo = {
  path: 'finale.mp4', sha256: sha('b'), seconds: 600, aspectRatio: '16:9',
  chapters: [{ index: 1, startSeconds: 0, seconds: 600 }], subtitles: true, createdAt: '2026-11-25T10:20:00Z',
};
const production = { projectId: ID, settings: null, chapters: [], finalVideo: null, updatedAt: '2026-11-25T10:20:00Z' };

// SUMMARY 8809: four additive format entries. Mutations are delegated to the gate:
// remove videoEngineFormatList below: 'covers every videoEngine catalog entry' must fail;
// restore the entry afterwards. Neither mutation nor acceptance was run by this worker.
const formatBeforeBrief: V.VideoFormat = {
  id: ID, identity: scope, name: 'La sitcom di Nico', brief: null, mandate: null,
  steps: V.VideoFormatStepSchema.options.map(step => ({ step, status: 'da-fare' })),
  counts: { worksStudied: 0, minutesMeasured: 0, rulesWithMeasuredSource: 0, rulesTotal: 0 },
  spentUsd: 0, createdAt: '2026-12-14T10:00:00Z', updatedAt: '2026-12-14T10:00:00Z',
};
const formatWithMandate: V.VideoFormat = {
  ...formatBeforeBrief,
  brief: { revision: 2, text: 'Una sitcom con Nico.', writtenBy: 'editor-3', writtenAt: '2026-12-14T10:10:00Z' },
  mandate: {
    revision: 1, briefRevision: 2, template: { id: 'sitcom', version: 1 },
    sections: [{ title: 'Ricerca', body: 'Studiare i tempi comici.' }],
    digest: sha('a'), composedAt: '2026-12-14T10:10:00Z',
  },
};

// SUMMARY 8810: six additive research entries. Gate mutations (not run here):
// remove videoEngineFormatResearch from the corpus: 'covers every' must fail;
// restore it afterwards. Acceptance, types and mutations are delegated to the gate.
// SUMMARY 8811: gate mutation (not run here): removing videoEngineFormatSelectionRequest
// from the corpus must fail 'covers every'; restore it afterwards.
const formatComparison: V.VideoFormatComparisonDocument = {
  mandateDigest: sha('a'), reportDigests: { astra: sha('b'), fable: sha('c') }, works: [],
  points: [{
    id: 'ritmo', section: 'divergono', topic: 'Ritmo', question: 'Quanto dura una scena?',
    positions: { astra: { says: 'Breve', why: 'Tiene il passo.' }, fable: null }, workIds: [],
  }],
};
const formatStoredComparison: V.VideoFormatComparison = {
  ...formatComparison, formatId: ID, revision: 1, digest: sha('d'), composedAt: '2026-12-14T11:00:00Z',
};
const formatSelection: V.VideoFormatSelectionRequest = {
  comparisonRevision: 1, comparisonDigest: sha('d'), workIds: ['opera-1'], userWorks: [],
  decisions: [{ pointId: 'ritmo', decision: 'deciso-da-te', note: null }], confirmedBy: 'editor-3',
};
const formatStoredSelection: V.VideoFormatSelection = {
  ...formatSelection, formatId: ID, revision: 1, mandateDigest: sha('a'), confirmedAt: '2026-12-14T12:00:00Z',
};
const formatResearchMandate = { mandateRevision: 1, mandateDigest: sha('a') };
const formatResearchQuote: V.VideoFormatResearchQuote = {
  id: ID, ...formatResearchMandate,
  researchers: { astra: { estimatedUsd: null, capUsd: 2 }, fable: { estimatedUsd: null, capUsd: 3 } },
  estimatedUsd: null, capUsd: 5, tariffDate: '2026-12-14', tariffFresh: true,
  expiresAt: '2026-12-14T11:00:00Z',
};
const formatResearchStart: V.VideoFormatResearchStartRequest = {
  quoteId: ID, ...formatResearchMandate, approvedUsd: 5, approvedBy: 'editor-3',
};
const formatResearchReport: V.VideoFormatResearchReportDocument = {
  mandateDigest: sha('a'), markdown: '# Comic timing\nCompare pauses and reactions.',
  works: [{ id: 'friends', title: 'Friends', whereToWatch: 'Streaming catalogue',
    why: 'Study ensemble comic timing.', access: 'protetta', url: null }],
  sourcesRead: 2, spentUsd: null,
};
const formatResearch: V.VideoFormatResearch = {
  formatId: ID, ...formatResearchMandate,
  approval: { quoteId: ID, approvedUsd: 5, approvedBy: 'editor-3', approvedAt: '2026-12-14T10:00:00Z' },
  reports: {
    astra: { researcher: 'astra', route: 'cap-ricerca', ...formatResearchMandate,
      state: 'running', researchId: 'research-astra', summary: null, worksProposed: 0,
      sourcesRead: 0, spentUsd: null, hasReport: false, startedAt: '2026-12-14T10:00:00Z', finishedAt: null },
    fable: { researcher: 'fable', route: 'regia', ...formatResearchMandate,
      state: 'queued', researchId: null, summary: null, worksProposed: 0,
      sourcesRead: 0, spentUsd: null, hasReport: false, startedAt: '2026-12-14T10:00:00Z', finishedAt: null },
  },
  startedAt: '2026-12-14T10:00:00Z', finishedAt: null,
};
const formatResearchReportFile: V.VideoFormatResearchReportFile = {
  ...formatResearchReport, researcher: 'astra', digest: sha('b'), recordedAt: '2026-12-14T10:30:00Z',
};

const formatWorkId = 'opera-1';
const measuredTrack: V.VideoFormatMeasuredTrack = {
  status: 'misurata', source: 'fotogrammi',
  events: [{ startS: 0, endS: 2.5, kind: 'piano', speakerId: null, frame: 'piano-1.jpg' }],
  images: [{ name: 'piano-1.jpg', fromS: 0, toS: 2.5, widthPx: 1280, heightPx: 720 }],
  bandHz: null, minPauseS: null,
};
const workMeasures: V.VideoFormatWorkMeasures = {
  measuredSeconds: 1200, shotCount: 240, meanShotSeconds: 5, wordsPerMinute: 150, pauseCount: 30,
  longestPauseSeconds: 2.5, meanPauseBeforeLineSeconds: 0.4, laughsPerMinute: 3, secondsBetweenJokes: 18,
  coldOpenSeconds: null, musicSharePct: 12,
  speakers: [{ id: 'voce-1', label: 'Voce 1', name: null, nameSource: null, speakingSeconds: 300, sharePct: 60 }],
  pairs: [{ a: 'voce-1', b: 'voce-2', exchanges: 40, sharePct: 70 }],
};
const measuredWork = {
  identity: job.identity, formatId: ID, workId: formatWorkId, kind: 'opera' as const, title: 'Pilota',
  durationSeconds: 1200, status: 'misurata' as const, measuredWith: { id: 'misura-opera', version: 1 },
  measuredAt: '2026-12-14T11:00:00Z', revision: 1,
};
const publicWork: V.VideoFormatPublicWork = {
  ...measuredWork, access: 'pubblica',
  source: { method: 'scarico-pubblico', origin: 'Canale ufficiale', url: 'https://example.com/pilota',
    takenAt: '2026-12-14T09:00:00Z', takenBy: 'editor-3' },
  tracks: { fotogrammi: measuredTrack, formaOnda: measuredTrack, spettro: measuredTrack, pause: measuredTrack,
    chiParla: measuredTrack, battuteRisate: measuredTrack, musica: measuredTrack },
  measures: workMeasures,
};
const absentTrack: V.VideoFormatAbsentTrack = { status: 'assente-opera-protetta' };
const protectedWork: V.VideoFormatProtectedWork = {
  ...measuredWork, access: 'protetta',
  source: { method: 'pacchetto-browser', origin: 'Servizio in abbonamento', takenAt: '2026-12-14T09:00:00Z',
    takenBy: 'editor-3', packageDigest: sha('a') },
  tracks: { ...publicWork.tracks, formaOnda: absentTrack, spettro: absentTrack, musica: absentTrack },
  measures: { ...workMeasures, meanPauseBeforeLineSeconds: null, musicSharePct: null },
};
const workSummary: V.VideoFormatWorkSummary = {
  workId: formatWorkId, kind: 'opera', title: 'Pilota', access: 'pubblica', origin: 'Canale ufficiale',
  durationSeconds: 1200, measuredSeconds: 1200, status: 'misurata', tracksMeasured: 7,
};
const measureQuote: V.VideoFormatMeasureQuote = {
  id: ID, workId: formatWorkId, selectionRevision: 1, durationSeconds: 1200,
  parts: { immagine: { estimatedUsd: 0, paid: false }, audio: null, parlato: { estimatedUsd: 0.6, paid: true } },
  estimatedUsd: 0.6, capUsd: 2, tariffDate: '2026-12-14', tariffFresh: true, expiresAt: '2026-12-14T12:00:00Z',
};
const measureStart: V.VideoFormatMeasureStartRequest = {
  quoteId: ID, selectionRevision: 1, approvedUsd: 2, approvedBy: 'editor-3',
};
const measureRun: V.VideoFormatMeasureRun = {
  formatId: ID, workId: formatWorkId, selectionRevision: 1,
  approval: { quoteId: ID, approvedUsd: 2, approvedBy: 'editor-3', approvedAt: '2026-12-14T10:00:00Z' },
  status: 'in-corso', parts: { immagine: 'fatta', audio: 'in-corso', parlato: 'da-fare' },
  spentUsd: null, error: null, startedAt: '2026-12-14T10:00:00Z', finishedAt: null,
};
const packageDocument: V.VideoFormatProtectedPackageDocument = {
  durationSeconds: 1320,
  provenance: {
    service: 'Netflix', title: 'Episodio 1', capturedFrom: 'browser-di-chi-guarda',
    capturedAt: '2026-12-14T10:00:00Z', capturedBy: 'editor-3', procedure: { id: 'pacchetto-browser', version: 1 },
  },
  subtitles: { language: 'it', cues: [
    { startS: 1, endS: 2.5, text: 'Ciao.', speaker: 'Nico' },
    { startS: 3, endS: 4, text: 'Chi è?', speaker: null },
    { startS: 252, endS: 262.5, text: 'Sono io.', speaker: null },
  ] },
  frames: [
    { name: 'foto-1.png', atS: 1, sha256: sha('a'), bytes: 1024, mediaType: 'image/png', widthPx: 1280, heightPx: 720 },
    { name: 'foto-2.jpg', atS: 3, sha256: sha('b'), bytes: 2048, mediaType: 'image/jpeg', widthPx: 1280, heightPx: 720 },
  ],
};
const storedPackage: V.VideoFormatProtectedPackage = {
  ...packageDocument, formatId: ID, workId: 'opera-2', digest: sha('c'),
  recordedAt: '2026-12-14T10:05:00Z', framesReceived: 2, framesRejectedBlack: 0,
};
const listenQuery = { tenantId: 'tenant-1', ownerId: 'owner-1', agentId: 'agent-1', fromS: '252', toS: '262.5' };
// SUMMARY 8817: removing videoEngineFormatReadings below must fail 'covers every'.
// Gate-owned mutation: restore the entry afterwards; not executed by this worker.
const confirmedReading: V.VideoFormatReading = {
  id: 'lettura-1', kind: 'blocco', label: 'Cold open', text: 'Nico loses the key.',
  span: { startS: 0, endS: 30 }, block: 'apertura-a-freddo', hook: 'apertura',
  speakerId: null, role: null,
  givenBy: { model: 'reader-a', route: 'regia', at: '2026-12-14T10:00:00Z' },
  checkedBy: { model: 'reader-b', route: 'cap-ricerca', at: '2026-12-14T10:05:00Z' },
  outcome: 'confermata', outcomeNote: null,
  evidence: { track: 'fotogrammi', span: { startS: 0, endS: 30 } },
};
const readingsDocument: V.VideoFormatReadingsDocument = {
  workRevision: 1, readings: [confirmedReading, {
    ...confirmedReading, id: 'lettura-2', outcome: 'smentita',
    outcomeNote: 'The measured pause does not support this block.',
  }],
};
const storedReadings: V.VideoFormatReadings = {
  ...readingsDocument, formatId: ID, workId: 'opera-1', revision: 1,
  digest: 'c'.repeat(64), composedAt: '2026-12-14T10:10:00Z',
  counts: { given: 2, confirmed: 1, refuted: 1, toReread: 0 },
};
const worksComparison: V.VideoFormatWorksComparison = {
  formatId: ID, ourWorkId: 'nostra-puntata',
  workIds: ['opera-1', 'opera-2', 'nostra-puntata'],
  rows: [{ measure: 'parole-al-minuto', unit: 'parole-al-minuto',
    band: { min: 90, max: 130 }, cells: [
      { workId: 'opera-1', value: 110, missing: null, inBand: true },
      { workId: 'opera-2', value: null, missing: 'niente-audio', inBand: null },
      { workId: 'nostra-puntata', value: 140, missing: null, inBand: false },
    ] }], composedAt: '2026-12-14T10:10:00Z',
};
// SUMMARY 7873: removing videoEngineFormatReadingMandates (or any entry added below) from
// the corpus must fail 'covers every'; restore it afterwards. Gate-owned mutation.
const readingMandates: V.VideoFormatReadingMandates = {
  formatId: ID, workId: 'opera-1', workRevision: 2, composedAt: '2026-12-15T09:00:00Z',
  parts: [
    { index: 1, fromS: 0, toS: 600, mandate: 'Read the first ten minutes.', mandateDigest: sha('a'), shortened: false },
    { index: 2, fromS: 600, toS: 1200, mandate: 'Read the last ten minutes.', mandateDigest: sha('b'), shortened: true },
  ],
};
const readingQuote: V.VideoFormatReadingQuote = {
  id: ID, workId: 'opera-1', workRevision: 2, parts: 2,
  readers: { astra: { estimatedUsd: 0.8, capUsd: 2 }, fable: { estimatedUsd: null, capUsd: 2 } },
  estimatedUsd: null, capUsd: 4, tariffDate: '2026-12-14', tariffFresh: true, expiresAt: '2026-12-15T12:00:00Z',
};
const readingStart: V.VideoFormatReadingStartRequest = {
  quoteId: ID, workRevision: 2, approvedUsd: 4, approvedBy: 'editor-3',
};
const readingBox: V.VideoFormatReadingBox = {
  reader: 'astra', part: 1, state: 'consegnata', researchId: 'ric-1', model: 'gpt-6-astra', failure: null,
  readingsGiven: 12, readingsDropped: 1, spentUsd: 0.7,
  launchedAt: '2026-12-15T10:00:00Z', finishedAt: '2026-12-15T10:05:00Z',
};
const readingRun: V.VideoFormatReadingRun = {
  formatId: ID, workId: 'opera-1', workRevision: 2,
  approval: { quoteId: ID, approvedUsd: 4, approvedBy: 'editor-3', approvedAt: '2026-12-15T10:00:00Z' },
  boxes: [
    readingBox,
    { ...readingBox, reader: 'fable', state: 'fallita', researchId: null, model: null,
      failure: { reason: 'tempo_scaduto', detail: 'No answer in time.', failedAt: '2026-12-15T10:06:00Z' },
      readingsGiven: null, readingsDropped: null, spentUsd: null, finishedAt: null },
  ],
  status: 'una-sola', attempts: 1, startedAt: '2026-12-15T10:00:00Z', finishedAt: null,
};
const givenReadingsDocument: V.VideoFormatGivenReadingsDocument = {
  readings: [{
    kind: 'blocco', label: 'Cold open', text: 'Nico loses the key.', span: { startS: 0, endS: 30 },
    block: 'apertura-a-freddo', hook: 'apertura', speakerId: null, role: null,
    evidence: { track: 'fotogrammi', span: { startS: 0, endS: 30 } },
  }],
};
const workUploadQuery = { tenantId: 'tenant-1', ownerId: 'owner-1', agentId: 'agent-1', title: 'Our pilot' };

const analysisCatalog = {
  analyses: [{ id: 'ritmo-immagine', name: 'Ritmo', summary: 'Il ritmo delle immagini.', appliesTo: 'tutti', source: 'immagine', paid: false, ready: true, tracks: [], measures: [], compared: [] }],
  profiles: [{ id: 'completo', version: 1, name: 'Completo', summary: 'Tutte le analisi.', analyses: ['ritmo-immagine'] }],
};
const measuredVideo = {
  id: ID, identity: { tenantId: 'tenant-1', ownerId: 'owner-1', agentId: 'agent-1' }, title: 'Un video', workId: 'video',
  selectionRevision: 1, source: { kind: 'file' }, profile: { id: 'completo', version: 1 }, state: 'attesa-file',
  failure: null, durationSeconds: null, spentUsd: 0, createdAt: '2026-12-15T10:00:00Z', updatedAt: '2026-12-15T10:00:00Z',
};
const tariffList = {
  inScadenza: 0, scadute: 0, errore: null,
  voci: [{
    voce: 'elevenlabs.trascrizione', etichetta: 'Trascrizione', passi: ['trascrizione'], controllatoIl: '2026-12-01', scadeIl: '2027-03-01',
    giorniRimasti: 76, stato: 'fresca', fonte: 'https://elevenlabs.io/pricing', bloccaLaSpesa: false,
    unita: 'ora di audio', valuta: 'USD', prezzi: [{ chiave: 'ora', valore: '0.40' }],
  }],
};

const corpus: Record<string, { schema: ZodType; cases: Record<string, unknown>; minimum?: number; accepted?: readonly string[] }> = {
  videoEngineProject: {
    schema: VideoEngineProjectSchema,
    cases: {
      'demo project with scenes and jobs': project,
      'demo project with engine subtitles': {
        ...project, subtitles_url: `${media}/sottotitoli-0123456789abcdef.srt`,
      },
      'null subtitles': { ...project, subtitles_url: null },
      'completed story with subtitles': {
        ...project, status: 'completed',
        story: {
          status: 'completed', output_url: `${media}/story.mp4`,
          subtitles_url: `${media}/sottotitoli-0123456789abcdef.srt`,
        },
      },
      'video used as subtitles': { ...project, subtitles_url: `${media}/video.mp4` },
      'completed story and engine-owned fields': {
        ...project, status: 'completed', spent_usd: 1.2, output_url: `${media}/final.mp4`,
        story: { status: 'completed', step: 'done', output_url: `${media}/story.mp4`, error: null, revision: 1 },
        budget: { limit_usd: 12.5 }, cost_summary: { actual_usd: 1.2 },
        approvals: { plan: 1 }, artifacts: [{ path: `${media}/story.mp4` }],
      },
      'null output and frame': { ...project, output_url: null, scenes: [{ id: 'scene-1', frame_url: null }] },
      'empty draft': { ...project, scenes: [], jobs: [], story: null },
      'non hexadecimal id': { ...project, id: 'g'.repeat(32) },
      'zero revision': { ...project, revision: 0 },
      'frame outside media': { ...project, scenes: [{ id: 'scene-1', frame_url: '/tmp/frame.png' }] },
      'unknown story status': { ...project, story: { status: 'done' } },
      'episode outcome and portraits': {
        ...project,
        episode_outcome: {
          phase: 'golden_three', cycleBeat: null, ending: { type: 'incoming-threat', text: 'La porta si apre.' },
          hooksOpened: [{ id: 'chiave', description: 'La chiave sparita.' }], hooksTouched: [], hooksClosed: [],
        },
        episode_estimate: episodeEstimate,
        episode_portraits: [{ characterId: 'anna', portrait: portraitRef }],
      },
      'unknown ending type': {
        ...project,
        episode_outcome: {
          phase: 'golden_three', cycleBeat: null, ending: { type: 'cliffhanger', text: 'x' },
          hooksOpened: [], hooksTouched: [], hooksClosed: [],
        },
      },
      'null episode fields': { ...project, episode_outcome: null, episode_estimate: null, episode_portraits: null },
    },
  },
  videoEnginePlanRequest: {
    schema: VideoEngineRoutePlanRequestSchema,
    cases: {
      'facade body': {},
      'quote': { quote_id: ID },
      'retry authorization': { retry_authorization_id: ID },
      'recipe body': { quote_id: ID, retry_authorization_id: ID, revision: 1 },
      'invalid quote': { quote_id: 'abc' },
      'invalid authorization': { retry_authorization_id: 'abc' },
      'zero revision': { revision: 0 },
      'extra field': { extra: 1 },
    },
  },
  videoEngineApproveRequest: {
    schema: VideoEngineRouteApproveRequestSchema,
    cases: {
      'plan approval': { stage: 'plan', revision: 2 },
      'frames approval': { stage: 'frames', revision: 2 },
      'final approval': { stage: 'final', revision: 2 },
      'recipe references': { stage: 'references', revision: 2 },
      'recipe voice': { stage: 'voice', revision: 3 },
      'unknown stage': { stage: 'story', revision: 1 },
      'missing revision': { stage: 'plan' },
      'zero revision': { stage: 'plan', revision: 0 },
      'extra field': { stage: 'plan', revision: 1, extra: 1 },
    },
  },
  videoEngineRunRequest: {
    schema: VideoEngineRouteRunRequestSchema,
    cases: {
      'frames without revision': { stage: 'frames' },
      'clips with revision': { stage: 'clips', revision: 4 },
      'assemble': { stage: 'assemble' },
      'recipe voice quote': { stage: 'voice', revision: 3, quote_id: ID },
      'recipe animatic': { stage: 'animatic', scene_ids: [ID] },
      'scene limit': { stage: 'clips', scene_ids: Array.from({ length: 32 }, () => ID) },
      'unknown stage': { stage: 'story' },
      'invalid quote': { stage: 'voice', quote_id: 'abc' },
      'extra field': { stage: 'voice', extra: 1 },
      'too many scenes': { stage: 'clips', scene_ids: Array.from({ length: 33 }, () => ID) },
      'invalid scene': { stage: 'clips', scene_ids: ['abc'] },
    },
  },
  videoEngineError: {
    schema: VideoEngineErrorSchema,
    cases: {
      'over budget': { error: 'Preventivo 5.01 USD oltre…', operation_state: 'rejected', code: 'story_over_budget' },
      'internal error': { error: 'Errore interno del motore locale.', operation_state: 'uncertain', code: 'internal_error' },
      'invalid token': { error: 'Token interno non valido.', operation_state: 'rejected', code: 'request_rejected' },
      'omitted metadata': { error: 'Request failed.' },
      'null metadata': { error: 'Request failed.', operation_state: null, code: null },
      'pending': { error: 'Request failed.', operation_state: 'pending' },
      'string limits': { error: 'e'.repeat(2000), code: 'c'.repeat(64) },
      'missing error': {},
      'metadata without error': { operation_state: 'rejected', code: 'request_rejected' },
      'unknown state': { error: 'Request failed.', operation_state: 'done' },
      'extra field': { error: 'Request failed.', extra: true },
      'empty error': { error: '' },
      'long error': { error: 'e'.repeat(2001) },
      'null error': { error: null },
      'numeric error': { error: 42 },
      'numeric state': { error: 'Request failed.', operation_state: 42 },
      'empty code': { error: 'Request failed.', code: '' },
      'long code': { error: 'Request failed.', code: 'c'.repeat(65) },
      'numeric code': { error: 'Request failed.', code: 42 },
    },
  },
  videoEngineHealth: {
    schema: VideoEngineHealthSchema,
    cases: {
      'healthy': { ok: true, ffmpeg: true, ffprobe: true },
      'unhealthy': { ok: false, ffmpeg: false, ffprobe: false },
      'paid enabled': { ok: true, ffmpeg: true, ffprobe: true, paid_enabled: true },
      // SUMMARY 7860: health already belongs to this corpus; cover its optional tariff list.
      'tariff list': {
        ok: true, ffmpeg: true, ffprobe: true, paid_enabled: false,
        providers: { demo: true },
        listino: {
          voci: [{
            voce: 'fal-frames', etichetta: 'Frame generation', passi: ['fotogrammi'],
            controllatoIl: '2026-12-15', scadeIl: '2026-12-20', giorniRimasti: 5,
            stato: 'in_scadenza', fonte: 'https://fal.ai/pricing', bloccaLaSpesa: false,
          }],
          inScadenza: 1, scadute: 0, errore: null,
        },
      },
      'engine details pass through': {
        ok: true, ffmpeg: true, ffprobe: true, paid_enabled: false,
        providers: { demo: true }, vimax: { ok: true }, remotion: { ok: false },
        voice: { ok: true }, cloud_voice: { ok: false },
      },
      'missing ffmpeg': { ok: true, ffprobe: true },
      'missing ok': { ffmpeg: true, ffprobe: true },
      'missing ffprobe': { ok: true, ffmpeg: true },
      'string ok': { ok: 'true', ffmpeg: true, ffprobe: true },
      'string ffmpeg': { ok: true, ffmpeg: 'true', ffprobe: true },
      'string ffprobe': { ok: true, ffmpeg: true, ffprobe: 'true' },
      'string paid flag': { ok: true, ffmpeg: true, ffprobe: true, paid_enabled: 'false' },
      'null paid flag': { ok: true, ffmpeg: true, ffprobe: true, paid_enabled: null },
    },
  },
  videoEngineStoryRequest: {
    schema: VideoEngineStoryRequestSchema,
    cases: {
      'default resolution': story,
      'trimmed text': { ...story, scenes: [{ text: '  Plants speak.\n' }] },
      'voice tags': { ...story, scenes: [{ text: 'Plants speak.', tags: ['calm', 'conversational'] }] },
      'footage and resolution': { ...story, footage: ['piante-02'], resolution: '720p' },
      'bracketed tag': { ...story, scenes: [{ text: 'Plants speak.', tags: ['[calm]'] }] },
      'string footage': { ...story, footage: 'piante-02' },
      'empty scenes': { ...story, scenes: [] },
      'extra field': { ...story, extra: true },
    },
  },
  videoEngineJob: {
    schema: VideoEngineJobSchema, minimum: 1,
    cases: {
      'decided production job': job,
      'episode job': { ...job, episode },
      'episode with extra field': { ...job, episode: { ...episode, extra: true } },
      'episode without characters': { ...job, episode: { ...episode, characters: [] } },
      'extra field': { ...job, extra: true },
      'missing settings': Object.fromEntries(Object.entries(job).filter(([key]) => key !== 'settings')),
    },
  },
  videoEngineJobResponse: {
    schema: VideoEngineJobResponseSchema, minimum: 1,
    cases: {
      'queued job': { engineProjectId: ID, status: 'queued' },
      'extra field': { engineProjectId: ID, status: 'queued', extra: true },
      'missing status': { engineProjectId: ID },
    },
  },
  videoEngineStoryEstimate: {
    schema: VideoEngineStoryEstimateSchema, minimum: 1,
    cases: {
      'server limit unset': estimate,
      'extra field': { ...estimate, extra: true },
      'missing source': Object.fromEntries(Object.entries(estimate).filter(([key]) => key !== 'source')),
    },
  },
  videoEngineFootageAddQuery: {
    schema: VideoFootageAddQuerySchema,
    cases: {
      'archive upload metadata': footageQuery,
      'group and note': { ...footageQuery, group: 'piscina-01', note: 'sole alto' },
      'trimmed outfit': { ...footageQuery, outfit: '  maglietta grigia  ' },
      'metadata string limits': { ...footageQuery, outfit: 'x'.repeat(80), note: 'n'.repeat(500) },
      'missing tenant': Object.fromEntries(Object.entries(footageQuery).filter(([key]) => key !== 'tenantId')),
      'missing owner': Object.fromEntries(Object.entries(footageQuery).filter(([key]) => key !== 'ownerId')),
      'missing agent': Object.fromEntries(Object.entries(footageQuery).filter(([key]) => key !== 'agentId')),
      'person path': { ...footageQuery, person: '../x' },
      'unknown framing': { ...footageQuery, framing: 'wide' },
      'blank outfit': { ...footageQuery, outfit: '  ' },
      'long outfit': { ...footageQuery, outfit: 'x'.repeat(81) },
      'long note': { ...footageQuery, note: 'n'.repeat(501) },
      'file path': { ...footageQuery, fileName: '../clip.mp4' },
      'unsupported container': { ...footageQuery, fileName: 'clip.avi' },
      'extra field': { ...footageQuery, extra: true },
    },
  },
  videoEngineFootageJobAccepted: {
    schema: VideoFootageJobAcceptedSchema, minimum: 1,
    cases: {
      'accepted upload': { jobId: ID },
      'missing job id': {},
      'short job id': { jobId: 'abc' },
      'non hexadecimal job id': { jobId: 'g'.repeat(32) },
      'extra field': { jobId: ID, extra: true },
    },
  },
  videoEngineFootageRejected: {
    schema: VideoEngineFootageRejectedSchema,
    cases: {
      'duplicate': footageRejection,
      'unreadable': { ...footageRejection, code: 'illeggibile' },
      'too short': { ...footageRejection, code: 'troppo_corta' },
      'low resolution': { ...footageRejection, code: 'risoluzione_bassa' },
      'no face': { ...footageRejection, code: 'senza_volto' },
      'no scene and error limit': { ...footageRejection, code: 'nessuna_scena', error: 'e'.repeat(2000) },
      'unknown rejection reason': { ...footageRejection, code: 'altro' },
      'unknown operation state': { ...footageRejection, operation_state: 'failed' },
      'empty error': { ...footageRejection, error: '' },
      'long error': { ...footageRejection, error: 'e'.repeat(2001) },
      'extra field': { ...footageRejection, extra: true },
    },
  },
  videoEngineFootageJobQuery: {
    schema: VideoFootageJobQuerySchema, minimum: 1,
    cases: {
      'scoped job lookup': job.identity,
      'missing identity': {},
      'missing tenant': { ownerId: job.identity.ownerId, agentId: job.identity.agentId },
      'missing owner': { tenantId: job.identity.tenantId, agentId: job.identity.agentId },
      'missing agent': { tenantId: job.identity.tenantId, ownerId: job.identity.ownerId },
      'extra field': { ...job.identity, extra: true },
    },
  },
  videoEngineFootageJob: {
    schema: VideoFootageJobSchema,
    cases: {
      'queued upload': { ...footageJob, status: 'queued' },
      'running upload': { ...footageJob, status: 'running' },
      'completed upload': {
        ...footageJob, status: 'completed', footage: { id: 'piscina-03', scenes: 4, durationSeconds: 12.5 },
      },
      'rejected upload': { ...footageJob, status: 'rejected', code: 'senza_volto', error: 'Nessun volto.' },
      'failed upload': { ...footageJob, status: 'failed', error: 'ffprobe failed.' },
      'interrupted upload': { ...footageJob, status: 'interrupted', error: 'Engine restarted.' },
      'unknown status': { ...footageJob, status: 'done' },
      'malformed job id': { ...footageJob, jobId: '../x', status: 'queued' },
      'completed without footage': { ...footageJob, status: 'completed' },
      'rejected with unknown reason': { ...footageJob, status: 'rejected', code: 'altro', error: 'Refused.' },
      'failed without error': { ...footageJob, status: 'failed' },
      'completed without scenes': {
        ...footageJob, status: 'completed', footage: { id: 'piscina-03', scenes: 0, durationSeconds: 12.5 },
      },
      'extra field': { ...footageJob, status: 'queued', extra: true },
    },
  },
  videoEngineFootageListQuery: {
    schema: VideoFootageListQuerySchema, minimum: 1,
    cases: {
      'scoped list': { ...job.identity, person: 'stefano' },
      'person path': { ...job.identity, person: '../x' },
      'missing person': job.identity,
      'extra field': { ...job.identity, person: 'stefano', extra: true },
    },
  },
  videoEngineFootageList: {
    schema: VideoFootageListSchema,
    cases: {
      'empty archive': { person: 'stefano', shots: [] },
      'one shot': { person: 'stefano', shots: [{
        id: 'piscina-03', place: 'piscina', outfit: 'grey shirt', framing: 'largo', durationSeconds: 12.5, scenes: 3,
        sha256: 'a'.repeat(64), fileName: 'piscina.mp4',
      }] },
      'grouped shot': { person: 'stefano', shots: [{
        id: 'piscina-04', place: 'piscina', outfit: 'grey shirt', framing: 'stretto', group: 'piscina-03', durationSeconds: 8, scenes: 0,
        sha256: 'b'.repeat(64), fileName: 'piscina-stretto.mp4',
      }] },
      'two shots': { person: 'stefano', shots: [0, 1].map(n => ({
        id: `ufficio-0${n + 1}`, place: 'ufficio', outfit: 'black sweater', framing: 'medio', durationSeconds: 20, scenes: 2,
        sha256: `${n}`.repeat(64), fileName: 'ufficio.mp4',
      })) },
      'wide framing': { person: 'stefano', shots: [{
        id: 'piscina-03', place: 'piscina', outfit: 'grey shirt', framing: 'wide', durationSeconds: 12.5, scenes: 3,
        sha256: 'a'.repeat(64), fileName: 'piscina.mp4',
      }] },
      'extra field': { person: 'stefano', shots: [], extra: true },
      'person path': { person: '../x', shots: [] },
      'sha256 uppercase': { person: 'stefano', shots: [{
        id: 'piscina-03', place: 'piscina', outfit: 'grey shirt', framing: 'largo', durationSeconds: 12.5, scenes: 3,
        sha256: 'A'.repeat(64), fileName: 'piscina.mp4',
      }] },
      'negative scenes': { person: 'stefano', shots: [{
        id: 'piscina-03', place: 'piscina', outfit: 'grey shirt', framing: 'largo', durationSeconds: 12.5, scenes: -1,
        sha256: 'a'.repeat(64), fileName: 'piscina.mp4',
      }] },
    },
  },
  videoEngineModelQuery: {
    schema: VideoModelScopeQuerySchema, minimum: 1,
    cases: {
      'scoped query': job.identity,
      'missing tenant': { ownerId: job.identity.ownerId, agentId: job.identity.agentId },
      'missing agent': { tenantId: job.identity.tenantId, ownerId: job.identity.ownerId },
      'extra field': { ...job.identity, extra: 1 },
    },
  },
  videoEngineModelRefAddQuery: {
    schema: VideoModelRefAddQuerySchema, minimum: 1,
    cases: {
      front: { ...job.identity, kind: 'frontale' },
      'full body': { ...job.identity, kind: 'figura_intera' },
      'unknown angle': { ...job.identity, kind: 'laterale' },
      'missing kind': job.identity,
      'missing owner': { tenantId: job.identity.tenantId, agentId: job.identity.agentId, kind: 'frontale' },
    },
  },
  videoEngineModelCreateRequest: {
    schema: VideoModelCreateRequestSchema, minimum: 1,
    cases: {
      create: { name: 'Giulia', description: modelDescription, generation: modelGeneration },
      'empty name': { name: '', description: modelDescription, generation: modelGeneration },
      'missing hair': { name: 'Giulia', description: { face: modelDescription.face, body: modelDescription.body }, generation: modelGeneration },
      'body identity': { name: 'Giulia', description: modelDescription, generation: modelGeneration, identity: job.identity },
    },
  },
  videoEngineModelVersionCreateRequest: {
    schema: VideoModelVersionCreateRequestSchema, minimum: 1,
    cases: {
      seeded: { description: modelDescription, generation: modelGeneration },
      'no seed': { description: modelDescription, generation: { ...modelGeneration, seed: null } },
      'negative seed': { description: modelDescription, generation: { ...modelGeneration, seed: -1 } },
      'too many parameters': { description: modelDescription, generation: { ...modelGeneration, parameters: Array.from({ length: 21 }, (_, i) => ({ name: `p${i}`, value: 'v' })) } },
    },
  },
  videoEngineModelApproveRequest: {
    schema: VideoModelApproveRequestSchema, minimum: 1,
    cases: {
      approve: { digest: modelVersion.digest },
      uppercase: { digest: 'C'.repeat(64) },
      short: { digest: 'abc' },
      'extra field': { digest: modelVersion.digest, extra: 1 },
    },
  },
  videoEngineModelVersion: {
    schema: VideoModelVersionSchema, minimum: 1,
    cases: {
      approved: modelVersion,
      'draft without images': { ...modelVersion, status: 'bozza', refs: [], approvedAt: null },
      'five references': { ...modelVersion, refs: Array.from({ length: 5 }, () => modelRef) },
      'unknown status': { ...modelVersion, status: 'pubblicata' },
      'reference path': { ...modelVersion, refs: [{ ...modelRef, fileName: '../x.png' }] },
      'zero version': { ...modelVersion, version: 0 },
    },
  },
  videoEngineModel: {
    schema: VideoModelSchema, minimum: 1,
    cases: {
      approved: model,
      'without approved version': { ...model, versions: [{ ...modelVersion, status: 'bozza', refs: [], approvedAt: null }], currentVersion: null },
      'id path': { ...model, id: '../x' },
      'uppercase id': { ...model, id: 'Giulia' },
      'missing identity': { id: model.id, name: model.name, versions: model.versions, currentVersion: model.currentVersion },
      'extra field': { ...model, extra: 1 },
    },
  },
  videoEngineModelList: {
    schema: VideoModelListSchema, minimum: 1,
    cases: {
      'one model': { models: [model] },
      empty: { models: [] },
      'extra field': { models: [], extra: 1 },
      'empty model id': { models: [{ ...model, id: '' }] },
    },
  },
  videoEngineModelProductionQuery: {
    schema: VideoModelProductionQuerySchema, minimum: 1,
    accepted: ['production', 'look note', 'minimum duration', 'maximum duration'],
    cases: {
      production: productionQuery,
      'look note': { ...productionQuery, lookNote: '  Red silk dress  ' },
      'minimum duration': { ...productionQuery, durationSeconds: '18' },
      'maximum duration': { ...productionQuery, durationSeconds: '60' },
      '17 seconds': { ...productionQuery, durationSeconds: '17' },
      '61 seconds': { ...productionQuery, durationSeconds: '61' },
      'zero budget': { ...productionQuery, budgetUsd: '0' },
      'look path traversal': { ...productionQuery, fileName: '../look.jpg' },
      'missing modelId': Object.fromEntries(Object.entries(productionQuery).filter(([key]) => key !== 'modelId')),
      'missing tenantId': Object.fromEntries(Object.entries(productionQuery).filter(([key]) => key !== 'tenantId')),
      'numeric version': { ...productionQuery, modelVersion: 1 },
      'numeric duration': { ...productionQuery, durationSeconds: 30 },
      'numeric budget': { ...productionQuery, budgetUsd: 12.5 },
      'empty purpose': { ...productionQuery, purpose: '  ' },
      'empty look note': { ...productionQuery, lookNote: '  ' },
      'extra field': { ...productionQuery, extra: true },
    },
  },
  videoEngineModelProductionCreated: {
    schema: VideoModelProductionCreatedSchema, minimum: 1, accepted: ['created'],
    cases: {
      created: productionCreated,
      'short id': { ...productionCreated, engineProjectId: 'abc' },
      'uppercase hash': { ...productionCreated, lookSha256: 'D'.repeat(64) },
      'extra field': { ...productionCreated, extra: true },
    },
  },
  videoEngineOutfitProductionQuery: {
    schema: VideoOutfitProductionQuerySchema, minimum: 1, accepted: ['valid', 'mov upper'],
    cases: {
      valid: outfitQuery,
      'mov upper': { ...outfitQuery, fileName: 'clip.MOV' },
      'avi file': { ...outfitQuery, fileName: 'clip.avi' },
      'unknown model': { ...outfitQuery, model: 'altro' },
      'bad budget': { ...outfitQuery, budgetUsd: '1.234' },
      'extra field': { ...outfitQuery, extra: true },
    },
  },
  videoEngineOutfitProductionCreated: {
    schema: VideoOutfitProductionCreatedSchema, minimum: 1, accepted: ['created'],
    cases: {
      created: outfitCreated,
      'too short': { ...outfitCreated, durationSeconds: 2 },
      'too long': { ...outfitCreated, durationSeconds: 16 },
      'extra field': { ...outfitCreated, extra: true },
    },
  },
  videoEngineModelRegia: {
    schema: VideoModelRegiaDocumentSchema, minimum: 1, accepted: ['three shots', 'outfit note'],
    cases: {
      'three shots': modelRegia,
      'outfit note': { ...modelRegia, outfitNote: '  Red silk dress  ' },
      'two shots': { ...modelRegia, shots: Array.from({ length: 2 }, () => modelShot) },
      'nine shots': { ...modelRegia, shots: Array.from({ length: 9 }, () => modelShot) },
      'version 1': { ...modelRegia, version: 1 },
      'other wardrobe': { ...modelRegia, shots: [{ ...modelShot, wardrobe: 'altro' }, modelShot, modelShot] },
      'multiline location': { ...modelRegia, shots: [{ ...modelShot, location: 'Rome\nMilan' }, modelShot, modelShot] },
      'missing caption': { version: 2, shots: modelRegia.shots },
    },
  },
  videoEngineModelState: {
    schema: VideoModelProductionStateSchema, minimum: 1,
    accepted: ['frame needs review', 'absent frame', 'approved by person', 'rejected likeness'],
    cases: {
      'frame needs review': productionState,
      'absent frame': { ...productionState, frame: { ...modelFrame, status: 'assente', frameUrl: null, frameSha256: null, similarity: null } },
      'approved by person': { ...productionState, frame: {
        ...modelFrame, approvedAt: '2026-11-17T11:00:00.123Z', approvedBy: 'persona',
        similarity: { outcome: 'ok', reason: 'confermata', score: 0.7, threshold: 0.363 },
      } },
      'rejected likeness': { ...productionState, frame: { ...modelFrame, similarity: { outcome: 'respinto', reason: 'sotto_soglia', score: -1, threshold: 1 } } },
      'green outcome': { ...productionState, frame: { ...modelFrame, similarity: { ...modelFrame.similarity, outcome: 'verde' } } },
      'approved by system': { ...productionState, frame: { ...modelFrame, approvedAt: '2026-11-17T11:00:00Z', approvedBy: 'sistema' } },
      'unsafe frame URL': { ...productionState, frame: { ...modelFrame, frameUrl: '/etc/passwd' } },
      'extra field': { ...productionState, extra: true },
      'missing frame': Object.fromEntries(Object.entries(productionState).filter(([key]) => key !== 'frame')),
      'unknown frame status': { ...productionState, frame: { ...modelFrame, status: 'done' } },
      'uppercase frame hash': { ...productionState, frame: { ...modelFrame, frameSha256: 'E'.repeat(64) } },
      'non UTC approval': { ...productionState, frame: { ...modelFrame, approvedAt: '2026-11-17T11:00:00+01:00' } },
      'unknown similarity reason': { ...productionState, frame: { ...modelFrame, similarity: { ...modelFrame.similarity, reason: 'unknown' } } },
      'score above one': { ...productionState, frame: { ...modelFrame, similarity: { ...modelFrame.similarity, score: 1.1 } } },
      'threshold below minus one': { ...productionState, frame: { ...modelFrame, similarity: { ...modelFrame.similarity, threshold: -1.1 } } },
      'long error': { ...productionState, frame: { ...modelFrame, error: 'x'.repeat(501) } },
    },
  },
  videoEngineModelFrameRequest: {
    schema: VideoModelFrameRequestSchema, minimum: 1, accepted: ['revision'],
    cases: { revision: { revision: 1 }, zero: { revision: 0 }, missing: {}, extra: { revision: 1, extra: true } },
  },
  videoEngineModelFrameApproveRequest: {
    schema: VideoModelFrameApproveRequestSchema, minimum: 1, accepted: ['confirmed review', 'without review confirmation'],
    cases: {
      'confirmed review': frameApproval,
      'without review confirmation': { ...frameApproval, confirmReview: false },
      'missing confirmReview': { revision: 1, frameSha256: modelFrame.frameSha256 },
      'missing fingerprint': { revision: 1, confirmReview: true },
      'text confirmation': { ...frameApproval, confirmReview: 'si' },
      'zero revision': { ...frameApproval, revision: 0 },
      'extra field': { ...frameApproval, extra: true },
    },
  },
  videoEngineParallelImportRequest: {
    schema: V.VideoParallelImportRequestSchema, minimum: 1,
    cases: {
      'minimal import': { requestedBy: 'editor-3', communityId, characterId: 'giulia_01' },
      'pinned version, name and model': { requestedBy: 'editor-3', communityId, characterId: 'giulia_01', version: sha('b'), name: 'Giulia', modelId: 'giulia-1' },
      'lowercase community': { requestedBy: 'editor-3', communityId: communityId.toLowerCase(), characterId: 'giulia_01' },
      'character path': { requestedBy: 'editor-3', communityId, characterId: '../giulia' },
      'uppercase version': { requestedBy: 'editor-3', communityId, characterId: 'giulia_01', version: sha('B') },
      'missing requester': { communityId, characterId: 'giulia_01' },
      'extra field': { requestedBy: 'editor-3', communityId, characterId: 'giulia_01', extra: true },
    },
  },
  videoEngineParallelImportResult: {
    schema: V.VideoParallelImportResultSchema, minimum: 1,
    cases: {
      'partial import': {
        modelId: 'giulia-1', characterId: 'giulia_01', sourceVersion: sha('b'), viewsPresent: ['frontale', 'profilo'],
        viewsMissing: ['tre_quarti', 'figura_intera'], voiceAssigned: true, importedAt: '2026-11-25T10:00:00Z',
      },
      'no source version': {
        modelId: 'giulia-1', characterId: 'giulia_01', sourceVersion: null, viewsPresent: [], viewsMissing: [],
        voiceAssigned: false, importedAt: '2026-11-25T10:00:00Z',
      },
      'unknown view': {
        modelId: 'giulia-1', characterId: 'giulia_01', sourceVersion: null, viewsPresent: ['retro'], viewsMissing: [],
        voiceAssigned: false, importedAt: '2026-11-25T10:00:00Z',
      },
      'five views': {
        modelId: 'giulia-1', characterId: 'giulia_01', sourceVersion: null,
        viewsPresent: ['frontale', 'frontale', 'frontale', 'frontale', 'frontale'], viewsMissing: [],
        voiceAssigned: false, importedAt: '2026-11-25T10:00:00Z',
      },
      'empty import time': {
        modelId: 'giulia-1', characterId: 'giulia_01', sourceVersion: null, viewsPresent: [], viewsMissing: [],
        voiceAssigned: false, importedAt: '',
      },
      'extra field': {
        modelId: 'giulia-1', characterId: 'giulia_01', sourceVersion: null, viewsPresent: [], viewsMissing: [],
        voiceAssigned: false, importedAt: '2026-11-25T10:00:00Z', extra: true,
      },
    },
  },
  videoEngineOutfitStyleRequest: {
    schema: V.VideoOutfitStyleRequestSchema, minimum: 1,
    cases: {
      'style request': { request: 'Un look elegante per una cena' },
      'trimmed request': { request: '  Un look sportivo\n' },
      'blank request': { request: '   ' },
      'long request': { request: 'x'.repeat(301) },
      'extra field': { request: 'Un look elegante', extra: true },
    },
  },
  videoEngineOutfitStyleResult: {
    schema: V.VideoOutfitStyleResultSchema, minimum: 1,
    cases: {
      'complete rules': { description: 'Giacca blu e camicia bianca', constraints: ['niente cravatta'], rules: 'complete' },
      'no style': { description: 'Giacca blu', constraints: [], rules: 'senza_stile' },
      'unknown rules': { description: 'Giacca blu', constraints: [], rules: 'parziali' },
      'missing constraints': { description: 'Giacca blu', rules: 'complete' },
      'long description': { description: 'x'.repeat(501), constraints: [], rules: 'complete' },
      'twenty one constraints': { description: 'Giacca blu', constraints: Array.from({ length: 21 }, () => 'niente cravatta'), rules: 'complete' },
      'extra field': { description: 'Giacca blu', constraints: [], rules: 'complete', extra: true },
    },
  },
  videoEnginePresetFromVideoQuery: {
    schema: V.VideoPresetFromVideoStartQuerySchema, minimum: 1,
    cases: {
      'agent scope': scope,
      'missing tenant': without(scope, 'tenantId'),
      'user field': { ...scope, userId: 'user-1' },
      'extra field': { ...scope, extra: true },
    },
  },
  videoEnginePresetFromVideoStartRequest: {
    schema: V.VideoPresetFromVideoStartRequestSchema, minimum: 1,
    cases: {
      'https address': { url: 'https://example.com/video.mp4', name: 'Intervista breve' },
      'http address': { url: 'http://example.com/video.mp4', name: 'Intervista breve' },
      'file address': { url: 'file:///tmp/video.mp4', name: 'Intervista breve' },
      'address with space': { url: 'https://example.com/a b.mp4', name: 'Intervista breve' },
      'empty name': { url: 'https://example.com/video.mp4', name: '' },
      'extra field': { url: 'https://example.com/video.mp4', name: 'Intervista breve', extra: true },
    },
  },
  videoEnginePresetFromVideoJob: {
    schema: V.VideoPresetFromVideoJobSchema, minimum: 1,
    cases: {
      'analyzing': { jobId: ID, status: 'analyzing', presetId: null, code: null, error: null },
      'done': { jobId: ID, status: 'done', presetId: 'utente-intervista-breve', code: null, error: null },
      'failed': { jobId: ID, status: 'failed', presetId: null, code: 'video_illeggibile', error: 'Il video non si legge.' },
      'unknown status': { jobId: ID, status: 'paused', presetId: null, code: null, error: null },
      'preset without prefix': { jobId: ID, status: 'done', presetId: 'intervista-breve', code: null, error: null },
      'short job id': { jobId: 'abc', status: 'queued', presetId: null, code: null, error: null },
      'extra field': { jobId: ID, status: 'queued', presetId: null, code: null, error: null, extra: true },
    },
  },
  videoEngineUserPresetList: {
    schema: V.VideoUserPresetListSchema, minimum: 1,
    cases: {
      'one preset': { presets: [userPreset] },
      'no presets': { presets: [] },
      'not a list': { presets: userPreset },
      'extra field': { presets: [], extra: true },
    },
  },
  videoEngineUserPreset: {
    schema: V.VideoUserPresetSchema, minimum: 1,
    cases: {
      'draft preset': userPreset,
      'saved preset': { ...userPreset, status: 'salvato', revision: 2 },
      'default base preset': without(userPreset, 'basedOn'),
      'no scenes': { ...userPreset, scenes: [] },
      'zero revision': { ...userPreset, revision: 0 },
      'offset timestamp': { ...userPreset, createdAt: '2026-11-23T11:00:00+01:00' },
      'source too long': { ...userPreset, source: { ...userPreset.source, durationSeconds: 1801 } },
      'scene too short': { ...userPreset, scenes: [{ ...presetScene, durationSeconds: 0.5 }] },
      'extra field': { ...userPreset, extra: true },
    },
  },
  videoEnginePresetSaveRequest: {
    schema: V.VideoPresetSaveRequestSchema, minimum: 1,
    cases: {
      'correction': presetSave,
      'missing base preset': without(presetSave, 'basedOn'),
      'no scenes': { ...presetSave, scenes: [] },
      'thirteen scenes': { ...presetSave, scenes: Array.from({ length: 13 }, () => presetScene) },
      'unknown movement': { ...presetSave, scenes: [{ ...presetScene, movement: 'volo' }] },
      'extra field': { ...presetSave, extra: true },
    },
  },
  videoEngineEnvironmentQuery: {
    schema: V.VideoEnvironmentScopeQuerySchema, minimum: 1,
    cases: {
      'agent scope': scope,
      'missing owner': without(scope, 'ownerId'),
      'user field': { ...scope, userId: 'user-1' },
      'extra field': { ...scope, extra: true },
    },
  },
  videoEngineEnvironmentCreateRequest: {
    schema: V.VideoEnvironmentCreateRequestSchema, minimum: 1,
    cases: {
      'studio': { name: 'Studio podcast', kind: 'studio', description: envDescription },
      'trimmed name': { name: '  Giardino  ', kind: 'esterno', description: envDescription },
      'unknown kind': { name: 'Studio podcast', kind: 'cantina', description: envDescription },
      'blank name': { name: '   ', kind: 'studio', description: envDescription },
      'long name': { name: 'x'.repeat(81), kind: 'studio', description: envDescription },
      'missing light': { name: 'Studio podcast', kind: 'studio', description: without(envDescription, 'light') },
      'extra field': { name: 'Studio podcast', kind: 'studio', description: envDescription, extra: true },
    },
  },
  videoEngineEnvironment: {
    schema: V.VideoEnvironmentSchema, minimum: 1,
    cases: {
      'approved environment': environment,
      'new draft environment': { ...environment, versions: [{ ...envVersion, status: 'bozza', angles: [], approvedAt: null }], currentVersion: null },
      'uppercase id': { ...environment, id: 'Studio-Podcast' },
      'unknown kind': { ...environment, kind: 'cantina' },
      'zero current version': { ...environment, currentVersion: 0 },
      'eleven angles': { ...environment, versions: [{ ...envVersion, angles: Array.from({ length: 11 }, () => envAngle) }] },
      'angle path': { ...environment, versions: [{ ...envVersion, angles: [{ ...envAngle, imagePath: '../angolo.png' }] }] },
      'extra field': { ...environment, extra: true },
    },
  },
  videoEngineEnvironmentList: {
    schema: V.VideoEnvironmentListSchema, minimum: 1,
    cases: {
      'one environment': { environments: [environment] },
      'no environments': { environments: [] },
      'not a list': { environments: environment },
      'extra field': { environments: [], extra: true },
    },
  },
  videoEngineEnvironmentVersionCreateRequest: {
    schema: V.VideoEnvironmentVersionCreateRequestSchema, minimum: 1,
    cases: {
      'new description': { description: envDescription },
      'missing description': {},
      'blank room': { description: { ...envDescription, room: '  ' } },
      'extra field': { description: envDescription, extra: true },
    },
  },
  videoEngineEnvironmentVersion: {
    schema: V.VideoEnvironmentVersionSchema, minimum: 1,
    cases: {
      'approved version': envVersion,
      'replaced version': { ...envVersion, status: 'sostituita' },
      'unknown status': { ...envVersion, status: 'ritirata' },
      'version fifty one': { ...envVersion, number: 51 },
      'uppercase digest': { ...envVersion, digest: sha('C') },
      'offset timestamp': { ...envVersion, createdAt: '2026-11-25T10:00:00+01:00' },
      'extra field': { ...envVersion, extra: true },
    },
  },
  videoEngineEnvironmentAngleRequest: {
    schema: V.VideoEnvironmentAngleRequestSchema, minimum: 1,
    cases: {
      'with model': { projectId: ID, name: 'frontale', framing: 'Inquadratura larga dalla porta', modelId: 'giulia-1', maxCostUsd: 1.5 },
      'empty background': { projectId: ID, name: 'frontale', framing: 'Inquadratura larga dalla porta', modelId: null, maxCostUsd: 0.5 },
      'zero cost cap': { projectId: ID, name: 'frontale', framing: 'Inquadratura larga dalla porta', modelId: null, maxCostUsd: 0 },
      'negative cost cap': { projectId: ID, name: 'frontale', framing: 'Inquadratura larga dalla porta', modelId: null, maxCostUsd: -1 },
      'uppercase angle name': { projectId: ID, name: 'Frontale', framing: 'Inquadratura larga', modelId: null, maxCostUsd: 1 },
      'missing project': { name: 'frontale', framing: 'Inquadratura larga', modelId: null, maxCostUsd: 1 },
      'extra field': { projectId: ID, name: 'frontale', framing: 'Inquadratura larga', modelId: null, maxCostUsd: 1, extra: true },
    },
  },
  videoEngineEnvironmentApproveRequest: {
    schema: V.VideoEnvironmentApproveRequestSchema, minimum: 1,
    cases: {
      'digest': { digest: sha('c') },
      'short digest': { digest: 'c'.repeat(63) },
      'uppercase digest': { digest: sha('C') },
      'extra field': { digest: sha('c'), extra: true },
    },
  },
  videoEngineLongQuery: {
    schema: V.VideoLongScopeQuerySchema, minimum: 1,
    cases: {
      'agent scope': scope,
      'missing agent': without(scope, 'agentId'),
      'user field': { ...scope, userId: 'user-1' },
      'extra field': { ...scope, extra: true },
    },
  },
  videoEngineLongCreateRequest: {
    schema: V.VideoLongCreateRequestSchema, minimum: 1,
    cases: {
      'plain long project': longCreate,
      'with environment and follow-up': { ...longCreate, modelId: 'giulia-1', environmentId: 'studio-podcast', environmentVersion: 1, followsProjectId: ID },
      'too short': { ...longCreate, durationSeconds: 119 },
      'too long': { ...longCreate, durationSeconds: 1201 },
      'fractional duration': { ...longCreate, durationSeconds: 600.5 },
      'unknown family': { ...longCreate, family: 'saga' },
      'zero budget': { ...longCreate, budgetUsd: 0 },
      'missing brief': without(longCreate, 'brief'),
      'extra field': { ...longCreate, extra: true },
    },
  },
  videoEngineLongProject: {
    schema: V.VideoLongProjectSchema, minimum: 1,
    cases: {
      'new project': longProject,
      'with environment': { ...longProject, environmentId: 'studio-podcast', environmentVersion: 2 },
      'four steps': { ...longProject, steps: longSteps.slice(0, 4) },
      'unknown step status': { ...longProject, steps: longSteps.map(item => ({ ...item, status: 'sospeso' })) },
      'short id': { ...longProject, id: 'abc' },
      'extra field': { ...longProject, extra: true },
    },
  },
  videoEngineLongProjectList: {
    schema: V.VideoLongProjectListSchema, minimum: 1,
    cases: {
      'one project': { projects: [longProject] },
      'no projects': { projects: [] },
      'not a list': { projects: longProject },
      'extra field': { projects: [], extra: true },
    },
  },
  videoEngineLongCostByStep: {
    schema: V.VideoCostByStepSchema, minimum: 1,
    cases: {
      'no cost yet': costMinimal,
      'full ledger': {
        ...costMinimal, steps: [costStep], totalUsd: 0.35, finishedSeconds: 60, usdPerMinute: 0.35,
        models: [costModel], chapters: [costChapter], usdPerMinuteBasis: 'misurato', unmeasuredEntries: 0,
      },
      'negative total': { ...costMinimal, totalUsd: -1 },
      'six steps': { ...costMinimal, steps: Array.from({ length: 6 }, () => costStep) },
      'unknown basis': { ...costMinimal, usdPerMinuteBasis: 'indovinato' },
      'extra field': { ...costMinimal, extra: true },
    },
  },
  videoEngineLongDraftDocument: {
    schema: V.VideoLongDraftDocumentSchema, minimum: 1,
    cases: {
      'draft without usage': draftDoc,
      'draft with usage': { ...draftDoc, usage },
      'no paragraphs': { ...draftDoc, paragraphs: [] },
      'chapter index zero': { ...draftDoc, chapters: [{ ...chapter, index: 0 }] },
      'chapter too short': { ...draftDoc, chapters: [{ ...chapter, targetSeconds: 9 }] },
      'negative tokens': { ...draftDoc, usage: { ...usage, inputTokens: -1 } },
      'extra field': { ...draftDoc, extra: true },
    },
  },
  videoEngineLongDraft: {
    schema: V.VideoLongDraftSchema, minimum: 1,
    cases: {
      'new draft': draft,
      'approved draft': { ...draft, status: 'approvata', approvedAt: '2026-11-25T10:05:00Z' },
      'zero revision': { ...draft, revision: 0 },
      'uppercase digest': { ...draft, digest: sha('D') },
      'total too short': { ...draft, totalSeconds: 9 },
      'extra field': { ...draft, extra: true },
    },
  },
  videoEngineLongDraftApproveRequest: {
    schema: V.VideoLongDraftApproveRequestSchema, minimum: 1,
    cases: {
      'approval': approval,
      'zero revision': { ...approval, revision: 0 },
      'short digest': { ...approval, digest: 'd'.repeat(63) },
      'extra field': { ...approval, extra: true },
    },
  },
  videoEngineLongResearchStartRequest: {
    schema: V.VideoLongResearchStartRequestSchema, minimum: 1,
    cases: {
      'one question': researchStart,
      'trimmed question': { ...researchStart, questions: ['  Come comunicano le piante?\n'] },
      'no questions': { ...researchStart, questions: [] },
      'thirteen questions': { ...researchStart, questions: Array.from({ length: 13 }, () => 'Come comunicano le piante?') },
      'blank question': { ...researchStart, questions: ['  '] },
      'missing digest': without(researchStart, 'draftDigest'),
      'extra field': { ...researchStart, extra: true },
    },
  },
  videoEngineLongResearch: {
    schema: V.VideoLongResearchSchema, minimum: 1,
    cases: {
      'running research': research,
      'finished research': { ...research, state: 'completed', gapsRef: 'lacune-01', finishedAt: '2026-11-25T10:09:00Z' },
      'unknown state': { ...research, state: 'paused' },
      'short gaps reference': { ...research, gapsRef: 'abc' },
      'thirteen research ids': { ...research, researchIds: Array.from({ length: 13 }, (_, index) => `r-${index}`) },
      'extra field': { ...research, extra: true },
    },
  },
  videoEngineLongDossierDocument: {
    schema: V.VideoLongDossierDocumentSchema, minimum: 1,
    cases: {
      'dossier with source': dossierDoc,
      'empty dossier': { draftRevision: 1, researchIds: [], sources: [], claims: [], costUsd: null },
      'source with unknown origin': { ...dossierDoc, sources: [{ ...source, origin: 'radio' }] },
      'source with bad address': { ...dossierDoc, sources: [{ ...source, url: 'non un indirizzo' }] },
      'claim without source': { ...dossierDoc, claims: [{ ...claim, sourceIds: [] }] },
      'negative cost': { ...dossierDoc, costUsd: -1 },
      'extra field': { ...dossierDoc, extra: true },
    },
  },
  videoEngineLongDossier: {
    schema: V.VideoLongDossierSchema, minimum: 1,
    cases: {
      'recorded dossier': dossier,
      'zero revision': { ...dossier, revision: 0 },
      'uppercase digest': { ...dossier, digest: sha('E') },
      'missing record time': without(dossier, 'recordedAt'),
      'extra field': { ...dossier, extra: true },
    },
  },
  videoEngineLongChaptersDocument: {
    schema: V.VideoLongChaptersDocumentSchema, minimum: 1,
    cases: {
      'researched chapter': chaptersDoc,
      'with usage': { ...chaptersDoc, usage },
      'no chapters': { ...chaptersDoc, chapters: [] },
      'no frame hypotheses': { ...chaptersDoc, chapters: [{ ...researched, frameHypotheses: [] }] },
      'unknown framing': { ...chaptersDoc, chapters: [{ ...researched, frameHypotheses: [{ description: 'Radici', framing: 'drone', sourceId: null }] }] },
      'extra field': { ...chaptersDoc, extra: true },
    },
  },
  videoEngineLongChapters: {
    schema: V.VideoLongChaptersSchema, minimum: 1,
    cases: {
      'chapters to approve': chaptersRead,
      'approved chapters': { ...chaptersRead, status: 'approvati', approvedAt: '2026-11-25T10:20:00Z' },
      'unknown status': { ...chaptersRead, status: 'approvata' },
      'total too short': { ...chaptersRead, totalSeconds: 9 },
      'total too long': { ...chaptersRead, totalSeconds: 1201 },
      'extra field': { ...chaptersRead, extra: true },
    },
  },
  videoEngineLongChaptersApproveRequest: {
    schema: V.VideoLongChaptersApproveRequestSchema, minimum: 1,
    cases: {
      'approval': approval,
      'zero revision': { ...approval, revision: 0 },
      'uppercase digest': { ...approval, digest: sha('D') },
      'extra field': { ...approval, extra: true },
    },
  },
  videoEngineLongFramesDocument: {
    schema: V.VideoLongFramesDocumentSchema, minimum: 1,
    cases: {
      'one shot': framesDoc,
      'still image and no angle': { ...framesDoc, chapters: [{ chapterIndex: 1, shots: [{ ...shot, render: 'fermo', seconds: 2, environmentAngle: null }] }] },
      'no shots': { ...framesDoc, chapters: [{ chapterIndex: 1, shots: [] }] },
      'shot too short': { ...framesDoc, chapters: [{ chapterIndex: 1, shots: [{ ...shot, seconds: 1 }] }] },
      'shot too long': { ...framesDoc, chapters: [{ chapterIndex: 1, shots: [{ ...shot, seconds: 16 }] }] },
      'unknown render': { ...framesDoc, chapters: [{ chapterIndex: 1, shots: [{ ...shot, render: 'video' }] }] },
      'extra field': { ...framesDoc, extra: true },
    },
  },
  videoEngineLongFrames: {
    schema: V.VideoLongFramesSchema, minimum: 1,
    cases: {
      'frames to approve': framesRead,
      'approved with warning': { ...framesRead, status: 'approvati', warnings: ['Troppi secondi senza intervista.'], approvedAt: '2026-11-25T10:30:00Z' },
      'share above one': { ...framesRead, interviewShare: 1.1 },
      'no shots counted': { ...framesRead, shotCount: 0 },
      'twenty one warnings': { ...framesRead, warnings: Array.from({ length: 21 }, () => 'Avviso.') },
      'extra field': { ...framesRead, extra: true },
    },
  },
  videoEngineLongFramesApproveRequest: {
    schema: V.VideoLongFramesApproveRequestSchema, minimum: 1,
    cases: {
      'approval': approval,
      'zero revision': { ...approval, revision: 0 },
      'short digest': { ...approval, digest: 'd'.repeat(63) },
      'extra field': { ...approval, extra: true },
    },
  },
  videoEngineLongProductionSettings: {
    schema: V.VideoLongProductionSettingsSchema, minimum: 1,
    cases: {
      'settings': prodSettings,
      'other voice and no subtitles': { ...prodSettings, frameModel: 'flux-1', voice: { provider: 'openai', model: 'tts-1', voice: 'alloy' }, subtitles: 'nessuno' },
      'unknown frame provider': { ...prodSettings, frameProvider: 'locale' },
      'unknown subtitles': { ...prodSettings, subtitles: 'duri' },
      'voice without model': { ...prodSettings, voice: { provider: 'openai', voice: 'alloy' } },
      'extra field': { ...prodSettings, extra: true },
    },
  },
  videoEngineLongProduction: {
    schema: V.VideoLongProductionSchema, minimum: 1,
    cases: {
      'not started': production,
      'finished': { ...production, settings: prodSettings, chapters: [{ ...chapterRun, chapterVideo }], finalVideo },
      'unknown chapter field': { ...production, chapters: [{ ...chapterRun, extra: true }] },
      'missing update time': without(production, 'updatedAt'),
      'extra field': { ...production, extra: true },
    },
  },
  videoEngineLongRunQuoteRequest: {
    schema: V.VideoLongRunQuoteRequestSchema, minimum: 1,
    cases: {
      'clip quote': { chapterIndex: 1, stage: 'clip' },
      'unknown stage': { chapterIndex: 1, stage: 'colore' },
      'chapter zero': { chapterIndex: 0, stage: 'clip' },
      'extra field': { chapterIndex: 1, stage: 'clip', extra: true },
    },
  },
  videoEngineLongRunQuote: {
    schema: V.VideoLongRunQuoteSchema, minimum: 1,
    cases: {
      'fresh quote': runQuote,
      'unknown tariff': { ...runQuote, estimatedUsd: null, reserveUsd: null, tariffFresh: false },
      'negative estimate': { ...runQuote, estimatedUsd: -1 },
      'unknown unit': { ...runQuote, unit: 'ora' },
      'tariff date with time': { ...runQuote, tariffDate: '2026-11-25T10:00:00Z' },
      'extra field': { ...runQuote, extra: true },
    },
  },
  videoEngineLongRunRequest: {
    schema: V.VideoLongRunRequestSchema, minimum: 1,
    cases: {
      'clip run': runRequest,
      'short quote': { ...runRequest, quoteId: 'abc' },
      'zero revision': { ...runRequest, framesRevision: 0 },
      'extra field': { ...runRequest, extra: true },
    },
  },
  videoEngineLongChapterRun: {
    schema: V.VideoLongChapterRunSchema, minimum: 1,
    cases: {
      'not rendered': chapterRun,
      'with chapter video': { ...chapterRun, chapterVideo },
      'three stages': { ...chapterRun, stages: stages.slice(0, 3) },
      'eleven batches': { ...chapterRun, batches: 11 },
      'video path': { ...chapterRun, chapterVideo: { ...chapterVideo, path: '../capitolo.mp4' } },
      'extra field': { ...chapterRun, extra: true },
    },
  },
  videoEngineLongChapterFrames: {
    schema: V.VideoLongChapterFramesSchema, minimum: 1,
    cases: {
      'generated frame': chapterFrames,
      'approved frame with similarity': { ...chapterFrames, status: 'approvati', frames: [{ ...frameImage, similarity: 0.82, status: 'approvato' }], approvedAt: '2026-11-25T10:30:00Z' },
      'similarity above one': { ...chapterFrames, frames: [{ ...frameImage, similarity: 1.2 }] },
      'unknown frame status': { ...chapterFrames, frames: [{ ...frameImage, status: 'perso' }] },
      'image path': { ...chapterFrames, frames: [{ ...frameImage, imagePath: '../foto.png' }] },
      'extra field': { ...chapterFrames, extra: true },
    },
  },
  videoEngineLongChapterFramesApproveRequest: {
    schema: V.VideoLongChapterFramesApproveRequestSchema, minimum: 1,
    cases: {
      'approval': approval,
      'zero revision': { ...approval, revision: 0 },
      'uppercase digest': { ...approval, digest: sha('D') },
      'extra field': { ...approval, extra: true },
    },
  },
  videoEngineLongJoinRequest: {
    schema: V.VideoLongJoinRequestSchema, minimum: 1,
    cases: {
      'join': { framesRevision: 1 },
      'zero revision': { framesRevision: 0 },
      'missing revision': {},
      'extra field': { framesRevision: 1, extra: true },
    },
  },
  videoEngineLongFinalVideo: {
    schema: V.VideoLongFinalVideoSchema, minimum: 1,
    cases: {
      'final video': finalVideo,
      'portrait video': { ...finalVideo, aspectRatio: '9:16' },
      'no chapters': { ...finalVideo, chapters: [] },
      'zero seconds': { ...finalVideo, seconds: 0 },
      'video path': { ...finalVideo, path: '../finale.mp4' },
      'extra field': { ...finalVideo, extra: true },
    },
  },
  videoEngineFormatCreateRequest: {
    schema: V.VideoFormatCreateRequestSchema, minimum: 1, accepted: ['creation'],
    cases: {
      'creation': { requestedBy: 'editor-3', name: 'La sitcom di Nico' },
      'empty name': { requestedBy: 'editor-3', name: '' },
      'extra field': { requestedBy: 'editor-3', name: 'La sitcom di Nico', extra: true },
    },
  },
  videoEngineFormat: {
    schema: V.VideoFormatSchema, minimum: 1, accepted: ['before brief', 'with mandate'],
    cases: {
      'before brief': formatBeforeBrief,
      'with mandate': formatWithMandate,
      'four steps': { ...formatBeforeBrief, steps: formatBeforeBrief.steps.slice(0, 4) },
      'extra field': { ...formatWithMandate, extra: true },
    },
  },
  videoEngineFormatList: {
    schema: V.VideoFormatListSchema, minimum: 1, accepted: ['empty list', 'one format'],
    cases: {
      'empty list': { formats: [] },
      'one format': { formats: [formatWithMandate] },
      '51 formats': { formats: Array.from({ length: 51 }, () => formatBeforeBrief) },
      'extra field': { formats: [], extra: true },
    },
  },
  videoEngineFormatBriefDocument: {
    schema: V.VideoFormatBriefDocumentSchema, minimum: 1, accepted: ['first brief', 'revised brief'],
    cases: {
      'first brief': { text: 'Una sitcom con Nico.', baseRevision: null },
      'revised brief': { text: 'Una sitcom con Nico.', baseRevision: 2 },
      '6001 characters': { text: 'a'.repeat(6001), baseRevision: null },
      'zero revision': { text: 'Una sitcom con Nico.', baseRevision: 0 },
    },
  },
  videoEngineAnalysisCatalog: {
    schema: V.VideoAnalysisCatalogSchema, minimum: 1, accepted: ['one analysis, one model'],
    cases: {
      'one analysis, one model': analysisCatalog,
      'unknown analysis': { ...analysisCatalog, profiles: [{ ...analysisCatalog.profiles[0], analyses: ['inventata'] }] },
      'model without analyses': { ...analysisCatalog, profiles: [{ ...analysisCatalog.profiles[0], analyses: [] }] },
      'no models': { ...analysisCatalog, profiles: [] },
    },
  },
  videoEngineAnalysisProfileRequest: {
    schema: V.VideoAnalysisProfileRequestSchema, minimum: 1, accepted: ['version 1'],
    cases: {
      'version 1': { profile: { id: 'completo', version: 1 } },
      'version 0': { profile: { id: 'completo', version: 0 } },
      'uppercase id': { profile: { id: 'Completo', version: 1 } },
      'extra field': { profile: { id: 'completo', version: 1 }, extra: true },
    },
  },
  videoEngineAnalysisProfileChoice: {
    schema: V.VideoAnalysisProfileChoiceSchema, minimum: 1, accepted: ['chosen'],
    cases: {
      chosen: { formatId: ID, profile: { id: 'completo', version: 2 } },
      'bad format id': { formatId: '../x', profile: { id: 'completo', version: 2 } },
      'version 0': { formatId: ID, profile: { id: 'completo', version: 0 } },
      'missing profile': { formatId: ID },
    },
  },
  videoEngineMeasuredVideoCreateRequest: {
    schema: V.VideoMeasuredVideoCreateRequestSchema, minimum: 1, accepted: ['link', 'file with model'],
    cases: {
      link: { requestedBy: 'owner-1', title: 'Un video', source: { kind: 'link', url: 'https://www.youtube.com/watch?v=abc' } },
      'file with model': { requestedBy: 'owner-1', title: 'Un video', source: { kind: 'file' }, profile: { id: 'completo', version: 1 } },
      'link without address': { requestedBy: 'owner-1', title: 'Un video', source: { kind: 'link' } },
      'ftp link': { requestedBy: 'owner-1', title: 'Un video', source: { kind: 'link', url: 'ftp://example.com/v.mp4' } },
      'empty title': { requestedBy: 'owner-1', title: '', source: { kind: 'file' } },
    },
  },
  videoEngineMeasuredVideo: {
    schema: V.VideoMeasuredVideoSchema, minimum: 1, accepted: ['waiting for the file'],
    cases: {
      'waiting for the file': measuredVideo,
      'other work id': { ...measuredVideo, workId: 'altro' },
      'no identity': without(measuredVideo, 'identity'),
      'negative spend': { ...measuredVideo, spentUsd: -1 },
    },
  },
  videoEngineMeasuredVideoList: {
    schema: V.VideoMeasuredVideoListSchema, minimum: 1, accepted: ['empty', 'one video'],
    cases: {
      empty: { videos: [] },
      'one video': { videos: [measuredVideo] },
      '51 videos': { videos: Array.from({ length: 51 }, () => measuredVideo) },
      'extra field': { videos: [], extra: true },
    },
  },
  videoEngineTariffEntryList: {
    schema: V.VideoTariffEntryListSchema, minimum: 1, accepted: ['one entry'],
    cases: {
      'one entry': tariffList,
      'entry without prices': { ...tariffList, voci: [{ ...tariffList.voci[0], prezzi: [] }] },
      'http source': { ...tariffList, voci: [{ ...tariffList.voci[0], fonte: 'http://example.com' }] },
      'negative price text': { ...tariffList, voci: [{ ...tariffList.voci[0], prezzi: [{ chiave: 'minuto', valore: '-1' }] }] },
    },
  },
  videoEngineTariffConfirmRequest: {
    schema: V.VideoTariffConfirmRequestSchema, minimum: 1, accepted: ['renewal', 'new prices'],
    cases: {
      renewal: { voce: 'elevenlabs.trascrizione', fonte: 'https://elevenlabs.io/pricing', da: 'owner-1' },
      'new prices': { voce: 'elevenlabs.trascrizione', fonte: 'https://elevenlabs.io/pricing', da: 'owner-1', il: '2026-12-15', prezzi: [{ chiave: 'ora', valore: '0.40' }], cambioForte: true },
      'missing who': { voce: 'elevenlabs.trascrizione', fonte: 'https://elevenlabs.io/pricing' },
      'price -1': { voce: 'elevenlabs.trascrizione', fonte: 'https://elevenlabs.io/pricing', da: 'owner-1', prezzi: [{ chiave: 'ora', valore: '-1' }] },
      'http source': { voce: 'elevenlabs.trascrizione', fonte: 'http://elevenlabs.io/pricing', da: 'owner-1' },
    },
  },
  videoEngineFormatResearchQuoteRequest: {
    schema: V.VideoFormatResearchQuoteRequestSchema, minimum: 1, accepted: ['mandate', 'mandate with Astra tariff'],
    cases: {
      mandate: formatResearchMandate,
      'mandate with Astra tariff': { ...formatResearchMandate, astraTariff: { tariffDate: '2026-12-14', confirmed: false, minimumUsd: 0.4 } },
      'tariff without date': { ...formatResearchMandate, astraTariff: { confirmed: false, minimumUsd: 0.4 } },
      'tariff with zero minimum': { ...formatResearchMandate, astraTariff: { tariffDate: '2026-12-14', confirmed: false, minimumUsd: 0 } },
      'tariff with extra field': { ...formatResearchMandate, astraTariff: { tariffDate: '2026-12-14', confirmed: false, minimumUsd: 0.4, extra: true } },
      'missing digest': { mandateRevision: 1 },
      'zero revision': { ...formatResearchMandate, mandateRevision: 0 },
    },
  },
  videoEngineFormatResearchQuote: {
    schema: V.VideoFormatResearchQuoteSchema, minimum: 1, accepted: ['unknown estimate'],
    cases: {
      'unknown estimate': formatResearchQuote,
      'zero cap': { ...formatResearchQuote, capUsd: 0 },
      'missing fable': { ...formatResearchQuote, researchers: { astra: formatResearchQuote.researchers.astra } },
    },
  },
  videoEngineFormatResearchStartRequest: {
    schema: V.VideoFormatResearchStartRequestSchema, minimum: 1, accepted: ['approved start'],
    cases: {
      'approved start': formatResearchStart,
      'missing digest': { quoteId: ID, mandateRevision: 1, approvedUsd: 5, approvedBy: 'editor-3' },
      'zero approval': { ...formatResearchStart, approvedUsd: 0 },
    },
  },
  videoEngineFormatResearch: {
    schema: V.VideoFormatResearchSchema, minimum: 1, accepted: ['two researchers', 'astra failed', 'manual both'],
    cases: {
      'two researchers': formatResearch,
      'manual both': {
        ...formatResearch, approval: null, startedBy: 'editor-3',
        reports: {
          astra: { ...formatResearch.reports.astra, state: 'queued', route: 'manuale', researchId: null },
          fable: { ...formatResearch.reports.fable, route: 'manuale', researchId: null },
        },
      },
      'manual with approval': {
        ...formatResearch, startedBy: 'editor-3',
        reports: {
          astra: { ...formatResearch.reports.astra, state: 'queued', route: 'manuale', researchId: null },
          fable: { ...formatResearch.reports.fable, route: 'manuale', researchId: null },
        },
      },
      'mixed manual and regia': {
        ...formatResearch, approval: null, startedBy: 'editor-3',
        reports: { ...formatResearch.reports,
          astra: { ...formatResearch.reports.astra, state: 'queued', route: 'manuale', researchId: null } },
      },
      'fable from cap-ricerca': { ...formatResearch, reports: { ...formatResearch.reports,
        fable: { ...formatResearch.reports.fable, route: 'cap-ricerca' } } },
      'astra failed': { ...formatResearch, reports: { ...formatResearch.reports,
        astra: { ...formatResearch.reports.astra, state: 'failed', finishedAt: '2026-12-14T10:30:00Z',
          failure: { reason: 'ricerca_fallita', detail: 'Research provider failed.', failedAt: '2026-12-14T10:30:00Z' } },
      } },
      'unknown failure reason': { ...formatResearch, reports: { ...formatResearch.reports,
        astra: { ...formatResearch.reports.astra, state: 'failed', finishedAt: '2026-12-14T10:30:00Z',
          failure: { reason: 'boh', detail: 'Research provider failed.', failedAt: '2026-12-14T10:30:00Z' } },
      } },
      'missing fable': { ...formatResearch, reports: { astra: formatResearch.reports.astra } },
      'fable in astra slot': { ...formatResearch, reports: { ...formatResearch.reports, astra: formatResearch.reports.fable } },
    },
  },
  videoEngineFormatResearchReportDocument: {
    schema: V.VideoFormatResearchReportDocumentSchema, minimum: 1, accepted: ['report'],
    cases: {
      report: formatResearchReport,
      'empty markdown': { ...formatResearchReport, markdown: '' },
      'invalid digest': { ...formatResearchReport, mandateDigest: 'abc' },
    },
  },
  videoEngineFormatResearchReportFile: {
    schema: V.VideoFormatResearchReportFileSchema, minimum: 1, accepted: ['astra report', 'fable report'],
    cases: {
      'astra report': formatResearchReportFile,
      'fable report': { ...formatResearchReportFile, researcher: 'fable' },
      'unknown researcher': { ...formatResearchReportFile, researcher: 'opus' },
      'empty markdown': { ...formatResearchReportFile, markdown: '' },
    },
  },
  videoEngineFormatComparisonDocument: {
    schema: V.VideoFormatComparisonDocumentSchema, minimum: 1, accepted: ['comparison'],
    cases: {
      comparison: formatComparison,
      'missing fable digest': { ...formatComparison, reportDigests: { astra: formatComparison.reportDigests.astra } },
      'unknown section': { ...formatComparison, points: [{ ...formatComparison.points[0], section: 'altro' }] },
    },
  },
  videoEngineFormatComparison: {
    schema: V.VideoFormatComparisonSchema, minimum: 1, accepted: ['stored comparison'],
    cases: {
      'stored comparison': formatStoredComparison,
      'missing digest': { ...formatStoredComparison, digest: undefined },
      'zero revision': { ...formatStoredComparison, revision: 0 },
    },
  },
  videoEngineFormatSelectionRequest: {
    schema: V.VideoFormatSelectionRequestSchema, minimum: 1, accepted: ['selection'],
    cases: {
      selection: formatSelection,
      'missing comparison digest': { ...formatSelection, comparisonDigest: undefined },
      '13 works': { ...formatSelection, workIds: Array.from({ length: 13 }, (_, i) => `opera-${i}`) },
    },
  },
  videoEngineFormatSelection: {
    schema: V.VideoFormatSelectionSchema, minimum: 1, accepted: ['stored selection'],
    cases: {
      'stored selection': formatStoredSelection,
      'missing confirmation time': { ...formatStoredSelection, confirmedAt: undefined },
      'no works': { ...formatStoredSelection, workIds: [] },
    },
  },

  // SUMMARY 8818: mutations are delegated to the gate (not run here):
  // changing /fallimento to /rapporto must fail the route uniqueness test; restore it.
  // Removing videoEngineFormatResearchFailureDocument must fail 'covers every'; restore it.
  videoEngineFormatResearchLaunchDocument: {
    schema: V.VideoFormatResearchLaunchDocumentSchema, minimum: 1, accepted: ['astra cap-ricerca'],
    cases: {
      'astra cap-ricerca': { mandateDigest: sha('a'), route: 'cap-ricerca', researchId: 'research-astra' },
      'missing researchId': { mandateDigest: sha('a'), route: 'cap-ricerca' },
      'unknown route': { mandateDigest: sha('a'), route: 'opus', researchId: 'research-astra' },
    },
  },
  videoEngineFormatResearchFailureDocument: {
    schema: V.VideoFormatResearchFailureDocumentSchema, minimum: 1, accepted: ['budget exhausted', 'research failed'],
    cases: {
      'budget exhausted': { mandateDigest: sha('a'), reason: 'tetto_esaurito', detail: 'Research budget exhausted.', spentUsd: 4.9 },
      'research failed': { mandateDigest: sha('a'), reason: 'ricerca_fallita', detail: 'Research provider failed.', spentUsd: null },
      'unknown reason': { mandateDigest: sha('a'), reason: 'boh', detail: 'Research provider failed.', spentUsd: null },
      'empty detail': { mandateDigest: sha('a'), reason: 'ricerca_fallita', detail: '', spentUsd: null },
    },
  },
  // SUMMARY 8993: gate mutation (not run here): make failure optional in the
  // fallita branch of VideoFormatWorkPreparationSchema. The case 'failed preparation
  // without failure' must fail for both Zod and generated Python; restore afterwards.
  videoEngineFormatWorkList: {
    schema: V.VideoFormatWorkListSchema, minimum: 1, accepted: ['two works', 'with preparations'],
    cases: {
      'two works': { formatId: ID, works: [workSummary, { ...workSummary, workId: 'opera-2', access: 'protetta' }] },
      'with preparations': { formatId: ID, works: [workSummary], preparations: [
        { workId: 'opera-3', state: 'in-corso' },
        { workId: 'opera-4', state: 'fallita', failure: 'sito_non_ammesso' },
      ] },
      'failed preparation without failure': { formatId: ID, works: [workSummary], preparations: [{ workId: 'opera-4', state: 'fallita' }] },
      'unknown preparation state': { formatId: ID, works: [workSummary], preparations: [{ workId: 'opera-3', state: 'pronta' }] },
      '14 works': { formatId: ID, works: Array.from({ length: 14 }, (_, i) => ({ ...workSummary, workId: `opera-${i}` })) },
      'extra field': { formatId: ID, works: [], extra: true },
    },
  },
  videoEngineFormatWork: {
    schema: V.VideoFormatWorkSchema, minimum: 1, accepted: ['measured public', 'protected without audio tracks'],
    cases: {
      'measured public': publicWork,
      'protected without audio tracks': protectedWork,
      'protected with waveform': { ...protectedWork, tracks: { ...protectedWork.tracks, formaOnda: measuredTrack } },
      'protected with music share': { ...protectedWork, measures: { ...protectedWork.measures, musicSharePct: 7 } },
      'unknown access': { ...publicWork, access: 'altro' },
    },
  },
  videoEngineFormatMeasureQuoteRequest: {
    schema: V.VideoFormatMeasureQuoteRequestSchema, minimum: 1, accepted: ['selection revision'],
    cases: {
      'selection revision': { selectionRevision: 1 },
      'zero revision': { selectionRevision: 0 },
      'extra field': { selectionRevision: 1, extra: true },
    },
  },
  videoEngineFormatMeasureQuote: {
    schema: V.VideoFormatMeasureQuoteSchema, minimum: 1, accepted: ['no audio'],
    cases: {
      'no audio': measureQuote,
      'zero cap': { ...measureQuote, capUsd: 0 },
      'missing speech part': { ...measureQuote, parts: { immagine: measureQuote.parts.immagine, audio: null } },
    },
  },
  videoEngineFormatMeasureStartRequest: {
    schema: V.VideoFormatMeasureStartRequestSchema, minimum: 1, accepted: ['approved start'],
    cases: {
      'approved start': measureStart,
      'missing approvedBy': { ...measureStart, approvedBy: undefined },
      'zero approval': { ...measureStart, approvedUsd: 0 },
    },
  },
  videoEngineFormatMeasureRun: {
    schema: V.VideoFormatMeasureRunSchema, minimum: 1, accepted: ['running'],
    cases: {
      running: measureRun,
      'missing approval': { ...measureRun, approval: undefined },
      'unknown part status': { ...measureRun, parts: { ...measureRun.parts, parlato: 'boh' } },
    },
  },
  videoEngineFormatListenQuery: {
    schema: V.VideoFormatListenQuerySchema, minimum: 1, accepted: ['stretch'],
    cases: {
      stretch: listenQuery,
      'text second': { ...listenQuery, fromS: 'abc' },
      'missing tenantId': { ...listenQuery, tenantId: undefined },
    },
  },
  videoEngineFormatPackageDocument: {
    schema: V.VideoFormatProtectedPackageDocumentSchema, minimum: 1, accepted: ['package'],
    cases: {
      package: packageDocument,
      'video field': { ...packageDocument, video: 'episodio.mp4' },
      'audio field': { ...packageDocument, audio: 'episodio.mp3' },
      'video frame': { ...packageDocument, frames: [{ ...packageDocument.frames[0], mediaType: 'video/mp4' }] },
      'missing capturedBy': { ...packageDocument, provenance: { ...packageDocument.provenance, capturedBy: undefined } },
    },
  },
  videoEngineFormatPackage: {
    schema: V.VideoFormatProtectedPackageSchema, minimum: 1, accepted: ['stored package'],
    cases: {
      'stored package': storedPackage,
      'missing digest': { ...storedPackage, digest: undefined },
      'video field': { ...storedPackage, video: 'episodio.mp4' },
    },
  },
  videoEngineFormatReadingsDocument: {
    schema: V.VideoFormatReadingsDocumentSchema, minimum: 1, accepted: ['cross-checked blocks'],
    cases: {
      'cross-checked blocks': readingsDocument,
      'missing checkedBy': { ...readingsDocument, readings: [{ ...confirmedReading, checkedBy: undefined }] },
      'missing span': { ...readingsDocument, readings: [{ ...confirmedReading, span: undefined }] },
      'unknown outcome': { ...readingsDocument, readings: [{ ...confirmedReading, outcome: 'vera' }] },
    },
  },
  videoEngineFormatReadings: {
    schema: V.VideoFormatReadingsSchema, minimum: 1, accepted: ['saved counts'],
    cases: {
      'saved counts': storedReadings,
      'missing digest': { ...storedReadings, digest: undefined },
      'missing counts': { ...storedReadings, counts: undefined },
    },
  },
  videoEngineFormatWorksComparison: {
    schema: V.VideoFormatWorksComparisonSchema, minimum: 1, accepted: ['three works including ours without audio'],
    cases: {
      'three works including ours without audio': worksComparison,
      'unknown measure': { ...worksComparison, rows: [{ ...worksComparison.rows[0], measure: 'risate' }] },
      'missing ourWorkId': { ...worksComparison, ourWorkId: undefined },
    },
  },
  videoEngineFormatReadingMandates: {
    schema: V.VideoFormatReadingMandatesSchema, minimum: 1, accepted: ['two parts'],
    cases: {
      'two parts': readingMandates,
      'no parts': { ...readingMandates, parts: [] },
      'nine parts': { ...readingMandates, parts: Array.from({ length: 9 }, (_, i) => ({ ...readingMandates.parts[0], index: (i % 8) + 1 })) },
      'part zero': { ...readingMandates, parts: [{ ...readingMandates.parts[0], index: 0 }] },
      'missing mandateDigest': { ...readingMandates, parts: [{ ...readingMandates.parts[0], mandateDigest: undefined }] },
    },
  },
  videoEngineFormatReadingQuoteRequest: {
    schema: V.VideoFormatReadingQuoteRequestSchema, minimum: 1, accepted: ['revision', 'with Astra tariff'],
    cases: {
      revision: { workRevision: 2 },
      'with Astra tariff': { workRevision: 2, astraTariff: { tariffDate: '2026-12-14', confirmed: false, minimumUsd: 0.4 } },
      'zero revision': { workRevision: 0 },
      'extra field': { workRevision: 2, extra: true },
    },
  },
  videoEngineFormatReadingQuote: {
    schema: V.VideoFormatReadingQuoteSchema, minimum: 1, accepted: ['one reader unpriced'],
    cases: {
      'one reader unpriced': readingQuote,
      'zero cap': { ...readingQuote, capUsd: 0 },
      'missing reader': { ...readingQuote, readers: { astra: readingQuote.readers.astra } },
      'nine parts': { ...readingQuote, parts: 9 },
    },
  },
  videoEngineFormatReadingStartRequest: {
    schema: V.VideoFormatReadingStartRequestSchema, minimum: 1, accepted: ['approved start'],
    cases: {
      'approved start': readingStart,
      'missing approvedBy': { ...readingStart, approvedBy: undefined },
      'zero approval': { ...readingStart, approvedUsd: 0 },
    },
  },
  videoEngineFormatReadingRun: {
    schema: V.VideoFormatReadingRunSchema, minimum: 1, accepted: ['one reader failed'],
    cases: {
      'one reader failed': readingRun,
      'one box only': { ...readingRun, boxes: [readingBox] },
      'unknown box state': { ...readingRun, boxes: [{ ...readingBox, state: 'persa' }, readingRun.boxes[1]] },
      'unknown run status': { ...readingRun, status: 'finita' },
      'missing approval': { ...readingRun, approval: undefined },
    },
  },
  videoEngineFormatReadingLaunchDocument: {
    schema: V.VideoFormatReadingLaunchDocumentSchema, minimum: 1, accepted: ['launch'],
    cases: {
      launch: { researchId: 'ric-1', model: 'gpt-6-astra' },
      'missing model': { researchId: 'ric-1' },
      'empty researchId': { researchId: '', model: 'gpt-6-astra' },
    },
  },
  videoEngineFormatReadingFailureDocument: {
    schema: V.VideoFormatReadingFailureDocumentSchema, minimum: 1, accepted: ['timeout'],
    cases: {
      timeout: { reason: 'tempo_scaduto', detail: 'No answer in time.' },
      'unknown reason': { reason: 'boh', detail: 'No answer in time.' },
      'empty detail': { reason: 'tempo_scaduto', detail: '' },
    },
  },
  videoEngineFormatReadingDeliveryDocument: {
    schema: V.VideoFormatReadingDeliveryDocumentSchema, minimum: 1, accepted: ['delivery', 'delivery without cost'],
    cases: {
      delivery: { markdown: '# Readings', model: 'gpt-6-astra', spentUsd: 0.7 },
      'delivery without cost': { markdown: '# Readings', model: 'claude-regia', spentUsd: null },
      'empty markdown': { markdown: '', model: 'gpt-6-astra', spentUsd: 0.7 },
      'negative cost': { markdown: '# Readings', model: 'gpt-6-astra', spentUsd: -1 },
    },
  },
  videoEngineFormatGivenReadingsDocument: {
    schema: V.VideoFormatGivenReadingsDocumentSchema, minimum: 1, accepted: ['one block', 'no readings'],
    cases: {
      'one block': givenReadingsDocument,
      'no readings': { readings: [] },
      'with outcome': { readings: [{ ...givenReadingsDocument.readings[0], outcome: 'confermata' }] },
      'missing span': { readings: [{ ...givenReadingsDocument.readings[0], span: undefined }] },
    },
  },
  videoEngineFormatWorkUploadQuery: {
    schema: V.VideoFormatWorkUploadQuerySchema, minimum: 1, accepted: ['identity and title'],
    cases: {
      'identity and title': workUploadQuery,
      'missing title': { ...workUploadQuery, title: undefined },
      'missing tenantId': { ...workUploadQuery, tenantId: undefined },
      'extra field': { ...workUploadQuery, extra: 1 },
    },
  },
  // SUMMARY 7801: removing videoEngineFormatBible from this corpus must fail
  // 'covers every videoEngine catalog entry'; restore afterwards. Gate-owned
  // mutation, not executed by this worker; acceptance and types stay with the gate.
  videoEngineFormatBible: (() => {
    const at = '2026-12-15T10:00:00Z';
    const measured: V.VideoFormatMeasuredRule = {
      id: 'misura-battuta-ogni', source: 'misurata', status: 'approvata',
      target: { form: 'controllo', step: 'copione' },
      examples: [
        { workId: 'nico-s1e1', span: { startS: 38, endS: 52 }, value: 14 },
        { workId: 'nico-s1e2', span: { startS: 40, endS: 56 }, value: 16 },
      ],
      decidedBy: 'stefano', decidedAt: at,
      measure: 'battuta-ogni', unit: 'secondi', band: { min: 12, max: 18 },
    };
    const said: V.VideoFormatSaidRule = {
      id: 'detta-1', source: 'detta', status: 'proposta',
      target: { form: 'controllo', step: 'montaggio' }, examples: [],
      decidedBy: null, decidedAt: null,
      title: 'Close on the reaction', detail: null, unit: null, band: null,
      writtenBy: 'stefano', writtenAt: at,
    };
    const bible: V.VideoFormatBible = {
      formatId: ID, revision: 1, rules: [measured, said],
      counts: { total: 2, measured: 1, said: 1, proposed: 1, withExample: 1 }, composedAt: at,
    };
    return {
      schema: V.VideoFormatBibleSchema, minimum: 1, accepted: ['measured and said rules'],
      cases: {
        'measured and said rules': bible,
        'missing counts': { ...bible, counts: undefined },
        'approved said rule without writtenBy': {
          ...bible, rules: [measured, {
            ...said, status: 'approvata', examples: measured.examples,
            decidedBy: 'stefano', decidedAt: at, writtenBy: undefined,
          }],
          counts: { ...bible.counts, proposed: 0, withExample: 2 },
        },
        'unknown source': { ...bible, rules: [{ ...said, source: 'proposta' }] },
      },
    };
  })(),
  videoEngineFormatSaidRuleRequest: (() => {
    const request: V.VideoFormatSaidRuleRequest = {
      title: 'Close on the reaction', detail: null,
      target: { form: 'controllo', step: 'montaggio' },
      unit: null, band: null, examples: [], writtenBy: 'stefano', baseRevision: 1,
    };
    return {
      schema: V.VideoFormatSaidRuleRequestSchema, minimum: 1, accepted: ['said rule without example'],
      cases: {
        'said rule without example': request,
        'controllo without step': { ...request, target: { form: 'controllo' } },
        'extra decidedBy': { ...request, decidedBy: 'stefano' },
      },
    };
  })(),
  videoEngineFormatRuleDecisionRequest: (() => {
    const request: V.VideoFormatRuleDecisionRequest = {
      decision: 'approva', decidedBy: 'stefano', baseRevision: 1,
    };
    return {
      schema: V.VideoFormatRuleDecisionRequestSchema, minimum: 1, accepted: ['approve'],
      cases: {
        approve: request,
        'unknown decision': { ...request, decision: 'rimanda' },
        'missing baseRevision': { ...request, baseRevision: undefined },
      },
    };
  })(),
  videoEngineFormatManualResearchStartRequest: {
    schema: V.VideoFormatManualResearchStartRequestSchema, minimum: 1, accepted: ['manual start'],
    cases: {
      'manual start': { mandateRevision: 1, mandateDigest: sha('a'), startedBy: 'editor-3' },
      'missing startedBy': { mandateRevision: 1, mandateDigest: sha('a') },
      'extra approvedUsd': { mandateRevision: 1, mandateDigest: sha('a'), startedBy: 'editor-3', approvedUsd: 5 },
    },
  },
};

type Verdict = { ok: boolean; value?: unknown };

function generatedRuntime(): string {
  const directory = mkdtempSync(join(tmpdir(), 'bridge-engine-parity-'));
  const catalogPath = join(directory, 'catalog.json');
  writeFileSync(catalogPath, JSON.stringify(getPortableCapabilityContracts()));
  execFileSync('node', [resolve('scripts/generate-portable-capability-contracts.mjs'),
    '--catalog', catalogPath, '--output', directory], { stdio: 'pipe' });
  return join(directory, 'x9_forge_contracts_capabilities.py');
}

function pythonVerdicts(module: string): Record<string, Record<string, Verdict>> {
  const values = Object.fromEntries(Object.entries(corpus).map(([name, entry]) => [name, entry.cases]));
  const out = execFileSync('python3', ['-B', '-c', `
import importlib.util, json, sys
spec = importlib.util.spec_from_file_location('generated_engine', sys.argv[1])
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
result = {}
for contract, cases in json.load(sys.stdin).items():
    result[contract] = {}
    for name, value in cases.items():
        try:
            result[contract][name] = dict(ok=True, value=module.validate_contract(contract, value))
        except ValueError:
            result[contract][name] = dict(ok=False)
print(json.dumps(result))
`, module], { input: JSON.stringify(values), encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] });
  return JSON.parse(out) as Record<string, Record<string, Verdict>>;
}

describe('engine contracts: zod and generated Python parity', () => {
  const python = pythonVerdicts(generatedRuntime());

  it('covers every videoEngine catalog entry', () => {
    const names = Object.keys(getPortableCapabilityContracts().contracts).filter(name => name.startsWith('videoEngine'));
    expect(Object.keys(corpus).sort()).toEqual(names.sort());
  });

  for (const [contract, { schema, cases, minimum = 4, accepted }] of Object.entries(corpus)) {
    describe(contract, () => {
      for (const [name, value] of Object.entries(cases)) {
        it(name, () => {
          const zod = schema.safeParse(value);
          if (accepted) {
            expect(zod.success, `${contract}/${name}: expected verdict`).toBe(accepted.includes(name));
            expect(python[contract]?.[name]?.ok, `${contract}/${name}: Python expected verdict`).toBe(accepted.includes(name));
          }
          expect(python[contract]?.[name]?.ok, `${contract}/${name}: zod ${zod.success}`).toBe(zod.success);
          if (zod.success) expect(python[contract]![name]!.value).toEqual(zod.data);
        });
      }

      it('has enough accepted and refused examples', () => {
        const verdicts = Object.values(cases).map(value => schema.safeParse(value).success);
        expect(verdicts.filter(Boolean).length).toBeGreaterThanOrEqual(minimum);
        expect(verdicts.filter(ok => !ok).length).toBeGreaterThanOrEqual(minimum === 1 ? 2 : 4);
      });
    });
  }
});

// SUMMARY: replacing approvedBy's z.literal('persona') with z.string() must fail
// videoEngineModelState / approved by system in both Zod and generated Python.
// Acceptance, type checks and this mutation are run by the gate.
const productionRoutes = [
  ['videoEngineModelProductionCreate', officinaVideoModelProductionCreateContract, 'POST', '/api/produzioni-modella', 201, undefined, 'videoEngineModelProductionCreated'],
  ['videoEngineModelRegiaApply', officinaVideoModelRegiaApplyContract, 'POST', '/api/projects/:engineProjectId/regia-modella', 200, 'videoEngineModelRegia', 'videoEngineModelState'],
  ['videoEngineModelState', officinaVideoModelStateContract, 'GET', '/api/projects/:engineProjectId/modella', 200, undefined, 'videoEngineModelState'],
  ['videoEngineModelFrame', officinaVideoModelFrameContract, 'POST', '/api/projects/:engineProjectId/frame-campione', 202, 'videoEngineModelFrameRequest', 'videoEngineModelState'],
  ['videoEngineModelFrameApprove', officinaVideoModelFrameApproveContract, 'POST', '/api/projects/:engineProjectId/frame-campione/approva', 200, 'videoEngineModelFrameApproveRequest', 'videoEngineModelState'],
] as const;

describe('model production route wiring', () => {
  for (const [name, contract, method, path, responseStatus, requestContract, responseContract] of productionRoutes) {
    it(`${name} publishes its route and supported portable contracts`, () => {
      expect(contract).toMatchObject({ method, path, responseStatus, errorSchema: VideoEngineErrorSchema });
      const { contracts, transports } = getPortableCapabilityContracts();
      const transport = transports[name];
      expect(transport).toMatchObject({ method, path, authHeader: INTERNAL_SECRET_HEADER, errorContract: 'videoEngineError', responseContract });
      expect(transport!.requestContract).toBe(requestContract);
      for (const target of [requestContract, responseContract, 'videoEngineError']) {
        if (target) expect(contracts[target], target).toMatchObject({ supported: true, rules: [], customRefinements: 0, gates: [] });
      }
      const params = contract === officinaVideoModelProductionCreateContract ? {} : { engineProjectId: ID };
      expect(contract.paramsSchema.safeParse(params).success).toBe(true);
      expect(contract.paramsSchema.safeParse({ ...params, extra: true }).success).toBe(false);
      if (contract !== officinaVideoModelProductionCreateContract) {
        expect(contract.paramsSchema.safeParse({ engineProjectId: '../x' }).success).toBe(false);
        expect(contract.responseSchema).toBe(VideoModelProductionStateSchema);
      }
    });
  }

  it('requires query identity and publishes binary look limits', () => {
    const contract = officinaVideoModelProductionCreateContract;
    expect(contract.querySchema).toBe(VideoModelProductionQuerySchema);
    expect(contract.querySchema.safeParse(productionQuery).success).toBe(true);
    for (const key of ['tenantId', 'ownerId', 'agentId']) {
      const query = Object.fromEntries(Object.entries(productionQuery).filter(([field]) => field !== key));
      expect(contract.querySchema.safeParse(query).success, key).toBe(false);
    }
    expect(contract.responseSchema).toBe(VideoModelProductionCreatedSchema);
    expect(contract.bodyMediaTypes).toBe(VIDEO_MODEL_REF_MEDIA_TYPES);
    expect(contract.maxBodyBytes).toBe(VIDEO_MODEL_REF_MAX_BYTES);
    expect(contract).not.toHaveProperty('requestSchema');
    const { contracts, transports } = getPortableCapabilityContracts();
    expect(transports.videoEngineModelProductionCreate).toMatchObject({
      queryContract: 'videoEngineModelProductionQuery', bodyMediaTypes: VIDEO_MODEL_REF_MEDIA_TYPES, maxBodyBytes: VIDEO_MODEL_REF_MAX_BYTES,
    });
    expect(contracts.videoEngineModelProductionQuery).toMatchObject({ supported: true, customRefinements: 0, rules: [], gates: [] });
  });

  it('uses canonical regia and frame request schemas', () => {
    expect(officinaVideoModelRegiaApplyContract.requestSchema).toBe(VideoModelRegiaDocumentSchema);
    expect(officinaVideoModelFrameContract.requestSchema).toBe(VideoModelFrameRequestSchema);
    expect(officinaVideoModelFrameApproveContract.requestSchema).toBe(VideoModelFrameApproveRequestSchema);
  });
});

// SUMMARY 7873: removing videoEngineFormatReadingDeliveryPut from the portable catalog
// must fail the first case; restore afterwards. Gate-owned mutation.
describe('reading round and upload transports in the portable catalog', () => {
  const eight = [
    'videoEngineFormatReadingMandatesGet', 'videoEngineFormatReadingQuote', 'videoEngineFormatReadingStart',
    'videoEngineFormatReadingRunGet', 'videoEngineFormatReadingLaunchPut', 'videoEngineFormatReadingFailurePut',
    'videoEngineFormatReadingDeliveryPut', 'videoEngineFormatWorkUploadPut',
  ];

  it('publishes the eight engine transports', () => {
    const { transports } = getPortableCapabilityContracts();
    for (const name of eight) expect(transports[name], name).toBeDefined();
  });

  it('does not publish the studio-only package from capture', () => {
    const { contracts, transports } = getPortableCapabilityContracts();
    expect(Object.keys(transports).filter(name => /PackageFromCapture/i.test(name))).toEqual([]);
    expect(Object.keys(contracts).filter(name => /PackageFromCapture/i.test(name))).toEqual([]);
    expect(Object.values(transports).map(t => t.path).filter(path => path.endsWith('/da-cattura'))).toEqual([]);
  });

  it('carries the upload limits and the identity-and-title query', () => {
    const upload = getPortableCapabilityContracts().transports.videoEngineFormatWorkUploadPut;
    expect(upload).toMatchObject({
      method: 'PUT', path: '/api/format/:formatId/opere/:workId/file', queryContract: 'videoEngineFormatWorkUploadQuery',
      responseContract: 'videoEngineFormatWork', bodyMediaTypes: ['video/mp4'], maxBodyBytes: V.VIDEO_FOOTAGE_MAX_BYTES,
    });
    expect(upload).not.toHaveProperty('requestContract');
  });
});
