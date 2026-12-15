import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CapabilityAgentScopeSchema } from '../../../src/capability/capability-call-identity.js';
import { VideoEngineIdSchema, VideoEngineRevisionSchema } from '../../../src/capability/video/engine.js';
import {
  VIDEO_FORMAT_MAX_FORMATS,
  VIDEO_FORMAT_BRIEF_MAX_CHARS,
  VIDEO_FORMAT_MANDATE_MAX_SECTIONS,
  VIDEO_FORMAT_MANDATE_SECTION_MAX_CHARS,
  VideoFormatIdSchema,
  VideoFormatScopeQuerySchema,
  VideoFormatDigestSchema,
  VideoFormatStepSchema,
  VideoFormatStepStateSchema,
  VideoAnalysisProfileRefSchema,
  VideoFormatCreateRequestSchema,
  VideoFormatBriefDocumentSchema,
  VideoFormatBriefSchema,
  VideoFormatMandateSectionSchema,
  VideoFormatMandateTemplateSchema,
  VideoFormatMandateSchema,
  VideoFormatCountsSchema,
  VideoFormatSchema,
  VideoFormatListSchema,
  VideoFormatRefusalSchema,
  VideoLongDraftSchema,
  VideoLongStepStatusSchema,
  type VideoFormat,
  type VideoFormatBrief,
  type VideoFormatMandate,
} from '../../../src/capability/video/index.js';

const identity = { tenantId: 'tenant-1', ownerId: 'owner-1', agentId: 'agent-1' };
const timestamp = '2026-12-14T10:00:00Z';
const creation = { requestedBy: 'stefano', name: 'Sitcom di Nico' };
const brief: VideoFormatBrief = {
  revision: 2,
  text: 'Una sitcom con Nico: studiare personaggi, tempi comici e luoghi ricorrenti.',
  writtenBy: 'stefano',
  writtenAt: timestamp,
};
const document = { text: brief.text, baseRevision: null };
const mandate: VideoFormatMandate = {
  revision: 3,
  briefRevision: 2,
  template: { id: 'mandato-tipo-storia', version: 1 },
  sections: [
    { title: 'Personaggi', body: 'Studiare i rapporti fra i protagonisti.' },
    { title: 'Tempi', body: 'Misurare la preparazione e la risoluzione delle battute.' },
    { title: 'Luoghi', body: 'Confrontare gli ambienti ricorrenti.' },
  ],
  digest: 'a1'.repeat(32),
  composedAt: timestamp,
};
const beforeBrief: VideoFormat = {
  id: 'a'.repeat(32),
  identity,
  name: creation.name,
  brief: null,
  mandate: null,
  steps: [
    { step: 'brief', status: 'da-fare' },
    { step: 'ricerche', status: 'da-fare' },
    { step: 'opere', status: 'da-fare' },
    { step: 'misure', status: 'da-fare' },
    { step: 'bibbia', status: 'da-fare' },
  ],
  counts: { worksStudied: 0, minutesMeasured: 0, rulesWithMeasuredSource: 0, rulesTotal: 0 },
  spentUsd: 0,
  createdAt: timestamp,
  updatedAt: timestamp,
};
const format: VideoFormat = {
  ...beforeBrief,
  id: 'b'.repeat(32),
  brief,
  mandate,
  steps: beforeBrief.steps.map((state) => state.step === 'brief' ? { ...state, status: 'approvato' } : state),
  counts: { worksStudied: 4, minutesMeasured: 123.5, rulesWithMeasuredSource: 9, rulesTotal: 14 },
  spentUsd: 11.6,
};

