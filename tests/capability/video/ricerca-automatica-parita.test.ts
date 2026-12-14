/**
 * SUMMARY 8894: version 1.337.0; commit is assigned by the gate (no worker commit).
 * Acceptance, type checks and mutations are delegated to the gate, not run here.
 * Mutation 1: VIDEO_REGIA_RICERCA_MAX_WORKS = 41 -> shared limits test fails.
 * Mutation 2: Astra minimumUsd = z.number() -> engine corpus case
 * "tariff with zero minimum" fails; restore both mutations before committing.
 * Model trimming and regia HTTP-only URLs are intentional boundary restrictions.
 * pnpm build passed via qrun; targeted shared-limits case passed (1/1).
 * SHA-256 (shasum -a 256):
 * dist/python/x9_forge_contracts_capabilities.py:
 * a07b06b09f53a4a18689e1437157060acef4088de1bbc5cab1814d7972f9eeee
 * src/capability/ricerca/mandato.ts:
 * 44655c7b14851906ad06f1991e13927df52903df8deed98116b7d0624b70208d
 * src/capability/video/regia-ricerca.ts:
 * db08eba3d57660295fa76863e5865a23be561c487923967eb04b636853acb14f
 * src/http/endpoints/internal-dev-regia-ricerca.ts:
 * 2782a56ebea871f384c72ca8925ba34919d98d634157aeffba5e432cc7846b78
 */
import { describe, expect, it } from 'vitest';
import type { z } from 'zod';
import * as mandate from '../../../src/capability/ricerca/mandato.js';
import * as ricerca from '../../../src/capability/ricerca/index.js';
import * as research from '../../../src/capability/ricerca/research.js';
import { CapabilityModelIdSchema } from '../../../src/capability/ricerca/agent-config.js';
import * as regia from '../../../src/capability/video/regia-ricerca.js';
import * as video from '../../../src/capability/video/index.js';
import * as routes from '../../../src/http/endpoints/internal-dev-regia-ricerca.js';
import * as endpoints from '../../../src/http/endpoints/index.js';

function parity(copy: z.ZodType, original: z.ZodType, accepted: unknown[], rejected: unknown[]) {
  for (const [samples, expected] of [[accepted, true], [rejected, false]] as const) {
    for (const sample of samples) {
      const actual = copy.safeParse(sample);
      const canonical = original.safeParse(sample);
      expect(actual.success, JSON.stringify(sample)).toBe(expected);
      expect(canonical.success, JSON.stringify(sample)).toBe(expected);
      if (actual.success && canonical.success) expect(actual.data).toEqual(canonical.data);
    }
  }
}

const source = { url: 'https://example.org/sitcom', title: 'Sitcom references', opened: true };
const cost = { usd: 1.8, inputTokens: 80000, outputTokens: 9000, webCalls: 31, uncertain: false };
const work = {
  id: 'sitcom-uno', title: 'Brooklyn Nine-Nine', whereToWatch: 'Official streaming catalogue',
  why: 'Recurring ensemble conflicts in a stable set.', access: 'pubblica',
  url: 'https://example.org/works/brooklyn-nine-nine',
};

