import { z } from 'zod';
import {
  VideoRegiaErrorSchema,
  VideoRegiaIdSchema,
  VideoRegiaOpenResponseSchema,
  VideoRegiaResultRequestSchema,
} from '../../capability/video/regia.js';
import {
  VideoRegiaRicercaRequestSchema,
  VideoRegiaRicercaResultSchema,
} from '../../capability/video/regia-ricerca.js';

/**
 * cap-video → cap-dev: open the «ricerca» incarico of a format on the session board.
 * Internal only, INTERNAL_SECRET_HEADER. 200 with the incarico, 4xx/5xx with VideoRegiaError.
 */
export const internalDevRegiaRicercaOpenContract = {
  method: 'POST' as const,
  path: '/internal/dev/regia/ricerca' as const,
  authType: 'secret' as const,
  paramsSchema: z.object({}).strict(),
  requestSchema: VideoRegiaRicercaRequestSchema,
  responseSchema: VideoRegiaOpenResponseSchema,
  errorSchema: VideoRegiaErrorSchema,
} as const;

/** cap-video → cap-dev: the verified result of one research, for the identity that opened it. Read-only POST. */
export const internalDevRegiaRicercaResultContract = {
  method: 'POST' as const,
  path: '/internal/dev/regia/ricerca/:regiaId/result' as const,
  authType: 'secret' as const,
  paramsSchema: z.strictObject({ regiaId: z.coerce.number().pipe(VideoRegiaIdSchema) }),
  requestSchema: VideoRegiaResultRequestSchema,
  responseSchema: VideoRegiaRicercaResultSchema,
  errorSchema: VideoRegiaErrorSchema,
} as const;

export function internalDevRegiaRicercaResultPath(regiaId: number): string {
  const id = VideoRegiaIdSchema.parse(regiaId);
  return internalDevRegiaRicercaResultContract.path.replace(':regiaId', String(id));
}
