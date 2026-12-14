import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { INTERNAL_SECRET_HEADER } from '../../../src/auth/auth-headers.js';
import { getPortableCapabilityContracts } from '../../../src/capability/portable-contracts.js';
import { VideoEngineErrorSchema } from '../../../src/capability/video/engine.js';
import { VideoFormatScopeQuerySchema, VideoFormatIdSchema } from '../../../src/capability/video/format-brief.js';
import { VideoFormatWorkIdSchema } from '../../../src/capability/video/format-ricerche.js';
import {
  VideoFormatWorkListSchema, VideoFormatWorkSchema, VideoFormatMeasureQuoteRequestSchema,
  VideoFormatMeasureQuoteSchema, VideoFormatMeasureStartRequestSchema, VideoFormatMeasureRunSchema,
} from '../../../src/capability/video/format-opera.js';
import * as endpoints from '../../../src/http/endpoints/officina-video.js';

const identity = { tenantId: 'tenant-1', ownerId: 'owner-1', agentId: 'agent-1' };
const formatId = 'a'.repeat(32);
const workId = 'opera-1';
const routes = [
  ['videoEngineFormatWorkList', endpoints.officinaVideoFormatWorkListContract, 'GET', '/api/format/:formatId/opere', 200, undefined, undefined, 'videoEngineFormatWorkList', VideoFormatWorkListSchema],
  ['videoEngineFormatWorkGet', endpoints.officinaVideoFormatWorkGetContract, 'GET', '/api/format/:formatId/opere/:workId', 200, undefined, undefined, 'videoEngineFormatWork', VideoFormatWorkSchema],
  ['videoEngineFormatWorkDownloadRetry', endpoints.officinaVideoFormatWorkDownloadRetryContract, 'POST', '/api/format/:formatId/opere/:workId/scarico', 202, undefined, undefined, 'videoEngineFormatWorkList', VideoFormatWorkListSchema],
  ['videoEngineFormatMeasureQuote', endpoints.officinaVideoFormatMeasureQuoteContract, 'POST', '/api/format/:formatId/opere/:workId/misura/preventivo', 200, 'videoEngineFormatMeasureQuoteRequest', VideoFormatMeasureQuoteRequestSchema, 'videoEngineFormatMeasureQuote', VideoFormatMeasureQuoteSchema],
  ['videoEngineFormatMeasureStart', endpoints.officinaVideoFormatMeasureStartContract, 'POST', '/api/format/:formatId/opere/:workId/misura', 202, 'videoEngineFormatMeasureStartRequest', VideoFormatMeasureStartRequestSchema, 'videoEngineFormatMeasureRun', VideoFormatMeasureRunSchema],
  ['videoEngineFormatMeasureGet', endpoints.officinaVideoFormatMeasureGetContract, 'GET', '/api/format/:formatId/opere/:workId/misura', 200, undefined, undefined, 'videoEngineFormatMeasureRun', VideoFormatMeasureRunSchema],
] as const;

// SUMMARY 8815: gate mutations (not run here): replace /misura/preventivo with
// /misura/stima: the quote method/path/status case must fail, then restore.
// Removing videoEngineFormatMeasureRun from the parity corpus must fail 'covers every'.
// SUMMARY 8992: gate mutations, not run here: changing the retry responseStatus to 200
// must fail its method/path/status case; removing videoEngineFormatWorkDownloadRetry
// from the catalog must fail 'publishes six authenticated transports'. Restore afterwards.
// Acceptance and type checks are delegated to the gate.
describe('format work and measure routes', () => {
  for (const [name, contract, method, path, responseStatus, , requestSchema, , responseSchema] of routes) {
    it(`${name} publishes its method, path, status and schemas`, () => {
      expect(contract).toMatchObject({ method, path, responseStatus });
      expect(contract.errorSchema).toBe(VideoEngineErrorSchema);
      expect(contract.responseSchema).toBe(responseSchema);
      if (requestSchema) expect(contract).toHaveProperty('requestSchema', requestSchema);
      else expect(contract).not.toHaveProperty('requestSchema');
    });

    it(`${name} requires the whole identity in the query`, () => {
      expect(contract.querySchema).toBe(VideoFormatScopeQuerySchema);
      expect(contract.querySchema.safeParse(identity).success).toBe(true);
      for (const key of Object.keys(identity)) {
        const missing = Object.fromEntries(Object.entries(identity).filter(([field]) => field !== key));
        expect(contract.querySchema.safeParse(missing).success, key).toBe(false);
      }
      expect(contract.querySchema.safeParse({ ...identity, extra: 1 }).success).toBe(false);
    });

    it(`${name} has strict path parameters`, () => {
      const hasWork = 'workId' in contract.paramsSchema.shape;
      expect(hasWork).toBe(path.includes(':workId'));
      const params = hasWork ? { formatId, workId } : { formatId };
      expect(contract.paramsSchema.shape.formatId).toBe(VideoFormatIdSchema);
      if ('workId' in contract.paramsSchema.shape) expect(contract.paramsSchema.shape.workId).toBe(VideoFormatWorkIdSchema);
      expect(contract.paramsSchema.safeParse(params).success).toBe(true);
      const invalid: object[] = [{}, { ...params, formatId: 'abc' }, { ...params, extra: 1 }];
      if (hasWork) invalid.push({ formatId }, { formatId, workId: 'Opera_1' }, { formatId, workId: '../x' });
      for (const value of invalid) {
        expect(contract.paramsSchema.safeParse(value).success, JSON.stringify(value)).toBe(false);
      }
    });
  }

  it('publishes six authenticated transports with fully supported contracts', () => {
    const { contracts, transports } = getPortableCapabilityContracts();
    for (const [name, contract, method, path, , requestContract, , responseContract] of routes) {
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

  it('accepts retry response lists with and without preparations', () => {
    const schema = endpoints.officinaVideoFormatWorkDownloadRetryContract.responseSchema;
    const list = { formatId, works: [] };
    expect(schema.parse(list)).toEqual(list);
    const preparing = {
      ...list,
      preparations: [
        { workId, state: 'in-corso' },
        { workId: 'opera-fallita', state: 'fallita', failure: 'sito_non_ammesso' },
      ],
    };
    expect(schema.parse(preparing)).toEqual(preparing);
  });

  it('keeps every catalog method and path pair unique', () => {
    const keys = Object.values(getPortableCapabilityContracts().transports)
      .map(transport => `${transport.method} ${transport.path}`);
    expect(new Set(keys).size).toBe(keys.length);
    for (const [, , method, path] of routes) expect(keys).toContain(`${method} ${path}`);
  });
});
