import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { INTERNAL_SECRET_HEADER } from '../../../src/auth/auth-headers.js';
import { getPortableCapabilityContracts } from '../../../src/capability/portable-contracts.js';
import { VideoEngineErrorSchema } from '../../../src/capability/video/engine.js';
import { VideoFormatScopeQuerySchema, VideoFormatIdSchema } from '../../../src/capability/video/format-brief.js';
import {
  VideoFormatResearcherSchema, VideoFormatResearchQuoteRequestSchema, VideoFormatResearchQuoteSchema,
  VideoFormatResearchStartRequestSchema, VideoFormatResearchSchema,
  VideoFormatResearchReportDocumentSchema, VideoFormatResearchReportFileSchema,
} from '../../../src/capability/video/format-ricerche.js';
import * as endpoints from '../../../src/http/endpoints/officina-video.js';

const identity = { tenantId: 'tenant-1', ownerId: 'owner-1', agentId: 'agent-1' };
const formatId = 'a'.repeat(32);
const routes = [
  ['videoEngineFormatResearchQuote', endpoints.officinaVideoFormatResearchQuoteContract, 'POST', '/api/format/:formatId/ricerche/preventivo', 200, 'videoEngineFormatResearchQuoteRequest', 'videoEngineFormatResearchQuote', VideoFormatResearchQuoteSchema],
  ['videoEngineFormatResearchStart', endpoints.officinaVideoFormatResearchStartContract, 'POST', '/api/format/:formatId/ricerche', 202, 'videoEngineFormatResearchStartRequest', 'videoEngineFormatResearch', VideoFormatResearchSchema],
  ['videoEngineFormatResearchGet', endpoints.officinaVideoFormatResearchGetContract, 'GET', '/api/format/:formatId/ricerche', 200, undefined, 'videoEngineFormatResearch', VideoFormatResearchSchema],
  ['videoEngineFormatResearchReportPut', endpoints.officinaVideoFormatResearchReportPutContract, 'PUT', '/api/format/:formatId/ricerche/:researcher/rapporto', 200, 'videoEngineFormatResearchReportDocument', 'videoEngineFormatResearch', VideoFormatResearchSchema],
  ['videoEngineFormatResearchReportGet', endpoints.officinaVideoFormatResearchReportGetContract, 'GET', '/api/format/:formatId/ricerche/:researcher/rapporto', 200, undefined, 'videoEngineFormatResearchReportFile', VideoFormatResearchReportFileSchema],
] as const;

// SUMMARY 8810: gate mutation (not run here): replace /ricerche/preventivo
// with /ricerche/stima: the quote method/path/status case must fail, then restore.
// Removing videoEngineFormatResearch from the parity corpus must fail 'covers every'.
// Acceptance, types and both mutations are delegated to the gate.
describe('format research routes', () => {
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

  it('requires canonical format IDs and strict path parameters on every route', () => {
    for (const [, contract] of routes) {
      const params = 'researcher' in contract.paramsSchema.shape ? { formatId, researcher: 'astra' } : { formatId };
      expect(contract.paramsSchema.shape.formatId).toBe(VideoFormatIdSchema);
      expect(contract.paramsSchema.safeParse(params).success).toBe(true);
      for (const invalid of [{}, { ...params, formatId: 'abc' }, { ...params, extra: 1 }]) {
        expect(contract.paramsSchema.safeParse(invalid).success).toBe(false);
      }
    }
  });

  it('accepts only Astra and Fable in strict report parameters', () => {
    for (const contract of [endpoints.officinaVideoFormatResearchReportPutContract, endpoints.officinaVideoFormatResearchReportGetContract]) {
      expect(contract.paramsSchema.shape.researcher).toBe(VideoFormatResearcherSchema);
      for (const researcher of ['astra', 'fable']) {
        expect(contract.paramsSchema.safeParse({ formatId, researcher }).success).toBe(true);
      }
      for (const researcher of ['opus', '../x', undefined]) {
        expect(contract.paramsSchema.safeParse({ formatId, researcher }).success).toBe(false);
      }
    }
  });

  it('uses canonical request schemas and keeps identity out of the body', () => {
    for (const [contract, schema] of [
      [endpoints.officinaVideoFormatResearchQuoteContract, VideoFormatResearchQuoteRequestSchema],
      [endpoints.officinaVideoFormatResearchStartContract, VideoFormatResearchStartRequestSchema],
      [endpoints.officinaVideoFormatResearchReportPutContract, VideoFormatResearchReportDocumentSchema],
    ] as const) {
      expect(contract.requestSchema).toBe(schema);
      for (const key of ['identity', ...Object.keys(identity)]) expect(schema.shape).not.toHaveProperty(key);
    }
    expect(endpoints.officinaVideoFormatResearchGetContract).not.toHaveProperty('requestSchema');
    expect(endpoints.officinaVideoFormatResearchReportGetContract).not.toHaveProperty('requestSchema');
  });

  it('publishes five authenticated transports with fully supported contracts', () => {
    const { contracts, transports } = getPortableCapabilityContracts();
    for (const [name, contract, method, path, , requestContract, responseContract] of routes) {
      expect(transports[name], name).toEqual({
        method, path, authHeader: INTERNAL_SECRET_HEADER,
        paramsSchema: z.toJSONSchema(contract.paramsSchema),
        queryContract: 'videoEngineLongQuery', responseContract, errorContract: 'videoEngineError',
        ...(requestContract ? { requestContract } : {}),
      });
      for (const target of ['videoEngineLongQuery', requestContract, responseContract, 'videoEngineError']) {
        if (target) {
          expect(contracts[target], target).toMatchObject({ supported: true, rules: [], customRefinements: 0, gates: [] });
          expect(contracts[target]!.schema, target).not.toBeNull();
        }
      }
    }
  });

  it('keeps every catalog method and path pair unique including the four brief routes', () => {
    const keys = Object.values(getPortableCapabilityContracts().transports)
      .map(transport => `${transport.method} ${transport.path}`);
    expect(new Set(keys).size).toBe(keys.length);
    for (const [, , method, path] of routes) expect(keys).toContain(`${method} ${path}`);
    for (const contract of [endpoints.officinaVideoFormatCreateContract, endpoints.officinaVideoFormatListContract,
      endpoints.officinaVideoFormatGetContract, endpoints.officinaVideoFormatBriefPutContract]) {
      expect(keys).toContain(`${contract.method} ${contract.path}`);
    }
  });
});
