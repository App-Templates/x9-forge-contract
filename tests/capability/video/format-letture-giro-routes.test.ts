import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { INTERNAL_SECRET_HEADER } from '../../../src/auth/auth-headers.js';
import { getPortableCapabilityContracts } from '../../../src/capability/portable-contracts.js';
import { VideoEngineErrorSchema } from '../../../src/capability/video/engine.js';
import { VideoFormatScopeQuerySchema, VideoFormatIdSchema } from '../../../src/capability/video/format-brief.js';
import { VideoFormatWorkIdSchema, VideoFormatResearcherSchema } from '../../../src/capability/video/format-ricerche.js';
import {
  VideoFormatReadingMandatesSchema, VideoFormatReadingQuoteRequestSchema, VideoFormatReadingQuoteSchema,
  VideoFormatReadingStartRequestSchema, VideoFormatReadingRunSchema, VideoFormatReadingLaunchDocumentSchema,
  VideoFormatReadingFailureDocumentSchema, VideoFormatReadingDeliveryDocumentSchema,
} from '../../../src/capability/video/format-letture-giro.js';
import {
  VIDEO_FORMAT_UPLOAD_MEDIA_TYPES, VIDEO_FORMAT_UPLOAD_MAX_BYTES, VideoFormatWorkSchema, VideoFormatWorkUploadQuerySchema,
  VideoFormatPackageFromCaptureRequestSchema, VideoFormatPackageFromCaptureResultSchema,
} from '../../../src/capability/video/format-opera.js';
import { VIDEO_FOOTAGE_MAX_BYTES } from '../../../src/capability/video/footage.js';
import * as endpoints from '../../../src/http/endpoints/officina-video.js';

const identity = { tenantId: 'tenant-1', ownerId: 'owner-1', agentId: 'agent-1' };
const formatId = 'a'.repeat(32);
const workId = 'opera-1';
const letture = '/api/format/:formatId/opere/:workId/letture';
const giro = `${letture}/giro/:reader/:part`;

// Name, contract, method, path, status, request schema, response schema, portable transport name.
const engineRoutes = [
  ['mandates', endpoints.officinaVideoFormatReadingMandatesGetContract, 'GET', `${letture}/mandati`, 200, undefined, VideoFormatReadingMandatesSchema, 'videoEngineFormatReadingMandatesGet'],
  ['quote', endpoints.officinaVideoFormatReadingQuoteContract, 'POST', `${letture}/preventivo`, 200, VideoFormatReadingQuoteRequestSchema, VideoFormatReadingQuoteSchema, 'videoEngineFormatReadingQuote'],
  ['start', endpoints.officinaVideoFormatReadingStartContract, 'POST', `${letture}/giro`, 202, VideoFormatReadingStartRequestSchema, VideoFormatReadingRunSchema, 'videoEngineFormatReadingStart'],
  ['run get', endpoints.officinaVideoFormatReadingRunGetContract, 'GET', `${letture}/giro`, 200, undefined, VideoFormatReadingRunSchema, 'videoEngineFormatReadingRunGet'],
  ['launch', endpoints.officinaVideoFormatReadingLaunchPutContract, 'PUT', `${giro}/lancio`, 200, VideoFormatReadingLaunchDocumentSchema, VideoFormatReadingRunSchema, 'videoEngineFormatReadingLaunchPut'],
  ['failure', endpoints.officinaVideoFormatReadingFailurePutContract, 'PUT', `${giro}/fallimento`, 200, VideoFormatReadingFailureDocumentSchema, VideoFormatReadingRunSchema, 'videoEngineFormatReadingFailurePut'],
  ['delivery', endpoints.officinaVideoFormatReadingDeliveryPutContract, 'PUT', `${giro}/consegna`, 200, VideoFormatReadingDeliveryDocumentSchema, VideoFormatReadingRunSchema, 'videoEngineFormatReadingDeliveryPut'],
] as const;

const boxRoutes = engineRoutes.filter(([, , , path]) => path.includes(':reader'));

