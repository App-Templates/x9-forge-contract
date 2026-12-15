/**
 * SUMMARY 7871: acceptance, types and mutations are delegated to the gate; not run by this worker.
 * Targeted "rejects given reading with outcome" passed (1/1) through qrun.
 * M1: replace the given reading's .strict() with .strip(): "rejects given reading with outcome" must turn red.
 * Removing only .strict() is a no-op: pick() inherits strictness from VideoFormatReadingSchema.
 * M2: change the part index's .max(...) to .max(9): "rejects part 9" must turn red.
 * All requested import names exist. A hook without a speaker uses speakerId: null, as in the saved reading contract.
 */
import { describe, expect, it } from 'vitest';
import { RICERCA_MANDATE_MAX_CHARS } from '../../../src/capability/ricerca/index.js';
import {
  VIDEO_FORMAT_READING_MANDATE_MAX_CHARS,
  VIDEO_FORMAT_READING_MAX_PARTS,
  VIDEO_FORMAT_READER_MODELS,
  VIDEO_FORMAT_ASTRA_MODEL,
  VIDEO_REGIA_RICERCA_MANDATE_MAX_CHARS,
  VideoFormatGivenReadingSchema,
  VideoFormatGivenReadingsDocumentSchema,
  VideoFormatReadingPartIndexSchema,
  VideoFormatReadingPartSchema,
  VideoFormatReadingMandatesSchema,
  VideoFormatReadingQuoteRequestSchema,
  VideoFormatReadingQuoteSchema,
  VideoFormatReadingStartRequestSchema,
  VideoFormatReadingBoxStateSchema,
  VideoFormatReadingBoxSchema,
  VideoFormatReadingRunStatusSchema,
  VideoFormatReadingRunSchema,
  VideoFormatReadingLaunchDocumentSchema,
  VideoFormatReadingFailureDocumentSchema,
  VideoFormatReadingDeliveryDocumentSchema,
  VideoFormatReadingRunRefusalSchema,
  type VideoFormatGivenReading,
  type VideoFormatReadingPart,
  type VideoFormatReadingMandates,
  type VideoFormatReadingQuote,
  type VideoFormatReadingStartRequest,
  type VideoFormatReadingBox,
  type VideoFormatReadingRun,
} from '../../../src/capability/video/index.js';

const at = '2026-12-15T10:00:00Z';
const reading: VideoFormatGivenReading = {
  kind: 'gancio', label: 'Il problema ritorna', text: 'Il conto resta da pagare.',
  span: { startS: 38, endS: 130 }, block: null, hook: 'meta',
  speakerId: null, role: null, evidence: null,
};
const part: VideoFormatReadingPart = {
  index: 1, fromS: 0, toS: 750, mandate: 'Read the first half of the measured episode.',
  mandateDigest: 'b'.repeat(64), shortened: false,
};
const mandates: VideoFormatReadingMandates = {
  formatId: 'a'.repeat(32), workId: 'boris-s1e3', workRevision: 1,
  parts: [part, { ...part, index: 2, fromS: 750, toS: 1500 }], composedAt: at,
};
const quote: VideoFormatReadingQuote = {
  id: 'c'.repeat(32), workId: mandates.workId, workRevision: 1, parts: 2,
  readers: {
    astra: { estimatedUsd: 1.5, capUsd: 2 },
    fable: { estimatedUsd: 0, capUsd: 1 },
  },
  estimatedUsd: 1.5, capUsd: 3, tariffDate: '2026-12-15', tariffFresh: true, expiresAt: at,
};
const start: VideoFormatReadingStartRequest = {
  quoteId: quote.id, workRevision: 1, approvedUsd: 3, approvedBy: 'stefano',
};
const failure = { reason: 'tempo_scaduto' as const, detail: 'The reader did not finish in time.' };
const box: VideoFormatReadingBox = {
  reader: 'astra', part: 1, state: 'consegnata', researchId: 'research-1',
  model: VIDEO_FORMAT_READER_MODELS.astra, failure: null, readingsGiven: 5,
  readingsDropped: 0, spentUsd: 0.75, launchedAt: at, finishedAt: at,
};
const run: VideoFormatReadingRun = {
  formatId: mandates.formatId, workId: mandates.workId, workRevision: 1,
  approval: { quoteId: quote.id, approvedUsd: 3, approvedBy: start.approvedBy, approvedAt: at },
  boxes: [
    box, { ...box, part: 2, researchId: 'research-2' },
    ...([1, 2] as const).map((part): VideoFormatReadingBox => ({
      ...box, reader: 'fable', part, state: 'fallita', researchId: `regia-${part}`,
      model: VIDEO_FORMAT_READER_MODELS.fable, failure: { ...failure, failedAt: at },
      readingsGiven: null, readingsDropped: null, spentUsd: null,
    })),
  ],
  status: 'una-sola', attempts: 1, startedAt: at, finishedAt: at,
};
const delivery = { markdown: 'a'.repeat(200000), model: VIDEO_FORMAT_READER_MODELS.astra, spentUsd: null };
const tariff = { tariffDate: '2026-12-15', confirmed: true, minimumUsd: 0.1 };

