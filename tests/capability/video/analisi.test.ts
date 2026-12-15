/**
 * SUMMARY — mutations delegated to the gate:
 * - M1 `analyses: z.array(z.string())` in the model: "model with unknown analysis" must turn red.
 * - M2 `workId: z.string()` (format-video.test.ts); M3 `failure: z.string().nullable()` (same file).
 */
import { describe, expect, it } from 'vitest';
import {
  VideoAnalysisCatalogSchema,
  VideoAnalysisIdSchema,
  VideoAnalysisMeasureSchema,
  VideoAnalysisProfileSchema,
  VideoAnalysisProfileChoiceSchema,
  VideoAnalysisProfileRequestSchema,
  VideoAnalysisRefusalSchema,
  VideoFormatWorkMeasuresSchema,
} from '../../../src/capability/video/index.js';

const analysis = {
  id: 'ritmo-immagine',
  name: 'Ritmo dell’immagine',
  summary: 'Quanto durano i piani.',
  appliesTo: 'tutti',
  source: 'immagine',
  paid: false,
  ready: true,
  tracks: [],
  measures: [],
  compared: ['durata-media-piani'],
};
const profile = { id: 'base', version: 1, name: 'Base', summary: 'Le analisi di base.', analyses: ['ritmo-immagine'] };
const catalog = { analyses: [analysis], profiles: [profile] };

describe('analyses set', () => {
  it('has 17 distinct ids', () => {
    expect(VideoAnalysisIdSchema.options).toHaveLength(17);
    expect(new Set(VideoAnalysisIdSchema.options).size).toBe(17);
  });

  it('measures are the keys of a measured work', () => {
    expect([...VideoAnalysisMeasureSchema.options].sort()).toEqual(Object.keys(VideoFormatWorkMeasuresSchema.shape).sort());
  });

  it('accepts a small catalog', () => {
    expect(VideoAnalysisCatalogSchema.safeParse(catalog).success).toBe(true);
  });

  it('refuses an unknown analysis id', () => {
    const bad = { ...catalog, analyses: [{ ...analysis, id: 'microespressioni' }] };
    expect(VideoAnalysisCatalogSchema.safeParse(bad).success).toBe(false);
  });

  it('refuses an unknown measure', () => {
    const bad = { ...catalog, analyses: [{ ...analysis, measures: ['sopracciglia'] }] };
    expect(VideoAnalysisCatalogSchema.safeParse(bad).success).toBe(false);
  });

  it('refuses a model with unknown analysis', () => {
    expect(VideoAnalysisProfileSchema.safeParse({ ...profile, analyses: ['microespressioni'] }).success).toBe(false);
    expect(VideoAnalysisCatalogSchema.safeParse({ ...catalog, profiles: [{ ...profile, analyses: ['x'] }] }).success).toBe(false);
  });

  it('refuses a model without analyses', () => {
    expect(VideoAnalysisProfileSchema.safeParse({ ...profile, analyses: [] }).success).toBe(false);
  });

  it('refuses empty profiles', () => {
    expect(VideoAnalysisCatalogSchema.safeParse({ ...catalog, profiles: [] }).success).toBe(false);
  });

  it('refuses extra fields', () => {
    expect(VideoAnalysisCatalogSchema.safeParse({ ...catalog, extra: 1 }).success).toBe(false);
    expect(VideoAnalysisCatalogSchema.safeParse({ ...catalog, analyses: [{ ...analysis, extra: 1 }] }).success).toBe(false);
  });

  it('checks the choice, the request and the refusal', () => {
    expect(VideoAnalysisProfileRequestSchema.safeParse({ profile: { id: 'base', version: 1 } }).success).toBe(true);
    expect(VideoAnalysisProfileRequestSchema.safeParse({ profile: { id: 'Base', version: 1 } }).success).toBe(false);
    expect(VideoAnalysisProfileChoiceSchema.safeParse({ profile: { id: 'base', version: 1 } }).success).toBe(false);
    expect(VideoAnalysisRefusalSchema.safeParse('profilo_sconosciuto').success).toBe(true);
    expect(VideoAnalysisRefusalSchema.safeParse('altro').success).toBe(false);
  });
});
