import { describe, expect, it } from 'vitest';
import {
  RICERCA_MANDATE_MAX_CHARS,
  RICERCA_MANDATE_MAX_ITEMS,
  RICERCA_MANDATE_REPORT_MAX_CHARS,
  RICERCA_MANDATE_TOOLS,
  ResearchMandateSchema,
  ResearchMandateKeySchema,
  ResearchMandateModelSchema,
  ResearchMandateModeSchema,
  ResearchMandateQuoteInputSchema,
  ResearchMandateQuoteOutputSchema,
  ResearchMandateStartInputSchema,
  ResearchMandateStartOutputSchema,
  ResearchMandateItemSchema,
  ResearchMandateReportInputSchema,
  ResearchMandateReportOutputSchema,
  ResearchMandateToolErrorSchema,
  type ResearchMandateItem,
  type ResearchMandateStartInput,
  type ResearchMandateReportOutput,
} from '../../../src/capability/ricerca/mandato.js';

// SUMMARY: targeted complete report test passed (1/1) via qrun; acceptance, types and mutations remain with the gate.
// Mutation 1: change the mandate limit from 16000 to 16001 -> "rejects a mandate of 16001 characters" fails.
// Mutation 2: change the model .min(1) to .min(0) -> "rejects an empty model" fails.
// The task lists public access among rejections, but explicitly allows it in the schema: reject 'privata' instead.
// SUMMARY 7870: acceptance, types and mutations are delegated to the gate; not run by this worker.
// Mutation: require mode in ResearchMandateStartInputSchema -> "accepts current quote and start requests without mode" fails.
const start: ResearchMandateStartInput = {
  mandate: 'Compare ensemble sitcoms and explain the recurring locations and comic rhythm.',
  mandateKey: 'format:abc:123', model: 'gpt-6-astra', maxUsd: 3,
};
const item: ResearchMandateItem = {
  title: 'Brooklyn Nine-Nine', where: 'Official streaming catalogue',
  why: 'Recurring ensemble conflicts in a stable set.', access: 'pubblica',
  url: 'https://example.org/works/brooklyn-nine-nine',
};
const source = { url: 'https://example.org/sitcom', title: 'Sitcom references', opened: true };
const quote = {
  model: start.model, tariffDate: '2026-12-14', tariffConfirmed: false,
  minimumUsd: 0.4, worstCaseUsd: 3, agentMaxUsd: 5, dayLeftUsd: 10,
};
const report: ResearchMandateReportOutput = {
  researchId: 'research-astra', state: 'completed', model: start.model,
  markdown: '# Sitcom references\nCompare recurring locations and ensemble rhythm.',
  items: [item], sources: [source],
  cost: { usd: 1.8, inputTokens: 80000, outputTokens: 9000, webCalls: 31, uncertain: false },
};

