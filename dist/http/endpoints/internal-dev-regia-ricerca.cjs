"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.internalDevRegiaRicercaResultContract = exports.internalDevRegiaRicercaOpenContract = void 0;
exports.internalDevRegiaRicercaResultPath = internalDevRegiaRicercaResultPath;
const zod_1 = require("zod");
const regia_js_1 = require("../../capability/video/regia.cjs");
const regia_ricerca_js_1 = require("../../capability/video/regia-ricerca.cjs");
/**
 * cap-video → cap-dev: open the «ricerca» incarico of a format on the session board.
 * Internal only, INTERNAL_SECRET_HEADER. 200 with the incarico, 4xx/5xx with VideoRegiaError.
 */
exports.internalDevRegiaRicercaOpenContract = {
    method: 'POST',
    path: '/internal/dev/regia/ricerca',
    authType: 'secret',
    paramsSchema: zod_1.z.object({}).strict(),
    requestSchema: regia_ricerca_js_1.VideoRegiaRicercaRequestSchema,
    responseSchema: regia_js_1.VideoRegiaOpenResponseSchema,
    errorSchema: regia_js_1.VideoRegiaErrorSchema,
};
/** cap-video → cap-dev: the verified result of one research, for the identity that opened it. Read-only POST. */
exports.internalDevRegiaRicercaResultContract = {
    method: 'POST',
    path: '/internal/dev/regia/ricerca/:regiaId/result',
    authType: 'secret',
    paramsSchema: zod_1.z.strictObject({ regiaId: zod_1.z.coerce.number().pipe(regia_js_1.VideoRegiaIdSchema) }),
    requestSchema: regia_js_1.VideoRegiaResultRequestSchema,
    responseSchema: regia_ricerca_js_1.VideoRegiaRicercaResultSchema,
    errorSchema: regia_js_1.VideoRegiaErrorSchema,
};
function internalDevRegiaRicercaResultPath(regiaId) {
    const id = regia_js_1.VideoRegiaIdSchema.parse(regiaId);
    return exports.internalDevRegiaRicercaResultContract.path.replace(':regiaId', String(id));
}
//# sourceMappingURL=internal-dev-regia-ricerca.js.map