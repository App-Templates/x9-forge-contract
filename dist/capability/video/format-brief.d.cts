import { z } from 'zod';
/** Bounds the list of formats owned by one agent. */
export declare const VIDEO_FORMAT_MAX_FORMATS = 50;
/** Matches the long-project brief limit. */
export declare const VIDEO_FORMAT_BRIEF_MAX_CHARS = 6000;
/** Bounds the number of sections composed from a mandate template. */
export declare const VIDEO_FORMAT_MANDATE_MAX_SECTIONS = 20;
/** Bounds each section while allowing detailed research instructions. */
export declare const VIDEO_FORMAT_MANDATE_SECTION_MAX_CHARS = 4000;
export declare const VideoFormatIdSchema: z.ZodString;
export type VideoFormatId = z.infer<typeof VideoFormatIdSchema>;
export declare const VideoFormatScopeQuerySchema: z.ZodObject<{
    agentId: z.ZodString;
    ownerId: z.ZodString;
    tenantId: z.ZodString;
}, z.core.$strict>;
export type VideoFormatScopeQuery = z.infer<typeof VideoFormatScopeQuerySchema>;
export declare const VideoFormatDigestSchema: z.ZodString;
export type VideoFormatDigest = z.infer<typeof VideoFormatDigestSchema>;
/** Declaration order is the progress board's five-step order. */
export declare const VideoFormatStepSchema: z.ZodEnum<{
    brief: "brief";
    ricerche: "ricerche";
    opere: "opere";
    misure: "misure";
    bibbia: "bibbia";
}>;
export type VideoFormatStep = z.infer<typeof VideoFormatStepSchema>;
export declare const VideoFormatStepStateSchema: z.ZodObject<{
    step: z.ZodEnum<{
        brief: "brief";
        ricerche: "ricerche";
        opere: "opere";
        misure: "misure";
        bibbia: "bibbia";
    }>;
    status: z.ZodEnum<{
        "da-fare": "da-fare";
        "in-corso": "in-corso";
        "da-approvare": "da-approvare";
        approvato: "approvato";
        fallito: "fallito";
    }>;
}, z.core.$strict>;
export type VideoFormatStepState = z.infer<typeof VideoFormatStepStateSchema>;
/**
 * Which analysis model a format or a measured video follows: it turns on a part of the one set of analyses
 * (analisi.ts). The models are data of the engine: a published version never changes.
 */
