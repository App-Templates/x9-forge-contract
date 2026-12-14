import { z } from 'zod';
/**
 * The «ricerca» incarico of the regia (cap-video → cap-dev → session with read-only web access → cap-dev → cap-video).
 *
 * The session receives the whole mandate and delivers two files at the root of the delivery: `rapporto.md` (the report)
 * and `opere.json` (`{ works, sources }`). Opening answers and errors are those of the regia of a video. This file is
 * copied byte for byte to another line of the bridge: it imports only modules that are identical there.
 */
export declare const VIDEO_REGIA_RICERCA_FILE: "rapporto.md";
export declare const VIDEO_REGIA_RICERCA_WORKS_FILE: "opere.json";
export declare const VIDEO_REGIA_RICERCA_MANDATE_MAX_CHARS = 16000;
export declare const VIDEO_REGIA_RICERCA_MAX_WORKS = 40;
export declare const VIDEO_REGIA_RICERCA_MAX_SOURCES = 300;
export declare const VIDEO_REGIA_RICERCA_REPORT_MAX_CHARS = 200000;
export declare const VideoRegiaRicercaRequestSchema: z.ZodObject<{
    identity: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    formatId: z.ZodString;
    mandate: z.ZodString;
    mandateDigest: z.ZodString;
}, z.core.$strict>;
export type VideoRegiaRicercaRequest = z.infer<typeof VideoRegiaRicercaRequestSchema>;
/** Copy of format-ricerche.ts: one proposed work. */
export declare const VideoRegiaRicercaWorkSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    whereToWatch: z.ZodString;
    why: z.ZodString;
    access: z.ZodEnum<{
        pubblica: "pubblica";
        protetta: "protetta";
    }>;
    url: z.ZodNullable<z.ZodURL>;
}, z.core.$strict>;
export type VideoRegiaRicercaWork = z.infer<typeof VideoRegiaRicercaWorkSchema>;
export declare const VideoRegiaRicercaSourceSchema: z.ZodObject<{
    url: z.ZodURL;
    title: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export type VideoRegiaRicercaSource = z.infer<typeof VideoRegiaRicercaSourceSchema>;
/** The content of `opere.json`. */
export declare const VideoRegiaRicercaWorksDocumentSchema: z.ZodObject<{
    works: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        whereToWatch: z.ZodString;
        why: z.ZodString;
        access: z.ZodEnum<{
            pubblica: "pubblica";
            protetta: "protetta";
        }>;
        url: z.ZodNullable<z.ZodURL>;
    }, z.core.$strict>>;
    sources: z.ZodArray<z.ZodObject<{
        url: z.ZodURL;
        title: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type VideoRegiaRicercaWorksDocument = z.infer<typeof VideoRegiaRicercaWorksDocumentSchema>;
/** `pending`, `failed` or `delivered` with both files verified by cap-dev at the delivery commit. */
export declare const VideoRegiaRicercaResultSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    status: z.ZodLiteral<"pending">;
    regiaId: z.ZodNumber;
    boardState: z.ZodNullable<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    status: z.ZodLiteral<"failed">;
    regiaId: z.ZodNumber;
    reason: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    status: z.ZodLiteral<"delivered">;
    regiaId: z.ZodNumber;
    repo: z.ZodString;
    branch: z.ZodString;
    commit: z.ZodString;
    link: z.ZodString;
    markdown: z.ZodString;
    markdownFile: z.ZodObject<{
        path: z.ZodString;
        sha256: z.ZodString;
        sizeBytes: z.ZodNumber;
    }, z.core.$strict>;
    works: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        whereToWatch: z.ZodString;
        why: z.ZodString;
        access: z.ZodEnum<{
            pubblica: "pubblica";
            protetta: "protetta";
        }>;
        url: z.ZodNullable<z.ZodURL>;
    }, z.core.$strict>>;
    worksFile: z.ZodObject<{
        path: z.ZodString;
        sha256: z.ZodString;
        sizeBytes: z.ZodNumber;
    }, z.core.$strict>;
    sources: z.ZodArray<z.ZodObject<{
        url: z.ZodURL;
        title: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
}, z.core.$strict>], "status">;
export type VideoRegiaRicercaResult = z.infer<typeof VideoRegiaRicercaResultSchema>;
//# sourceMappingURL=regia-ricerca.d.ts.map