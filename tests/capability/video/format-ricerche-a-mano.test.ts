import { describe, expect, it } from 'vitest';
import {
  VIDEO_FORMAT_RESEARCHER_ROUTES,
  VideoFormatManualResearchSchema,
  VideoFormatManualResearchStartRequestSchema,
  VideoFormatReaderSchema,
  VideoFormatResearchLaunchDocumentSchema,
  VideoFormatResearchOriginSchema,
  VideoFormatResearchRefusalSchema,
  VideoFormatResearchRouteSchema,
  VideoFormatResearchSchema,
} from '../../../src/capability/video/index.js';

// SUMMARY: mutation probes are delegated to the acceptance gate; not executed here.
// VideoFormatResearchOriginSchema in place of z.literal('regia') in the automatic Fable
// slot must fail "rejects Fable cap-ricerca in the automatic research".
// .nullable() on the automatic approval must fail "rejects an automatic research with approval null".
// VideoFormatResearchOriginSchema in place of z.literal('manuale') in the manual Astra
// slot must fail "rejects Astra cap-ricerca with Fable manuale".

const at = '2026-12-14T10:00:00Z';
const finishedAt = '2026-12-14T10:20:00Z';
const mandate = { mandateRevision: 3, mandateDigest: 'a1'.repeat(32) };
const approval = { quoteId: 'b'.repeat(32), approvedUsd: 6, approvedBy: 'stefano', approvedAt: at };
const queued = {
  ...mandate, state: 'queued', researchId: null, summary: null, worksProposed: 0,
  sourcesRead: 0, spentUsd: null, hasReport: false, startedAt: at, finishedAt: null,
};
const astra = { ...queued, researcher: 'astra', route: 'cap-ricerca' };
const fable = { ...queued, researcher: 'fable', route: 'regia' };
const automatic = {
  formatId: 'c'.repeat(32), ...mandate, approval,
  reports: { astra, fable }, startedAt: at, finishedAt: null,
};
const manualAstra = { ...astra, route: 'manuale' };
const manualFable = { ...fable, route: 'manuale' };
const manual = {
  formatId: 'c'.repeat(32), ...mandate, approval: null, startedBy: 'stefano',
  reports: { astra: manualAstra, fable: manualFable }, startedAt: at, finishedAt: null,
};
const startRequest = { ...mandate, startedBy: 'stefano' };

const accepts = (value: unknown) => VideoFormatResearchSchema.safeParse(value).success;

describe('video format research as saved today', () => {
  it('accepts a queued research and a completed one with a failure', () => {
    expect(VideoFormatResearchSchema.parse(automatic)).toEqual(automatic);
    const failed = {
      ...automatic, finishedAt,
      reports: {
        astra: { ...astra, state: 'failed', researchId: 'research-astra', finishedAt,
          failure: { reason: 'ricerca_fallita', detail: 'The research stopped.', failedAt: finishedAt } },
        fable: { ...fable, state: 'completed', researchId: 'research-fable', summary: 'Study ensembles.',
          worksProposed: 8, sourcesRead: 34, spentUsd: 2.1, hasReport: true, finishedAt, failure: null },
      },
    };
    expect(VideoFormatResearchSchema.parse(failed)).toEqual(failed);
  });

  it('keeps the sixteen refusals first and in order', () => {
    expect(VideoFormatResearchRefusalSchema.options.slice(0, 16)).toEqual([
      'format_sconosciuto', 'mandato_mancante', 'revisione_cambiata', 'impronta_diversa',
      'preventivo_scaduto', 'preventivo_diverso', 'spesa_non_approvata', 'tetto_superato',
      'tariffa_scaduta', 'ricerca_gia_avviata', 'ricercatore_non_pronto',
      'rapporto_mancante', 'rapporto_doppio', 'motore_non_disponibile',
      'ricerca_non_avviata', 'esito_gia_registrato',
    ]);
  });
});

