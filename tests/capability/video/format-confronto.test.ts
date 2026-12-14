import { describe, expect, it } from 'vitest';
import {
  VIDEO_FORMAT_MAX_COMPARISON_POINTS,
  VIDEO_FORMAT_MAX_SELECTED_WORKS,
  VIDEO_FORMAT_MAX_USER_WORKS,
  VideoFormatProposedWorkSchema,
  VideoFormatComparisonSectionSchema,
  VideoFormatComparisonPositionSchema,
  VideoFormatComparisonPointSchema,
  VideoFormatComparisonDocumentSchema,
  VideoFormatComparisonSchema,
  VideoFormatDecisionSchema,
  VideoFormatPointDecisionSchema,
  VideoFormatSelectionRequestSchema,
  VideoFormatSelectionSchema,
  VideoFormatSelectionRefusalSchema,
  type VideoFormatReportWork,
  type VideoFormatProposedWork,
  type VideoFormatComparisonPoint,
  type VideoFormatComparisonDocument,
  type VideoFormatComparison,
  type VideoFormatSelectionRequest,
  type VideoFormatSelection,
} from '../../../src/capability/video/index.js';

const at = '2026-12-14T10:00:00Z';
const digest = 'a'.repeat(64);
const formatId = 'a'.repeat(32);

const work = (id: string): VideoFormatReportWork => ({
  id, title: `Title ${id}`, whereToWatch: 'RaiPlay', why: 'Strong ensemble timing.',
  access: 'pubblica', url: null,
});
const shared: VideoFormatProposedWork = { ...work('shared'), proposedBy: ['astra', 'fable'], addedByUser: false };
const works: VideoFormatProposedWork[] = [
  shared,
  { ...work('astra-only'), proposedBy: ['astra'], addedByUser: false },
  { ...work('mine'), proposedBy: [], addedByUser: true },
];

const position = { says: 'No', why: 'It slows the rhythm.' };
const point: VideoFormatComparisonPoint = {
  id: 'laugh-track', section: 'divergono', topic: 'Laugh track', question: 'Keep it or not?',
  positions: { astra: position, fable: { says: 'Yes', why: 'It marks the beats.' } },
  workIds: ['shared'],
};
const points: VideoFormatComparisonPoint[] = [
  { ...point, id: 'length', section: 'concordano' },
  { ...point, id: 'cold-open', section: 'solo-uno', positions: { astra: position, fable: null } },
  point,
  { ...point, id: 'audience', section: 'da-verificare', positions: { astra: null, fable: position } },
];

const document: VideoFormatComparisonDocument = {
  mandateDigest: digest, reportDigests: { astra: digest, fable: digest }, works, points,
};
const comparison: VideoFormatComparison = {
  ...document, formatId, revision: 1, digest, composedAt: at,
};

const request: VideoFormatSelectionRequest = {
  comparisonRevision: 1,
  comparisonDigest: digest,
  workIds: ['shared', 'astra-only', 'fable-only', 'mine', 'extra'],
  userWorks: [work('extra')],
  decisions: [
    { pointId: 'length', decision: 'da-decidere', note: null },
    { pointId: 'laugh-track', decision: 'deciso-da-te', note: 'No laugh track.' },
    { pointId: 'audience', decision: 'lo-dicono-le-misure', note: null },
  ],
  confirmedBy: 'owner-1',
};
const selection: VideoFormatSelection = {
  ...request, formatId, revision: 1, mandateDigest: digest, confirmedAt: at,
};

const without = (value: object, key: string) =>
  Object.fromEntries(Object.entries(value).filter(([name]) => name !== key));
const many = <T>(length: number, value: T): T[] => Array.from({ length }, () => value);
const rejects = (schema: { safeParse: (value: unknown) => { success: boolean } }, value: unknown) =>
  expect(schema.safeParse(value).success).toBe(false);

