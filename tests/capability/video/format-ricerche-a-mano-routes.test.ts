import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { INTERNAL_SECRET_HEADER } from '../../../src/auth/auth-headers.js';
import { getPortableCapabilityContracts } from '../../../src/capability/portable-contracts.js';
import { VideoEngineErrorSchema } from '../../../src/capability/video/engine.js';
import { VideoFormatIdSchema, VideoFormatScopeQuerySchema } from '../../../src/capability/video/format-brief.js';
import {
  VideoFormatManualResearchStartRequestSchema, VideoFormatResearchSchema,
} from '../../../src/capability/video/format-ricerche.js';
import * as endpoints from '../../../src/http/endpoints/officina-video.js';

// SUMMARY 8892: acceptance, types and mutation probes stay with the gate (not run here).
// Changing /a-mano to /preventivo must fail the unique method/path check
// (duplicate of the research quote route), then restore it. Removing
// videoEngineFormatManualResearchStartRequest from the parity corpus must fail
// 'covers every', then restore it.
const contract = endpoints.officinaVideoFormatResearchManualStartContract;
const identity = { tenantId: 'tenant-1', ownerId: 'owner-1', agentId: 'agent-1' };
const formatId = 'a'.repeat(32);
const request = { mandateRevision: 1, mandateDigest: 'a'.repeat(64), startedBy: 'editor-3' };

describe('format manual research start route', () => {
  it('publishes the manual POST route with canonical bridge schemas and status 201', () => {
    expect(contract).toMatchObject({
      method: 'POST', path: '/api/format/:formatId/ricerche/a-mano', responseStatus: 201,
    });
    expect(contract.errorSchema).toBe(VideoEngineErrorSchema);
    expect(contract.requestSchema).toBe(VideoFormatManualResearchStartRequestSchema);
    expect(contract.responseSchema).toBe(VideoFormatResearchSchema);
    expect(contract.querySchema).toBe(VideoFormatScopeQuerySchema);
    expect(contract.paramsSchema.shape.formatId).toBe(VideoFormatIdSchema);
    expect(contract.paramsSchema.safeParse({ formatId }).success).toBe(true);
    for (const params of [{}, { formatId: 'abc' }, { formatId, extra: 1 }]) {
      expect(contract.paramsSchema.safeParse(params).success).toBe(false);
    }
  });

  it('requires complete identity only in the strict query', () => {
    expect(contract.querySchema.safeParse(identity).success).toBe(true);
    for (const key of Object.keys(identity)) {
      const missing = Object.fromEntries(Object.entries(identity).filter(([field]) => field !== key));
      expect(contract.querySchema.safeParse(missing).success, key).toBe(false);
    }
    expect(contract.querySchema.safeParse({ ...identity, extra: 1 }).success).toBe(false);
    expect(contract.requestSchema.safeParse(request).success).toBe(true);
    for (const key of ['identity', ...Object.keys(identity)]) {
      expect(contract.requestSchema.shape).not.toHaveProperty(key);
      expect(contract.requestSchema.safeParse({ ...request, [key]: 'unexpected' }).success, key).toBe(false);
    }
  });

  it('publishes the authenticated transport and supported request in the portable catalog', () => {
    const { contracts, transports } = getPortableCapabilityContracts();
    expect(transports.videoEngineFormatResearchManualStart).toEqual({
      method: 'POST', path: '/api/format/:formatId/ricerche/a-mano',
      authHeader: INTERNAL_SECRET_HEADER, paramsSchema: z.toJSONSchema(contract.paramsSchema),
      queryContract: 'videoEngineLongQuery', requestContract: 'videoEngineFormatManualResearchStartRequest',
      responseContract: 'videoEngineFormatResearch', errorContract: 'videoEngineError',
    });
    for (const name of ['videoEngineLongQuery', 'videoEngineFormatManualResearchStartRequest',
      'videoEngineFormatResearch', 'videoEngineError']) {
      expect(contracts[name], name).toMatchObject({ supported: true, rules: [], customRefinements: 0, gates: [] });
      expect(contracts[name]!.schema, name).not.toBeNull();
    }
    expect(contracts.videoEngineFormatManualResearchStartRequest!.schema)
      .toEqual(z.toJSONSchema(VideoFormatManualResearchStartRequestSchema));
  });

  it('keeps every officina video method and path pair unique including manual start', () => {
    const keys = Object.entries(endpoints)
      .filter(([name]) => name.startsWith('officinaVideo') && name.endsWith('Contract'))
      .map(([, endpoint]) => `${endpoint.method} ${endpoint.path}`);
    expect(new Set(keys).size).toBe(keys.length);
    expect(keys).toContain('POST /api/format/:formatId/ricerche/a-mano');
  });
});
