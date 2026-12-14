import { describe, expect, it } from 'vitest';
import {
  VideoFormatResearchFailureReasonSchema,
  VideoFormatResearchFailureSchema,
  VideoFormatResearchLaunchDocumentSchema,
  VideoFormatResearchFailureDocumentSchema,
  VideoFormatResearchSchema,
  VideoFormatResearchRefusalSchema,
  VideoFormatSelectionRefusalSchema,
  type VideoFormatResearch,
  type VideoFormatResearchFailureReason,
  type VideoFormatResearchFailure,
  type VideoFormatResearchLaunchDocument,
  type VideoFormatResearchFailureDocument,
} from '../../../src/capability/video/index.js';

const at = '2026-12-14T10:00:00Z';
const mandateDigest = 'a1'.repeat(32);
const queued = {
  mandateRevision: 3, mandateDigest, state: 'queued' as const,
  researchId: null, summary: null, worksProposed: 0, sourcesRead: 0,
  spentUsd: null, hasReport: false, startedAt: at, finishedAt: null,
};
// Persisted 1.335.0 shape: both researcher slots exist without a failure field.
const saved: VideoFormatResearch = {
  formatId: 'c'.repeat(32), mandateRevision: 3, mandateDigest,
  approval: {
    quoteId: 'b'.repeat(32), approvedUsd: 6, approvedBy: 'stefano', approvedAt: at,
  },
  reports: {
    astra: { ...queued, researcher: 'astra', route: 'cap-ricerca' },
    fable: { ...queued, researcher: 'fable', route: 'regia' },
  },
  startedAt: at, finishedAt: null,
};
const researchRefusals = [
  'format_sconosciuto', 'mandato_mancante', 'revisione_cambiata', 'impronta_diversa',
  'preventivo_scaduto', 'preventivo_diverso', 'spesa_non_approvata', 'tetto_superato',
  'tariffa_scaduta', 'ricerca_gia_avviata', 'ricercatore_non_pronto',
  'rapporto_mancante', 'rapporto_doppio', 'motore_non_disponibile',
] as const;
const selectionRefusals = [
  'format_sconosciuto', 'rapporto_mancante', 'confronto_mancante', 'confronto_cambiato',
  'opera_sconosciuta', 'troppe_opere', 'motore_non_disponibile',
] as const;
const reasons: VideoFormatResearchFailureReason[] = [
  'tetto_esaurito', 'ricerca_fallita', 'tempo_scaduto', 'via_non_disponibile', 'rapporto_non_valido',
];
const failure: VideoFormatResearchFailure = {
  reason: 'ricerca_fallita', detail: 'The research provider failed.', failedAt: at,
};
const launch: VideoFormatResearchLaunchDocument = {
  mandateDigest, route: 'cap-ricerca', researchId: 'research-astra',
};
const failureDocument: VideoFormatResearchFailureDocument = {
  mandateDigest, reason: 'ricerca_fallita', detail: failure.detail, spentUsd: null,
};

