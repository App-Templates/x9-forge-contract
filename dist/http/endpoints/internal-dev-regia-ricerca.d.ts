import { z } from 'zod';
/**
 * cap-video → cap-dev: open the «ricerca» incarico of a format on the session board.
 * Internal only, INTERNAL_SECRET_HEADER. 200 with the incarico, 4xx/5xx with VideoRegiaError.
 */
export declare const internalDevRegiaRicercaOpenContract: {
    readonly method: "POST";
    readonly path: "/internal/dev/regia/ricerca";
    readonly authType: "secret";
    readonly paramsSchema: z.ZodObject<{}, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
        formatId: z.ZodString;
        mandate: z.ZodString;
        mandateDigest: z.ZodString;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodObject<{
        regiaId: z.ZodNumber;
        repeated: z.ZodBoolean;
        repo: z.ZodString;
        branch: z.ZodString;
    }, z.core.$strict>;
    readonly errorSchema: z.ZodObject<{
        code: z.ZodEnum<{
            unavailable: "unavailable";
            invalid_request: "invalid_request";
            not_found: "not_found";
            identity_refused: "identity_refused";
            board_error: "board_error";
        }>;
        error: z.ZodString;
    }, z.core.$strict>;
};
/** cap-video → cap-dev: the verified result of one research, for the identity that opened it. Read-only POST. */
export declare const internalDevRegiaRicercaResultContract: {
    readonly method: "POST";
    readonly path: "/internal/dev/regia/ricerca/:regiaId/result";
    readonly authType: "secret";
    readonly paramsSchema: z.ZodObject<{
        regiaId: z.ZodPipe<z.ZodCoercedNumber<unknown>, z.ZodNumber>;
    }, z.core.$strict>;
    readonly requestSchema: z.ZodObject<{
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
    }, z.core.$strict>;
    readonly responseSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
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
    readonly errorSchema: z.ZodObject<{
        code: z.ZodEnum<{
            unavailable: "unavailable";
            invalid_request: "invalid_request";
            not_found: "not_found";
            identity_refused: "identity_refused";
            board_error: "board_error";
        }>;
        error: z.ZodString;
    }, z.core.$strict>;
};
export declare function internalDevRegiaRicercaResultPath(regiaId: number): string;
//# sourceMappingURL=internal-dev-regia-ricerca.d.ts.map