// SUMMARY: mutation probes belong to the acceptance gate and have not been run here.
// Removing mandate.nullable() must fail "accepts a format before the brief".
// Changing steps.min(5) to min(4) must fail "rejects 4 steps".
// SUMMARY 7930: acceptance, types and mutations are delegated to the gate, not run here.
// M3: remove profile from creation; the chosen analysis model case must fail, then restore it.
describe('video format brief and mandate', () => {
  it('keeps the shape of the mandate template for the chosen analysis model, and never requires it', () => {
    const profile = { id: 'stand-up', version: 1 };
    for (const [value, expected] of [
      [profile, true],
      [{ id: 'Stand up', version: 1 }, false],
      [{ id: 'stand-up', version: 0 }, false],
      [{ id: 'stand-up' }, false],
    ] as const) {
      expect(VideoAnalysisProfileRefSchema.safeParse(value).success).toBe(expected);
      expect(VideoFormatMandateTemplateSchema.safeParse(value).success).toBe(expected);
    }
    expect(VideoFormatCreateRequestSchema.parse(creation)).toEqual(creation);
    expect(VideoFormatCreateRequestSchema.parse({ ...creation, profile })).toEqual({ ...creation, profile });
    expect(VideoFormatCreateRequestSchema.safeParse({ ...creation, profile: 'stand-up' }).success).toBe(false);
    expect(VideoFormatSchema.parse(beforeBrief)).toEqual(beforeBrief);
    expect(VideoFormatSchema.parse({ ...format, profile })).toEqual({ ...format, profile });
  });

  it('accepts a format before the brief', () => {
    expect(VideoFormatSchema.parse(beforeBrief)).toEqual(beforeBrief);
  });

  it('accepts a brief and mandate revision 3 with three sections and a valid digest', () => {
    expect(VideoFormatSchema.parse(format)).toEqual(format);
    expect(VideoFormatListSchema.parse({ formats: [beforeBrief, format] })).toEqual({ formats: [beforeBrief, format] });
  });

  it('accepts creation before the brief', () => {
    expect(VideoFormatCreateRequestSchema.parse(creation)).toEqual(creation);
  });

  it.each([null, 2])('accepts brief base revision %s', (baseRevision) => {
    const input = { ...document, baseRevision };
    expect(VideoFormatBriefDocumentSchema.parse(input)).toEqual(input);
  });

  it('exports limits, ordered steps and the original shared schemas', () => {
    expect(VIDEO_FORMAT_MAX_FORMATS).toBe(50);
    expect(VIDEO_FORMAT_BRIEF_MAX_CHARS).toBe(6000);
    expect(VIDEO_FORMAT_MANDATE_MAX_SECTIONS).toBe(20);
    expect(VIDEO_FORMAT_MANDATE_SECTION_MAX_CHARS).toBe(4000);
    expect(VideoFormatStepSchema.options).toEqual(['brief', 'ricerche', 'opere', 'misure', 'bibbia']);
    expect(VideoFormatIdSchema).toBe(VideoEngineIdSchema);
    expect(VideoFormatScopeQuerySchema).toBe(CapabilityAgentScopeSchema);
    expect(VideoFormatDigestSchema).toBe(VideoLongDraftSchema.shape.digest);
    expect(VideoFormatStepStateSchema.shape.status).toBe(VideoLongStepStatusSchema);
    expect(VideoFormatBriefSchema.shape.revision).toBe(VideoEngineRevisionSchema);
    expect(VideoFormatMandateSchema.shape.revision).toBe(VideoEngineRevisionSchema);
    expect(VideoFormatMandateSchema.shape.briefRevision).toBe(VideoEngineRevisionSchema);
    expect(VideoFormatScopeQuerySchema.parse(identity)).toEqual(identity);
  });

  it.each(['a'.repeat(31), 'A'.repeat(32)])('rejects invalid format id %s', (id) => {
    expect(VideoFormatSchema.safeParse({ ...format, id }).success).toBe(false);
  });

  it.each([
    { ownerId: identity.ownerId, agentId: identity.agentId },
    { ...identity, userId: 'user-1' },
  ])('rejects invalid identity %#', (invalidIdentity) => {
    expect(VideoFormatSchema.safeParse({ ...format, identity: invalidIdentity }).success).toBe(false);
    expect(VideoFormatScopeQuerySchema.safeParse(invalidIdentity).success).toBe(false);
  });

  it.each(['', 'n'.repeat(121)])('rejects invalid name %#', (name) => {
    expect(VideoFormatSchema.safeParse({ ...format, name }).success).toBe(false);
    expect(VideoFormatCreateRequestSchema.safeParse({ ...creation, name }).success).toBe(false);
  });

  it.each(['', 'b'.repeat(6001)])('rejects invalid brief text %#', (text) => {
    expect(VideoFormatBriefSchema.safeParse({ ...brief, text }).success).toBe(false);
    expect(VideoFormatBriefDocumentSchema.safeParse({ ...document, text }).success).toBe(false);
  });

  it('rejects base revision zero', () => {
    expect(VideoFormatBriefDocumentSchema.safeParse({ ...document, baseRevision: 0 }).success).toBe(false);
  });

  it.each([4, 6])('rejects %s steps', (length) => {
    const steps = length === 4 ? format.steps.slice(0, 4) : [...format.steps, format.steps[0]];
    expect(VideoFormatSchema.safeParse({ ...format, steps }).success).toBe(false);
  });

  it('rejects the unknown scaletta step', () => {
    expect(VideoFormatStepStateSchema.safeParse({ step: 'scaletta', status: 'da-fare' }).success).toBe(false);
  });

  it('rejects the unknown fatto status', () => {
    expect(VideoFormatStepStateSchema.safeParse({ step: 'brief', status: 'fatto' }).success).toBe(false);
  });

  it.each([0, 21])('rejects %s mandate sections', (length) => {
    const sections = Array.from({ length }, () => mandate.sections[0]);
    expect(VideoFormatMandateSchema.safeParse({ ...mandate, sections }).success).toBe(false);
  });

  it.each([
    { title: '' }, { title: 't'.repeat(121) },
    { body: '' }, { body: 'b'.repeat(4001) },
  ])('rejects invalid mandate section %#', (invalid) => {
    expect(VideoFormatMandateSectionSchema.safeParse({ ...mandate.sections[0], ...invalid }).success).toBe(false);
  });

  it.each([
    { id: 'Mandato_Tipo' }, { id: '' }, { id: 'a'.repeat(65) },
    { version: 0 }, { version: 1.5 },
  ])('rejects invalid mandate template %#', (invalid) => {
    expect(VideoFormatMandateTemplateSchema.safeParse({ ...mandate.template, ...invalid }).success).toBe(false);
  });

  it.each(['abc', 'A'.repeat(64)])('rejects invalid digest %s', (digest) => {
    expect(VideoFormatMandateSchema.safeParse({ ...mandate, digest }).success).toBe(false);
  });

  it.each([
    { minutesMeasured: -1 }, { minutesMeasured: Infinity },
    { worksStudied: 1.5 }, { worksStudied: -1 },
    { rulesWithMeasuredSource: -1 }, { rulesWithMeasuredSource: 1.5 },
    { rulesTotal: -1 }, { rulesTotal: 1.5 },
  ])('rejects invalid counts %#', (invalid) => {
    expect(VideoFormatCountsSchema.safeParse({ ...format.counts, ...invalid }).success).toBe(false);
  });

  it.each([-0.01, Infinity, NaN])('rejects invalid spent USD %s', (spentUsd) => {
    expect(VideoFormatSchema.safeParse({ ...format, spentUsd }).success).toBe(false);
  });

  it('rejects 51 formats', () => {
    expect(VideoFormatListSchema.safeParse({ formats: Array.from({ length: 51 }, () => format) }).success).toBe(false);
  });

  it.each([
    { revision: 0 }, { revision: 1.5 },
    { writtenBy: '' }, { writtenBy: 'w'.repeat(257) },
    { writtenAt: '' }, { writtenAt: 't'.repeat(41) },
  ])('rejects invalid saved brief metadata %#', (invalid) => {
    expect(VideoFormatBriefSchema.safeParse({ ...brief, ...invalid }).success).toBe(false);
  });

  it.each([
    { revision: 0 }, { briefRevision: 0 },
    { composedAt: '' }, { composedAt: 't'.repeat(41) },
  ])('rejects invalid mandate metadata %#', (invalid) => {
    expect(VideoFormatMandateSchema.safeParse({ ...mandate, ...invalid }).success).toBe(false);
  });

  it.each(['', 'r'.repeat(257)])('rejects invalid requester %#', (requestedBy) => {
    expect(VideoFormatCreateRequestSchema.safeParse({ ...creation, requestedBy }).success).toBe(false);
  });

  it.each([
    { createdAt: '' }, { createdAt: 't'.repeat(41) },
    { updatedAt: '' }, { updatedAt: 't'.repeat(41) },
  ])('rejects invalid format timestamps %#', (invalid) => {
    expect(VideoFormatSchema.safeParse({ ...format, ...invalid }).success).toBe(false);
  });

  it.each([
    ['format', VideoFormatSchema, format],
    ['brief', VideoFormatBriefSchema, brief],
    ['mandate', VideoFormatMandateSchema, mandate],
    ['section', VideoFormatMandateSectionSchema, mandate.sections[0]],
    ['template', VideoFormatMandateTemplateSchema, mandate.template],
    ['counts', VideoFormatCountsSchema, format.counts],
    ['step', VideoFormatStepStateSchema, format.steps[0]],
    ['creation', VideoFormatCreateRequestSchema, creation],
    ['brief document', VideoFormatBriefDocumentSchema, document],
    ['list', VideoFormatListSchema, { formats: [format] }],
  ] as const)('rejects an extra field in %s', (_name, schema, value) => {
    expect(schema.safeParse({ ...value, extra: true }).success).toBe(false);
  });

  it('accepts inclusive field and list boundaries', () => {
    expect(VideoFormatCreateRequestSchema.safeParse({ requestedBy: 'r'.repeat(256), name: 'n'.repeat(120) }).success).toBe(true);
    expect(VideoFormatBriefSchema.safeParse({ ...brief, text: 'b'.repeat(6000), writtenBy: 'w'.repeat(256), writtenAt: 't'.repeat(40) }).success).toBe(true);
    expect(VideoFormatBriefDocumentSchema.safeParse({ ...document, text: 'b'.repeat(6000) }).success).toBe(true);
    expect(VideoFormatMandateSectionSchema.safeParse({ title: 't'.repeat(120), body: 'b'.repeat(4000) }).success).toBe(true);
    expect(VideoFormatMandateTemplateSchema.safeParse({ id: 'a'.repeat(64), version: 1 }).success).toBe(true);
    for (const length of [1, 20]) {
      expect(VideoFormatMandateSchema.safeParse({ ...mandate, sections: Array.from({ length }, () => mandate.sections[0]), composedAt: 't'.repeat(40) }).success).toBe(true);
    }
    expect(VideoFormatSchema.safeParse({ ...format, name: 'n'.repeat(120), createdAt: 't'.repeat(40), updatedAt: 't'.repeat(40) }).success).toBe(true);
    for (const length of [0, 50]) {
      expect(VideoFormatListSchema.safeParse({ formats: Array.from({ length }, () => format) }).success).toBe(true);
    }
  });

  it('exports the six refusal reasons', () => {
    expect(VideoFormatRefusalSchema.options).toEqual([
      'format_sconosciuto', 'brief_mancante', 'revisione_cambiata',
      'mandato_tipo_mancante', 'troppi_format', 'motore_non_disponibile',
    ]);
    expect(VideoFormatRefusalSchema.safeParse('errore').success).toBe(false);
  });

  it('keeps object schemas composable and free of custom refinements', () => {
    expect(VideoFormatSchema.pick({ id: true }).parse({ id: format.id })).toEqual({ id: format.id });
    expect(VideoFormatBriefDocumentSchema.omit({ baseRevision: true }).parse({ text: brief.text })).toEqual({ text: brief.text });
    const source = readFileSync(new URL('../../../src/capability/video/format-brief.ts', import.meta.url), 'utf8');
    expect(source).not.toContain('.refine(');
    expect(source).not.toContain('.superRefine(');
  });
});
