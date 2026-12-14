import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { INTERNAL_SECRET_HEADER } from '../../../src/auth/auth-headers.js';
import { getPortableCapabilityContracts } from '../../../src/capability/portable-contracts.js';
import { VideoEngineErrorSchema } from '../../../src/capability/video/engine.js';
import { VideoFormatScopeQuerySchema } from '../../../src/capability/video/format-brief.js';
import {
  VideoFormatListenQuerySchema, VideoFormatProtectedPackageDocumentSchema, VideoFormatProtectedPackageSchema,
} from '../../../src/capability/video/format-opera.js';
import * as endpoints from '../../../src/http/endpoints/officina-video.js';

const params = { formatId: 'a'.repeat(32), workId: 'opera-1' };
const base = '/api/format/:formatId/opere/:workId';
const stored = 'videoEngineFormatPackage';
const routes = [
  ['videoEngineFormatWorkImageGet', endpoints.officinaVideoFormatWorkImageGetContract, 'GET', `${base}/immagini/:image`, 'videoEngineLongQuery', undefined, undefined],
  ['videoEngineFormatWorkListen', endpoints.officinaVideoFormatWorkListenContract, 'GET', `${base}/ascolto`, 'videoEngineFormatListenQuery', undefined, undefined],
  ['videoEngineFormatPackagePut', endpoints.officinaVideoFormatPackagePutContract, 'PUT', `${base}/pacchetto`, 'videoEngineLongQuery', 'videoEngineFormatPackageDocument', stored],
  ['videoEngineFormatPackageFramePut', endpoints.officinaVideoFormatPackageFramePutContract, 'PUT', `${base}/pacchetto/fotogrammi/:image`, 'videoEngineLongQuery', undefined, stored],
  ['videoEngineFormatPackageGet', endpoints.officinaVideoFormatPackageGetContract, 'GET', `${base}/pacchetto`, 'videoEngineLongQuery', undefined, stored],
] as const;

// SUMMARY 8816: gate mutations (not run here): using VIDEO_FOOTAGE_MEDIA_TYPES as the
// frame body types must fail the still-image case; removing videoEngineFormatPackageDocument
// from the parity corpus must fail 'covers every'; restore both.
describe('format track images, listening and protected package routes', () => {
  for (const [name, contract, method, path] of routes) {
    it(`${name} publishes its method, path, status and strict parameters`, () => {
      expect(contract).toMatchObject({ method, path, responseStatus: 200 });
      expect(contract.errorSchema).toBe(VideoEngineErrorSchema);
      const valid = path.includes(':image') ? { ...params, image: 'onda-1.png' } : params;
      expect(contract.paramsSchema.safeParse(valid).success).toBe(true);
      expect(contract.paramsSchema.safeParse({ ...valid, extra: 1 }).success).toBe(false);
      if (path.includes(':image')) {
        for (const image of ['../x.png', 'a.mp4']) {
          expect(contract.paramsSchema.safeParse({ ...params, image }).success, image).toBe(false);
        }
      }
    });
  }

  it('takes identity in the query and the stretch only for listening', () => {
    for (const [name, contract] of routes) {
      expect(contract.querySchema, name).toBe(name === 'videoEngineFormatWorkListen'
        ? VideoFormatListenQuerySchema : VideoFormatScopeQuerySchema);
    }
  });

  it('accepts only still images as a binary body', () => {
    const frame = endpoints.officinaVideoFormatPackageFramePutContract;
    expect(frame.bodyMediaTypes).toEqual(['image/png', 'image/jpeg']);
    expect(frame.maxBodyBytes).toBe(2 * 1024 * 1024);
    expect(frame).not.toHaveProperty('requestSchema');
    for (const [name, contract] of routes) {
      const types: readonly string[] = 'bodyMediaTypes' in contract ? contract.bodyMediaTypes : [];
      expect(types.filter(type => type.startsWith('video/') || type.startsWith('audio/')), name).toEqual([]);
    }
  });

  it('serves images and audio and uses the package schemas', () => {
    expect(endpoints.officinaVideoFormatWorkImageGetContract.responseMediaTypes).toEqual(['image/png', 'image/jpeg']);
    expect(endpoints.officinaVideoFormatWorkListenContract.responseMediaTypes).toEqual(['audio/mpeg']);
    expect(endpoints.officinaVideoFormatPackagePutContract.requestSchema).toBe(VideoFormatProtectedPackageDocumentSchema);
    for (const contract of [endpoints.officinaVideoFormatPackagePutContract,
      endpoints.officinaVideoFormatPackageFramePutContract, endpoints.officinaVideoFormatPackageGetContract]) {
      expect(contract.responseSchema).toBe(VideoFormatProtectedPackageSchema);
    }
  });

  it('publishes five authenticated transports with fully supported contracts', () => {
    const { contracts, transports } = getPortableCapabilityContracts();
    for (const [name, contract, method, path, queryContract, requestContract, responseContract] of routes) {
      expect(transports[name], name).toEqual({
        method, path, authHeader: INTERNAL_SECRET_HEADER,
        paramsSchema: z.toJSONSchema(contract.paramsSchema),
        queryContract, errorContract: 'videoEngineError',
        ...(requestContract ? { requestContract } : {}),
        ...(responseContract ? { responseContract } : {}),
        ...('bodyMediaTypes' in contract ? { bodyMediaTypes: contract.bodyMediaTypes, maxBodyBytes: contract.maxBodyBytes } : {}),
      });
      for (const target of [queryContract, requestContract, responseContract, 'videoEngineError']) {
        if (target) {
          expect(contracts[target], target).toMatchObject({ supported: true, rules: [], customRefinements: 0, gates: [] });
          expect(contracts[target]!.schema, target).not.toBeNull();
        }
      }
    }
  });

  it('keeps every catalog method and path pair unique', () => {
    const keys = Object.values(getPortableCapabilityContracts().transports)
      .map(transport => `${transport.method} ${transport.path}`);
    expect(new Set(keys).size).toBe(keys.length);
    for (const [, , method, path] of routes) expect(keys).toContain(`${method} ${path}`);
  });
});
