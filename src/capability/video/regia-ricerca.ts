import { z } from 'zod';
import { CapabilityAgentScopeSchema } from '../capability-call-identity.js';
import { DevSessionCommitSchema, DevSessionRepoSchema } from '../dev/session-assignment.js';
import { VideoRegiaFileSchema, VideoRegiaIdSchema } from './regia.js';

/**
 * The «ricerca» incarico of the regia (cap-video → cap-dev → session with read-only web access → cap-dev → cap-video).
 *
 * The session receives the whole mandate and delivers two files at the root of the delivery: `rapporto.md` (the report)
 * and `opere.json` (`{ works, sources }`). Opening answers and errors are those of the regia of a video. This file is
 * copied byte for byte to another line of the bridge: it imports only modules that are identical there.
 */

export const VIDEO_REGIA_RICERCA_FILE = 'rapporto.md' as const;
export const VIDEO_REGIA_RICERCA_WORKS_FILE = 'opere.json' as const;
export const VIDEO_REGIA_RICERCA_MANDATE_MAX_CHARS = 16000;
export const VIDEO_REGIA_RICERCA_MAX_WORKS = 40;
export const VIDEO_REGIA_RICERCA_MAX_SOURCES = 300;
export const VIDEO_REGIA_RICERCA_REPORT_MAX_CHARS = 200000;

/** Copy of format-brief.ts: format id and digest. */
const FormatIdSchema = z.string().regex(/^[a-f0-9]{32}$/);
const DigestSchema = z.string().regex(/^[0-9a-f]{64}$/);
const WebUrlSchema = z.url({ protocol: /^https?$/ }).max(2000);

export const VideoRegiaRicercaRequestSchema = z.strictObject({
  identity: CapabilityAgentScopeSchema,
  formatId: FormatIdSchema,
  mandate: z.string().min(1).max(VIDEO_REGIA_RICERCA_MANDATE_MAX_CHARS),
  mandateDigest: DigestSchema,
});
export type VideoRegiaRicercaRequest = z.infer<typeof VideoRegiaRicercaRequestSchema>;

/** Copy of format-ricerche.ts: one proposed work. */
export const VideoRegiaRicercaWorkSchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/),
  title: z.string().min(1).max(200),
  whereToWatch: z.string().min(1).max(200),
  why: z.string().min(1).max(600),
  access: z.enum(['pubblica', 'protetta']),
  url: WebUrlSchema.nullable(),
});
export type VideoRegiaRicercaWork = z.infer<typeof VideoRegiaRicercaWorkSchema>;

export const VideoRegiaRicercaSourceSchema = z.strictObject({
  url: WebUrlSchema,
  title: z.string().min(1).max(500).optional(),
});
export type VideoRegiaRicercaSource = z.infer<typeof VideoRegiaRicercaSourceSchema>;

/** The content of `opere.json`. */
export const VideoRegiaRicercaWorksDocumentSchema = z.strictObject({
  works: z.array(VideoRegiaRicercaWorkSchema).max(VIDEO_REGIA_RICERCA_MAX_WORKS),
  sources: z.array(VideoRegiaRicercaSourceSchema).max(VIDEO_REGIA_RICERCA_MAX_SOURCES),
});
export type VideoRegiaRicercaWorksDocument = z.infer<typeof VideoRegiaRicercaWorksDocumentSchema>;

/** `pending`, `failed` or `delivered` with both files verified by cap-dev at the delivery commit. */
export const VideoRegiaRicercaResultSchema = z.discriminatedUnion('status', [
  z.strictObject({
    status: z.literal('pending'),
    regiaId: VideoRegiaIdSchema,
    boardState: z.string().max(64).nullable(),
  }),
  z.strictObject({
    status: z.literal('failed'),
    regiaId: VideoRegiaIdSchema,
    reason: z.string().min(1).max(500),
  }),
  z.strictObject({
    status: z.literal('delivered'),
    regiaId: VideoRegiaIdSchema,
    repo: DevSessionRepoSchema,
    branch: z.string().min(1).max(255),
    commit: DevSessionCommitSchema,
    link: z.string().max(2048),
    markdown: z.string().min(1).max(VIDEO_REGIA_RICERCA_REPORT_MAX_CHARS),
    markdownFile: VideoRegiaFileSchema,
    works: VideoRegiaRicercaWorksDocumentSchema.shape.works,
    worksFile: VideoRegiaFileSchema,
    sources: VideoRegiaRicercaWorksDocumentSchema.shape.sources,
  }),
]);
export type VideoRegiaRicercaResult = z.infer<typeof VideoRegiaRicercaResultSchema>;
