// SUMMARY mutazioni (le esegue il cancello, da non committare):
// 1. togliendo `approvedBy` da VideoFormatMeasureStartRequestSchema il caso «avvio senza approvedBy» è rosso;
// 2. mettendo `.min(0)` al posto di `.positive()` su `capUsd` il caso «capUsd 0» è rosso.
// SUMMARY 7870: acceptance, types and mutations are delegated to the gate; not run by this worker.
// Mutation: require alreadyPaid in VideoFormatMeasurePartQuoteSchema -> "accepts a current quote without alreadyPaid" fails.
import { describe, expect, it } from 'vitest';
import {
  VIDEO_FORMAT_LISTEN_MEDIA_TYPES,
  VideoFormatListenQuerySchema,
  VideoFormatMeasurePartQuoteSchema,
  VideoFormatMeasurePartSchema,
  VideoFormatMeasureQuoteRequestSchema,
  VideoFormatMeasureQuoteSchema,
  VideoFormatMeasureRefusalSchema,
  VideoFormatMeasureSetupRefusalSchema,
  VideoFormatMeasureRunSchema,
  VideoFormatMeasureStartRequestSchema,
  VideoFormatResearchApprovalSchema,
} from '../../../src/capability/video/index.js';

const formatId = 'a'.repeat(32);
const quoteId = 'b'.repeat(32);
const at = '2026-12-14T10:00:00.000Z';

const publicQuote = {
  id: quoteId,
  workId: 'sitcom-di-prova',
  selectionRevision: 1,
  durationSeconds: 1320,
  parts: {
    immagine: { estimatedUsd: 0, paid: false },
    audio: { estimatedUsd: 0, paid: false },
    parlato: { estimatedUsd: 0.02, paid: true },
  },
  estimatedUsd: 0.02,
  capUsd: 1,
  tariffDate: '2026-12-14',
  tariffFresh: true,
  expiresAt: at,
};

const start = { quoteId, selectionRevision: 1, approvedUsd: 0.02, approvedBy: 'stefano' };

const running = {
  formatId,
  workId: 'sitcom-di-prova',
  selectionRevision: 1,
  approval: { quoteId, approvedUsd: 0.02, approvedBy: 'stefano', approvedAt: at },
  status: 'in-corso',
  parts: { immagine: 'fatta', audio: 'in-corso', parlato: 'da-fare' },
  spentUsd: null,
  error: null,
  startedAt: at,
  finishedAt: null,
};

const listen = { tenantId: 'tenant-1', ownerId: 'owner-1', agentId: 'agent-1', fromS: '252', toS: '262.5' };

const without = (value: object, key: string): object =>
  Object.fromEntries(Object.entries(value).filter(([name]) => name !== key));