describe('video format research uploaded by hand', () => {
  it('accepts two queued researchers', () => {
    expect(VideoFormatResearchSchema.parse(manual)).toEqual(manual);
    expect(VideoFormatManualResearchSchema.parse(manual)).toEqual(manual);
  });

  it('accepts two completed reports with unmeasured spend', () => {
    const done = { state: 'completed', hasReport: true, spentUsd: null, finishedAt };
    const completed = {
      ...manual, finishedAt,
      reports: {
        astra: { ...manualAstra, ...done, summary: 'Fast sitcoms.', worksProposed: 7, sourcesRead: 31 },
        fable: { ...manualFable, ...done, summary: 'Recurring conflicts.', worksProposed: 8, sourcesRead: 34 },
      },
    };
    expect(VideoFormatResearchSchema.parse(completed)).toEqual(completed);
  });

  it('accepts the manual start request', () => {
    expect(VideoFormatManualResearchStartRequestSchema.parse(startRequest)).toEqual(startRequest);
  });

  it('rejects a manual research with an approval', () => {
    expect(accepts({ ...manual, approval })).toBe(false);
  });

  it('rejects an automatic research with approval null', () => {
    expect(accepts({ ...automatic, approval: null })).toBe(false);
  });

  it('rejects Astra manuale with Fable regia and an approval', () => {
    expect(accepts({ ...automatic, reports: { astra: manualAstra, fable } })).toBe(false);
  });

  it('rejects Astra manuale with Fable regia and no approval', () => {
    expect(accepts({ ...manual, reports: { astra: manualAstra, fable } })).toBe(false);
  });

  it('rejects Astra cap-ricerca with Fable manuale', () => {
    expect(accepts({ ...manual, reports: { astra, fable: manualFable } })).toBe(false);
  });

  it('rejects Fable cap-ricerca in the automatic research', () => {
    expect(accepts({ ...automatic, reports: { astra, fable: { ...fable, route: 'cap-ricerca' } } })).toBe(false);
  });

  it('rejects Astra regia in the automatic research', () => {
    expect(accepts({ ...automatic, reports: { astra: { ...astra, route: 'regia' }, fable } })).toBe(false);
  });

  it('rejects a manual research without startedBy', () => {
    const { startedBy: _startedBy, ...anonymous } = manual;
    expect(accepts(anonymous)).toBe(false);
  });

  it('rejects a manual report with a research id', () => {
    expect(accepts({
      ...manual, reports: { astra: { ...manualAstra, researchId: 'research-astra' }, fable: manualFable },
    })).toBe(false);
  });

  it.each([
    { startedBy: undefined }, { startedBy: '' }, { startedBy: 'a'.repeat(257) },
    { mandateDigest: 'abc' }, { approvedUsd: 6 },
  ])('rejects invalid manual start request %#', (invalid) => {
    expect(VideoFormatManualResearchStartRequestSchema.safeParse({ ...startRequest, ...invalid }).success).toBe(false);
  });

  it('adds the manual origin without widening launches or readers', () => {
    expect(VideoFormatResearchOriginSchema.options).toEqual(['cap-ricerca', 'regia', 'manuale']);
    expect(VideoFormatResearchRouteSchema.options).toEqual(['cap-ricerca', 'regia']);
    expect(VIDEO_FORMAT_RESEARCHER_ROUTES).toEqual({ astra: 'cap-ricerca', fable: 'regia' });
    const launch = { mandateDigest: mandate.mandateDigest, researchId: 'research-astra' };
    expect(VideoFormatResearchLaunchDocumentSchema.safeParse({ ...launch, route: 'regia' }).success).toBe(true);
    expect(VideoFormatResearchLaunchDocumentSchema.safeParse({ ...launch, route: 'manuale' }).success).toBe(false);
    const reader = { model: 'astra', at };
    expect(VideoFormatReaderSchema.safeParse({ ...reader, route: 'regia' }).success).toBe(true);
    expect(VideoFormatReaderSchema.safeParse({ ...reader, route: 'manuale' }).success).toBe(false);
  });
});
