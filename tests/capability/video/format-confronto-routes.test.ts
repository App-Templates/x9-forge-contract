import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { INTERNAL_SECRET_HEADER } from '../../../src/auth/auth-headers.js';
import { getPortableCapabilityContracts } from '../../../src/capability/portable-contracts.js';
import { VideoEngineErrorSchema } from '../../../src/capability/video/engine.js';
import { VideoFormatScopeQuerySchema, VideoFormatIdSchema } from '../../../src/capability/video/format-brief.js';
import {
  VideoFormatComparisonDocumentSchema, VideoFormatComparisonSchema,
  VideoFormatSelectionRequestSchema, VideoFormatSelectionSchema,
} from '../../../src/capability/video/format-ricerche.js';
import * as endpoints from '../../../src/http/endpoints/officina-video.js';

const identity = { tenantId: 'tenant-1', ownerId: 'owner-1', agentId: 'agent-1' };
const formatId = 'a'.repeat(32);
const routes = [
  ['videoEngineFormatComparisonPut', endpoints.officinaVideoFormatComparisonPutContract, 'PUT', '/api/format/:formatId/confronto', 'videoEngineFormatComparisonDocument', VideoFormatComparisonDocumentSchema, 'videoEngineFormatComparison', VideoFormatComparisonSchema],
  ['videoEngineFormatComparisonGet', endpoints.officinaVideoFormatComparisonGetContract, 'GET', '/api/format/:formatId/confronto', undefined, undefined, 'videoEngineFormatComparison', VideoFormatComparisonSchema],
  ['videoEngineFormatSelectionPut', endpoints.officinaVideoFormatSelectionPutContract, 'PUT', '/api/format/:formatId/scelta', 'videoEngineFormatSelectionRequest', VideoFormatSelectionRequestSchema, 'videoEngineFormatSelection', VideoFormatSelectionSchema],
  ['videoEngineFormatSelectionGet', endpoints.officinaVideoFormatSelectionGetContract, 'GET', '/api/format/:formatId/scelta', undefined, undefined, 'videoEngineFormatSelection', VideoFormatSelectionSchema],
] as const;

// SUMMARY 8811: gate mutation (not run here): replace /scelta with /scelte:
// the selection method/path/status cases must fail, then restore.
// Removing videoEngineFormatSelectionRequest from the parity corpus must fail 'covers every'.
// Acceptance, types and both mutations are delegated to the gate.
describe('format comparison and selection routes', () => {
  for (const [name, contract, method, path, , requestSchema, , responseSchema] of routes) {
    it(`${name} publishes its method, path, status and schemas`, () => {
      expect(contract).toMatchObject({ method, path, responseStatus: 200 });
      expect(contract.errorSchema).toBe(VideoEngineErrorSchema);
      expect(contract.responseSchema).toBe(responseSchema);
      if (requestSchema) expect(contract).toHaveProperty('requestSchema', requestSchema);
      else expect(contract).not.toHaveProperty('requestSchema');
    });

    it(`${name} requires the full identity and a canonical format ID`, () => {
      expect(contract.querySchema).toBe(VideoFormatScopeQuerySchema);
      expect(contract.querySchema.safeParse(identity).success).toBe(true);
      for (const key of Object.keys(identity)) {
        const missing = Object.fromEntries(Object.entries(identity).filter(([field]) => field !== key));
        expect(contract.querySchema.safeParse(missing).success, key).toBe(false);
      }
      expect(contract.querySchema.safeParse({ ...identity, extra: 1 }).success).toBe(false);
      expect(contract.paramsSchema.shape.formatId).toBe(VideoFormatIdSchema);
      expect(contract.paramsSchema.safeParse({ formatId }).success).toBe(true);
      for (const invalid of [{}, { formatId: 'abc' }, { formatId, extra: 1 }]) {
        expect(contract.paramsSchema.safeParse(invalid).success).toBe(false);
      }
    });
  }

  it('publishes four authenticated transports with fully supported contracts', () => {
    const { contracts, transports } = getPortableCapabilityContracts();
    for (const [name, contract, method, path, requestContract, , responseContract] of routes) {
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

  it('keeps every catalog method and path pair unique including the brief and research routes', () => {
    const keys = Object.values(getPortableCapabilityContracts().transports)
      .map(transport => `${transport.method} ${transport.path}`);
    expect(new Set(keys).size).toBe(keys.length);
    for (const [, , method, path] of routes) expect(keys).toContain(`${method} ${path}`);
    for (const contract of [
      endpoints.officinaVideoFormatCreateContract, endpoints.officinaVideoFormatListContract,
      endpoints.officinaVideoFormatGetContract, endpoints.officinaVideoFormatBriefPutContract,
      endpoints.officinaVideoFormatResearchQuoteContract, endpoints.officinaVideoFormatResearchStartContract,
      endpoints.officinaVideoFormatResearchGetContract, endpoints.officinaVideoFormatResearchReportPutContract,
      endpoints.officinaVideoFormatResearchReportGetContract,
    ]) {
      expect(keys).toContain(`${contract.method} ${contract.path}`);
    }
  });
});
