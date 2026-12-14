import { describe, expect, it } from 'vitest';
import { VideoEngineIdSchema, VideoEngineRevisionSchema } from '../../../src/capability/video/engine.js';
import { ResearchStateSchema } from '../../../src/capability/ricerca/research.js';
import { VIDEO_FORMAT_ASTRA_MODEL, VideoFormatAstraTariffSchema } from '../../../src/capability/video/format-ricerche.js';
import {
  VIDEO_FORMAT_MAX_PROPOSED_WORKS,
  VIDEO_FORMAT_REPORT_MAX_CHARS,
  VIDEO_FORMAT_RESEARCHER_ROUTES,
  VideoFormatDigestSchema,
  VideoFormatIdSchema,
  VideoFormatResearcherSchema,
  VideoFormatResearchRouteSchema,
  VideoFormatWorkIdSchema,
  VideoFormatWorkAccessSchema,
  VideoFormatReportWorkSchema,
  VideoFormatResearcherQuoteSchema,
  VideoFormatResearchQuoteRequestSchema,
  VideoFormatResearchQuoteSchema,
  VideoFormatResearchStartRequestSchema,
  VideoFormatResearchApprovalSchema,
  VideoFormatResearchReportStateSchema,
  VideoFormatResearchSchema,
  VideoFormatAutomaticResearchSchema,
  VideoFormatManualResearchSchema,
  VideoFormatResearchReportDocumentSchema,
  VideoFormatResearchReportFileSchema,
  VideoFormatResearchRefusalSchema,
  type VideoFormatReportWork,
  type VideoFormatResearchQuote,
  type VideoFormatResearchStartRequest,
  type VideoFormatResearchReportState,
  type VideoFormatResearch,
  type VideoFormatResearchReportDocument,
  type VideoFormatResearchReportFile,
} from '../../../src/capability/video/index.js';

const at = '2026-12-14T10:00:00Z';
const finishedAt = '2026-12-14T10:20:00Z';
const mandate = { mandateRevision: 3, mandateDigest: 'a1'.repeat(32) };
const quote: VideoFormatResearchQuote = {
  id: 'b'.repeat(32), ...mandate,
  researchers: {
    astra: { estimatedUsd: 1.8, capUsd: 3 },
    fable: { estimatedUsd: 2.1, capUsd: 3 },
  },
  estimatedUsd: 3.9, capUsd: 6, tariffDate: '2026-12-14', tariffFresh: true,
  expiresAt: '2026-12-14T10:15:00Z',
};
const start: VideoFormatResearchStartRequest = {
  quoteId: quote.id, ...mandate, approvedUsd: 6, approvedBy: 'stefano',
};
const approval = {
  quoteId: start.quoteId, approvedUsd: start.approvedUsd,
  approvedBy: start.approvedBy, approvedAt: at,
};
const astra: VideoFormatResearchReportState & { researcher: 'astra'; route: 'cap-ricerca' } = {
  researcher: 'astra', route: 'cap-ricerca', ...mandate, state: 'queued',
  researchId: null, summary: null, worksProposed: 0, sourcesRead: 0,
  spentUsd: null, hasReport: false, startedAt: at, finishedAt: null,
};
const fable: VideoFormatResearchReportState & { researcher: 'fable'; route: 'regia' } = {
  ...astra, researcher: 'fable', route: 'regia',
};
const research: VideoFormatResearch = {
  formatId: 'c'.repeat(32), ...mandate, approval,
  reports: { astra, fable }, startedAt: at, finishedAt: null,
};
const work: VideoFormatReportWork = {
  id: 'brooklyn-nine-nine', title: 'Brooklyn Nine-Nine',
  whereToWatch: 'Official streaming catalogue', why: 'Fast-paced ensemble sitcom with recurring locations.',
  access: 'pubblica', url: 'https://example.com/works/brooklyn-nine-nine',
};
const document: VideoFormatResearchReportDocument = {
  mandateDigest: mandate.mandateDigest, markdown: '# Sitcom references\nCompare ensemble rhythm and recurring sets.',
  works: [work, { ...work, id: 'protected-pilot', access: 'protetta', url: null }],
  sourcesRead: 31, spentUsd: 1.8,
};
const file: VideoFormatResearchReportFile = {
  ...document, researcher: 'astra', digest: 'd'.repeat(64), recordedAt: finishedAt,
};

