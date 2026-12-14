import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { INTERNAL_SECRET_HEADER } from '../../../src/auth/auth-headers.js';
import { getPortableCapabilityContracts } from '../../../src/capability/portable-contracts.js';
import { VideoEngineErrorSchema } from '../../../src/capability/video/engine.js';
import {
  VideoFormatScopeQuerySchema, VideoFormatIdSchema, VideoFormatCreateRequestSchema,
  VideoFormatSchema, VideoFormatListSchema, VideoFormatBriefDocumentSchema,
} from '../../../src/capability/video/format-brief.js';
import * as endpoints from '../../../src/http/endpoints/officina-video.js';

const identity = { tenantId: 'tenant-1', ownerId: 'owner-1', agentId: 'agent-1' };
const routes = [
  ['videoEngineFormatCreate', endpoints.officinaVideoFormatCreateContract, 'POST', '/api/format', 201, 'videoEngineFormatCreateRequest', 'videoEngineFormat', VideoFormatSchema],
  ['videoEngineFormatList', endpoints.officinaVideoFormatListContract, 'GET', '/api/format', 200, undefined, 'videoEngineFormatList', VideoFormatListSchema],
  ['videoEngineFormatGet', endpoints.officinaVideoFormatGetContract, 'GET', '/api/format/:formatId', 200, undefined, 'videoEngineFormat', VideoFormatSchema],
  ['videoEngineFormatBriefPut', endpoints.officinaVideoFormatBriefPutContract, 'PUT', '/api/format/:formatId/brief', 200, 'videoEngineFormatBriefDocument', 'videoEngineFormat', VideoFormatSchema],
] as const;

// SUMMARY 8809: gate mutation (not run here): change /api/format/:formatId/brief
// to /api/format/:formatId/brief-testo. Its method/path/status case must fail;
// restore the original path afterwards. Acceptance and type checks run at the gate.
describe('format brief routes', () => {
  for (const [name, contract, method, path, responseStatus, , , responseSchema] of routes) {
    it(`${name} publishes its method, path and status`, () => {
      expect(contract).toMatchObject({ method, path, responseStatus });
      expect(contract.errorSchema).toBe(VideoEngineErrorSchema);
      expect(contract.responseSchema).toBe(responseSchema);
      expect(contract.querySchema).toBe(VideoFormatScopeQuerySchema);
      expect(contract.querySchema.safeParse(identity).success).toBe(true);
      for (const key of Object.keys(identity)) {
        const missing = Object.fromEntries(Object.entries(identity).filter(([field]) => field !== key));
        expect(contract.querySchema.safeParse(missing).success, key).toBe(false);
      }
      expect(contract.querySchema.safeParse({ ...identity, extra: 1 }).success).toBe(false);
    });
  }

  it('requires canonical format IDs and strict path parameters', () => {
    for (const contract of [endpoints.officinaVideoFormatGetContract, endpoints.officinaVideoFormatBriefPutContract]) {
      expect(contract.paramsSchema.shape.formatId).toBe(VideoFormatIdSchema);
      expect(contract.paramsSchema.safeParse({ formatId: 'a'.repeat(32) }).success).toBe(true);
      for (const params of [{}, { formatId: 'abc' }, { formatId: 'a'.repeat(32), extra: 1 }]) {
        expect(contract.paramsSchema.safeParse(params).success).toBe(false);
      }
    }
    for (const contract of [endpoints.officinaVideoFormatCreateContract, endpoints.officinaVideoFormatListContract]) {
      expect(contract.paramsSchema.safeParse({}).success).toBe(true);
      expect(contract.paramsSchema.safeParse({ formatId: 'a'.repeat(32) }).success).toBe(false);
    }
  });

  it('reuses canonical request schemas and keeps identity out of the body', () => {
    const requests = [
      [endpoints.officinaVideoFormatCreateContract, VideoFormatCreateRequestSchema],
      [endpoints.officinaVideoFormatBriefPutContract, VideoFormatBriefDocumentSchema],
    ] as const;
    for (const [contract, schema] of requests) {
      expect(contract.requestSchema).toBe(schema);
      for (const key of ['identity', ...Object.keys(identity)]) expect(schema.shape).not.toHaveProperty(key);
    }
    for (const [, contract, , , , requestContract] of routes) {
      if (!requestContract) expect(contract).not.toHaveProperty('requestSchema');
    }
  });

  it('publishes all four transports and supported query, request, response and error contracts', () => {
    const { contracts, transports } = getPortableCapabilityContracts();
    for (const [name, contract, method, path, , requestContract, responseContract] of routes) {
      const transport = transports[name];
      expect(transport, name).toMatchObject({
        method, path, authHeader: INTERNAL_SECRET_HEADER,
        paramsSchema: z.toJSONSchema(contract.paramsSchema),
        queryContract: 'videoEngineLongQuery', responseContract, errorContract: 'videoEngineError',
      });
      expect(transport!.requestContract).toBe(requestContract);
      for (const target of ['videoEngineLongQuery', requestContract, responseContract, 'videoEngineError']) {
        if (target) {
          expect(contracts[target], target).toMatchObject({ supported: true, customRefinements: 0, gates: [], rules: [] });
          expect(contracts[target]!.schema, target).not.toBeNull();
        }
      }
    }
  });

  it('adds no duplicate method and path pairs to the catalog', () => {
    const keys = Object.values(getPortableCapabilityContracts().transports)
      .map(transport => `${transport.method} ${transport.path}`);
    expect(new Set(keys).size).toBe(keys.length);
    for (const [, , method, path] of routes) expect(keys).toContain(`${method} ${path}`);
  });
});