describe('automatic research portable copies: canonical parity', () => {
  it('preserves research ids and states', () => {
    parity(mandate.ResearchMandateIdSchema, research.ResearchIdSchema,
      ['research-astra', 'x', 'x'.repeat(100)], ['', 'x'.repeat(101), 7, null]);
    parity(mandate.ResearchMandateStateSchema, research.ResearchStateSchema,
      ['queued', 'running', 'completed', 'failed', 'budget_exhausted'], ['cancelled', '', null, 1]);
  });

  it('preserves sources and costs, including strict keys and numeric boundaries', () => {
    parity(mandate.ResearchMandateSourceSchema, research.ResearchSourceSchema,
      [source, { url: 'http://example.org', opened: false }, { ...source, title: '' },
        { ...source, title: 'x'.repeat(500) }],
      [{ ...source, title: 'x'.repeat(501) }, { ...source, opened: 'true' },
        { url: source.url }, { ...source, url: 'file:///tmp/work' }, { ...source, extra: true }]);
    parity(mandate.ResearchMandateCostSchema, research.ResearchCostSchema,
      [cost, { usd: 0, inputTokens: 0, outputTokens: 0, webCalls: 0, uncertain: true }],
      [null, { ...cost, extra: true }, { ...cost, uncertain: undefined }, { ...cost, uncertain: 0 },
        ...['usd', 'inputTokens', 'outputTokens', 'webCalls'].flatMap(key =>
          [-1, Infinity, NaN, undefined].map(value => ({ ...cost, [key]: value }))),
        ...['inputTokens', 'outputTokens', 'webCalls'].map(key => ({ ...cost, [key]: 0.5 }))]);
  });

  it('preserves model identifiers in the canonical domain and trims at the mandate boundary', () => {
    parity(mandate.ResearchMandateModelSchema, CapabilityModelIdSchema,
      ['gpt-6-astra', 'x', 'x'.repeat(100)], ['', 'x'.repeat(101), 3, null]);
    expect(mandate.ResearchMandateModelSchema.parse(' gpt-6-astra ')).toBe('gpt-6-astra');
    expect(mandate.ResearchMandateModelSchema.safeParse('   ').success).toBe(false);
  });

  it('preserves research work addresses and their maximum length', () => {
    const url = 'https://example.org/';
    parity(mandate.ResearchMandateItemSchema.shape.url.unwrap(), research.WebUrlSchema,
      [url, 'http://example.org/sitcom?q=1#cast', url + 'a'.repeat(2000 - url.length)],
      ['', 'not a URL', 'javascript:alert(1)', 'file:///tmp/work', 'ftp://example.org/work',
        url + 'a'.repeat(2001 - url.length), null]);
  });

  it('preserves format ids, mandate digests and proposed work keys', () => {
    parity(regia.VideoRegiaRicercaRequestSchema.shape.formatId, video.VideoFormatIdSchema,
      ['a'.repeat(32), '0'.repeat(32)], ['', 'a'.repeat(31), 'a'.repeat(33), 'A'.repeat(32), null]);
    parity(regia.VideoRegiaRicercaRequestSchema.shape.mandateDigest, video.VideoFormatDigestSchema,
      ['a'.repeat(64), '0'.repeat(64)], ['', 'a'.repeat(63), 'a'.repeat(65), 'A'.repeat(64), null]);
    expect(Object.keys(regia.VideoRegiaRicercaWorkSchema.shape).sort())
      .toEqual(Object.keys(video.VideoFormatReportWorkSchema.shape).sort());
    parity(regia.VideoRegiaRicercaWorkSchema, video.VideoFormatReportWorkSchema,
      [work, { ...work, access: 'protetta', url: null }, { ...work, url: 'http://example.org' },
        { ...work, id: 'a'.repeat(64), title: 'a'.repeat(200), whereToWatch: 'a'.repeat(200), why: 'a'.repeat(600) }],
      [{ ...work, extra: true }, { ...work, access: 'privata' },
        ...Object.keys(work).map(key => ({ ...work, [key]: undefined })),
        ...['id', 'title', 'whereToWatch', 'why'].map(key => ({ ...work, [key]: '' })),
        { ...work, id: 'A' }, { ...work, id: 'a'.repeat(65) }, { ...work, title: 'a'.repeat(201) },
        { ...work, whereToWatch: 'a'.repeat(201) }, { ...work, why: 'a'.repeat(601) },
        { ...work, url: 'not a URL' }, { ...work, url: 'https://example.org/' + 'a'.repeat(2000) }]);
    expect(regia.VideoRegiaRicercaWorkSchema.safeParse({ ...work, url: 'ftp://example.org/work' }).success).toBe(false);
  });

  it('preserves shared limits and both 16000-character mandate ceilings', () => {
    expect(regia.VIDEO_REGIA_RICERCA_MAX_WORKS).toBe(video.VIDEO_FORMAT_MAX_PROPOSED_WORKS);
    expect(regia.VIDEO_REGIA_RICERCA_REPORT_MAX_CHARS).toBe(video.VIDEO_FORMAT_REPORT_MAX_CHARS);
    expect(mandate.RICERCA_MANDATE_MAX_CHARS).toBe(16000);
    expect(regia.VIDEO_REGIA_RICERCA_MANDATE_MAX_CHARS).toBe(16000);
    parity(mandate.ResearchMandateSchema, regia.VideoRegiaRicercaRequestSchema.shape.mandate,
      ['x', 'x'.repeat(16000)], ['', 'x'.repeat(16001)]);
    expect(regia.VideoRegiaRicercaWorksDocumentSchema.safeParse({ works: Array(40).fill(work), sources: [] }).success).toBe(true);
    expect(regia.VideoRegiaRicercaWorksDocumentSchema.safeParse({ works: Array(41).fill(work), sources: [] }).success).toBe(false);
  });

  it('exports every portable name and keeps mandate service tools outside model tools', () => {
    const researchExports: Record<string, unknown> = ricerca;
    const videoExports: Record<string, unknown> = video;
    const endpointExports: Record<string, unknown> = endpoints;
    for (const [name, value] of Object.entries(mandate)) expect(researchExports[name], name).toBe(value);
    for (const [name, value] of Object.entries(regia)) expect(videoExports[name], name).toBe(value);
    for (const [name, value] of Object.entries(routes)) expect(endpointExports[name], name).toBe(value);
    expect(Object.values(ricerca.RICERCA_MANDATE_TOOLS)).toHaveLength(3);
    for (const name of Object.values(ricerca.RICERCA_MANDATE_TOOLS)) {
      expect(Object.values(ricerca.RICERCA_TOOLS)).not.toContain(name);
    }
    expect(video.VIDEO_FORMAT_ASTRA_MODEL).toBe('gpt-6-astra');
    expect(video.VideoFormatAstraTariffSchema.safeParse({
      tariffDate: '2026-12-14', confirmed: false, minimumUsd: 0.4,
    }).success).toBe(true);
  });
});