// SUMMARY: mutation probes are delegated to the acceptance gate; not executed here.
// Replacing reports.astra.researcher z.literal('astra') with VideoFormatResearcherSchema
// must fail "rejects a Fable report in the Astra slot" (the route stays valid).
// Making reports.fable optional must fail "rejects a single report".
describe('video format research', () => {
  it('accepts a quote with two tariffs and an approved start', () => {
    expect(VideoFormatResearchQuoteRequestSchema.parse(mandate)).toEqual(mandate);
    expect(VideoFormatResearchQuoteSchema.parse(quote)).toEqual(quote);
    expect(VideoFormatResearchStartRequestSchema.parse(start)).toEqual(start);
    expect(VideoFormatResearchApprovalSchema.parse(approval)).toEqual(approval);
  });

  it('accepts unknown tariffs as null', () => {
    const unknownQuote = {
      ...quote, estimatedUsd: null, tariffFresh: false,
      researchers: { astra: { estimatedUsd: null, capUsd: 3 }, fable: quote.researchers.fable },
    };
    expect(VideoFormatResearchQuoteSchema.parse(unknownQuote)).toEqual(unknownQuote);
  });

  it('accepts both newly queued researchers', () => {
    expect(VideoFormatResearchSchema.parse(research)).toEqual(research);
  });

  it('accepts both completed researchers with seven and eight works', () => {
    const completed: VideoFormatResearch = {
      ...research, finishedAt,
      reports: {
        astra: { ...astra, state: 'completed', researchId: 'research-astra',
          summary: 'Prioritize fast-paced sitcoms.', worksProposed: 7, sourcesRead: 31,
          spentUsd: 1.8, hasReport: true, finishedAt },
        fable: { ...fable, state: 'completed', researchId: 'research-fable',
          summary: 'Study recurring ensemble conflicts.', worksProposed: 8, sourcesRead: 34,
          spentUsd: 2.1, hasReport: true, finishedAt },
      },
    };
    expect(VideoFormatResearchSchema.parse(completed)).toEqual(completed);
  });

  it('accepts a report with public and protected works and its recorded file', () => {
    expect(VideoFormatResearchReportDocumentSchema.parse(document)).toEqual(document);
    expect(VideoFormatResearchReportFileSchema.parse(file)).toEqual(file);
    expect(VideoFormatResearchReportDocumentSchema.parse({ ...document, spentUsd: null }).spentUsd).toBeNull();
  });

  it('exports limits, routes and reused schemas', () => {
    expect(VIDEO_FORMAT_MAX_PROPOSED_WORKS).toBe(40);
    expect(VIDEO_FORMAT_REPORT_MAX_CHARS).toBe(200000);
    expect(VIDEO_FORMAT_RESEARCHER_ROUTES).toEqual({ astra: 'cap-ricerca', fable: 'regia' });
    expect(VideoFormatResearcherSchema.options).toEqual(['astra', 'fable']);
    expect(VideoFormatResearchRouteSchema.options).toEqual(['cap-ricerca', 'regia']);
    expect(VideoFormatWorkAccessSchema.options).toEqual(['pubblica', 'protetta']);
    expect(VideoFormatAutomaticResearchSchema.shape.formatId).toBe(VideoFormatIdSchema);
    expect(VideoFormatManualResearchSchema.shape.formatId).toBe(VideoFormatIdSchema);
    expect(VideoFormatResearchQuoteSchema.shape.id).toBe(VideoEngineIdSchema);
    expect(VideoFormatResearchStartRequestSchema.shape.mandateRevision).toBe(VideoEngineRevisionSchema);
    expect(VideoFormatResearchStartRequestSchema.shape.mandateDigest).toBe(VideoFormatDigestSchema);
    expect(VideoFormatResearchReportStateSchema.shape.state).toBe(ResearchStateSchema);
  });

  it('rejects a single report', () => {
    expect(VideoFormatResearchSchema.safeParse({ ...research, reports: { astra } }).success).toBe(false);
  });

  it('rejects an extra codex report', () => {
    expect(VideoFormatResearchSchema.safeParse({ ...research, reports: { astra, fable, codex: astra } }).success).toBe(false);
  });

  it('rejects a Fable report in the Astra slot', () => {
    expect(VideoFormatResearchSchema.safeParse({
      ...research, reports: { astra: { ...astra, researcher: 'fable' }, fable },
    }).success).toBe(false);
  });

  it('rejects regia in the Astra slot', () => {
    expect(VideoFormatResearchSchema.safeParse({
      ...research, reports: { astra: { ...astra, route: 'regia' }, fable },
    }).success).toBe(false);
  });

  it('rejects cap-ricerca in the Fable slot', () => {
    expect(VideoFormatResearchSchema.safeParse({
      ...research, reports: { astra, fable: { ...fable, route: 'cap-ricerca' } },
    }).success).toBe(false);
  });

  it('rejects Astra identity and route in the Fable slot', () => {
    expect(VideoFormatResearchSchema.safeParse({ ...research, reports: { astra, fable: astra } }).success).toBe(false);
  });

  it('rejects researcher opus', () => {
    expect(VideoFormatResearcherSchema.safeParse('opus').success).toBe(false);
    expect(VideoFormatResearchReportStateSchema.safeParse({ ...astra, researcher: 'opus' }).success).toBe(false);
  });

  it.each(['mandateDigest', 'quoteId', 'approvedBy'] as const)('rejects start missing %s', (key) => {
    const invalid: Partial<VideoFormatResearchStartRequest> = { ...start };
    delete invalid[key];
    expect(VideoFormatResearchStartRequestSchema.safeParse(invalid).success).toBe(false);
  });

  it.each([
    { approvedUsd: 0 }, { approvedUsd: -1 }, { approvedUsd: Infinity },
    { approvedBy: '' }, { approvedBy: 'a'.repeat(257) },
    { mandateDigest: 'abc' }, { mandateRevision: 0 }, { mandateRevision: 1.5 },
    { quoteId: 'abc' },
  ])('rejects invalid start %#', (invalid) => {
    expect(VideoFormatResearchStartRequestSchema.safeParse({ ...start, ...invalid }).success).toBe(false);
  });

  it.each([
    { access: 'privata' }, { id: 'Brooklyn Nine Nine' }, { id: '' }, { id: 'a'.repeat(65) },
    { url: 'non-un-url' }, { url: `https://example.com/${'a'.repeat(2000)}` },
    { why: 'a'.repeat(601) }, { why: '' }, { title: '' }, { title: 'a'.repeat(201) },
    { whereToWatch: '' }, { whereToWatch: 'a'.repeat(201) },
  ])('rejects invalid proposed work %#', (invalid) => {
    expect(VideoFormatReportWorkSchema.safeParse({ ...work, ...invalid }).success).toBe(false);
  });

  it.each([
    { markdown: '' }, { markdown: 'a'.repeat(200001) },
    { works: Array.from({ length: 41 }, () => work) },
    { mandateDigest: 'abc' }, { sourcesRead: -1 }, { sourcesRead: 1.5 },
    { spentUsd: -1 }, { spentUsd: Infinity },
  ])('rejects invalid report document %#', (invalid) => {
    expect(VideoFormatResearchReportDocumentSchema.safeParse({ ...document, ...invalid }).success).toBe(false);
  });

  it.each([
    { capUsd: 0 }, { capUsd: Infinity }, { estimatedUsd: -1 }, { estimatedUsd: Infinity },
  ])('rejects invalid researcher and total quote costs %#', (invalid) => {
    expect(VideoFormatResearcherQuoteSchema.safeParse({ ...quote.researchers.astra, ...invalid }).success).toBe(false);
    expect(VideoFormatResearchQuoteSchema.safeParse({ ...quote, ...invalid }).success).toBe(false);
  });

  it('rejects a non-ISO tariff date', () => {
    expect(VideoFormatResearchQuoteSchema.safeParse({ ...quote, tariffDate: '14/12/2026' }).success).toBe(false);
  });

  it.each([
    { worksProposed: 41 }, { worksProposed: -1 }, { worksProposed: 1.5 }, { state: 'done' },
    { sourcesRead: -1 }, { sourcesRead: 1.5 }, { spentUsd: -1 }, { spentUsd: Infinity },
    { summary: '' }, { summary: 'a'.repeat(601) }, { researchId: '' },
    { startedAt: '' }, { finishedAt: 'a'.repeat(41) },
  ])('rejects invalid report state %#', (invalid) => {
    expect(VideoFormatResearchReportStateSchema.safeParse({ ...astra, ...invalid }).success).toBe(false);
  });

  it('accepts exact work, text and zero-cost boundaries', () => {
    expect(VideoFormatWorkIdSchema.safeParse('a'.repeat(64)).success).toBe(true);
    expect(VideoFormatReportWorkSchema.safeParse({ ...work, why: 'a'.repeat(600) }).success).toBe(true);
    expect(VideoFormatResearchReportDocumentSchema.safeParse({
      ...document, markdown: 'a'.repeat(200000), works: Array.from({ length: 40 }, () => work), spentUsd: 0,
    }).success).toBe(true);
    expect(VideoFormatResearchReportStateSchema.safeParse({ ...astra, worksProposed: 40, spentUsd: 0 }).success).toBe(true);
    expect(VideoFormatResearcherQuoteSchema.safeParse({ estimatedUsd: 0, capUsd: 1 }).success).toBe(true);
  });

  const strictObjects = [
    ['work', VideoFormatReportWorkSchema, work],
    ['researcher quote', VideoFormatResearcherQuoteSchema, quote.researchers.astra],
    ['quote request', VideoFormatResearchQuoteRequestSchema, mandate],
    ['quote', VideoFormatResearchQuoteSchema, quote],
    ['quote researchers', VideoFormatResearchQuoteSchema.shape.researchers, quote.researchers],
    ['start', VideoFormatResearchStartRequestSchema, start],
    ['approval', VideoFormatResearchApprovalSchema, approval],
    ['report state', VideoFormatResearchReportStateSchema, astra],
    ['research', VideoFormatResearchSchema, research],
    ['reports', VideoFormatAutomaticResearchSchema.shape.reports, research.reports],
    ['Astra state', VideoFormatAutomaticResearchSchema.shape.reports.shape.astra, astra],
    ['Fable state', VideoFormatAutomaticResearchSchema.shape.reports.shape.fable, fable],
    ['document', VideoFormatResearchReportDocumentSchema, document],
    ['file', VideoFormatResearchReportFileSchema, file],
  ] as const;

  it.each(strictObjects)('rejects an extra field in %s', (_name, schema, value) => {
    expect(schema.safeParse({ ...value, unexpected: true }).success).toBe(false);
  });

  it('exports refusal codes', () => {
    expect(VideoFormatResearchRefusalSchema.options).toEqual([
      'format_sconosciuto', 'mandato_mancante', 'revisione_cambiata', 'impronta_diversa',
      'preventivo_scaduto', 'preventivo_diverso', 'spesa_non_approvata', 'tetto_superato',
      'tariffa_scaduta', 'ricerca_gia_avviata', 'ricercatore_non_pronto',
      'rapporto_mancante', 'rapporto_doppio', 'motore_non_disponibile',
      'ricerca_non_avviata', 'esito_gia_registrato', 'ricerca_a_mano',
    ]);
    expect(VideoFormatResearchRefusalSchema.safeParse('errore').success).toBe(false);
  });
});

