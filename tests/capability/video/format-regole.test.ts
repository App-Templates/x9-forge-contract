/**
 * SUMMARY (7800) — mutations delegated to the gate, not executed by this worker:
 * - remove max(VIDEO_FORMAT_MAX_RULE_EXAMPLES): "refuses too many examples" must turn red;
 * - use z.object for the said request: "refuses said request with extra decidedBy" must turn red.
 * Choice: MAX_MEASURED_WORKS is 13; accept 13 examples and reject 14, preserving the shared limit.
 */
import { describe, expect, it } from 'vitest';
import {
  VIDEO_FORMAT_MAX_RULES,
  VIDEO_FORMAT_MAX_RULE_EXAMPLES,
  VIDEO_FORMAT_MAX_MEASURED_WORKS,
  VideoFormatRuleIdSchema,
  VideoFormatRuleSourceSchema,
  VideoFormatRuleStatusSchema,
  VideoFormatRuleStepSchema,
  VideoFormatRuleTargetSchema,
  VideoFormatRuleExampleSchema,
  VideoFormatMeasuredRuleSchema,
  VideoFormatSaidRuleSchema,
  VideoFormatRuleSchema,
  VideoFormatBibleCountsSchema,
  VideoFormatBibleSchema,
  VideoFormatSaidRuleRequestSchema,
  VideoFormatRuleDecisionSchema,
  VideoFormatRuleDecisionRequestSchema,
  VideoFormatBibleRefusalSchema,
  type VideoFormatMeasuredRule,
  type VideoFormatSaidRule,
  type VideoFormatBible,
  type VideoFormatSaidRuleRequest,
  type VideoFormatRuleDecisionRequest,
} from '../../../src/capability/video/index.js';

const at = '2026-12-15T10:00:00Z';
const example = { workId: 'nico-s1e1', span: { startS: 38, endS: 52 }, value: 14 };
const measured: VideoFormatMeasuredRule = {
  id: 'battuta-ogni', source: 'misurata', status: 'approvata',
  target: { form: 'controllo', step: 'copione' },
  examples: [example, { ...example, workId: 'nico-s1e2', value: 16 }],
  decidedBy: 'stefano', decidedAt: at,
  measure: 'battuta-ogni', unit: 'secondi', band: { min: 12, max: 18 },
};
const said: VideoFormatSaidRule = {
  id: 'chiusura', source: 'detta', status: 'proposta',
  target: { form: 'controllo', step: 'montaggio' }, examples: [],
  decidedBy: null, decidedAt: null,
  title: 'Close on the reaction', detail: null, unit: null, band: null,
  writtenBy: 'stefano', writtenAt: at,
};
const approvedSaid: VideoFormatSaidRule = {
  ...said, status: 'approvata', target: { form: 'campo-preset', field: 'shotDuration' },
  examples: [{ ...example, value: null }], decidedBy: 'stefano', decidedAt: at,
  unit: 'secondi', band: { min: 3, max: 6 },
};
const bible: VideoFormatBible = {
  formatId: 'a'.repeat(32), revision: 1, rules: [measured, said],
  counts: { total: 2, measured: 1, said: 1, proposed: 1, withExample: 1 }, composedAt: at,
};
const request: VideoFormatSaidRuleRequest = {
  title: said.title, detail: said.detail, target: said.target, unit: null, band: null,
  examples: [], writtenBy: said.writtenBy, baseRevision: 1,
};
const decision: VideoFormatRuleDecisionRequest = {
  decision: 'approva', decidedBy: 'stefano', baseRevision: 1,
};

