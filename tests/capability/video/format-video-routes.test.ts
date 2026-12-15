import { describe, expect, it } from 'vitest';
import { getPortableCapabilityContracts } from '../../../src/capability/portable-contracts.js';
import * as V from '../../../src/capability/video/index.js';
import * as endpoints from '../../../src/http/endpoints/officina-video.js';

const identity = { tenantId: 'tenant-1', ownerId: 'owner-1', agentId: 'agent-1' };
const ID = 'a'.repeat(32);
const routes = [
  ['videoEngineAnalysisCatalogGet', endpoints.officinaVideoAnalysisCatalogGetContract, 'GET', '/api/format/analisi', 200, undefined, 'videoEngineAnalysisCatalog', V.VideoAnalysisCatalogSchema, {}],
  ['videoEngineAnalysisProfilePut', endpoints.officinaVideoAnalysisProfilePutContract, 'PUT', '/api/format/:formatId/profilo', 200, 'videoEngineAnalysisProfileRequest', 'videoEngineAnalysisProfileChoice', V.VideoAnalysisProfileChoiceSchema, { formatId: ID }],
  ['videoEngineMeasuredVideoCreate', endpoints.officinaVideoMeasuredVideoCreateContract, 'POST', '/api/format/video', 201, 'videoEngineMeasuredVideoCreateRequest', 'videoEngineMeasuredVideo', V.VideoMeasuredVideoSchema, {}],
  ['videoEngineMeasuredVideoList', endpoints.officinaVideoMeasuredVideoListContract, 'GET', '/api/format/video', 200, undefined, 'videoEngineMeasuredVideoList', V.VideoMeasuredVideoListSchema, {}],
  ['videoEngineMeasuredVideoGet', endpoints.officinaVideoMeasuredVideoGetContract, 'GET', '/api/format/video/:formatId', 200, undefined, 'videoEngineMeasuredVideo', V.VideoMeasuredVideoSchema, { formatId: ID }],
  ['videoEngineTariffList', endpoints.officinaVideoTariffListContract, 'GET', '/api/format/listino', 200, undefined, 'videoEngineTariffEntryList', V.VideoTariffEntryListSchema, {}],
  ['videoEngineTariffConfirm', endpoints.officinaVideoTariffConfirmContract, 'POST', '/api/format/listino', 200, 'videoEngineTariffConfirmRequest', 'videoEngineTariffEntryList', V.VideoTariffEntryListSchema, {}],
] as const;

describe('routes of the analyses, of a video measured without a format and of the price list', () => {
  for (const [name, contract, method, path, responseStatus, requestContract, responseContract, responseSchema, params] of routes) {
    it(`${name}: method, path, status, schemas and catalog entry`, () => {
      expect(contract).toMatchObject({ method, path, responseStatus });
      expect(contract.responseSchema).toBe(responseSchema);
      expect(contract.errorSchema).toBe(V.VideoEngineErrorSchema);
      expect(contract.paramsSchema.safeParse(params).success).toBe(true);
      expect(contract.paramsSchema.safeParse({ ...params, extra: 1 }).success).toBe(false);
      const transport = getPortableCapabilityContracts().transports[name];
      expect(transport).toMatchObject({ method, path, queryContract: 'videoEngineLongQuery', responseContract, errorContract: 'videoEngineError' });
      expect(transport?.requestContract).toBe(requestContract);
    });

    it(`${name}: the complete identity is in the query`, () => {
      expect(contract.querySchema.safeParse(identity).success).toBe(true);
      for (const key of Object.keys(identity)) {
        expect(contract.querySchema.safeParse({ ...identity, [key]: undefined }).success, key).toBe(false);
      }
    });
  }

  it('stays under the prefix that engine and studio already close', () => {
    for (const [, contract] of routes) expect(contract.path.startsWith(`${endpoints.officinaVideoFormatListContract.path}/`)).toBe(true);
  });
});
