import { z } from 'zod';
/** Bounds each researcher's shortlist before comparison and selection. */
export declare const VIDEO_FORMAT_MAX_PROPOSED_WORKS = 40;
/** Allows detailed evidence while bounding stored research reports. */
export declare const VIDEO_FORMAT_REPORT_MAX_CHARS = 200000;
export declare const VideoFormatResearcherSchema: z.ZodEnum<{
    astra: "astra";
    fable: "fable";
}>;
export type VideoFormatResearcher = z.infer<typeof VideoFormatResearcherSchema>;
export declare const VideoFormatResearchRouteSchema: z.ZodEnum<{
    "cap-ricerca": "cap-ricerca";
    regia: "regia";
}>;
export type VideoFormatResearchRoute = z.infer<typeof VideoFormatResearchRouteSchema>;
/** Astra uses the cap-ricerca tariff catalogue; Fable starts through regia. */
export declare const VIDEO_FORMAT_RESEARCHER_ROUTES: {
    readonly astra: "cap-ricerca";
    readonly fable: "regia";
};
export declare const VideoFormatWorkIdSchema: z.ZodString;
export type VideoFormatWorkId = z.infer<typeof VideoFormatWorkIdSchema>;
export declare const VideoFormatWorkAccessSchema: z.ZodEnum<{
    pubblica: "pubblica";
    protetta: "protetta";
}>;
export type VideoFormatWorkAccess = z.infer<typeof VideoFormatWorkAccessSchema>;
export declare const VideoFormatReportWorkSchema: z.ZodObject<{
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
export type VideoFormatReportWork = z.infer<typeof VideoFormatReportWorkSchema>;
/** An unknown tariff is null, never a zero-cost placeholder. */
export declare const VideoFormatResearcherQuoteSchema: z.ZodObject<{
    estimatedUsd: z.ZodNullable<z.ZodNumber>;
    capUsd: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatResearcherQuote = z.infer<typeof VideoFormatResearcherQuoteSchema>;
export declare const VideoFormatResearchQuoteRequestSchema: z.ZodObject<{
    mandateRevision: z.ZodNumber;
    mandateDigest: z.ZodString;
}, z.core.$strict>;
export type VideoFormatResearchQuoteRequest = z.infer<typeof VideoFormatResearchQuoteRequestSchema>;
export declare const VideoFormatResearchQuoteSchema: z.ZodObject<{
    id: z.ZodString;
    mandateRevision: z.ZodNumber;
    mandateDigest: z.ZodString;
    researchers: z.ZodObject<{
        astra: z.ZodObject<{
            estimatedUsd: z.ZodNullable<z.ZodNumber>;
            capUsd: z.ZodNumber;
        }, z.core.$strict>;
        fable: z.ZodObject<{
            estimatedUsd: z.ZodNullable<z.ZodNumber>;
            capUsd: z.ZodNumber;
        }, z.core.$strict>;
    }, z.core.$strict>;
    estimatedUsd: z.ZodNullable<z.ZodNumber>;
    capUsd: z.ZodNumber;
    tariffDate: z.ZodString;
    tariffFresh: z.ZodBoolean;
    expiresAt: z.ZodString;
}, z.core.$strict>;
export type VideoFormatResearchQuote = z.infer<typeof VideoFormatResearchQuoteSchema>;
export declare const VideoFormatResearchStartRequestSchema: z.ZodObject<{
    quoteId: z.ZodString;
    mandateRevision: z.ZodNumber;
    mandateDigest: z.ZodString;
    approvedUsd: z.ZodNumber;
    approvedBy: z.ZodString;
}, z.core.$strict>;
export type VideoFormatResearchStartRequest = z.infer<typeof VideoFormatResearchStartRequestSchema>;
export declare const VideoFormatResearchApprovalSchema: z.ZodObject<{
    quoteId: z.ZodString;
    approvedUsd: z.ZodNumber;
    approvedBy: z.ZodString;
    approvedAt: z.ZodString;
}, z.core.$strict>;
export type VideoFormatResearchApproval = z.infer<typeof VideoFormatResearchApprovalSchema>;
export declare const VideoFormatResearchReportStateSchema: z.ZodObject<{
    researcher: z.ZodEnum<{
        astra: "astra";
        fable: "fable";
    }>;
    route: z.ZodEnum<{
        "cap-ricerca": "cap-ricerca";
        regia: "regia";
    }>;
    mandateRevision: z.ZodNumber;
    mandateDigest: z.ZodString;
    state: z.ZodEnum<{
        failed: "failed";
        completed: "completed";
        queued: "queued";
        running: "running";
        budget_exhausted: "budget_exhausted";
    }>;
    researchId: z.ZodNullable<z.ZodString>;
    summary: z.ZodNullable<z.ZodString>;
    worksProposed: z.ZodNumber;
    sourcesRead: z.ZodNumber;
    spentUsd: z.ZodNullable<z.ZodNumber>;
    hasReport: z.ZodBoolean;
    startedAt: z.ZodString;
    finishedAt: z.ZodNullable<z.ZodString>;
}, z.core.$strict>;
export type VideoFormatResearchReportState = z.infer<typeof VideoFormatResearchReportStateSchema>;
/** The engine checks quote approval and mandate revisions/digests, rejecting
 * reports whose received mandate digest differs from the start as impronta_diversa.
 */
export declare const VideoFormatResearchSchema: z.ZodObject<{
    formatId: z.ZodString;
    mandateRevision: z.ZodNumber;
    mandateDigest: z.ZodString;
    approval: z.ZodObject<{
        quoteId: z.ZodString;
        approvedUsd: z.ZodNumber;
        approvedBy: z.ZodString;
        approvedAt: z.ZodString;
    }, z.core.$strict>;
    reports: z.ZodObject<{
        astra: z.ZodObject<{
            mandateRevision: z.ZodNumber;
            mandateDigest: z.ZodString;
            state: z.ZodEnum<{
                failed: "failed";
                completed: "completed";
                queued: "queued";
                running: "running";
                budget_exhausted: "budget_exhausted";
            }>;
            researchId: z.ZodNullable<z.ZodString>;
            summary: z.ZodNullable<z.ZodString>;
            worksProposed: z.ZodNumber;
            sourcesRead: z.ZodNumber;
            spentUsd: z.ZodNullable<z.ZodNumber>;
            hasReport: z.ZodBoolean;
            startedAt: z.ZodString;
            finishedAt: z.ZodNullable<z.ZodString>;
            researcher: z.ZodLiteral<"astra">;
            route: z.ZodLiteral<"cap-ricerca">;
        }, z.core.$strict>;
        fable: z.ZodObject<{
            mandateRevision: z.ZodNumber;
            mandateDigest: z.ZodString;
            state: z.ZodEnum<{
                failed: "failed";
                completed: "completed";
                queued: "queued";
                running: "running";
                budget_exhausted: "budget_exhausted";
            }>;
            researchId: z.ZodNullable<z.ZodString>;
            summary: z.ZodNullable<z.ZodString>;
            worksProposed: z.ZodNumber;
            sourcesRead: z.ZodNumber;
            spentUsd: z.ZodNullable<z.ZodNumber>;
            hasReport: z.ZodBoolean;
            startedAt: z.ZodString;
            finishedAt: z.ZodNullable<z.ZodString>;
            researcher: z.ZodLiteral<"fable">;
            route: z.ZodLiteral<"regia">;
        }, z.core.$strict>;
    }, z.core.$strict>;
    startedAt: z.ZodString;
    finishedAt: z.ZodNullable<z.ZodString>;
}, z.core.$strict>;
export type VideoFormatResearch = z.infer<typeof VideoFormatResearchSchema>;
/** The researcher is supplied by the report route. */
export declare const VideoFormatResearchReportDocumentSchema: z.ZodObject<{
    mandateDigest: z.ZodString;
    markdown: z.ZodString;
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
    sourcesRead: z.ZodNumber;
    spentUsd: z.ZodNullable<z.ZodNumber>;
}, z.core.$strict>;
export type VideoFormatResearchReportDocument = z.infer<typeof VideoFormatResearchReportDocumentSchema>;
export declare const VideoFormatResearchReportFileSchema: z.ZodObject<{
    mandateDigest: z.ZodString;
    markdown: z.ZodString;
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
    sourcesRead: z.ZodNumber;
    spentUsd: z.ZodNullable<z.ZodNumber>;
    researcher: z.ZodEnum<{
        astra: "astra";
        fable: "fable";
    }>;
    digest: z.ZodString;
    recordedAt: z.ZodString;
}, z.core.$strict>;
export type VideoFormatResearchReportFile = z.infer<typeof VideoFormatResearchReportFileSchema>;
export declare const VideoFormatResearchRefusalSchema: z.ZodEnum<{
    format_sconosciuto: "format_sconosciuto";
    revisione_cambiata: "revisione_cambiata";
    motore_non_disponibile: "motore_non_disponibile";
    mandato_mancante: "mandato_mancante";
    impronta_diversa: "impronta_diversa";
    preventivo_scaduto: "preventivo_scaduto";
    preventivo_diverso: "preventivo_diverso";
    spesa_non_approvata: "spesa_non_approvata";
    tetto_superato: "tetto_superato";
    tariffa_scaduta: "tariffa_scaduta";
    ricerca_gia_avviata: "ricerca_gia_avviata";
    ricercatore_non_pronto: "ricercatore_non_pronto";
    rapporto_mancante: "rapporto_mancante";
    rapporto_doppio: "rapporto_doppio";
}>;
export type VideoFormatResearchRefusal = z.infer<typeof VideoFormatResearchRefusalSchema>;
/** Keeps the works to study within what one selection can realistically cover. */
export declare const VIDEO_FORMAT_MAX_SELECTED_WORKS = 12;
/** User additions complement the researched shortlist without replacing it. */
export declare const VIDEO_FORMAT_MAX_USER_WORKS = 5;
/** Bounds the comparison, and its decisions, to a reviewable stored document. */
export declare const VIDEO_FORMAT_MAX_COMPARISON_POINTS = 60;
/** The engine rejects duplicate proposedBy values and allows none only for user additions. */
export declare const VideoFormatProposedWorkSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    whereToWatch: z.ZodString;
    why: z.ZodString;
    access: z.ZodEnum<{
        pubblica: "pubblica";
        protetta: "protetta";
    }>;
    url: z.ZodNullable<z.ZodURL>;
    proposedBy: z.ZodArray<z.ZodEnum<{
        astra: "astra";
        fable: "fable";
    }>>;
    addedByUser: z.ZodBoolean;
}, z.core.$strict>;
export type VideoFormatProposedWork = z.infer<typeof VideoFormatProposedWorkSchema>;
/** Option order is the order of the four comparison sections. */
export declare const VideoFormatComparisonSectionSchema: z.ZodEnum<{
    concordano: "concordano";
    "solo-uno": "solo-uno";
    divergono: "divergono";
    "da-verificare": "da-verificare";
}>;
export type VideoFormatComparisonSection = z.infer<typeof VideoFormatComparisonSectionSchema>;
export declare const VideoFormatComparisonPositionSchema: z.ZodObject<{
    says: z.ZodString;
    why: z.ZodString;
}, z.core.$strict>;
export type VideoFormatComparisonPosition = z.infer<typeof VideoFormatComparisonPositionSchema>;
export declare const VideoFormatComparisonPointSchema: z.ZodObject<{
    id: z.ZodString;
    section: z.ZodEnum<{
        concordano: "concordano";
        "solo-uno": "solo-uno";
        divergono: "divergono";
        "da-verificare": "da-verificare";
    }>;
    topic: z.ZodString;
    question: z.ZodString;
    positions: z.ZodObject<{
        astra: z.ZodNullable<z.ZodObject<{
            says: z.ZodString;
            why: z.ZodString;
        }, z.core.$strict>>;
        fable: z.ZodNullable<z.ZodObject<{
            says: z.ZodString;
            why: z.ZodString;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    workIds: z.ZodArray<z.ZodString>;
}, z.core.$strict>;
export type VideoFormatComparisonPoint = z.infer<typeof VideoFormatComparisonPointSchema>;
/** Both report digests are required: one researcher alone cannot form a comparison. */
export declare const VideoFormatComparisonDocumentSchema: z.ZodObject<{
    mandateDigest: z.ZodString;
    reportDigests: z.ZodObject<{
        astra: z.ZodString;
        fable: z.ZodString;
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
        proposedBy: z.ZodArray<z.ZodEnum<{
            astra: "astra";
            fable: "fable";
        }>>;
        addedByUser: z.ZodBoolean;
    }, z.core.$strict>>;
    points: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        section: z.ZodEnum<{
            concordano: "concordano";
            "solo-uno": "solo-uno";
            divergono: "divergono";
            "da-verificare": "da-verificare";
        }>;
        topic: z.ZodString;
        question: z.ZodString;
        positions: z.ZodObject<{
            astra: z.ZodNullable<z.ZodObject<{
                says: z.ZodString;
                why: z.ZodString;
            }, z.core.$strict>>;
            fable: z.ZodNullable<z.ZodObject<{
                says: z.ZodString;
                why: z.ZodString;
            }, z.core.$strict>>;
        }, z.core.$strict>;
        workIds: z.ZodArray<z.ZodString>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type VideoFormatComparisonDocument = z.infer<typeof VideoFormatComparisonDocumentSchema>;
export declare const VideoFormatComparisonSchema: z.ZodObject<{
    mandateDigest: z.ZodString;
    reportDigests: z.ZodObject<{
        astra: z.ZodString;
        fable: z.ZodString;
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
        proposedBy: z.ZodArray<z.ZodEnum<{
            astra: "astra";
            fable: "fable";
        }>>;
        addedByUser: z.ZodBoolean;
    }, z.core.$strict>>;
    points: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        section: z.ZodEnum<{
            concordano: "concordano";
            "solo-uno": "solo-uno";
            divergono: "divergono";
            "da-verificare": "da-verificare";
        }>;
        topic: z.ZodString;
        question: z.ZodString;
        positions: z.ZodObject<{
            astra: z.ZodNullable<z.ZodObject<{
                says: z.ZodString;
                why: z.ZodString;
            }, z.core.$strict>>;
            fable: z.ZodNullable<z.ZodObject<{
                says: z.ZodString;
                why: z.ZodString;
            }, z.core.$strict>>;
        }, z.core.$strict>;
        workIds: z.ZodArray<z.ZodString>;
    }, z.core.$strict>>;
    formatId: z.ZodString;
    revision: z.ZodNumber;
    digest: z.ZodString;
    composedAt: z.ZodString;
}, z.core.$strict>;
export type VideoFormatComparison = z.infer<typeof VideoFormatComparisonSchema>;
export declare const VideoFormatDecisionSchema: z.ZodEnum<{
    "da-decidere": "da-decidere";
    "deciso-da-te": "deciso-da-te";
    "lo-dicono-le-misure": "lo-dicono-le-misure";
}>;
export type VideoFormatDecision = z.infer<typeof VideoFormatDecisionSchema>;
export declare const VideoFormatPointDecisionSchema: z.ZodObject<{
    pointId: z.ZodString;
    decision: z.ZodEnum<{
        "da-decidere": "da-decidere";
        "deciso-da-te": "deciso-da-te";
        "lo-dicono-le-misure": "lo-dicono-le-misure";
    }>;
    note: z.ZodNullable<z.ZodString>;
}, z.core.$strict>;
export type VideoFormatPointDecision = z.infer<typeof VideoFormatPointDecisionSchema>;
/** The engine rejects a missing comparison as confronto_mancante and a stale
 * revision or digest as confronto_cambiato.
 */
export declare const VideoFormatSelectionRequestSchema: z.ZodObject<{
    comparisonRevision: z.ZodNumber;
    comparisonDigest: z.ZodString;
    workIds: z.ZodArray<z.ZodString>;
    userWorks: z.ZodArray<z.ZodObject<{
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
    decisions: z.ZodArray<z.ZodObject<{
        pointId: z.ZodString;
        decision: z.ZodEnum<{
            "da-decidere": "da-decidere";
            "deciso-da-te": "deciso-da-te";
            "lo-dicono-le-misure": "lo-dicono-le-misure";
        }>;
        note: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>>;
    confirmedBy: z.ZodString;
}, z.core.$strict>;
export type VideoFormatSelectionRequest = z.infer<typeof VideoFormatSelectionRequestSchema>;
export declare const VideoFormatSelectionSchema: z.ZodObject<{
    confirmedAt: z.ZodString;
    comparisonRevision: z.ZodNumber;
    comparisonDigest: z.ZodString;
    workIds: z.ZodArray<z.ZodString>;
    userWorks: z.ZodArray<z.ZodObject<{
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
    decisions: z.ZodArray<z.ZodObject<{
        pointId: z.ZodString;
        decision: z.ZodEnum<{
            "da-decidere": "da-decidere";
            "deciso-da-te": "deciso-da-te";
            "lo-dicono-le-misure": "lo-dicono-le-misure";
        }>;
        note: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>>;
    confirmedBy: z.ZodString;
    formatId: z.ZodString;
    revision: z.ZodNumber;
    mandateDigest: z.ZodString;
}, z.core.$strict>;
export type VideoFormatSelection = z.infer<typeof VideoFormatSelectionSchema>;
/** Selection refusals are separate from the research refusals. */
export declare const VideoFormatSelectionRefusalSchema: z.ZodEnum<{
    format_sconosciuto: "format_sconosciuto";
    motore_non_disponibile: "motore_non_disponibile";
    rapporto_mancante: "rapporto_mancante";
    confronto_mancante: "confronto_mancante";
    confronto_cambiato: "confronto_cambiato";
    opera_sconosciuta: "opera_sconosciuta";
    troppe_opere: "troppe_opere";
}>;
export type VideoFormatSelectionRefusal = z.infer<typeof VideoFormatSelectionRefusalSchema>;
//# sourceMappingURL=format-ricerche.d.ts.map