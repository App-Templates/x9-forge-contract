import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { INTERNAL_SECRET_HEADER } from '../../../src/auth/auth-headers.js';
import { getPortableCapabilityContracts } from '../../../src/capability/portable-contracts.js';
import { VideoEngineErrorSchema } from '../../../src/capability/video/engine.js';
import { VideoFormatScopeQuerySchema, VideoFormatIdSchema } from '../../../src/capability/video/format-brief.js';
import { VideoFormatBibleSchema, VideoFormatSaidRuleRequestSchema, VideoFormatRuleDecisionRequestSchema, VideoFormatRuleIdSchema } from '../../../src/capability/video/format-regole.js';
import * as endpoints from '../../../src/http/endpoints/officina-video.js';

const identity = { tenantId: 'tenant-1', ownerId: 'owner-1', agentId: 'agent-1' };
const formatId = 'a'.repeat(32);
const ruleId = 'misura-battuta-ogni';
const routes = [
  ['videoEngineFormatBibleGet', endpoints.officinaVideoFormatBibleGetContract, 'GET', '/api/format/:formatId/bibbia', 200, undefined, undefined, 'videoEngineFormatBible', VideoFormatBibleSchema],
  ['videoEngineFormatSaidRuleAdd', endpoints.officinaVideoFormatSaidRuleAddContract, 'POST', '/api/format/:formatId/bibbia/regole', 201, 'videoEngineFormatSaidRuleRequest', VideoFormatSaidRuleRequestSchema, 'videoEngineFormatBible', VideoFormatBibleSchema],
  ['videoEngineFormatRuleDecide', endpoints.officinaVideoFormatRuleDecideContract, 'POST', '/api/format/:formatId/bibbia/regole/:ruleId/decisione', 200, 'videoEngineFormatRuleDecisionRequest', VideoFormatRuleDecisionRequestSchema, 'videoEngineFormatBible', VideoFormatBibleSchema],
] as const;

// SUMMARY 7801: mutations are delegated to the gate, not executed by this worker.
// Set the add contract responseStatus to 200: its method/path/status table test
// must fail; then restore 201. Remove videoEngineFormatBible from the parity
// corpus: 'covers every videoEngine catalog entry' must fail; then restore.
// Acceptance and type checks also belong to the gate.
describe('format rules routes', () => {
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
      const hasRule = 'ruleId' in contract.paramsSchema.shape;
      expect(hasRule).toBe(path.includes(':ruleId'));
      const params = hasRule ? { formatId, ruleId } : { formatId };
      expect(contract.paramsSchema.shape.formatId).toBe(VideoFormatIdSchema);
      if ('ruleId' in contract.paramsSchema.shape) expect(contract.paramsSchema.shape.ruleId).toBe(VideoFormatRuleIdSchema);
      expect(contract.paramsSchema.safeParse(params).success).toBe(true);
      if (hasRule) expect(contract.paramsSchema.safeParse({ formatId, ruleId: 'detta-1' }).success).toBe(true);
      const invalid: object[] = [{}, { ...params, formatId: 'abc' }, { ...params, extra: 1 }];
      if (hasRule) invalid.push({ formatId }, { formatId, ruleId: 'Detta_1' }, { formatId, ruleId: '../x' });
      for (const value of invalid) {
        expect(contract.paramsSchema.safeParse(value).success, JSON.stringify(value)).toBe(false);
      }
    });
  }

  it('refuses extra decidedBy in a said rule request', () => {
    const request = {
      title: 'Close on the reaction', detail: null,
      target: { form: 'controllo', step: 'montaggio' },
      unit: null, band: null, examples: [], writtenBy: 'stefano', baseRevision: 1,
    };
    const schema = endpoints.officinaVideoFormatSaidRuleAddContract.requestSchema;
    expect(schema.safeParse(request).success).toBe(true);
    expect(schema.safeParse({ ...request, decidedBy: 'stefano' }).success).toBe(false);
  });

  it('refuses extra writtenBy in a rule decision request', () => {
    const request = { decision: 'approva', decidedBy: 'stefano', baseRevision: 1 };
    const schema = endpoints.officinaVideoFormatRuleDecideContract.requestSchema;
    expect(schema.safeParse(request).success).toBe(true);
    expect(schema.safeParse({ ...request, writtenBy: 'stefano' }).success).toBe(false);
  });

  it('publishes three authenticated transports with fully supported contracts', () => {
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

  it('keeps every catalog method and path pair unique', () => {
    const keys = Object.values(getPortableCapabilityContracts().transports)
      .map(transport => `${transport.method} ${transport.path}`);
    expect(new Set(keys).size).toBe(keys.length);
    for (const [, , method, path] of routes) expect(keys).toContain(`${method} ${path}`);
  });
});
