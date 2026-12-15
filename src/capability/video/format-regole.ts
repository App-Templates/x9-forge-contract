import { z } from 'zod';
import { VideoEngineRevisionSchema } from './engine.js';
import { VideoFormatIdSchema } from './format-brief.js';
import { VideoFormatWorkIdSchema } from './format-ricerche.js';
import { VideoFormatSpanSchema, VIDEO_FORMAT_MAX_MEASURED_WORKS } from './format-opera.js';
import {
  VideoFormatBandSchema, VideoFormatComparedMeasureSchema, VideoFormatMeasureUnitSchema,
} from './format-letture.js';

/** Keeps the format bible small enough to review. */
export const VIDEO_FORMAT_MAX_RULES = 200;
/** Bounds examples to the number of works available for measurement. */
export const VIDEO_FORMAT_MAX_RULE_EXAMPLES = VIDEO_FORMAT_MAX_MEASURED_WORKS;

const TimestampSchema = z.string().min(1).max(40);
const AuthorSchema = z.string().min(1).max(256);
const TitleSchema = z.string().min(1).max(120);
const DetailSchema = z.string().min(1).max(300).nullable();
const CountSchema = z.number().int().min(0);

export const VideoFormatRuleIdSchema = z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/);
export type VideoFormatRuleId = z.infer<typeof VideoFormatRuleIdSchema>;
export const VideoFormatRuleSourceSchema = z.enum(['misurata', 'detta']);
export type VideoFormatRuleSource = z.infer<typeof VideoFormatRuleSourceSchema>;
export const VideoFormatRuleStatusSchema = z.enum(['proposta', 'approvata', 'scartata']);
export type VideoFormatRuleStatus = z.infer<typeof VideoFormatRuleStatusSchema>;
export const VideoFormatRuleStepSchema = z.enum(['copione', 'montaggio']);
export type VideoFormatRuleStep = z.infer<typeof VideoFormatRuleStepSchema>;

/** Where the rule acts when an episode is produced: a machine check on a step, or a preset field. */
export const VideoFormatRuleTargetSchema = z.discriminatedUnion('form', [
  z.strictObject({ form: z.literal('controllo'), step: VideoFormatRuleStepSchema }),
  z.strictObject({ form: z.literal('campo-preset'), field: z.string().min(1).max(80) }),
]);
export type VideoFormatRuleTarget = z.infer<typeof VideoFormatRuleTargetSchema>;

/** The point of a work that shows the rule; the engine checks the work and the span. */
export const VideoFormatRuleExampleSchema = z.strictObject({
  workId: VideoFormatWorkIdSchema,
  span: VideoFormatSpanSchema,
  value: z.number().min(0).finite().nullable(),
});
export type VideoFormatRuleExample = z.infer<typeof VideoFormatRuleExampleSchema>;

const ExamplesSchema = z.array(VideoFormatRuleExampleSchema).max(VIDEO_FORMAT_MAX_RULE_EXAMPLES);
const base = {
  id: VideoFormatRuleIdSchema,
  status: VideoFormatRuleStatusSchema,
  target: VideoFormatRuleTargetSchema,
  examples: ExamplesSchema,
  decidedBy: AuthorSchema.nullable(),
  decidedAt: TimestampSchema.nullable(),
};

export const VideoFormatMeasuredRuleSchema = z.strictObject({
  ...base,
  source: z.literal('misurata'),
  measure: VideoFormatComparedMeasureSchema,
  unit: VideoFormatMeasureUnitSchema,
  band: VideoFormatBandSchema,
});
export type VideoFormatMeasuredRule = z.infer<typeof VideoFormatMeasuredRuleSchema>;

export const VideoFormatSaidRuleSchema = z.strictObject({
  ...base,
  source: z.literal('detta'),
  title: TitleSchema,
  detail: DetailSchema,
  unit: VideoFormatMeasureUnitSchema.nullable(),
  band: VideoFormatBandSchema.nullable(),
  writtenBy: AuthorSchema,
  writtenAt: TimestampSchema,
});
export type VideoFormatSaidRule = z.infer<typeof VideoFormatSaidRuleSchema>;

/** The engine checks: an approved rule has at least one example; a rule without example stays proposed and acts nowhere. */
export const VideoFormatRuleSchema = z.discriminatedUnion('source', [
  VideoFormatMeasuredRuleSchema, VideoFormatSaidRuleSchema,
]);
export type VideoFormatRule = z.infer<typeof VideoFormatRuleSchema>;

/** Discarded rules are not counted. */
export const VideoFormatBibleCountsSchema = z.strictObject({
  total: CountSchema,
  measured: CountSchema,
  said: CountSchema,
  proposed: CountSchema,
  withExample: CountSchema,
});
export type VideoFormatBibleCounts = z.infer<typeof VideoFormatBibleCountsSchema>;

/** Measured rules are recomputed from the saved measures at every read. */
export const VideoFormatBibleSchema = z.strictObject({
  formatId: VideoFormatIdSchema,
  revision: VideoEngineRevisionSchema,
  rules: z.array(VideoFormatRuleSchema).max(VIDEO_FORMAT_MAX_RULES),
  counts: VideoFormatBibleCountsSchema,
  composedAt: TimestampSchema,
});
export type VideoFormatBible = z.infer<typeof VideoFormatBibleSchema>;

export const VideoFormatSaidRuleRequestSchema = z.strictObject({
  title: TitleSchema,
  detail: DetailSchema,
  target: VideoFormatRuleTargetSchema,
  unit: VideoFormatMeasureUnitSchema.nullable(),
  band: VideoFormatBandSchema.nullable(),
  examples: ExamplesSchema,
  writtenBy: AuthorSchema,
  baseRevision: VideoEngineRevisionSchema,
});
export type VideoFormatSaidRuleRequest = z.infer<typeof VideoFormatSaidRuleRequestSchema>;

export const VideoFormatRuleDecisionSchema = z.enum(['approva', 'scarta']);
export type VideoFormatRuleDecision = z.infer<typeof VideoFormatRuleDecisionSchema>;
export const VideoFormatRuleDecisionRequestSchema = z.strictObject({
  decision: VideoFormatRuleDecisionSchema,
  decidedBy: AuthorSchema,
  baseRevision: VideoEngineRevisionSchema,
});
export type VideoFormatRuleDecisionRequest = z.infer<typeof VideoFormatRuleDecisionRequestSchema>;

export const VideoFormatBibleRefusalSchema = z.enum([
  'format_sconosciuto', 'regola_sconosciuta', 'regola_senza_esempio', 'regola_gia_decisa',
  'esempio_fuori_opera', 'troppe_regole', 'revisione_cambiata', 'motore_non_disponibile',
]);
export type VideoFormatBibleRefusal = z.infer<typeof VideoFormatBibleRefusalSchema>;
