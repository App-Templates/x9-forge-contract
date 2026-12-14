/**
 * SUMMARY — mutations to run by hand (then restore, never commit):
 * 1. mandate limit 16001 instead of 16000 → «rejects a mandate of 16001 characters» is red;
 * 2. `worksFile` made optional → «rejects delivered without worksFile» is red;
 * 3. open path equal to `/internal/dev/regia` → «uses paths different from the video regia» is red.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  VIDEO_REGIA_RICERCA_FILE,
  VIDEO_REGIA_RICERCA_WORKS_FILE,
  VideoRegiaRicercaRequestSchema,
  VideoRegiaRicercaResultSchema,
  VideoRegiaRicercaWorksDocumentSchema,
} from '../../../src/capability/video/regia-ricerca.js';
import {
  internalDevRegiaRicercaOpenContract,
  internalDevRegiaRicercaResultContract,
  internalDevRegiaRicercaResultPath,
} from '../../../src/http/endpoints/internal-dev-regia-ricerca.js';
import {
  internalDevRegiaOpenContract,
  internalDevRegiaResultContract,
} from '../../../src/http/endpoints/internal-dev-regia.js';
import { VideoRegiaResultSchema } from '../../../src/capability/video/regia.js';

const identity = { tenantId: 'tenant-a', ownerId: 'owner-a', agentId: 'x9' };
const request = { identity, formatId: 'a'.repeat(32), mandate: 'Cerca sitcom simili', mandateDigest: '0'.repeat(64) };
const file = (path: string) => ({ path, sha256: 'b'.repeat(64), sizeBytes: 10 });
const work = { id: 'sitcom-uno', title: 'Sitcom', whereToWatch: 'RaiPlay', why: 'Ritmo', access: 'pubblica', url: 'https://example.com/a' };
const source = { url: 'https://example.com/s', title: 'Fonte' };
const head = { regiaId: 7, repo: 'App-Templates/officina-video', branch: 'consegna/7', commit: 'c'.repeat(40), link: 'https://github.com/App-Templates/officina-video' };
const delivered = {
  status: 'delivered',
  ...head,
  markdown: '# Rapporto',
  markdownFile: file(VIDEO_REGIA_RICERCA_FILE),
  works: [work, { ...work, id: 'sitcom-due', access: 'protetta', url: null }],
  worksFile: file(VIDEO_REGIA_RICERCA_WORKS_FILE),
  sources: [source, { url: 'http://example.com/t' }],
};
const without = (key: keyof typeof delivered) => Object.fromEntries(Object.entries(delivered).filter(([name]) => name !== key));
const acceptsRequest = (value: unknown) => VideoRegiaRicercaRequestSchema.safeParse(value).success;
const acceptsResult = (value: unknown) => VideoRegiaRicercaResultSchema.safeParse(value).success;

describe('regia «ricerca»: request', () => {
  it('names the two delivered files', () => {
    expect([VIDEO_REGIA_RICERCA_FILE, VIDEO_REGIA_RICERCA_WORKS_FILE]).toEqual(['rapporto.md', 'opere.json']);
  });
  it('accepts a complete request and mandates of 1 and 16000 characters', () => {
    expect(acceptsRequest(request)).toBe(true);
    expect(acceptsRequest({ ...request, mandate: 'a' })).toBe(true);
    expect(acceptsRequest({ ...request, mandate: 'a'.repeat(16000) })).toBe(true);
  });
  it('rejects a mandate of 16001 characters', () => {
    expect(acceptsRequest({ ...request, mandate: 'a'.repeat(16001) })).toBe(false);
  });
  it.each([
    ['without identity', { identity: undefined }],
    ['with identity.userId', { identity: { ...identity, userId: 'u' } }],
    ['with a formatId of 31 digits', { formatId: 'a'.repeat(31) }],
    ['with an uppercase formatId', { formatId: 'A'.repeat(32) }],
    ['with an empty mandate', { mandate: '' }],
    ['with digest abc', { mandateDigest: 'abc' }],
    ['with an extra field', { brief: 'Video' }],
  ])('rejects a request %s', (_name, patch) => {
    expect(acceptsRequest({ ...request, ...patch })).toBe(false);
  });
});

describe('regia «ricerca»: result', () => {
  it('accepts pending, failed and delivered', () => {
    expect(acceptsResult({ status: 'pending', regiaId: 7, boardState: null })).toBe(true);
    expect(acceptsResult({ status: 'failed', regiaId: 7, reason: 'consegna mancante' })).toBe(true);
    expect(acceptsResult(delivered)).toBe(true);
  });
  it('accepts opere.json with 40 works and 300 sources, not one more', () => {
    const document = { works: Array(40).fill(work), sources: Array(300).fill(source) };
    expect(VideoRegiaRicercaWorksDocumentSchema.safeParse(document).success).toBe(true);
    expect(VideoRegiaRicercaWorksDocumentSchema.safeParse({ ...document, sources: Array(301).fill(source) }).success).toBe(false);
  });
  it('rejects delivered without worksFile', () => {
    expect(acceptsResult(without('worksFile'))).toBe(false);
  });
  it.each([
    ['graphicHtml instead of markdown', { ...without('markdown'), graphicHtml: '<p></p>' }],
    ['a regia field', { ...delivered, regia: {} }],
    ['an empty markdown', { ...delivered, markdown: '' }],
    ['a markdown of 200001 characters', { ...delivered, markdown: 'a'.repeat(200001) }],
    ['41 works', { ...delivered, works: Array(41).fill(work) }],
    ['access «aperta»', { ...delivered, works: [{ ...work, access: 'aperta' }] }],
    ['a javascript url', { ...delivered, works: [{ ...work, url: 'javascript:alert(1)' }] }],
  ])('rejects delivered with %s', (_name, value) => {
    expect(acceptsResult(value)).toBe(false);
  });
  it('rejects a long boardState and an empty reason', () => {
    expect(acceptsResult({ status: 'pending', regiaId: 7, boardState: 'a'.repeat(65) })).toBe(false);
    expect(acceptsResult({ status: 'failed', regiaId: 7, reason: '' })).toBe(false);
  });
  it('keeps the two deliveries apart', () => {
    const video = {
      status: 'delivered',
      ...head,
      regia: {
        version: 1,
        scenes: [{ text: 'Le piante parlano.', tags: ['calm'] }, { text: 'Ascoltale.' }],
        outro: { title: 'In pratica', line: 'Ogni pianta ha un ritmo.' },
      },
      regiaFile: file('regia.json'),
      graphicHtml: '<!doctype html><html><body></body></html>',
      graphicFile: file('grafica.html'),
    };
    expect(VideoRegiaResultSchema.safeParse(video).success).toBe(true);
    expect(acceptsResult(video)).toBe(false);
    expect(VideoRegiaResultSchema.safeParse(delivered).success).toBe(false);
  });
});

describe('regia «ricerca»: routes', () => {
  it('opens and reads on internal POST routes', () => {
    expect(internalDevRegiaRicercaOpenContract).toMatchObject({ method: 'POST', path: '/internal/dev/regia/ricerca', authType: 'secret' });
    expect(internalDevRegiaRicercaResultContract).toMatchObject({ method: 'POST', path: '/internal/dev/regia/ricerca/:regiaId/result', authType: 'secret' });
  });
  it('accepts regiaId 7 and rejects 0 and abc', () => {
    const params = internalDevRegiaRicercaResultContract.paramsSchema;
    expect(params.parse({ regiaId: '7' })).toEqual({ regiaId: 7 });
    expect(params.safeParse({ regiaId: '0' }).success).toBe(false);
    expect(params.safeParse({ regiaId: 'abc' }).success).toBe(false);
    expect(internalDevRegiaRicercaResultPath(7)).toBe('/internal/dev/regia/ricerca/7/result');
    expect(() => internalDevRegiaRicercaResultPath(0)).toThrow();
  });
  it('uses paths different from the video regia', () => {
    expect(internalDevRegiaOpenContract.path).toBe('/internal/dev/regia');
    expect(internalDevRegiaResultContract.path).toBe('/internal/dev/regia/:regiaId/result');
    expect(internalDevRegiaRicercaOpenContract.path).not.toBe(internalDevRegiaOpenContract.path);
    expect(internalDevRegiaRicercaResultContract.path).not.toBe(internalDevRegiaResultContract.path);
  });
});

describe('regia «ricerca»: self-contained sources', () => {
  it.each([
    ['src/capability/video/regia-ricerca.ts', ['zod', '../capability-call-identity.js', '../dev/session-assignment.js', './regia.js']],
    ['src/http/endpoints/internal-dev-regia-ricerca.ts', ['zod', '../../capability/video/regia.js', '../../capability/video/regia-ricerca.js']],
  ])('%s imports only the allowed modules', (path, allowed) => {
    const source = readFileSync(resolve(__dirname, '../../..', path), 'utf8');
    const imported = [...source.matchAll(/(?:\bfrom\s+|\bimport\s*\(?\s*)'([^']+)'/g)].map((match) => match[1]);
    expect(imported.length).toBeGreaterThan(0);
    expect(imported.filter((name) => !allowed.includes(name ?? ''))).toEqual([]);
  });
});
