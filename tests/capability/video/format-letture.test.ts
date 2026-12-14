/**
 * SUMMARY — mutations delegated to the gate, not executed by this worker:
 * - checkedBy.optional(): "reading without checkedBy" must turn red;
 * - remove max(VIDEO_FORMAT_MAX_READINGS_PER_WORK): "201 readings" must turn red.
 */
import { describe, expect, it } from 'vitest';
import {
  VIDEO_FORMAT_MAX_READINGS_PER_WORK,
  VIDEO_FORMAT_MAX_COMPARED_MEASURES,
  VIDEO_FORMAT_MAX_MEASURED_WORKS,
  VideoFormatReadingKindSchema,
  VideoFormatStoryBlockSchema,
  VideoFormatHookSchema,
  VideoFormatCharacterRoleSchema,
  VideoFormatReadingOutcomeSchema,
  VideoFormatReaderSchema,
  VideoFormatReadingSchema,
  VideoFormatReadingsDocumentSchema,
  VideoFormatReadingsCountsSchema,
  VideoFormatReadingsSchema,
  VideoFormatComparedMeasureSchema,
  VideoFormatMeasureUnitSchema,
  VideoFormatBandSchema,
  VideoFormatComparisonCellSchema,
  VideoFormatComparedRowSchema,
  VideoFormatWorksComparisonSchema,
  VideoFormatReadingRefusalSchema,
  type VideoFormatReading,
  type VideoFormatReadings,
  type VideoFormatWorksComparison,
} from '../../../src/capability/video/index.js';

const at = '2026-12-14T10:00:00Z';
const span = { startS: 38, endS: 130 };
const givenBy = { model: 'model-a', route: 'regia' as const, at };
const checkedBy = { model: 'model-b', route: 'cap-ricerca' as const, at };
const reading: VideoFormatReading = {
  id: 'blocco-1', kind: 'blocco', label: 'Il problema', text: 'Manca la carbonara.',
  span, block: 'problema', hook: 'meta', speakerId: null, role: null,
  givenBy, checkedBy, outcome: 'confermata', outcomeNote: null,
  evidence: { track: 'battute-risate', span },
};
const blocks = ['apertura-a-freddo', 'problema', 'peggiora', 'si-risolve', 'coda'] as const;
const measures = [
  'durata-media-piani', 'parole-al-minuto', 'pausa-prima-battuta', 'battuta-ogni',
  'apertura-a-freddo', 'spazio-protagonista', 'musica-sul-totale',
] as const;
const readings: VideoFormatReading[] = [
  ...blocks.map((block, index): VideoFormatReading => ({
    ...reading, id: `blocco-${index + 1}`, block,
    outcome: index < 3 ? 'confermata' : index === 3 ? 'smentita' : 'da-rileggere',
    outcomeNote: index === 3 ? 'il gancio è a 03:05' : null,
  })),
  { ...reading, id: 'gancio-1', kind: 'gancio', block: null, hook: 'meta' },
  {
    ...reading, id: 'ruolo-1', kind: 'ruolo', block: null, hook: null,
    speakerId: 'voce-1', role: 'protagonista', evidence: null,
  },
];
const document = { workRevision: 1, readings };
const counts = { given: 7, confirmed: 5, refuted: 1, toReread: 1 };
const saved: VideoFormatReadings = {
  ...document, formatId: 'a'.repeat(32), workId: 'boris-s1e3', revision: 1,
  digest: 'b'.repeat(64), composedAt: at, counts,
};
const workIds = ['boris-s1e3', 'boris-s1e4', 'friends-s1e1', 'scrubs-s1e1', 'camera-cafe', 'carbonara'];
const cell = { workId: workIds[0], value: 38, missing: null, inBand: true };
const band = { min: null, max: 45 };
const row = {
  measure: 'apertura-a-freddo' as const, unit: 'secondi' as const, band,
  cells: workIds.map((workId) => ({ ...cell, workId })),
};
const comparison: VideoFormatWorksComparison = {
  formatId: saved.formatId, ourWorkId: 'carbonara', workIds, composedAt: at,
  rows: [
    row,
    {
      measure: 'musica-sul-totale', unit: 'percento', band: null,
      cells: [{ ...cell, value: null, missing: 'niente-audio', inBand: null }],
    },
    {
      ...row, cells: [{ ...cell, value: null, missing: 'non-c-e', inBand: null }],
    },
  ],
};

