import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { INTERNAL_SECRET_HEADER } from '../../../src/auth/auth-headers.js';
import { getPortableCapabilityContracts } from '../../../src/capability/portable-contracts.js';
import { VideoEngineErrorSchema } from '../../../src/capability/video/engine.js';
import { VideoFormatIdSchema, VideoFormatScopeQuerySchema } from '../../../src/capability/video/format-brief.js';
import {
  VideoFormatResearcherSchema, VideoFormatResearchSchema,
  VideoFormatResearchLaunchDocumentSchema, VideoFormatResearchFailureDocumentSchema,
} from '../../../src/capability/video/format-ricerche.js';
import * as endpoints from '../../../src/http/endpoints/officina-video.js';

const identity = { tenantId: 'tenant-1', ownerId: 'owner-1', agentId: 'agent-1' };
const formatId = 'a'.repeat(32);
const routes = [
  ['videoEngineFormatResearchLaunchPut', endpoints.officinaVideoFormatResearchLaunchPutContract,
    '/api/format/:formatId/ricerche/:researcher/lancio', 'videoEngineFormatResearchLaunchDocument', VideoFormatResearchLaunchDocumentSchema],
  ['videoEngineFormatResearchFailurePut', endpoints.officinaVideoFormatResearchFailurePutContract,
    '/api/format/:formatId/ricerche/:researcher/fallimento', 'videoEngineFormatResearchFailureDocument', VideoFormatResearchFailureDocumentSchema],
] as const;

// SUMMARY 8818: gate mutations (not run here): changing /fallimento to /rapporto
// must fail the unique method/path check, then restore. Removing
// videoEngineFormatResearchFailureDocument from the parity corpus must fail
// 'covers every', then restore. Acceptance, types and mutations stay with the gate.
describe('format research outcome routes', () => {
  for (const [name, contract, path, , requestSchema] of routes) {
    it(`${name} publishes its method, path and status`, () => {
      expect(contract).toMatchObject({ method: 'PUT', path, responseStatus: 200 });
      expect(contract.errorSchema).toBe(VideoEngineErrorSchema);
      expect(contract.requestSchema).toBe(requestSchema);
      expect(contract.responseSchema).toBe(VideoFormatResearchSchema);
      expect(contract.querySchema).toBe(VideoFormatScopeQuerySchema);
      expect(contract.querySchema.safeParse(identity).success).toBe(true);
      for (const key of Object.keys(identity)) {
        const missing = Object.fromEntries(Object.entries(identity).filter(([field]) => field !== key));
        expect(contract.querySchema.safeParse(missing).success, key).toBe(false);
      }
      expect(contract.querySchema.safeParse({ ...identity, extra: 1 }).success).toBe(false);
      for (const key of ['identity', ...Object.keys(identity)]) expect(requestSchema.shape).not.toHaveProperty(key);
    });
  }

  it('accepts only canonical IDs and Astra or Fable in strict parameters', () => {
    for (const [, contract] of routes) {
      expect(contract.paramsSchema.shape.formatId).toBe(VideoFormatIdSchema);
      expect(contract.paramsSchema.shape.researcher).toBe(VideoFormatResearcherSchema);
      for (const researcher of ['astra', 'fable']) {
        expect(contract.paramsSchema.safeParse({ formatId, researcher }).success).toBe(true);
      }
      for (const researcher of ['opus', '../x', undefined]) {
        expect(contract.paramsSchema.safeParse({ formatId, researcher }).success).toBe(false);
      }
      for (const params of [{ researcher: 'astra' }, { formatId: 'abc', researcher: 'astra' },
        { formatId, researcher: 'astra', extra: 1 }]) {
        expect(contract.paramsSchema.safeParse(params).success).toBe(false);
      }
    }
  });

  it('publishes two authenticated transports with fully supported contracts', () => {
    const { contracts, transports } = getPortableCapabilityContracts();
    for (const [name, contract, path, requestContract] of routes) {
      expect(transports[name], name).toEqual({
        method: 'PUT', path, authHeader: INTERNAL_SECRET_HEADER,
        paramsSchema: z.toJSONSchema(contract.paramsSchema),
        queryContract: 'videoEngineLongQuery', requestContract,
        responseContract: 'videoEngineFormatResearch', errorContract: 'videoEngineError',
      });
      for (const target of ['videoEngineLongQuery', requestContract, 'videoEngineFormatResearch', 'videoEngineError']) {
        expect(contracts[target], target).toMatchObject({ supported: true, rules: [], customRefinements: 0, gates: [] });
        expect(contracts[target]!.schema, target).not.toBeNull();
      }
    }
  });

  it('keeps every catalog method and path pair unique including report routes', () => {
    const keys = Object.values(getPortableCapabilityContracts().transports)
      .map(transport => `${transport.method} ${transport.path}`);
    expect(new Set(keys).size).toBe(keys.length);
    for (const [, , path] of routes) expect(keys).toContain(`PUT ${path}`);
    for (const contract of [endpoints.officinaVideoFormatResearchReportPutContract,
      endpoints.officinaVideoFormatResearchReportGetContract]) {
      expect(keys).toContain(`${contract.method} ${contract.path}`);
    }
  });
});