// SUMMARY: mutation probes are delegated to the acceptance gate; not executed here.
// Making comparisonDigest optional in the selection request must fail
// "rejects a selection without a comparison".
// Making reportDigests.fable optional must fail "rejects a comparison without Fable".
describe('video format comparison and selection', () => {
  it('accepts a composed and a saved comparison with every section', () => {
    expect(VideoFormatComparisonDocumentSchema.parse(document)).toEqual(document);
    expect(VideoFormatComparisonSchema.parse(comparison)).toEqual(comparison);
  });

  it('accepts a selection with a user work and every decision', () => {
    expect(VideoFormatSelectionRequestSchema.parse(request)).toEqual(request);
    expect(VideoFormatSelectionSchema.parse(selection)).toEqual(selection);
  });

  it('rejects a selection without a comparison', () => {
    rejects(VideoFormatSelectionRequestSchema, without(request, 'comparisonDigest'));
  });

  it('rejects a selection without a revision or with a malformed digest', () => {
    rejects(VideoFormatSelectionRequestSchema, without(request, 'comparisonRevision'));
    rejects(VideoFormatSelectionRequestSchema, { ...request, comparisonDigest: 'abc' });
  });

  it('bounds selected and user works', () => {
    rejects(VideoFormatSelectionRequestSchema, { ...request, workIds: [] });
    rejects(VideoFormatSelectionRequestSchema, { ...request, workIds: many(13, 'shared') });
    rejects(VideoFormatSelectionRequestSchema, { ...request, userWorks: many(6, work('extra')) });
  });

  it('rejects a comparison without Fable', () => {
    rejects(VideoFormatComparisonDocumentSchema, { ...document, reportDigests: { astra: digest } });
  });

  it('rejects unknown researchers, sections and decisions', () => {
    rejects(VideoFormatComparisonDocumentSchema, {
      ...document, reportDigests: { ...document.reportDigests, codex: digest },
    });
    rejects(VideoFormatComparisonPointSchema, { ...point, section: 'altro' });
    rejects(VideoFormatPointDecisionSchema, { pointId: 'length', decision: 'boh', note: null });
    rejects(VideoFormatComparisonPointSchema, { ...point, positions: { ...point.positions, opus: null } });
    rejects(VideoFormatProposedWorkSchema, { ...shared, proposedBy: ['astra', 'fable', 'astra'] });
    rejects(VideoFormatProposedWorkSchema, { ...shared, proposedBy: ['opus'] });
  });

  it('bounds the shortlist, the points and their texts', () => {
    rejects(VideoFormatComparisonDocumentSchema, { ...document, works: many(41, shared) });
    rejects(VideoFormatComparisonDocumentSchema, { ...document, points: many(61, point) });
    rejects(VideoFormatComparisonPointSchema, { ...point, topic: '' });
    rejects(VideoFormatComparisonPointSchema, { ...point, topic: 'a'.repeat(121) });
    rejects(VideoFormatPointDecisionSchema, {
      pointId: 'length', decision: 'deciso-da-te', note: 'a'.repeat(601),
    });
  });

  it('rejects an extra field in every strict object', () => {
    const extra = { extra: true };
    rejects(VideoFormatProposedWorkSchema, { ...shared, ...extra });
    rejects(VideoFormatComparisonPositionSchema, { ...position, ...extra });
    rejects(VideoFormatComparisonPointSchema, { ...point, ...extra });
    rejects(VideoFormatComparisonPointSchema, { ...point, positions: { ...point.positions, ...extra } });
    rejects(VideoFormatComparisonDocumentSchema, { ...document, ...extra });
    rejects(VideoFormatComparisonDocumentSchema, {
      ...document, reportDigests: { ...document.reportDigests, ...extra },
    });
    rejects(VideoFormatComparisonSchema, { ...comparison, ...extra });
    rejects(VideoFormatPointDecisionSchema, { ...request.decisions[0], ...extra });
    rejects(VideoFormatSelectionRequestSchema, { ...request, ...extra });
    rejects(VideoFormatSelectionSchema, { ...selection, ...extra });
  });

  it('exposes the limits, the section order and the refusals', () => {
    expect(VIDEO_FORMAT_MAX_SELECTED_WORKS).toBe(12);
    expect(VIDEO_FORMAT_MAX_USER_WORKS).toBe(5);
    expect(VIDEO_FORMAT_MAX_COMPARISON_POINTS).toBe(60);
    expect(VideoFormatComparisonSectionSchema.options).toEqual([
      'concordano', 'solo-uno', 'divergono', 'da-verificare',
    ]);
    expect(VideoFormatDecisionSchema.options).toEqual(['da-decidere', 'deciso-da-te', 'lo-dicono-le-misure']);
    expect(VideoFormatSelectionRefusalSchema.options).toEqual([
      'format_sconosciuto', 'rapporto_mancante', 'confronto_mancante', 'confronto_cambiato',
      'opera_sconosciuta', 'troppe_opere', 'motore_non_disponibile',
      'scelta_mancante',
    ]);
  });
});