describe('format readings and works comparison', () => {
  it('accepts seven cross-checked readings and five works alongside our episode', () => {
    expect(VideoFormatReadingsDocumentSchema.parse(document)).toEqual(document);
    expect(VideoFormatReadingsSchema.parse(saved)).toEqual(saved);
    expect(readings.filter((item) => item.outcome === 'confermata')).toHaveLength(5);
    expect(VideoFormatWorksComparisonSchema.parse(comparison)).toEqual(comparison);
  });

  it.each(['checkedBy', 'givenBy', 'span'] as const)('reading without %s', (field) => {
    const value: Record<string, unknown> = { ...reading };
    delete value[field];
    expect(VideoFormatReadingSchema.safeParse(value).success).toBe(false);
  });

  it.each([
    ['route opus', { givenBy: { ...givenBy, route: 'opus' } }],
    ['checker route opus', { checkedBy: { ...checkedBy, route: 'opus' } }],
    ['outcome vera', { outcome: 'vera' }],
    ['block intermezzo', { block: 'intermezzo' }],
    ['role cattivo', { role: 'cattivo' }],
    ['speaker voce-a', { speakerId: 'voce-a' }],
    ['empty text', { text: '' }],
    ['301 character text', { text: 'a'.repeat(301) }],
    ['empty label', { label: '' }],
    ['81 character label', { label: 'a'.repeat(81) }],
    ['empty outcome note', { outcomeNote: '' }],
    ['301 character outcome note', { outcomeNote: 'a'.repeat(301) }],
    ['invalid kind', { kind: 'scena' }],
    ['invalid hook', { hook: 'centrale' }],
    ['invalid evidence track', { evidence: { track: 'risate', span } }],
  ])('refuses reading: %s', (_name, change) => {
    expect(VideoFormatReadingSchema.safeParse({ ...reading, ...change }).success).toBe(false);
  });

  it('refuses 201 readings', () => {
    expect(VideoFormatReadingsDocumentSchema.safeParse({
      ...document, readings: Array.from({ length: 201 }, () => reading),
    }).success).toBe(false);
  });

  it.each([
    ['workRevision 0', { ...document, workRevision: 0 }],
    ['extra document field', { ...document, extra: true }],
  ])('refuses document: %s', (_name, value) => {
    expect(VideoFormatReadingsDocumentSchema.safeParse(value).success).toBe(false);
  });

  it.each([
    ['digest abc', { digest: 'abc' }],
    ['revision zero', { revision: 0 }],
    ['empty composedAt', { composedAt: '' }],
    ['long composedAt', { composedAt: 'a'.repeat(41) }],
    ['extra saved field', { extra: true }],
    ['extra counts field', { counts: { ...counts, extra: true } }],
  ])('refuses stored readings: %s', (_name, change) => {
    expect(VideoFormatReadingsSchema.safeParse({ ...saved, ...change }).success).toBe(false);
  });

  it.each(['given', 'confirmed', 'refuted', 'toReread'] as const)('requires an integer nonnegative %s', (field) => {
    for (const value of [-1, 0.5]) {
      expect(VideoFormatReadingsCountsSchema.safeParse({ ...counts, [field]: value }).success).toBe(false);
    }
  });

  it.each([
    ['empty model', { model: '' }], ['long model', { model: 'a'.repeat(121) }],
    ['empty timestamp', { at: '' }], ['long timestamp', { at: 'a'.repeat(41) }],
    ['extra reader field', { extra: true }],
  ])('refuses reader: %s', (_name, change) => {
    expect(VideoFormatReaderSchema.safeParse({ ...givenBy, ...change }).success).toBe(false);
  });

  it.each([
    ['reading', { ...reading, extra: true }],
    ['givenBy', { ...reading, givenBy: { ...givenBy, extra: true } }],
    ['checkedBy', { ...reading, checkedBy: { ...checkedBy, extra: true } }],
    ['span', { ...reading, span: { ...span, extra: true } }],
    ['evidence', { ...reading, evidence: { ...reading.evidence, extra: true } }],
    ['evidence span', { ...reading, evidence: { track: 'pause', span: { ...span, extra: true } } }],
  ])('refuses extra fields in %s', (_name, value) => {
    expect(VideoFormatReadingSchema.safeParse(value).success).toBe(false);
  });

  it.each([
    ['14 works', { workIds: Array.from({ length: 14 }, (_, i) => `opera-${i}`) }],
    ['31 rows', { rows: Array.from({ length: 31 }, () => row) }],
    ['measure risate', { rows: [{ ...row, measure: 'risate' }] }],
    ['missing boh', { rows: [{ ...row, cells: [{ ...cell, missing: 'boh' }] }] }],
    ['14 cells', { rows: [{ ...row, cells: Array.from({ length: 14 }, () => cell) }] }],
    ['extra table field', { extra: true }],
    ['extra row field', { rows: [{ ...row, extra: true }] }],
    ['extra band field', { rows: [{ ...row, band: { ...band, extra: true } }] }],
    ['extra cell field', { rows: [{ ...row, cells: [{ ...cell, extra: true }] }] }],
    ['empty comparison timestamp', { composedAt: '' }],
    ['long comparison timestamp', { composedAt: 'a'.repeat(41) }],
  ])('refuses comparison: %s', (_name, change) => {
    expect(VideoFormatWorksComparisonSchema.safeParse({ ...comparison, ...change }).success).toBe(false);
  });

  it.each([-1, Infinity, NaN])('refuses invalid measured amount %s', (value) => {
    expect(VideoFormatBandSchema.safeParse({ min: value, max: null }).success).toBe(false);
    expect(VideoFormatBandSchema.safeParse({ min: null, max: value }).success).toBe(false);
    expect(VideoFormatComparisonCellSchema.safeParse({ ...cell, value }).success).toBe(false);
  });

  it('accepts boundary lengths, empty documents, null bands and pending cells', () => {
    expect(VideoFormatReadingSchema.safeParse({ ...reading, text: 'a'.repeat(300), label: 'a'.repeat(80) }).success).toBe(true);
    expect(VideoFormatReaderSchema.safeParse({ ...givenBy, model: 'a'.repeat(120), at: 'a'.repeat(40) }).success).toBe(true);
    expect(VideoFormatReadingsDocumentSchema.safeParse({ ...document, readings: Array.from({ length: 200 }, () => reading) }).success).toBe(true);
    expect(VideoFormatReadingsDocumentSchema.safeParse({ workRevision: 1, readings: [] }).success).toBe(true);
    expect(VideoFormatReadingsCountsSchema.safeParse({ given: 0, confirmed: 0, refuted: 0, toReread: 0 }).success).toBe(true);
    expect(VideoFormatBandSchema.parse({ min: 2.5, max: 4 })).toEqual({ min: 2.5, max: 4 });
    expect(VideoFormatComparisonCellSchema.safeParse({ ...cell, value: null, missing: 'da-misurare', inBand: null }).success).toBe(true);
    expect(VideoFormatComparedRowSchema.safeParse({ ...row, band: null, cells: Array.from({ length: VIDEO_FORMAT_MAX_MEASURED_WORKS }, () => cell) }).success).toBe(true);
    expect(VideoFormatWorksComparisonSchema.safeParse({ ...comparison, ourWorkId: null, workIds: Array.from({ length: 13 }, (_, i) => `opera-${i}`), rows: Array.from({ length: 30 }, () => row) }).success).toBe(true);
  });

  it('declares bounds and the ordered vocabulary', () => {
    expect(VIDEO_FORMAT_MAX_READINGS_PER_WORK).toBe(200);
    expect(VIDEO_FORMAT_MAX_COMPARED_MEASURES).toBe(30);
    expect(VideoFormatStoryBlockSchema.options).toEqual(blocks);
    expect(VideoFormatComparedMeasureSchema.options).toEqual(measures);
    expect(VideoFormatReadingKindSchema.options).toEqual(['blocco', 'gancio', 'ruolo']);
    expect(VideoFormatHookSchema.options).toEqual(['apertura', 'meta', 'chiusura', 'nessuno']);
    expect(VideoFormatCharacterRoleSchema.options).toEqual(['protagonista', 'spalla', 'guastafeste', 'altro']);
    expect(VideoFormatReadingOutcomeSchema.options).toEqual(['confermata', 'smentita', 'da-rileggere']);
    expect(VideoFormatMeasureUnitSchema.options).toEqual(['secondi', 'parole-al-minuto', 'percento']);
    expect(VideoFormatReadingRefusalSchema.options).toEqual([
      'format_sconosciuto', 'opera_sconosciuta', 'misura_mancante', 'revisione_cambiata',
      'stesso_modello', 'letture_mancanti', 'motore_non_disponibile',
    ]);
  });
});