describe('astraTariff', () => {
  const tariff = { tariffDate: '2026-12-14', confirmed: false, minimumUsd: 0.4 };

  it('exports the Astra model', () => {
    expect(VIDEO_FORMAT_ASTRA_MODEL).toBe('gpt-6-astra');
  });

  it('accepts the existing quote request without a tariff', () => {
    expect(VideoFormatResearchQuoteRequestSchema.parse(mandate)).toEqual(mandate);
  });

  it('accepts a quote request with an unconfirmed Astra tariff', () => {
    expect(VideoFormatAstraTariffSchema.parse(tariff)).toEqual(tariff);
    const request = { ...mandate, astraTariff: tariff };
    expect(VideoFormatResearchQuoteRequestSchema.parse(request)).toEqual(request);
  });

  it.each([
    { confirmed: false, minimumUsd: 0.4 },
    { ...tariff, tariffDate: '14/12/2026' },
    { ...tariff, minimumUsd: 0 },
    { ...tariff, minimumUsd: Infinity },
    { ...tariff, confirmed: 'si' },
    { ...tariff, unexpected: true },
  ])('rejects invalid Astra tariff %#', (astraTariff) => {
    expect(VideoFormatAstraTariffSchema.safeParse(astraTariff).success).toBe(false);
    expect(VideoFormatResearchQuoteRequestSchema.safeParse({ ...mandate, astraTariff }).success).toBe(false);
  });

  it('rejects approvedUsd in the quote request', () => {
    expect(VideoFormatResearchQuoteRequestSchema.safeParse({ ...mandate, approvedUsd: 3 }).success).toBe(false);
  });
});