describe('format reading run contracts', () => {
  it.each([
    ['given hook without a speaker', VideoFormatGivenReadingSchema, reading],
    ['200 given readings', VideoFormatGivenReadingsDocumentSchema, { readings: Array.from({ length: 200 }, () => reading) }],
    ['two reading mandates', VideoFormatReadingMandatesSchema, mandates],
    ['quote request without a tariff', VideoFormatReadingQuoteRequestSchema, { workRevision: 1 }],
    ['quote request with Astra tariff', VideoFormatReadingQuoteRequestSchema, { workRevision: 1, astraTariff: tariff }],
    ['estimated Astra and zero-cost Fable quote', VideoFormatReadingQuoteSchema, quote],
    ['approved start', VideoFormatReadingStartRequestSchema, start],
    ['four boxes with one reader delivered', VideoFormatReadingRunSchema, run],
    ['launch document', VideoFormatReadingLaunchDocumentSchema, { researchId: 'research-1', model: VIDEO_FORMAT_READER_MODELS.astra }],
    ['200000 character delivery', VideoFormatReadingDeliveryDocumentSchema, delivery],
    ['timeout failure', VideoFormatReadingFailureDocumentSchema, failure],
    ['failure that cost money', VideoFormatReadingFailureDocumentSchema, { ...failure, reason: 'ricerca_fallita', spentUsd: 1.8 }],
    ['failure with an unknown cost', VideoFormatReadingFailureDocumentSchema, { ...failure, spentUsd: null }],
    ['16000 character mandate', VideoFormatReadingPartSchema, { ...part, mandate: 'a'.repeat(16000) }],
    ['last part index', VideoFormatReadingPartIndexSchema, 8],
    ['queued box', VideoFormatReadingBoxSchema, {
      ...box, state: 'in-coda', researchId: null, model: null, readingsGiven: null,
      readingsDropped: null, spentUsd: null, launchedAt: null, finishedAt: null,
    }],
  ])('accepts %s', (_name, schema, value) => {
    expect(schema.parse(value)).toEqual(value);
  });

  it.each([
    ['given reading with outcome', VideoFormatGivenReadingSchema, { ...reading, outcome: 'confermata' }],
    ['given reading with givenBy', VideoFormatGivenReadingSchema, { ...reading, givenBy: { model: 'model-a', route: 'regia', at } }],
    ['201 given readings', VideoFormatGivenReadingsDocumentSchema, { readings: Array.from({ length: 201 }, () => reading) }],
    ['part 9', VideoFormatReadingPartSchema, { ...part, index: 9 }],
    ['part 0', VideoFormatReadingPartSchema, { ...part, index: 0 }],
    ['fractional part', VideoFormatReadingPartIndexSchema, 1.5],
    ['16001 character mandate', VideoFormatReadingPartSchema, { ...part, mandate: 'a'.repeat(16001) }],
    ['empty mandate', VideoFormatReadingPartSchema, { ...part, mandate: '' }],
    ['no parts', VideoFormatReadingMandatesSchema, { ...mandates, parts: [] }],
    ['nine parts', VideoFormatReadingMandatesSchema, { ...mandates, parts: Array.from({ length: 9 }, () => part) }],
    ['one box', VideoFormatReadingRunSchema, { ...run, boxes: [box] }],
    ['seventeen boxes', VideoFormatReadingRunSchema, { ...run, boxes: Array.from({ length: 17 }, () => box) }],
    ['box state pronta', VideoFormatReadingBoxSchema, { ...box, state: 'pronta' }],
    ['unknown reader', VideoFormatReadingBoxSchema, { ...box, reader: 'other' }],
    ['200001 character delivery', VideoFormatReadingDeliveryDocumentSchema, { ...delivery, markdown: 'a'.repeat(200001) }],
    ['empty delivery', VideoFormatReadingDeliveryDocumentSchema, { ...delivery, markdown: '' }],
    ['zero approval', VideoFormatReadingStartRequestSchema, { ...start, approvedUsd: 0 }],
    ['zero quote parts', VideoFormatReadingQuoteSchema, { ...quote, parts: 0 }],
    ['nine quote parts', VideoFormatReadingQuoteSchema, { ...quote, parts: 9 }],
    ['invalid tariff date', VideoFormatReadingQuoteSchema, { ...quote, tariffDate: '15/12/2026' }],
    ['zero attempts', VideoFormatReadingRunSchema, { ...run, attempts: 0 }],
    ['empty launch model', VideoFormatReadingLaunchDocumentSchema, { researchId: 'research-1', model: '' }],
    ['empty failure detail', VideoFormatReadingFailureDocumentSchema, { ...failure, detail: '' }],
    ['unknown failure reason', VideoFormatReadingFailureDocumentSchema, { ...failure, reason: 'unknown' }],
    ['negative failure cost', VideoFormatReadingFailureDocumentSchema, { ...failure, spentUsd: -0.01 }],
    ['failure cost as text', VideoFormatReadingFailureDocumentSchema, { ...failure, spentUsd: '1.8' }],
  ])('rejects %s', (_name, schema, value) => {
    expect(schema.safeParse(value).success).toBe(false);
  });

  it('uses the mandate limit of both routes and distinct reader models', () => {
    expect(VIDEO_FORMAT_READING_MANDATE_MAX_CHARS).toBe(RICERCA_MANDATE_MAX_CHARS);
    expect(VIDEO_FORMAT_READING_MANDATE_MAX_CHARS).toBe(VIDEO_REGIA_RICERCA_MANDATE_MAX_CHARS);
    expect(VIDEO_FORMAT_READING_MANDATE_MAX_CHARS).toBe(16000);
    expect(VIDEO_FORMAT_READING_MAX_PARTS).toBe(8);
    expect(VIDEO_FORMAT_READER_MODELS).toEqual({ astra: VIDEO_FORMAT_ASTRA_MODEL, fable: 'claude-regia' });
    expect(VIDEO_FORMAT_READER_MODELS.astra.toLowerCase()).not.toBe(VIDEO_FORMAT_READER_MODELS.fable.toLowerCase());
  });

  it.each([
    ['box state', VideoFormatReadingBoxStateSchema, ['in-coda', 'lanciata', 'consegnata', 'fallita']],
    ['run status', VideoFormatReadingRunStatusSchema, ['in-corso', 'una-sola', 'complete', 'fallita']],
    ['run refusal', VideoFormatReadingRunRefusalSchema, [
      'format_sconosciuto', 'opera_sconosciuta', 'misura_mancante', 'revisione_cambiata',
      'testo_mancante', 'testo_troppo_lungo', 'preventivo_scaduto', 'preventivo_diverso',
      'spesa_non_approvata', 'tetto_superato', 'tetto_mancante', 'tariffa_scaduta',
      'letture_gia_avviate', 'giro_non_avviato', 'esito_gia_registrato', 'consegna_doppia',
      'stesso_modello', 'motore_non_disponibile',
    ]],
  ])('declares every %s value', (_name, schema, values) => {
    expect(schema.options).toEqual(values);
    for (const value of values) expect(schema.parse(value)).toBe(value);
    expect(schema.safeParse('unknown').success).toBe(false);
  });
});
