"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideoRegiaRicercaResultSchema = exports.VideoRegiaRicercaWorksDocumentSchema = exports.VideoRegiaRicercaSourceSchema = exports.VideoRegiaRicercaWorkSchema = exports.VideoRegiaRicercaRequestSchema = exports.VIDEO_REGIA_RICERCA_REPORT_MAX_CHARS = exports.VIDEO_REGIA_RICERCA_MAX_SOURCES = exports.VIDEO_REGIA_RICERCA_MAX_WORKS = exports.VIDEO_REGIA_RICERCA_MANDATE_MAX_CHARS = exports.VIDEO_REGIA_RICERCA_WORKS_FILE = exports.VIDEO_REGIA_RICERCA_FILE = void 0;
const zod_1 = require("zod");
const capability_call_identity_js_1 = require("../capability-call-identity.cjs");
const session_assignment_js_1 = require("../dev/session-assignment.cjs");
const regia_js_1 = require("./regia.cjs");
/**
 * The «ricerca» incarico of the regia (cap-video → cap-dev → session with read-only web access → cap-dev → cap-video).
 *
 * The session receives the whole mandate and delivers two files at the root of the delivery: `rapporto.md` (the report)
 * and `opere.json` (`{ works, sources }`). Opening answers and errors are those of the regia of a video. This file is
 * copied byte for byte to another line of the bridge: it imports only modules that are identical there.
 */
exports.VIDEO_REGIA_RICERCA_FILE = 'rapporto.md';
exports.VIDEO_REGIA_RICERCA_WORKS_FILE = 'opere.json';
exports.VIDEO_REGIA_RICERCA_MANDATE_MAX_CHARS = 16000;
exports.VIDEO_REGIA_RICERCA_MAX_WORKS = 40;
exports.VIDEO_REGIA_RICERCA_MAX_SOURCES = 300;
exports.VIDEO_REGIA_RICERCA_REPORT_MAX_CHARS = 200000;
/** Copy of format-brief.ts: format id and digest. */
const FormatIdSchema = zod_1.z.string().regex(/^[a-f0-9]{32}$/);
const DigestSchema = zod_1.z.string().regex(/^[0-9a-f]{64}$/);
const WebUrlSchema = zod_1.z.url({ protocol: /^https?$/ }).max(2000);
exports.VideoRegiaRicercaRequestSchema = zod_1.z.strictObject({
    identity: capability_call_identity_js_1.CapabilityAgentScopeSchema,
    formatId: FormatIdSchema,
    mandate: zod_1.z.string().min(1).max(exports.VIDEO_REGIA_RICERCA_MANDATE_MAX_CHARS),
    mandateDigest: DigestSchema,
});
/** Copy of format-ricerche.ts: one proposed work. */
exports.VideoRegiaRicercaWorkSchema = zod_1.z.strictObject({
    id: zod_1.z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/),
    title: zod_1.z.string().min(1).max(200),
    whereToWatch: zod_1.z.string().min(1).max(200),
    why: zod_1.z.string().min(1).max(600),
    access: zod_1.z.enum(['pubblica', 'protetta']),
    url: WebUrlSchema.nullable(),
});
exports.VideoRegiaRicercaSourceSchema = zod_1.z.strictObject({
    url: WebUrlSchema,
    title: zod_1.z.string().min(1).max(500).optional(),
});
/** The content of `opere.json`. */
exports.VideoRegiaRicercaWorksDocumentSchema = zod_1.z.strictObject({
    works: zod_1.z.array(exports.VideoRegiaRicercaWorkSchema).max(exports.VIDEO_REGIA_RICERCA_MAX_WORKS),
    sources: zod_1.z.array(exports.VideoRegiaRicercaSourceSchema).max(exports.VIDEO_REGIA_RICERCA_MAX_SOURCES),
});
/** `pending`, `failed` or `delivered` with both files verified by cap-dev at the delivery commit. */
exports.VideoRegiaRicercaResultSchema = zod_1.z.discriminatedUnion('status', [
    zod_1.z.strictObject({
        status: zod_1.z.literal('pending'),
        regiaId: regia_js_1.VideoRegiaIdSchema,
        boardState: zod_1.z.string().max(64).nullable(),
    }),
    zod_1.z.strictObject({
        status: zod_1.z.literal('failed'),
        regiaId: regia_js_1.VideoRegiaIdSchema,
        reason: zod_1.z.string().min(1).max(500),
    }),
    zod_1.z.strictObject({
        status: zod_1.z.literal('delivered'),
        regiaId: regia_js_1.VideoRegiaIdSchema,
        repo: session_assignment_js_1.DevSessionRepoSchema,
        branch: zod_1.z.string().min(1).max(255),
        commit: session_assignment_js_1.DevSessionCommitSchema,
        link: zod_1.z.string().max(2048),
        markdown: zod_1.z.string().min(1).max(exports.VIDEO_REGIA_RICERCA_REPORT_MAX_CHARS),
        markdownFile: regia_js_1.VideoRegiaFileSchema,
        works: exports.VideoRegiaRicercaWorksDocumentSchema.shape.works,
        worksFile: regia_js_1.VideoRegiaFileSchema,
        sources: exports.VideoRegiaRicercaWorksDocumentSchema.shape.sources,
    }),
]);
//# sourceMappingURL=regia-ricerca.js.map