describe('format bible rules', () => {
  it('accepts a measured approved rule with two examples', () => {
    expect(VideoFormatMeasuredRuleSchema.parse(measured)).toEqual(measured);
    expect(VideoFormatRuleSchema.parse(measured)).toEqual(measured);
  });

  it('accepts a proposed said rule without examples or numeric band', () => {
    expect(VideoFormatSaidRuleSchema.parse(said)).toEqual(said);
    expect(VideoFormatRuleSchema.parse(said)).toEqual(said);
  });

  it('accepts an approved said rule with an example and a preset field', () => {
    expect(VideoFormatRuleSchema.parse(approvedSaid)).toEqual(approvedSaid);
  });

  it('accepts the bible with both rules and counts', () => {
    expect(VideoFormatBibleSchema.parse(bible)).toEqual(bible);
  });

  it('accepts a said request without examples', () => {
    expect(VideoFormatSaidRuleRequestSchema.parse(request)).toEqual(request);
  });

  it('accepts an approval request', () => {
    expect(VideoFormatRuleDecisionRequestSchema.parse(decision)).toEqual(decision);
  });

  it.each([
    ['measured rule without measure', measured, 'measure'],
    ['said rule without writtenBy', said, 'writtenBy'],
  ] as const)('refuses %s', (_name, rule, field) => {
    const value: Record<string, unknown> = { ...rule };
    delete value[field];
    expect(VideoFormatRuleSchema.safeParse(value).success).toBe(false);
  });

  it.each([
    ['unknown control step', { form: 'controllo', step: 'ripresa' }],
    ['preset field with step', { form: 'campo-preset', field: 'shotDuration', step: 'copione' }],
    ['empty preset field', { form: 'campo-preset', field: '' }],
  ])('refuses target: %s', (_name, target) => {
    expect(VideoFormatRuleTargetSchema.safeParse(target).success).toBe(false);
    expect(VideoFormatRuleSchema.safeParse({ ...said, target }).success).toBe(false);
  });

  it('refuses an example with a traversal work id', () => {
    expect(VideoFormatRuleExampleSchema.safeParse({ ...example, workId: '../x' }).success).toBe(false);
  });

  it('refuses proposed as a source', () => {
    expect(VideoFormatRuleSchema.safeParse({ ...said, source: 'proposta' }).success).toBe(false);
    expect(VideoFormatRuleSourceSchema.safeParse('proposta').success).toBe(false);
  });

  it('accepts examples up to the shared measured works limit', () => {
    expect(VIDEO_FORMAT_MAX_RULE_EXAMPLES).toBe(VIDEO_FORMAT_MAX_MEASURED_WORKS);
    expect(VideoFormatRuleSchema.safeParse({
      ...measured, examples: Array.from({ length: VIDEO_FORMAT_MAX_RULE_EXAMPLES }, () => example),
    }).success).toBe(true);
  });

  it('refuses too many examples', () => {
    const examples = Array.from({ length: VIDEO_FORMAT_MAX_RULE_EXAMPLES + 1 }, () => example);
    expect(VideoFormatRuleSchema.safeParse({ ...measured, examples }).success).toBe(false);
    expect(VideoFormatRuleSchema.safeParse({ ...said, examples }).success).toBe(false);
    expect(VideoFormatSaidRuleRequestSchema.safeParse({ ...request, examples }).success).toBe(false);
  });

  it('refuses 201 rules', () => {
    expect(VIDEO_FORMAT_MAX_RULES).toBe(200);
    expect(VideoFormatBibleSchema.safeParse({
      ...bible, rules: Array.from({ length: 201 }, () => measured),
    }).success).toBe(false);
  });

  it('refuses said request with extra decidedBy', () => {
    expect(VideoFormatSaidRuleRequestSchema.safeParse({ ...request, decidedBy: 'stefano' }).success).toBe(false);
  });

  it('refuses postponed decision', () => {
    expect(VideoFormatRuleDecisionRequestSchema.safeParse({ ...decision, decision: 'rimanda' }).success).toBe(false);
    expect(VideoFormatRuleDecisionSchema.safeParse('rimanda').success).toBe(false);
  });

  it('refuses a bible without revision', () => {
    const value: Record<string, unknown> = { ...bible };
    delete value.revision;
    expect(VideoFormatBibleSchema.safeParse(value).success).toBe(false);
  });

  it.each(['misurata', 'detta'])('accepts source %s', (source) => {
    expect(VideoFormatRuleSourceSchema.parse(source)).toBe(source);
  });

  it.each([
    'format_sconosciuto', 'regola_sconosciuta', 'regola_senza_esempio', 'regola_gia_decisa',
    'esempio_fuori_opera', 'troppe_regole', 'revisione_cambiata', 'motore_non_disponibile',
  ])('accepts refusal %s', (refusal) => {
    expect(VideoFormatBibleRefusalSchema.parse(refusal)).toBe(refusal);
  });

  it.each(['proposta', 'approvata', 'scartata'])('accepts status %s', (status) => {
    expect(VideoFormatRuleStatusSchema.parse(status)).toBe(status);
  });

  it.each(['copione', 'montaggio'])('accepts step %s', (step) => {
    expect(VideoFormatRuleStepSchema.parse(step)).toBe(step);
  });

  it.each(['approva', 'scarta'])('accepts decision %s', (value) => {
    expect(VideoFormatRuleDecisionSchema.parse(value)).toBe(value);
  });

  it.each(['', '../x', 'Uppercase', 'a'.repeat(65)])('refuses rule id %s', (id) => {
    expect(VideoFormatRuleIdSchema.safeParse(id).success).toBe(false);
  });

  it.each(['total', 'measured', 'said', 'proposed', 'withExample'] as const)('refuses negative count %s', (field) => {
    expect(VideoFormatBibleCountsSchema.safeParse({ ...bible.counts, [field]: -1 }).success).toBe(false);
  });
});