// SUMMARY: mutation probes belong to the acceptance gate and were not executed here.
// Removing failure.optional() must fail "come salvato oggi".
// Prepending ricerca_non_avviata to the refusal enum must fail "come salvato oggi"
// because the first 14 research refusal options must retain their original order.
describe('video format research outcomes', () => {
  it('come salvato oggi', () => {
    expect(VideoFormatResearchSchema.parse(saved)).toEqual(saved);
    expect(VideoFormatResearchRefusalSchema.options.slice(0, 14)).toEqual(researchRefusals);
    expect(VideoFormatSelectionRefusalSchema.options.slice(0, 7)).toEqual(selectionRefusals);
    for (const refusal of researchRefusals) {
      expect(VideoFormatResearchRefusalSchema.parse(refusal)).toBe(refusal);
    }
    for (const refusal of selectionRefusals) {
      expect(VideoFormatSelectionRefusalSchema.parse(refusal)).toBe(refusal);
    }
  });

  it('accepts Astra failed and Fable budget_exhausted with failure details', () => {
    const failed: VideoFormatResearch = {
      ...saved,
      reports: {
        astra: { ...saved.reports.astra, state: 'failed', failure },
        fable: {
          ...saved.reports.fable, state: 'budget_exhausted',
          failure: { reason: 'tetto_esaurito', detail: 'The budget is exhausted.', failedAt: at },
        },
      },
    };
    expect(VideoFormatResearchSchema.parse(failed)).toEqual(failed);
  });

  it('accepts an explicit null failure', () => {
    const research = {
      ...saved, reports: {
        astra: { ...saved.reports.astra, failure: null },
        fable: { ...saved.reports.fable, failure: null },
      },
    };
    expect(VideoFormatResearchSchema.parse(research)).toEqual(research);
  });

  it.each(reasons)('accepts failure reason %s', (reason) => {
    expect(VideoFormatResearchFailureReasonSchema.parse(reason)).toBe(reason);
    expect(VideoFormatResearchFailureSchema.parse({ ...failure, reason }).reason).toBe(reason);
    expect(VideoFormatResearchFailureDocumentSchema.parse({ ...failureDocument, reason }).reason).toBe(reason);
  });

  it.each([
    ['Astra', launch],
    ['Fable', { ...launch, route: 'regia', researchId: 'research-fable' }],
  ] as const)('accepts a launch for %s', (_researcher, document) => {
    expect(VideoFormatResearchLaunchDocumentSchema.parse(document)).toEqual(document);
  });

  it.each([null, 1.2, 0])('accepts failure cost %s', (spentUsd) => {
    const document = { ...failureDocument, spentUsd };
    expect(VideoFormatResearchFailureDocumentSchema.parse(document)).toEqual(document);
  });

  it.each([1, 300])('accepts detail length %s in both failure objects', (length) => {
    const detail = 'a'.repeat(length);
    expect(VideoFormatResearchFailureSchema.parse({ ...failure, detail }).detail).toBe(detail);
    expect(VideoFormatResearchFailureDocumentSchema.parse({ ...failureDocument, detail }).detail).toBe(detail);
  });

  it.each([
    ['unknown reason', { ...failure, reason: 'boh' }],
    ['empty detail', { ...failure, detail: '' }],
    ['detail over 300 characters', { ...failure, detail: 'a'.repeat(301) }],
    ['missing failedAt', { reason: failure.reason, detail: failure.detail }],
    ['empty failedAt', { ...failure, failedAt: '' }],
    ['failedAt over 40 characters', { ...failure, failedAt: 'a'.repeat(41) }],
    ['extra field', { ...failure, extra: true }],
  ])('rejects failure with %s, including in the saved state', (_case, invalid) => {
    expect(VideoFormatResearchFailureSchema.safeParse(invalid).success).toBe(false);
    expect(VideoFormatResearchSchema.safeParse({
      ...saved, reports: { ...saved.reports, astra: { ...saved.reports.astra, failure: invalid } },
    }).success).toBe(false);
  });

  it.each([
    ['missing researchId', { mandateDigest, route: launch.route }],
    ['empty researchId', { ...launch, researchId: '' }],
    ['unknown route', { ...launch, route: 'opus' }],
    ['invalid mandateDigest', { ...launch, mandateDigest: 'abc' }],
    ['extra field', { ...launch, extra: true }],
  ])('rejects launch with %s', (_case, invalid) => {
    expect(VideoFormatResearchLaunchDocumentSchema.safeParse(invalid).success).toBe(false);
  });

  it.each([
    ['missing reason', { mandateDigest, detail: failure.detail, spentUsd: null }],
    ['unknown reason', { ...failureDocument, reason: 'boh' }],
    ['empty detail', { ...failureDocument, detail: '' }],
    ['detail over 300 characters', { ...failureDocument, detail: 'a'.repeat(301) }],
    ['negative cost', { ...failureDocument, spentUsd: -1 }],
    ['infinite cost', { ...failureDocument, spentUsd: Infinity }],
    ['invalid mandateDigest', { ...failureDocument, mandateDigest: 'abc' }],
    ['extra field', { ...failureDocument, extra: true }],
  ])('rejects failure document with %s', (_case, invalid) => {
    expect(VideoFormatResearchFailureDocumentSchema.safeParse(invalid).success).toBe(false);
  });

  it.each(['ricerca_non_avviata', 'esito_gia_registrato'])('accepts new research refusal %s', (refusal) => {
    expect(VideoFormatResearchRefusalSchema.parse(refusal)).toBe(refusal);
  });

  it('accepts scelta_mancante', () => {
    expect(VideoFormatSelectionRefusalSchema.parse('scelta_mancante')).toBe('scelta_mancante');
  });
});
