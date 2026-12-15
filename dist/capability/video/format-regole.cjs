"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideoFormatBibleRefusalSchema = exports.VideoFormatRuleDecisionRequestSchema = exports.VideoFormatRuleDecisionSchema = exports.VideoFormatSaidRuleRequestSchema = exports.VideoFormatBibleSchema = exports.VideoFormatBibleCountsSchema = exports.VideoFormatRuleSchema = exports.VideoFormatSaidRuleSchema = exports.VideoFormatMeasuredRuleSchema = exports.VideoFormatRuleExampleSchema = exports.VideoFormatRuleTargetSchema = exports.VideoFormatRuleStepSchema = exports.VideoFormatRuleStatusSchema = exports.VideoFormatRuleSourceSchema = exports.VideoFormatRuleIdSchema = exports.VIDEO_FORMAT_MAX_RULE_EXAMPLES = exports.VIDEO_FORMAT_MAX_RULES = void 0;
const zod_1 = require("zod");
const engine_js_1 = require("./engine.cjs");
const format_brief_js_1 = require("./format-brief.cjs");
const format_ricerche_js_1 = require("./format-ricerche.cjs");
const format_opera_js_1 = require("./format-opera.cjs");
const format_letture_js_1 = require("./format-letture.cjs");
/** Keeps the format bible small enough to review. */
exports.VIDEO_FORMAT_MAX_RULES = 200;
/** Bounds examples to the number of works available for measurement. */
exports.VIDEO_FORMAT_MAX_RULE_EXAMPLES = format_opera_js_1.VIDEO_FORMAT_MAX_MEASURED_WORKS;
const TimestampSchema = zod_1.z.string().min(1).max(40);
const AuthorSchema = zod_1.z.string().min(1).max(256);
const TitleSchema = zod_1.z.string().min(1).max(120);
const DetailSchema = zod_1.z.string().min(1).max(300).nullable();
const CountSchema = zod_1.z.number().int().min(0);
exports.VideoFormatRuleIdSchema = zod_1.z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/);
exports.VideoFormatRuleSourceSchema = zod_1.z.enum(['misurata', 'detta']);
exports.VideoFormatRuleStatusSchema = zod_1.z.enum(['proposta', 'approvata', 'scartata']);
exports.VideoFormatRuleStepSchema = zod_1.z.enum(['copione', 'montaggio']);
/** Where the rule acts when an episode is produced: a machine check on a step, or a preset field. */
exports.VideoFormatRuleTargetSchema = zod_1.z.discriminatedUnion('form', [
    zod_1.z.strictObject({ form: zod_1.z.literal('controllo'), step: exports.VideoFormatRuleStepSchema }),
    zod_1.z.strictObject({ form: zod_1.z.literal('campo-preset'), field: zod_1.z.string().min(1).max(80) }),
]);
/** The point of a work that shows the rule; the engine checks the work and the span. */
exports.VideoFormatRuleExampleSchema = zod_1.z.strictObject({
    workId: format_ricerche_js_1.VideoFormatWorkIdSchema,
    span: format_opera_js_1.VideoFormatSpanSchema,
    value: zod_1.z.number().min(0).finite().nullable(),
});
const ExamplesSchema = zod_1.z.array(exports.VideoFormatRuleExampleSchema).max(exports.VIDEO_FORMAT_MAX_RULE_EXAMPLES);
const base = {
    id: exports.VideoFormatRuleIdSchema,
    status: exports.VideoFormatRuleStatusSchema,
    target: exports.VideoFormatRuleTargetSchema,
    examples: ExamplesSchema,
    decidedBy: AuthorSchema.nullable(),
    decidedAt: TimestampSchema.nullable(),
};
exports.VideoFormatMeasuredRuleSchema = zod_1.z.strictObject({
    ...base,
    source: zod_1.z.literal('misurata'),
    measure: format_letture_js_1.VideoFormatComparedMeasureSchema,
    unit: format_letture_js_1.VideoFormatMeasureUnitSchema,
    band: format_letture_js_1.VideoFormatBandSchema,
});
exports.VideoFormatSaidRuleSchema = zod_1.z.strictObject({
    ...base,
    source: zod_1.z.literal('detta'),
    title: TitleSchema,
    detail: DetailSchema,
    unit: format_letture_js_1.VideoFormatMeasureUnitSchema.nullable(),
    band: format_letture_js_1.VideoFormatBandSchema.nullable(),
    writtenBy: AuthorSchema,
    writtenAt: TimestampSchema,
});
/** The engine checks: an approved rule has at least one example; a rule without example stays proposed and acts nowhere. */
exports.VideoFormatRuleSchema = zod_1.z.discriminatedUnion('source', [
    exports.VideoFormatMeasuredRuleSchema, exports.VideoFormatSaidRuleSchema,
]);
/** Discarded rules are not counted. */
exports.VideoFormatBibleCountsSchema = zod_1.z.strictObject({
    total: CountSchema,
    measured: CountSchema,
    said: CountSchema,
    proposed: CountSchema,
    withExample: CountSchema,
});
/** Measured rules are recomputed from the saved measures at every read. */
exports.VideoFormatBibleSchema = zod_1.z.strictObject({
    formatId: format_brief_js_1.VideoFormatIdSchema,
    revision: engine_js_1.VideoEngineRevisionSchema,
    rules: zod_1.z.array(exports.VideoFormatRuleSchema).max(exports.VIDEO_FORMAT_MAX_RULES),
    counts: exports.VideoFormatBibleCountsSchema,
    composedAt: TimestampSchema,
});
exports.VideoFormatSaidRuleRequestSchema = zod_1.z.strictObject({
    title: TitleSchema,
    detail: DetailSchema,
    target: exports.VideoFormatRuleTargetSchema,
    unit: format_letture_js_1.VideoFormatMeasureUnitSchema.nullable(),
    band: format_letture_js_1.VideoFormatBandSchema.nullable(),
    examples: ExamplesSchema,
    writtenBy: AuthorSchema,
    baseRevision: engine_js_1.VideoEngineRevisionSchema,
});
exports.VideoFormatRuleDecisionSchema = zod_1.z.enum(['approva', 'scarta']);
exports.VideoFormatRuleDecisionRequestSchema = zod_1.z.strictObject({
    decision: exports.VideoFormatRuleDecisionSchema,
    decidedBy: AuthorSchema,
    baseRevision: engine_js_1.VideoEngineRevisionSchema,
});
exports.VideoFormatBibleRefusalSchema = zod_1.z.enum([
    'format_sconosciuto', 'regola_sconosciuta', 'regola_senza_esempio', 'regola_gia_decisa',
    'esempio_fuori_opera', 'troppe_regole', 'revisione_cambiata', 'motore_non_disponibile',
]);
//# sourceMappingURL=format-regole.js.map