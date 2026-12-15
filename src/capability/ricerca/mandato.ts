import { z } from 'zod';

/** Self-contained service boundary, portable without other bridge modules. */
export const RICERCA_MANDATE_MAX_CHARS = 16000;
export const RICERCA_MANDATE_MAX_ITEMS = 40;
export const RICERCA_MANDATE_REPORT_MAX_CHARS = 200000;

/** Service-only: NON vanno in RICERCA_TOOLS né nel manifesto dei modelli. */
export const RICERCA_MANDATE_TOOLS = {
  quote: 'research_mandate_quote',
  start: 'research_mandate_start',
  report: 'research_mandate_report',
} as const;
export type ResearchMandateToolName = (typeof RICERCA_MANDATE_TOOLS)[keyof typeof RICERCA_MANDATE_TOOLS];

export const ResearchMandateSchema = z.string().trim().min(1).max(RICERCA_MANDATE_MAX_CHARS);
export type ResearchMandate = z.infer<typeof ResearchMandateSchema>;
export const ResearchMandateKeySchema = z.string().regex(/^[A-Za-z0-9._:-]{1,100}$/);
export type ResearchMandateKey = z.infer<typeof ResearchMandateKeySchema>;
/** copia di research.ts: model identifier shape (CapabilityModelIdSchema), trimmed at this boundary. */
export const ResearchMandateModelSchema = z.string().trim().min(1).max(100);
export type ResearchMandateModel = z.infer<typeof ResearchMandateModelSchema>;

/** lettura: the mandate carries the text to read; no web tool, no page opening, no works transcription; the answer is the markdown. Absent = ricerca (today). */
export const ResearchMandateModeSchema = z.enum(['ricerca', 'lettura']);
export type ResearchMandateMode = z.infer<typeof ResearchMandateModeSchema>;

/** copia di research.ts: ResearchIdSchema. */
export const ResearchMandateIdSchema = z.string().min(1).max(100);
export type ResearchMandateId = z.infer<typeof ResearchMandateIdSchema>;
/** copia di research.ts: ResearchStateSchema. */
export const ResearchMandateStateSchema = z.enum(['queued', 'running', 'completed', 'failed', 'budget_exhausted']);
export type ResearchMandateState = z.infer<typeof ResearchMandateStateSchema>;
/** copia di research.ts: WebUrlSchema, using Zod URL validation without a refinement. */
export const ResearchMandateUrlSchema = z.url({ protocol: /^https?$/ }).max(2000);
export type ResearchMandateUrl = z.infer<typeof ResearchMandateUrlSchema>;
/** copia di research.ts: ResearchSourceSchema. */
export const ResearchMandateSourceSchema = z.strictObject({
  url: ResearchMandateUrlSchema,
  title: z.string().max(500).optional(),
  opened: z.boolean(),
});
export type ResearchMandateSource = z.infer<typeof ResearchMandateSourceSchema>;
/** copia di research.ts: ResearchCostSchema. */
export const ResearchMandateCostSchema = z.strictObject({
  usd: z.number().nonnegative().finite(),
  inputTokens: z.number().int().nonnegative(),
  outputTokens: z.number().int().nonnegative(),
  webCalls: z.number().int().nonnegative(),
  uncertain: z.boolean(),
});
export type ResearchMandateCost = z.infer<typeof ResearchMandateCostSchema>;

export const ResearchMandateQuoteInputSchema = z.strictObject({
  model: ResearchMandateModelSchema,
  mode: ResearchMandateModeSchema.optional(),
});
export type ResearchMandateQuoteInput = z.infer<typeof ResearchMandateQuoteInputSchema>;
export const ResearchMandateQuoteOutputSchema = z.strictObject({
  model: ResearchMandateModelSchema,
  tariffDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  tariffConfirmed: z.boolean(),
  minimumUsd: z.number().positive().finite(),
  worstCaseUsd: z.number().nonnegative().finite(),
  agentMaxUsd: z.number().positive().finite(),
  dayLeftUsd: z.number().nonnegative().finite(),
});
export type ResearchMandateQuoteOutput = z.infer<typeof ResearchMandateQuoteOutputSchema>;

export const ResearchMandateStartInputSchema = z.strictObject({
  mandate: ResearchMandateSchema,
  mandateKey: ResearchMandateKeySchema,
  model: ResearchMandateModelSchema,
  maxUsd: z.number().positive().finite(),
  mode: ResearchMandateModeSchema.optional(),
});
export type ResearchMandateStartInput = z.infer<typeof ResearchMandateStartInputSchema>;
export const ResearchMandateStartOutputSchema = z.strictObject({
  researchId: ResearchMandateIdSchema,
  state: ResearchMandateStateSchema,
  /** The same key returns the same research. */
  repeated: z.boolean(),
});
export type ResearchMandateStartOutput = z.infer<typeof ResearchMandateStartOutputSchema>;

/** The consumer assigns the format work id when translating this proposal. */
export const ResearchMandateItemSchema = z.strictObject({
  title: z.string().min(1).max(200),
  where: z.string().min(1).max(200),
  why: z.string().min(1).max(600),
  access: z.enum(['pubblica', 'protetta']),
  url: ResearchMandateUrlSchema.nullable(),
});
export type ResearchMandateItem = z.infer<typeof ResearchMandateItemSchema>;

export const ResearchMandateReportInputSchema = z.strictObject({
  researchId: ResearchMandateIdSchema,
});
export type ResearchMandateReportInput = z.infer<typeof ResearchMandateReportInputSchema>;
export const ResearchMandateReportStateSchema = ResearchMandateStateSchema.extract(['completed', 'failed', 'budget_exhausted']);
export type ResearchMandateReportState = z.infer<typeof ResearchMandateReportStateSchema>;
export const ResearchMandateReportOutputSchema = z.strictObject({
  researchId: ResearchMandateIdSchema,
  state: ResearchMandateReportStateSchema,
  model: ResearchMandateModelSchema,
  markdown: z.string().max(RICERCA_MANDATE_REPORT_MAX_CHARS),
  items: z.array(ResearchMandateItemSchema).max(RICERCA_MANDATE_MAX_ITEMS),
  sources: z.array(ResearchMandateSourceSchema).max(300),
  cost: ResearchMandateCostSchema,
});
export type ResearchMandateReportOutput = z.infer<typeof ResearchMandateReportOutputSchema>;

export const ResearchMandateToolErrorSchema = z.enum([
  'invalid_request',
  'not_configured',
  'max_usd_above_agent',
  'unknown_research',
  'not_ready',
  'tariffa_da_confermare',
  'modello_non_ammesso',
  'mandato_diverso',
]);
export type ResearchMandateToolError = z.infer<typeof ResearchMandateToolErrorSchema>;