export declare const VideoAnalysisProfileRefSchema: z.ZodObject<{
    id: z.ZodString;
    version: z.ZodNumber;
}, z.core.$strict>;
export type VideoAnalysisProfileRef = z.infer<typeof VideoAnalysisProfileRefSchema>;
/** A format is created before its first brief is written. */
export declare const VideoFormatCreateRequestSchema: z.ZodObject<{
    requestedBy: z.ZodString;
    name: z.ZodString;
    profile: z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        version: z.ZodNumber;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type VideoFormatCreateRequest = z.infer<typeof VideoFormatCreateRequestSchema>;
/** Null names the first brief; the engine rejects stale revisions as revisione_cambiata. */
export declare const VideoFormatBriefDocumentSchema: z.ZodObject<{
    text: z.ZodString;
    baseRevision: z.ZodNullable<z.ZodNumber>;
}, z.core.$strict>;
export type VideoFormatBriefDocument = z.infer<typeof VideoFormatBriefDocumentSchema>;
export declare const VideoFormatBriefSchema: z.ZodObject<{
    revision: z.ZodNumber;
    text: z.ZodString;
    writtenBy: z.ZodString;
    writtenAt: z.ZodString;
}, z.core.$strict>;
export type VideoFormatBrief = z.infer<typeof VideoFormatBriefSchema>;
export declare const VideoFormatMandateSectionSchema: z.ZodObject<{
    title: z.ZodString;
    body: z.ZodString;
}, z.core.$strict>;
export type VideoFormatMandateSection = z.infer<typeof VideoFormatMandateSectionSchema>;
export declare const VideoFormatMandateTemplateSchema: z.ZodObject<{
    id: z.ZodString;
    version: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatMandateTemplate = z.infer<typeof VideoFormatMandateTemplateSchema>;
export declare const VideoFormatMandateSchema: z.ZodObject<{
    revision: z.ZodNumber;
    briefRevision: z.ZodNumber;
    template: z.ZodObject<{
        id: z.ZodString;
        version: z.ZodNumber;
    }, z.core.$strict>;
    sections: z.ZodArray<z.ZodObject<{
        title: z.ZodString;
        body: z.ZodString;
    }, z.core.$strict>>;
    digest: z.ZodString;
    composedAt: z.ZodString;
}, z.core.$strict>;
export type VideoFormatMandate = z.infer<typeof VideoFormatMandateSchema>;
export declare const VideoFormatCountsSchema: z.ZodObject<{
    worksStudied: z.ZodNumber;
    minutesMeasured: z.ZodNumber;
    rulesWithMeasuredSource: z.ZodNumber;
    rulesTotal: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatCounts = z.infer<typeof VideoFormatCountsSchema>;
/**
 * The engine checks step order and uniqueness, requires a brief for a non-null
 * mandate, and checks mandate.briefRevision === brief.revision.
 */
export declare const VideoFormatSchema: z.ZodObject<{
    id: z.ZodString;
    identity: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    name: z.ZodString;
    brief: z.ZodNullable<z.ZodObject<{
        revision: z.ZodNumber;
        text: z.ZodString;
        writtenBy: z.ZodString;
        writtenAt: z.ZodString;
    }, z.core.$strict>>;
    mandate: z.ZodNullable<z.ZodObject<{
        revision: z.ZodNumber;
        briefRevision: z.ZodNumber;
        template: z.ZodObject<{
            id: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strict>;
        sections: z.ZodArray<z.ZodObject<{
            title: z.ZodString;
            body: z.ZodString;
        }, z.core.$strict>>;
        digest: z.ZodString;
        composedAt: z.ZodString;
    }, z.core.$strict>>;
    /** Absent: every analysis, as for the formats made before the models. */
    profile: z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        version: z.ZodNumber;
    }, z.core.$strict>>;
    steps: z.ZodArray<z.ZodObject<{
        step: z.ZodEnum<{
            brief: "brief";
            ricerche: "ricerche";
            opere: "opere";
            misure: "misure";
            bibbia: "bibbia";
        }>;
        status: z.ZodEnum<{
            "da-fare": "da-fare";
            "in-corso": "in-corso";
            "da-approvare": "da-approvare";
            approvato: "approvato";
            fallito: "fallito";
        }>;
    }, z.core.$strict>>;
    counts: z.ZodObject<{
        worksStudied: z.ZodNumber;
        minutesMeasured: z.ZodNumber;
        rulesWithMeasuredSource: z.ZodNumber;
        rulesTotal: z.ZodNumber;
    }, z.core.$strict>;
    spentUsd: z.ZodNumber;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, z.core.$strict>;
export type VideoFormat = z.infer<typeof VideoFormatSchema>;
export declare const VideoFormatListSchema: z.ZodObject<{
    formats: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
        name: z.ZodString;
        brief: z.ZodNullable<z.ZodObject<{
            revision: z.ZodNumber;
            text: z.ZodString;
            writtenBy: z.ZodString;
            writtenAt: z.ZodString;
        }, z.core.$strict>>;
        mandate: z.ZodNullable<z.ZodObject<{
            revision: z.ZodNumber;
            briefRevision: z.ZodNumber;
            template: z.ZodObject<{
                id: z.ZodString;
                version: z.ZodNumber;
            }, z.core.$strict>;
            sections: z.ZodArray<z.ZodObject<{
                title: z.ZodString;
                body: z.ZodString;
            }, z.core.$strict>>;
            digest: z.ZodString;
            composedAt: z.ZodString;
        }, z.core.$strict>>;
        /** Absent: every analysis, as for the formats made before the models. */
        profile: z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strict>>;
        steps: z.ZodArray<z.ZodObject<{
            step: z.ZodEnum<{
                brief: "brief";
                ricerche: "ricerche";
                opere: "opere";
                misure: "misure";
                bibbia: "bibbia";
            }>;
            status: z.ZodEnum<{
                "da-fare": "da-fare";
                "in-corso": "in-corso";
                "da-approvare": "da-approvare";
                approvato: "approvato";
                fallito: "fallito";
            }>;
        }, z.core.$strict>>;
        counts: z.ZodObject<{
            worksStudied: z.ZodNumber;
            minutesMeasured: z.ZodNumber;
            rulesWithMeasuredSource: z.ZodNumber;
            rulesTotal: z.ZodNumber;
        }, z.core.$strict>;
        spentUsd: z.ZodNumber;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type VideoFormatList = z.infer<typeof VideoFormatListSchema>;
export declare const VideoFormatRefusalSchema: z.ZodEnum<{
    format_sconosciuto: "format_sconosciuto";
    brief_mancante: "brief_mancante";
    revisione_cambiata: "revisione_cambiata";
    mandato_tipo_mancante: "mandato_tipo_mancante";
    troppi_format: "troppi_format";
    motore_non_disponibile: "motore_non_disponibile";
}>;
export type VideoFormatRefusal = z.infer<typeof VideoFormatRefusalSchema>;
//# sourceMappingURL=format-brief.d.ts.map