describe('video format measure contract', () => {
  it.each([true, false])('accepts a quote with boolean alreadyPaid %s', (alreadyPaid) => {
    const quote = {
      ...publicQuote,
      parts: { ...publicQuote.parts, parlato: { estimatedUsd: 0, paid: true, alreadyPaid } },
      estimatedUsd: 0,
    };
    expect(VideoFormatMeasureQuoteSchema.parse(quote)).toEqual(quote);
  });

  it('accepts a current quote without alreadyPaid', () => {
    expect(VideoFormatMeasureQuoteSchema.parse(publicQuote)).toEqual(publicQuote);
  });

  it('rejects a quote with alreadyPaid si', () => {
    const quote = {
      ...publicQuote,
      parts: { ...publicQuote.parts, parlato: { estimatedUsd: 0, paid: true, alreadyPaid: 'si' } },
      estimatedUsd: 0,
    };
    expect(VideoFormatMeasureQuoteSchema.safeParse(quote).success).toBe(false);
  });

  it('keeps setup refusals separate from existing measure refusals', () => {
    expect(VideoFormatMeasureSetupRefusalSchema.options).toEqual(['tetto_mancante']);
    expect(VideoFormatMeasureRefusalSchema.options).not.toContain('tetto_mancante');
  });

  it('accepts the quote of a public work, of a protected work and with an unknown tariff', () => {
    expect(VideoFormatMeasureQuoteSchema.parse(publicQuote)).toEqual(publicQuote);
    const protectedQuote = { ...publicQuote, parts: { ...publicQuote.parts, audio: null } };
    expect(VideoFormatMeasureQuoteSchema.safeParse(protectedQuote).success).toBe(true);
    expect(VideoFormatMeasureQuoteSchema.safeParse({ ...publicQuote, estimatedUsd: null }).success).toBe(true);
    expect(VideoFormatMeasureQuoteRequestSchema.safeParse({ selectionRevision: 1 }).success).toBe(true);
  });

  it('accepts the approved start, the running and finished measure and the listening stretch', () => {
    expect(VideoFormatMeasureStartRequestSchema.parse(start)).toEqual(start);
    expect(VideoFormatMeasureRunSchema.parse(running)).toEqual(running);
    const done = {
      ...running,
      status: 'misurata',
      parts: { immagine: 'fatta', audio: 'fatta', parlato: 'fatta' },
      spentUsd: 0.02,
      finishedAt: at,
    };
    expect(VideoFormatMeasureRunSchema.parse(done)).toEqual(done);
    expect(VideoFormatListenQuerySchema.parse(listen)).toEqual(listen);
  });

  it.each(['approvedUsd', 'approvedBy', 'quoteId'])('rejects avvio senza %s', (key) => {
    expect(VideoFormatMeasureStartRequestSchema.safeParse(without(start, key)).success).toBe(false);
  });

  it('rejects avvio con approvedUsd 0', () => {
    expect(VideoFormatMeasureStartRequestSchema.safeParse({ ...start, approvedUsd: 0 }).success).toBe(false);
  });

  it('rejects misura senza approval', () => {
    expect(VideoFormatMeasureRunSchema.safeParse(without(running, 'approval')).success).toBe(false);
  });

  it.each([
    ['capUsd 0', { capUsd: 0 }],
    ['capUsd Infinity', { capUsd: Infinity }],
    ['estimatedUsd -1', { estimatedUsd: -1 }],
    ['tariffDate italiana', { tariffDate: '14/12/2026' }],
    ['parts senza parlato', { parts: without(publicQuote.parts, 'parlato') }],
    ['parts con video', { parts: { ...publicQuote.parts, video: { estimatedUsd: 0, paid: false } } }],
  ])('rejects the quote with %s', (_name, patch) => {
    expect(VideoFormatMeasureQuoteSchema.safeParse({ ...publicQuote, ...patch }).success).toBe(false);
  });

  it('rejects status finita', () => {
    expect(VideoFormatMeasureRunSchema.safeParse({ ...running, status: 'finita' }).success).toBe(false);
  });

  it.each(['-1', 'abc', '1e3'])('rejects ascolto con fromS %s', (fromS) => {
    expect(VideoFormatListenQuerySchema.safeParse({ ...listen, fromS }).success).toBe(false);
  });

  it('rejects ascolto senza tenantId', () => {
    expect(VideoFormatListenQuerySchema.safeParse(without(listen, 'tenantId')).success).toBe(false);
  });

  it.each([
    ['part quote', VideoFormatMeasurePartQuoteSchema, publicQuote.parts.parlato],
    ['quote request', VideoFormatMeasureQuoteRequestSchema, { selectionRevision: 1 }],
    ['quote', VideoFormatMeasureQuoteSchema, publicQuote],
    ['quote parts', VideoFormatMeasureQuoteSchema.shape.parts, publicQuote.parts],
    ['start', VideoFormatMeasureStartRequestSchema, start],
    ['run', VideoFormatMeasureRunSchema, running],
    ['run parts', VideoFormatMeasureRunSchema.shape.parts, running.parts],
    ['listen', VideoFormatListenQuerySchema, listen],
  ])('rejects an extra field in %s', (_name, schema, value) => {
    expect(schema.safeParse(value).success).toBe(true);
    expect(schema.safeParse({ ...value, extra: true }).success).toBe(false);
  });

  it('keeps the listening type, the part order, the refusals and the shared approval', () => {
    expect(VIDEO_FORMAT_LISTEN_MEDIA_TYPES).toEqual(['audio/mpeg']);
    expect(VideoFormatMeasurePartSchema.options).toEqual(['immagine', 'audio', 'parlato']);
    expect(VideoFormatMeasureRefusalSchema.options).toContain('tetto_superato');
    expect(VideoFormatMeasureRunSchema.shape.approval).toBe(VideoFormatResearchApprovalSchema);
  });
});
