import { z } from 'zod';
/** Self-contained service boundary, portable without other bridge modules. */
export declare const RICERCA_MANDATE_MAX_CHARS = 16000;
export declare const RICERCA_MANDATE_MAX_ITEMS = 40;
export declare const RICERCA_MANDATE_REPORT_MAX_CHARS = 200000;
/** Service-only: NON vanno in RICERCA_TOOLS né nel manifesto dei modelli. */
export declare const RICERCA_MANDATE_TOOLS: {
    readonly quote: "research_mandate_quote";
    readonly start: "research_mandate_start";
    readonly report: "research_mandate_report";
};
export type ResearchMandateToolName = (typeof RICERCA_MANDATE_TOOLS)[keyof typeof RICERCA_MANDATE_TOOLS];
export declare const ResearchMandateSchema: z.ZodString;
export type ResearchMandate = z.infer<typeof ResearchMandateSchema>;
export declare const ResearchMandateKeySchema: z.ZodString;
export type ResearchMandateKey = z.infer<typeof ResearchMandateKeySchema>;
/** copia di research.ts: model identifier shape (CapabilityModelIdSchema), trimmed at this boundary. */
export declare const ResearchMandateModelSchema: z.ZodString;
export type ResearchMandateModel = z.infer<typeof ResearchMandateModelSchema>;
/** lettura: the mandate carries the text to read; no web tool, no page opening, no works transcription; the answer is the markdown. Absent = ricerca (today). */
export declare const ResearchMandateModeSchema: z.ZodEnum<{
    ricerca: "ricerca";
    lettura: "lettura";
}>;
export type ResearchMandateMode = z.infer<typeof ResearchMandateModeSchema>;
/** copia di research.ts: ResearchIdSchema. */
export declare const ResearchMandateIdSchema: z.ZodString;
export type ResearchMandateId = z.infer<typeof ResearchMandateIdSchema>;
/** copia di research.ts: ResearchStateSchema. */
export declare const ResearchMandateStateSchema: z.ZodEnum<{
    failed: "failed";
    completed: "completed";
    queued: "queued";
    running: "running";
    budget_exhausted: "budget_exhausted";
}>;
export type ResearchMandateState = z.infer<typeof ResearchMandateStateSchema>;
/** copia di research.ts: WebUrlSchema, using Zod URL validation without a refinement. */
export declare const ResearchMandateUrlSchema: z.ZodURL;
export type ResearchMandateUrl = z.infer<typeof ResearchMandateUrlSchema>;
/** copia di research.ts: ResearchSourceSchema. */
export declare const ResearchMandateSourceSchema: z.ZodObject<{
    url: z.ZodURL;
    title: z.ZodOptional<z.ZodString>;
    opened: z.ZodBoolean;
}, z.core.$strict>;
export type ResearchMandateSource = z.infer<typeof ResearchMandateSourceSchema>;
/** copia di research.ts: ResearchCostSchema. */
export declare const ResearchMandateCostSchema: z.ZodObject<{
    usd: z.ZodNumber;
    inputTokens: z.ZodNumber;
    outputTokens: z.ZodNumber;
    webCalls: z.ZodNumber;
    uncertain: z.ZodBoolean;
}, z.core.$strict>;
export type ResearchMandateCost = z.infer<typeof ResearchMandateCostSchema>;
export declare const ResearchMandateQuoteInputSchema: z.ZodObject<{
    model: z.ZodString;
    mode: z.ZodOptional<z.ZodEnum<{
        ricerca: "ricerca";
        lettura: "lettura";
    }>>;
}, z.core.$strict>;
export type ResearchMandateQuoteInput = z.infer<typeof ResearchMandateQuoteInputSchema>;
export declare const ResearchMandateQuoteOutputSchema: z.ZodObject<{
    model: z.ZodString;
    tariffDate: z.ZodString;
    tariffConfirmed: z.ZodBoolean;
    minimumUsd: z.ZodNumber;
    worstCaseUsd: z.ZodNumber;
    agentMaxUsd: z.ZodNumber;
    dayLeftUsd: z.ZodNumber;
}, z.core.$strict>;
export type ResearchMandateQuoteOutput = z.infer<typeof ResearchMandateQuoteOutputSchema>;
export declare const ResearchMandateStartInputSchema: z.ZodObject<{
    mandate: z.ZodString;
    mandateKey: z.ZodString;
    model: z.ZodString;
    maxUsd: z.ZodNumber;
    mode: z.ZodOptional<z.ZodEnum<{
        ricerca: "ricerca";
        lettura: "lettura";
    }>>;
}, z.core.$strict>;
export type ResearchMandateStartInput = z.infer<typeof ResearchMandateStartInputSchema>;
export declare const ResearchMandateStartOutputSchema: z.ZodObject<{
    researchId: z.ZodString;
    state: z.ZodEnum<{
        failed: "failed";
        completed: "completed";
        queued: "queued";
        running: "running";
        budget_exhausted: "budget_exhausted";
    }>;
    /** The same key returns the same research. */
    repeated: z.ZodBoolean;
}, z.core.$strict>;
export type ResearchMandateStartOutput = z.infer<typeof ResearchMandateStartOutputSchema>;
/** The consumer assigns the format work id when translating this proposal. */
export declare const ResearchMandateItemSchema: z.ZodObject<{
    title: z.ZodString;
    where: z.ZodString;
    why: z.ZodString;
    access: z.ZodEnum<{
        pubblica: "pubblica";
        protetta: "protetta";
    }>;
    url: z.ZodNullable<z.ZodURL>;
}, z.core.$strict>;
export type ResearchMandateItem = z.infer<typeof ResearchMandateItemSchema>;
export declare const ResearchMandateReportInputSchema: z.ZodObject<{
    researchId: z.ZodString;
}, z.core.$strict>;
export type ResearchMandateReportInput = z.infer<typeof ResearchMandateReportInputSchema>;
export declare const ResearchMandateReportStateSchema: z.ZodEnum<{
    failed: "failed";
    completed: "completed";
    budget_exhausted: "budget_exhausted";
}>;
export type ResearchMandateReportState = z.infer<typeof ResearchMandateReportStateSchema>;
export declare const ResearchMandateReportOutputSchema: z.ZodObject<{
    researchId: z.ZodString;
    state: z.ZodEnum<{
        failed: "failed";
        completed: "completed";
        budget_exhausted: "budget_exhausted";
    }>;
    model: z.ZodString;
    markdown: z.ZodString;
    items: z.ZodArray<z.ZodObject<{
        title: z.ZodString;
        where: z.ZodString;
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
        opened: z.ZodBoolean;
    }, z.core.$strict>>;
    cost: z.ZodObject<{
        usd: z.ZodNumber;
        inputTokens: z.ZodNumber;
        outputTokens: z.ZodNumber;
        webCalls: z.ZodNumber;
        uncertain: z.ZodBoolean;
    }, z.core.$strict>;
}, z.core.$strict>;
export type ResearchMandateReportOutput = z.infer<typeof ResearchMandateReportOutputSchema>;
export declare const ResearchMandateToolErrorSchema: z.ZodEnum<{
    invalid_request: "invalid_request";
    not_configured: "not_configured";
    not_ready: "not_ready";
    max_usd_above_agent: "max_usd_above_agent";
    unknown_research: "unknown_research";
    tariffa_da_confermare: "tariffa_da_confermare";
    modello_non_ammesso: "modello_non_ammesso";
    mandato_diverso: "mandato_diverso";
}>;
export type ResearchMandateToolError = z.infer<typeof ResearchMandateToolErrorSchema>;
//# sourceMappingURL=mandato.d.ts.map