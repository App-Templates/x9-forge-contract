/**
 * SUMMARY — mutations delegated to the gate:
 * - M1 `analyses: z.array(z.string())` (analisi.ts);
 * - M2 `workId: z.string()`: "workId only video" must turn red;
 * - M3 `failure: z.string().nullable()`: "failure only from the list" must turn red.
 */
import { describe, expect, it } from 'vitest';
import {
  VIDEO_MEASURED_MAX_VIDEOS,
  VideoFormatMeasureStatusSchema,
  VideoMeasuredVideoCreateRequestSchema,
  VideoMeasuredVideoListSchema,
  VideoMeasuredVideoSchema,
  VideoMeasuredVideoStateSchema,
} from '../../../src/capability/video/index.js';

const fromLink = { requestedBy: 'user-1', title: 'Un video', source: { kind: 'link', url: 'https://example.com/v' } };
const fromFile = { requestedBy: 'user-1', title: 'Un file', source: { kind: 'file' } };
const profile = { id: 'base', version: 1 };

const video = {
  id: 'a'.repeat(32),
  identity: { tenantId: 'tenant-1', ownerId: 'owner-1', agentId: 'agent-1' },
  title: 'Un video',
  workId: 'video',
  selectionRevision: 1,
  source: { kind: 'file' },
  profile,
  state: 'attesa-file',
  failure: null,
  durationSeconds: null,
  spentUsd: 0,
  createdAt: '2026-12-15T10:00:00Z',
  updatedAt: '2026-12-15T10:00:00Z',
};
const ok = (v: unknown) => VideoMeasuredVideoSchema.safeParse(v).success;

describe('measured video creation', () => {
  const parse = (v: unknown) => VideoMeasuredVideoCreateRequestSchema.safeParse(v).success;

  it('accepts a link and a file, with and without model', () => {
    expect(parse(fromLink)).toBe(true);
    expect(parse(fromFile)).toBe(true);
    expect(parse({ ...fromLink, profile })).toBe(true);
    expect(parse({ ...fromFile, profile })).toBe(true);
  });

  it.each(['ftp://example.com/v', 'file:///etc/passwd', 'testo', 'https://exa mple.com/v', ''])('refuses link %s', (url) => {
    expect(parse({ ...fromLink, source: { kind: 'link', url } })).toBe(false);
  });

  it('refuses a link without url and a file with url', () => {
    expect(parse({ ...fromLink, source: { kind: 'link' } })).toBe(false);
    expect(parse({ ...fromFile, source: { kind: 'file', url: 'https://example.com/v' } })).toBe(false);
  });

  it('checks the title length', () => {
    expect(parse({ ...fromLink, title: '' })).toBe(false);
    expect(parse({ ...fromLink, title: 'a'.repeat(120) })).toBe(true);
    expect(parse({ ...fromLink, title: 'a'.repeat(121) })).toBe(false);
  });

  it('refuses a tenant in the body', () => {
    expect(parse({ ...fromLink, tenantId: 'tenant-1' })).toBe(false);
  });
});

describe('measured video', () => {
  it('accepts a video', () => {
    expect(ok(video)).toBe(true);
  });

  it('workId only video', () => {
    expect(ok({ ...video, workId: 'altro' })).toBe(false);
  });

  it('states are the three new ones plus the measure ones', () => {
    expect([...VideoMeasuredVideoStateSchema.options]).toEqual([
      'attesa-file', 'in-scarico', 'scarico-fallito', ...VideoFormatMeasureStatusSchema.options,
    ]);
    expect(ok({ ...video, state: 'misurata' })).toBe(true);
    expect(ok({ ...video, state: 'boh' })).toBe(false);
  });

  it('failure only from the list', () => {
    expect(ok({ ...video, state: 'scarico-fallito', failure: 'tempo_scaduto' })).toBe(true);
    expect(ok({ ...video, state: 'scarico-fallito', failure: 'inventato' })).toBe(false);
  });

  it('refuses negative spend and extra fields', () => {
    expect(ok({ ...video, spentUsd: -1 })).toBe(false);
    expect(ok({ ...video, extra: 1 })).toBe(false);
  });

  it('bounds the list at 50 videos', () => {
    const list = (n: number) => ({ videos: Array.from({ length: n }, () => video) });
    expect(VIDEO_MEASURED_MAX_VIDEOS).toBe(50);
    expect(VideoMeasuredVideoListSchema.safeParse(list(50)).success).toBe(true);
    expect(VideoMeasuredVideoListSchema.safeParse(list(51)).success).toBe(false);
  });
});