// SUMMARY 7873: mutations are gate-owned. Remove videoEngineFormatReadingDeliveryPut from the
// portable catalog: the parity test is red. Change the start status to 200: 'publishes its method' is red.
describe('format reading round, upload and capture routes', () => {
  for (const [name, contract, method, path, responseStatus, requestSchema, responseSchema] of engineRoutes) {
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
      const hasBox = path.includes(':reader');
      const params = hasBox ? { formatId, workId, reader: 'astra', part: '1' } : { formatId, workId };
      expect(contract.paramsSchema.shape.formatId).toBe(VideoFormatIdSchema);
      expect(contract.paramsSchema.shape.workId).toBe(VideoFormatWorkIdSchema);
      expect(contract.paramsSchema.safeParse(params).success).toBe(true);
      const invalid: object[] = [{}, { formatId }, { ...params, formatId: 'abc' }, { ...params, workId: 'Opera_1' }, { ...params, workId: '../x' }, { ...params, extra: 1 }];
      if (hasBox) invalid.push({ ...params, reader: 'gamma' }, { ...params, part: undefined }, { ...params, reader: undefined });
      for (const value of invalid) expect(contract.paramsSchema.safeParse(value).success, JSON.stringify(value)).toBe(false);
    });
  }

  for (const [name, contract] of boxRoutes) {
    it(`${name} takes the reader of the enum and the part as text from 1 to 8`, () => {
      const shape = contract.paramsSchema.shape as { reader: unknown; part: z.ZodType };
      expect(shape.reader).toBe(VideoFormatResearcherSchema);
      const base = { formatId, workId, reader: 'fable' };
      for (const part of ['1', '4', '8']) expect(contract.paramsSchema.safeParse({ ...base, part }).success, part).toBe(true);
      for (const part of ['0', '9', '10', '01', '-1', '1.5', '', 'a', ' 1', 1]) {
        expect(contract.paramsSchema.safeParse({ ...base, part }).success, String(part)).toBe(false);
      }
    });
  }

  it('refuses part 9 on the delivery path', () => {
    expect(endpoints.officinaVideoFormatReadingDeliveryPutContract.paramsSchema.safeParse({ formatId, workId, reader: 'astra', part: '9' }).success).toBe(false);
  });

  it('publishes the seven reading transports with the identity query and fully supported contracts', () => {
    const { contracts, transports } = getPortableCapabilityContracts();
    for (const [, contract, method, path, , requestSchema, , transportName] of engineRoutes) {
      const entry = transports[transportName];
      expect(entry, transportName).toBeDefined();
      expect(entry).toMatchObject({
        method, path, authHeader: INTERNAL_SECRET_HEADER, queryContract: 'videoEngineLongQuery', errorContract: 'videoEngineError',
      });
      expect(entry!.paramsSchema).toEqual(z.toJSONSchema(contract.paramsSchema));
      expect(Boolean(entry!.requestContract), transportName).toBe(Boolean(requestSchema));
      for (const target of [entry!.queryContract, entry!.requestContract, entry!.responseContract, entry!.errorContract]) {
        if (target) {
          expect(contracts[target], target).toMatchObject({ supported: true, rules: [], customRefinements: 0, gates: [] });
          expect(contracts[target]!.schema, target).not.toBeNull();
        }
      }
    }
  });

  describe('our own episode upload', () => {
    const contract = endpoints.officinaVideoFormatWorkUploadPutContract;

    it('is a binary PUT answering 201 with the work', () => {
      expect(contract).toMatchObject({ method: 'PUT', path: '/api/format/:formatId/opere/:workId/file', responseStatus: 201 });
      expect(contract.errorSchema).toBe(VideoEngineErrorSchema);
      expect(contract.responseSchema).toBe(VideoFormatWorkSchema);
      expect(contract).not.toHaveProperty('requestSchema');
    });

    it('takes the identity and the title in the query', () => {
      expect(contract.querySchema).toBe(VideoFormatWorkUploadQuerySchema);
      expect(contract.querySchema.safeParse({ ...identity, title: 'Our pilot' }).success).toBe(true);
      for (const key of [...Object.keys(identity), 'title']) {
        const query = Object.fromEntries(Object.entries({ ...identity, title: 'Our pilot' }).filter(([field]) => field !== key));
        expect(contract.querySchema.safeParse(query).success, key).toBe(false);
      }
    });

    it('accepts only mp4 with the same ceiling as the footage', () => {
      expect(contract.bodyMediaTypes).toBe(VIDEO_FORMAT_UPLOAD_MEDIA_TYPES);
      expect([...contract.bodyMediaTypes]).toEqual(['video/mp4']);
      expect(contract.maxBodyBytes).toBe(VIDEO_FORMAT_UPLOAD_MAX_BYTES);
      expect(contract.maxBodyBytes).toBe(endpoints.officinaVideoFootageAddContract.maxBodyBytes);
      expect(contract.maxBodyBytes).toBe(VIDEO_FOOTAGE_MAX_BYTES);
    });

    it('has strict path parameters', () => {
      expect(contract.paramsSchema.safeParse({ formatId, workId: 'nostra-puntata' }).success).toBe(true);
      for (const value of [{}, { formatId }, { formatId: 'abc', workId }, { formatId, workId: '../x' }, { formatId, workId, extra: 1 }]) {
        expect(contract.paramsSchema.safeParse(value).success, JSON.stringify(value)).toBe(false);
      }
    });

    it('is published as a transport with its query and body limits', () => {
      const { contracts, transports } = getPortableCapabilityContracts();
      expect(transports.videoEngineFormatWorkUploadPut).toEqual({
        method: 'PUT', path: contract.path, authHeader: INTERNAL_SECRET_HEADER,
        paramsSchema: z.toJSONSchema(contract.paramsSchema),
        queryContract: 'videoEngineFormatWorkUploadQuery', responseContract: 'videoEngineFormatWork', errorContract: 'videoEngineError',
        bodyMediaTypes: contract.bodyMediaTypes, maxBodyBytes: contract.maxBodyBytes,
      });
      expect(contracts.videoEngineFormatWorkUploadQuery).toMatchObject({ supported: true, rules: [], customRefinements: 0 });
    });
  });

  describe('package from the capture (studio only)', () => {
    const contract = endpoints.officinaVideoFormatPackageFromCaptureContract;

    it('is a POST answering 201 with the package and the frame names', () => {
      expect(contract).toMatchObject({ method: 'POST', path: '/api/format/:formatId/opere/:workId/pacchetto/da-cattura', responseStatus: 201 });
      expect(contract.errorSchema).toBe(VideoEngineErrorSchema);
      expect(contract.requestSchema).toBe(VideoFormatPackageFromCaptureRequestSchema);
      expect(contract.responseSchema).toBe(VideoFormatPackageFromCaptureResultSchema);
    });

    it('has the same path parameters as the package put and no identity in the query', () => {
      expect(contract.paramsSchema.shape.formatId).toBe(endpoints.officinaVideoFormatPackagePutContract.paramsSchema.shape.formatId);
      expect(contract.paramsSchema.shape.workId).toBe(endpoints.officinaVideoFormatPackagePutContract.paramsSchema.shape.workId);
      expect(contract.paramsSchema.safeParse({ formatId, workId }).success).toBe(true);
      expect(contract.paramsSchema.safeParse({ formatId, workId, extra: 1 }).success).toBe(false);
      expect(contract.querySchema.safeParse({}).success).toBe(true);
      expect(contract.querySchema.safeParse(identity).success).toBe(false);
    });

    it('stays out of the engine catalog', () => {
      const { contracts, transports } = getPortableCapabilityContracts();
      expect(Object.values(transports).some(transport => transport.path === contract.path)).toBe(false);
      expect(Object.keys(transports).some(name => /PackageFromCapture/i.test(name))).toBe(false);
      expect(Object.keys(contracts).some(name => /PackageFromCapture/i.test(name))).toBe(false);
    });
  });

  it('keeps every catalog method and path pair unique', () => {
    const keys = Object.values(getPortableCapabilityContracts().transports).map(transport => `${transport.method} ${transport.path}`);
    expect(new Set(keys).size).toBe(keys.length);
    for (const [, , method, path] of engineRoutes) expect(keys).toContain(`${method} ${path}`);
  });
});
