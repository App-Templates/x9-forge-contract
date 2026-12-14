import { z } from 'zod';
import { VideoRegiaErrorSchema, VideoRegiaIdSchema, VideoRegiaOpenResponseSchema, VideoRegiaResultRequestSchema, } from "../../capability/video/regia.js";
import { VideoRegiaRicercaRequestSchema, VideoRegiaRicercaResultSchema, } from "../../capability/video/regia-ricerca.js";
/**
 * cap-video → cap-dev: open the «ricerca» incarico of a format on the session board.
 * Internal only, INTERNAL_SECRET_HEADER. 200 with the incarico, 4xx/5xx with VideoRegiaError.
 */
export const internalDevRegiaRicercaOpenContract = {
    method: 'POST',
    path: '/internal/dev/regia/ricerca',
    authType: 'secret',
    paramsSchema: z.object({}).strict(),
    requestSchema: VideoRegiaRicercaRequestSchema,
    responseSchema: VideoRegiaOpenResponseSchema,
    errorSchema: VideoRegiaErrorSchema,
};
/** cap-video → cap-dev: the verified result of one research, for the identity that opened it. Read-only POST. */
export const internalDevRegiaRicercaResultContract = {
    method: 'POST',
    path: '/internal/dev/regia/ricerca/:regiaId/result',
    authType: 'secret',
    paramsSchema: z.strictObject({ regiaId: z.coerce.number().pipe(VideoRegiaIdSchema) }),
    requestSchema: VideoRegiaResultRequestSchema,
    responseSchema: VideoRegiaRicercaResultSchema,
    errorSchema: VideoRegiaErrorSchema,
};
export function internalDevRegiaRicercaResultPath(regiaId) {
    const id = VideoRegiaIdSchema.parse(regiaId);
    return internalDevRegiaRicercaResultContract.path.replace(':regiaId', String(id));
}
//# sourceMappingURL=internal-dev-regia-ricerca.js.map