describe('service research mandates', () => {
  it('exports the research and reading modes', () => {
    expect(ResearchMandateModeSchema.options).toEqual(['ricerca', 'lettura']);
  });

  it.each(['ricerca', 'lettura'] as const)('accepts mode %s in quote and start requests', (mode) => {
    const quoteInput = { model: start.model, mode };
    const startInput = { ...start, mode };
    expect(ResearchMandateQuoteInputSchema.parse(quoteInput)).toEqual(quoteInput);
    expect(ResearchMandateStartInputSchema.parse(startInput)).toEqual(startInput);
  });

  it('accepts current quote and start requests without mode', () => {
    expect(ResearchMandateQuoteInputSchema.parse({ model: start.model })).toEqual({ model: start.model });
    expect(ResearchMandateStartInputSchema.parse(start)).toEqual(start);
  });

  it('rejects web mode in quote and start requests', () => {
    expect(ResearchMandateQuoteInputSchema.safeParse({ model: start.model, mode: 'web' }).success).toBe(false);
    expect(ResearchMandateStartInputSchema.safeParse({ ...start, mode: 'web' }).success).toBe(false);
  });

  it('rejects mode in report requests', () => {
    expect(ResearchMandateReportInputSchema.safeParse({ researchId: report.researchId, mode: 'lettura' }).success).toBe(false);
  });

  it('exports the service tools, limits and complete ordered refusal list', () => {
    expect(RICERCA_MANDATE_TOOLS).toEqual({
      quote: 'research_mandate_quote', start: 'research_mandate_start', report: 'research_mandate_report',
    });
    expect(RICERCA_MANDATE_MAX_CHARS).toBe(16000);
    expect(RICERCA_MANDATE_MAX_ITEMS).toBe(40);
    expect(RICERCA_MANDATE_REPORT_MAX_CHARS).toBe(200000);
    expect(ResearchMandateToolErrorSchema.options).toEqual([
      'invalid_request', 'not_configured', 'max_usd_above_agent', 'unknown_research',
      'not_ready', 'tariffa_da_confermare', 'modello_non_ammesso', 'mandato_diverso',
    ]);
    expect(ResearchMandateToolErrorSchema.safeParse('unknown_parent').success).toBe(false);
  });

  it('accepts mandates of one and 16000 characters after trimming', () => {
    expect(ResearchMandateSchema.parse(' x ')).toBe('x');
    expect(ResearchMandateSchema.parse(` ${'x'.repeat(16000)} `)).length(16000);
    expect(ResearchMandateKeySchema.parse('format:abc:123')).toBe('format:abc:123');
    expect(ResearchMandateKeySchema.safeParse('A_0.-:'.repeat(16) + 'abcd').success).toBe(true);
    expect(ResearchMandateModelSchema.parse(' gpt-6-astra ')).toBe('gpt-6-astra');
    expect(ResearchMandateModelSchema.parse('x'.repeat(100))).length(100);
  });

  it('rejects an empty mandate', () => {
    expect(ResearchMandateSchema.safeParse('').success).toBe(false);
  });
  it('rejects a whitespace-only mandate', () => {
    expect(ResearchMandateSchema.safeParse('   ').success).toBe(false);
  });
  it('rejects a mandate of 16001 characters', () => {
    expect(ResearchMandateSchema.safeParse('x'.repeat(16001)).success).toBe(false);
  });
  it.each(['', 'x'.repeat(101), 'format:abc 123'])('rejects invalid key %#', (key) => {
    expect(ResearchMandateKeySchema.safeParse(key).success).toBe(false);
  });
  it('rejects an empty model', () => {
    expect(ResearchMandateModelSchema.safeParse('').success).toBe(false);
  });
  it('rejects a whitespace-only model', () => {
    expect(ResearchMandateModelSchema.safeParse('   ').success).toBe(false);
  });
  it('rejects a model of 101 characters', () => {
    expect(ResearchMandateModelSchema.safeParse('x'.repeat(101)).success).toBe(false);
  });

  it('accepts a complete start and idempotent output', () => {
    expect(ResearchMandateStartInputSchema.parse(start)).toEqual(start);
    for (const state of ['queued', 'running', 'completed', 'failed', 'budget_exhausted']) {
      for (const repeated of [false, true]) {
        const output = { researchId: 'research-astra', state, repeated };
        expect(ResearchMandateStartOutputSchema.parse(output)).toEqual(output);
      }
    }
  });
  it.each(['maxUsd', 'mandateKey', 'mandate', 'model'] as const)('rejects a start without %s', (key) => {
    const invalid: Partial<ResearchMandateStartInput> = { ...start };
    delete invalid[key];
    expect(ResearchMandateStartInputSchema.safeParse(invalid).success).toBe(false);
  });
  it.each([0, Infinity, -1, NaN])('rejects start maxUsd %s', (maxUsd) => {
    expect(ResearchMandateStartInputSchema.safeParse({ ...start, maxUsd }).success).toBe(false);
  });
  it('rejects state cancelled', () => {
    expect(ResearchMandateStartOutputSchema.safeParse({ researchId: 'r', state: 'cancelled', repeated: false }).success).toBe(false);
    expect(ResearchMandateReportOutputSchema.safeParse({ ...report, state: 'cancelled' }).success).toBe(false);
  });

  it('accepts a quote, including zero worst-case and remaining budget', () => {
    expect(ResearchMandateQuoteInputSchema.parse({ model: start.model })).toEqual({ model: start.model });
    expect(ResearchMandateQuoteOutputSchema.parse(quote)).toEqual(quote);
    expect(ResearchMandateQuoteOutputSchema.safeParse({ ...quote, worstCaseUsd: 0, dayLeftUsd: 0 }).success).toBe(true);
  });
  it('rejects a non-ISO tariffDate', () => {
    expect(ResearchMandateQuoteOutputSchema.safeParse({ ...quote, tariffDate: '14/12/2026' }).success).toBe(false);
  });
  it.each([
    { minimumUsd: 0 }, { minimumUsd: Infinity }, { agentMaxUsd: 0 }, { agentMaxUsd: Infinity },
    { worstCaseUsd: -1 }, { worstCaseUsd: Infinity }, { dayLeftUsd: -1 }, { dayLeftUsd: Infinity },
    { tariffConfirmed: 'si' },
  ])('rejects invalid quote %#', (invalid) => {
    expect(ResearchMandateQuoteOutputSchema.safeParse({ ...quote, ...invalid }).success).toBe(false);
  });

  it('accepts a complete report with 40 items and 300 sources', () => {
    const full = {
      ...report, markdown: 'x'.repeat(200000),
      items: Array.from({ length: 40 }, () => item), sources: Array.from({ length: 300 }, () => source),
    };
    expect(ResearchMandateReportOutputSchema.parse(full)).toEqual(full);
    expect(ResearchMandateReportInputSchema.parse({ researchId: report.researchId })).toEqual({ researchId: report.researchId });
  });
  it('accepts null item URLs and protected access', () => {
    expect(ResearchMandateItemSchema.parse({ ...item, url: null }).url).toBeNull();
    expect(ResearchMandateItemSchema.safeParse({ ...item, access: 'protetta', url: null }).success).toBe(true);
    expect(ResearchMandateItemSchema.safeParse({ ...item, url: 'http://example.org/work' }).success).toBe(true);
  });
  it('accepts terminal reports with empty markdown and zero cost', () => {
    for (const state of ['completed', 'failed', 'budget_exhausted']) {
      expect(ResearchMandateReportOutputSchema.safeParse({
        ...report, state, markdown: '', items: [], sources: [{ url: source.url, opened: false }],
        cost: { usd: 0, inputTokens: 0, outputTokens: 0, webCalls: 0, uncertain: true },
      }).success).toBe(true);
    }
  });
  it('rejects 41 items', () => {
    expect(ResearchMandateReportOutputSchema.safeParse({ ...report, items: Array.from({ length: 41 }, () => item) }).success).toBe(false);
  });
  it('rejects private access', () => {
    expect(ResearchMandateItemSchema.safeParse({ ...item, access: 'privata' }).success).toBe(false);
  });
  it.each(['javascript:alert(1)', 'ftp://example.org/work', 'not a URL', `https://example.org/${'x'.repeat(2000)}`])('rejects invalid URL %#', (url) => {
    expect(ResearchMandateItemSchema.safeParse({ ...item, url }).success).toBe(false);
    expect(ResearchMandateReportOutputSchema.safeParse({ ...report, sources: [{ ...source, url }] }).success).toBe(false);
  });
  it('rejects markdown of 200001 characters', () => {
    expect(ResearchMandateReportOutputSchema.safeParse({ ...report, markdown: 'x'.repeat(200001) }).success).toBe(false);
  });
  it.each([
    { state: 'queued' }, { state: 'running' }, { researchId: '' }, { researchId: 'x'.repeat(101) },
    { sources: Array.from({ length: 301 }, () => source) }, { sources: [{ ...source, title: 'x'.repeat(501) }] },
    { cost: { ...report.cost, usd: -1 } }, { cost: { ...report.cost, usd: Infinity } },
    { cost: { ...report.cost, inputTokens: -1 } }, { cost: { ...report.cost, outputTokens: 0.5 } },
    { cost: { ...report.cost, webCalls: Infinity } }, { cost: { ...report.cost, uncertain: 'yes' } },
  ])('rejects invalid report %#', (invalid) => {
    expect(ResearchMandateReportOutputSchema.safeParse({ ...report, ...invalid }).success).toBe(false);
  });
  it.each([
    { title: '' }, { title: 'x'.repeat(201) }, { where: '' }, { where: 'x'.repeat(201) },
    { why: '' }, { why: 'x'.repeat(601) },
  ])('rejects invalid item text %#', (invalid) => {
    expect(ResearchMandateItemSchema.safeParse({ ...item, ...invalid }).success).toBe(false);
  });

  const strictObjects = [
    ['quote input', ResearchMandateQuoteInputSchema, { model: start.model }],
    ['quote output', ResearchMandateQuoteOutputSchema, quote],
    ['start input', ResearchMandateStartInputSchema, start],
    ['start output', ResearchMandateStartOutputSchema, { researchId: 'r', state: 'queued', repeated: false }],
    ['item', ResearchMandateItemSchema, item],
    ['report input', ResearchMandateReportInputSchema, { researchId: 'r' }],
    ['report output', ResearchMandateReportOutputSchema, report],
    ['source', ResearchMandateReportOutputSchema.shape.sources.element, source],
    ['cost', ResearchMandateReportOutputSchema.shape.cost, report.cost],
  ] as const;
  it.each(strictObjects)('rejects an extra field in %s', (_name, schema, value) => {
    expect(schema.safeParse({ ...value, unexpected: true }).success).toBe(false);
  });
});
