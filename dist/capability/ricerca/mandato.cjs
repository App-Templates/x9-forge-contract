"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResearchMandateToolErrorSchema = exports.ResearchMandateReportOutputSchema = exports.ResearchMandateReportStateSchema = exports.ResearchMandateReportInputSchema = exports.ResearchMandateItemSchema = exports.ResearchMandateStartOutputSchema = exports.ResearchMandateStartInputSchema = exports.ResearchMandateQuoteOutputSchema = exports.ResearchMandateQuoteInputSchema = exports.ResearchMandateCostSchema = exports.ResearchMandateSourceSchema = exports.ResearchMandateUrlSchema = exports.ResearchMandateStateSchema = exports.ResearchMandateIdSchema = exports.ResearchMandateModeSchema = exports.ResearchMandateModelSchema = exports.ResearchMandateKeySchema = exports.ResearchMandateSchema = exports.RICERCA_MANDATE_TOOLS = exports.RICERCA_MANDATE_REPORT_MAX_CHARS = exports.RICERCA_MANDATE_MAX_ITEMS = exports.RICERCA_MANDATE_MAX_CHARS = void 0;
const zod_1 = require("zod");
/** Self-contained service boundary, portable without other bridge modules. */
exports.RICERCA_MANDATE_MAX_CHARS = 16000;
exports.RICERCA_MANDATE_MAX_ITEMS = 40;
exports.RICERCA_MANDATE_REPORT_MAX_CHARS = 200000;
/** Service-only: NON vanno in RICERCA_TOOLS né nel manifesto dei modelli. */
exports.RICERCA_MANDATE_TOOLS = {
    quote: 'research_mandate_quote',
    start: 'research_mandate_start',
    report: 'research_mandate_report',
};
exports.ResearchMandateSchema = zod_1.z.string().trim().min(1).max(exports.RICERCA_MANDATE_MAX_CHARS);
exports.ResearchMandateKeySchema = zod_1.z.string().regex(/^[A-Za-z0-9._:-]{1,100}$/);
/** copia di research.ts: model identifier shape (CapabilityModelIdSchema), trimmed at this boundary. */
exports.ResearchMandateModelSchema = zod_1.z.string().trim().min(1).max(100);
/** lettura: the mandate carries the text to read; no web tool, no page opening, no works transcription; the answer is the markdown. Absent = ricerca (today). */
exports.ResearchMandateModeSchema = zod_1.z.enum(['ricerca', 'lettura']);
/** copia di research.ts: ResearchIdSchema. */
exports.ResearchMandateIdSchema = zod_1.z.string().min(1).max(100);
/** copia di research.ts: ResearchStateSchema. */
exports.ResearchMandateStateSchema = zod_1.z.enum(['queued', 'running', 'completed', 'failed', 'budget_exhausted']);
/** copia di research.ts: WebUrlSchema, using Zod URL validation without a refinement. */
exports.ResearchMandateUrlSchema = zod_1.z.url({ protocol: /^https?$/ }).max(2000);
/** copia di research.ts: ResearchSourceSchema. */
exports.ResearchMandateSourceSchema = zod_1.z.strictObject({
    url: exports.ResearchMandateUrlSchema,
    title: zod_1.z.string().max(500).optional(),
    opened: zod_1.z.boolean(),
});
/** copia di research.ts: ResearchCostSchema. */
exports.ResearchMandateCostSchema = zod_1.z.strictObject({
    usd: zod_1.z.number().nonnegative().finite(),
    inputTokens: zod_1.z.number().int().nonnegative(),
    outputTokens: zod_1.z.number().int().nonnegative(),
    webCalls: zod_1.z.number().int().nonnegative(),
    uncertain: zod_1.z.boolean(),
});
exports.ResearchMandateQuoteInputSchema = zod_1.z.strictObject({
    model: exports.ResearchMandateModelSchema,
    mode: exports.ResearchMandateModeSchema.optional(),
});
exports.ResearchMandateQuoteOutputSchema = zod_1.z.strictObject({
    model: exports.ResearchMandateModelSchema,
    tariffDate: zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    tariffConfirmed: zod_1.z.boolean(),
    minimumUsd: zod_1.z.number().positive().finite(),
    worstCaseUsd: zod_1.z.number().nonnegative().finite(),
    agentMaxUsd: zod_1.z.number().positive().finite(),
    dayLeftUsd: zod_1.z.number().nonnegative().finite(),
});
exports.ResearchMandateStartInputSchema = zod_1.z.strictObject({
    mandate: exports.ResearchMandateSchema,
    mandateKey: exports.ResearchMandateKeySchema,
    model: exports.ResearchMandateModelSchema,
    maxUsd: zod_1.z.number().positive().finite(),
    mode: exports.ResearchMandateModeSchema.optional(),
});
exports.ResearchMandateStartOutputSchema = zod_1.z.strictObject({
    researchId: exports.ResearchMandateIdSchema,
    state: exports.ResearchMandateStateSchema,
    /** The same key returns the same research. */
    repeated: zod_1.z.boolean(),
});
/** The consumer assigns the format work id when translating this proposal. */
exports.ResearchMandateItemSchema = zod_1.z.strictObject({
    title: zod_1.z.string().min(1).max(200),
    where: zod_1.z.string().min(1).max(200),
    why: zod_1.z.string().min(1).max(600),
    access: zod_1.z.enum(['pubblica', 'protetta']),
    url: exports.ResearchMandateUrlSchema.nullable(),
});
exports.ResearchMandateReportInputSchema = zod_1.z.strictObject({
    researchId: exports.ResearchMandateIdSchema,
});
exports.ResearchMandateReportStateSchema = exports.ResearchMandateStateSchema.extract(['completed', 'failed', 'budget_exhausted']);
exports.ResearchMandateReportOutputSchema = zod_1.z.strictObject({
    researchId: exports.ResearchMandateIdSchema,
    state: exports.ResearchMandateReportStateSchema,
    model: exports.ResearchMandateModelSchema,
    markdown: zod_1.z.string().max(exports.RICERCA_MANDATE_REPORT_MAX_CHARS),
    items: zod_1.z.array(exports.ResearchMandateItemSchema).max(exports.RICERCA_MANDATE_MAX_ITEMS),
    sources: zod_1.z.array(exports.ResearchMandateSourceSchema).max(300),
    cost: exports.ResearchMandateCostSchema,
});
exports.ResearchMandateToolErrorSchema = zod_1.z.enum([
    'invalid_request',
    'not_configured',
    'max_usd_above_agent',
    'unknown_research',
    'not_ready',
    'tariffa_da_confermare',
    'modello_non_ammesso',
    'mandato_diverso',
]);
//# sourceMappingURL=mandato.js.map