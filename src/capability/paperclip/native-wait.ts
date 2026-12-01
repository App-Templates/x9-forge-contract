import { z } from 'zod';
import { DecisionRequestIdSchema } from '../../organization/decision-request.js';
import { ResearchIdSchema } from '../ricerca/research.js';
import { PaperclipConfermaCorpoSchema } from '../paperclip-protocollo/wire-scritture.js';
import { PAPERCLIP_CRITERI_MASSIMI, PAPERCLIP_CRITERIO_MAX } from '../paperclip-protocollo/wire-creazione.js';
import { AssetSha256Schema } from '../../organization/asset.js';
import { LabPublicationRecipientSchema } from '../lab/tools.js';
import { WikiPageSchema } from '../lab/wiki.js';
import {
  PaperclipAgentIdSchema, PaperclipAssignAgentInputSchema, PaperclipAssignAgentRefInputSchema, PaperclipAssignInputSchema,
  PaperclipAssignRefInputSchema, PaperclipCreateIssueAgentInputSchema, PaperclipCreateIssueInputSchema, PaperclipIssueViewSchema,
  PaperclipReviewInputSchema,
} from './tools.js';

/**
 * Native waits of the P6 «C» variant (PROTOCOLLO-PAPERCLIP-P6.md): what a task waits for is declared to Paperclip, never
 * kept by X9 (P-04, P-05, P-15). Additive: the existing tool inputs and PAPERCLIP_TOOLS are unchanged; a consumer exposes
 * these schemas only behind its own experimental flag.
 *
 * Paperclip 2026.1005.0 semantics these schemas follow:
 * - entering `blocked` needs unresolved blockers, a pending interaction/approval or an `unblockDescriptor`, and an agent
 *   may name only itself as the unblock owner (`routes/issues.ts` PATCH, 422/403);
 * - a parent that truly waits on a child models it with blockers, `parentId` alone is not a dependency
 *   (`doc/execution-semantics.md` «Blockers»); `POST /issues/:id/children` with `blockParentUntilDone` adds the blocker;
 * - an async external job owned by the assignee is a one-shot monitor (`executionPolicy.monitor.nextCheckAt`, notes up to
 *   500 characters, serviceName up to 120), consumed by an `issue_monitor_due` wake.
 * Paperclip monitors support timeoutAt, maxAttempts and recoveryPolicy (validators/issue.ts:390-430).
 * The bridge uses wake_owner and bounds the first check to one week, equal to retryAfterSeconds. Checks are one-shot:
 * the owner explicitly rearms them, either with numeric bounds or until an external event, without a timeout.
 */
export const PAPERCLIP_NATIVE_WAIT_TOOLS = { checkLater: 'paperclip_check_later' } as const;
export const PAPERCLIP_CHECK_LATER_MAX_SECONDS = 604_800;

export const PAPERCLIP_FOLLOW_UP_MAX_ATTEMPTS = 5;
/** Paperclip caps numeric maxAttempts at 100; null has no attempt ceiling (validators/issue.ts:418-426). */
export const PAPERCLIP_MONITOR_MAX_ATTEMPTS_CAP = 100;
/**
 * `attempts` = at most that many wake-ups FROM NOW, whatever the task already had. Paperclip keeps one count per task
 * that is never reset and refuses a rearm when count >= maxAttempts (server/src/services/issue-execution-policy.ts:221),
 * so the bridge writes maxAttempts = live count + attempts, capped at 100 for numeric bounds only.
 * `until_external_event` explicitly removes the attempt ceiling without adding a timeout or resetting the count.
 * Both modes require explicit rearming of each one-shot check. A blocked wait cannot carry this field because a
 * monitor never fires on a blocked issue.
 */
export const PaperclipFollowUpSchema = z.union([
  z.strictObject({ attempts: z.int().min(1).max(PAPERCLIP_FOLLOW_UP_MAX_ATTEMPTS) }),
  z.strictObject({ mode: z.literal('until_external_event') }),
]).describe(`With attempts, Paperclip wakes the owner at most attempts times from now, whatever the task already had; after the last wake rearming is refused and the owner handles the next step. Numeric maxAttempts is capped at ${PAPERCLIP_MONITOR_MAX_ATTEMPTS_CAP}: close to it fewer than attempts wake-ups may remain, and at the numeric cap rearming is refused. Explicit mode until_external_event has no attempt ceiling and no timeout. Each check is one-shot and requires explicit rearming; the first check is within seven days; blocked waits have no monitor`);
export type PaperclipFollowUp = z.infer<typeof PaperclipFollowUpSchema>;

/** The only monitor recovery policy the bridge uses; Paperclip supports three policies. */
export const PAPERCLIP_MONITOR_RECOVERY_POLICIES = ['wake_owner'] as const;

/**
 * The single builder of the monitor bounds sent to Paperclip; existing checks remain unbounded.
 * `attemptCount` is the live count of the task, passed only with a followUp the agent just gave; a limit the task
 * already holds is absolute and is written back with `attemptCount` omitted (0). Only an explicit
 * `until_external_event` input sets maxAttempts to null, without a timeout or a change to the live count.
 */
export function paperclipMonitorBounds(followUp: PaperclipFollowUp | undefined, attemptCount = 0):
  { maxAttempts: number | null; recoveryPolicy: (typeof PAPERCLIP_MONITOR_RECOVERY_POLICIES)[number] } | undefined {
  if (followUp === undefined) return undefined;
  if ('mode' in followUp) return { maxAttempts: null, recoveryPolicy: PAPERCLIP_MONITOR_RECOVERY_POLICIES[0] }; // 'until_external_event' has no attempt ceiling.
  const used = Number.isInteger(attemptCount) && attemptCount > 0 ? attemptCount : 0;
  return {
    maxAttempts: Math.min(used + followUp.attempts, PAPERCLIP_MONITOR_MAX_ATTEMPTS_CAP),
    recoveryPolicy: PAPERCLIP_MONITOR_RECOVERY_POLICIES[0],
  };
}

/** Exact refusal text copied from Paperclip server/src/services/issue-execution-policy.ts:75. */
export const PAPERCLIP_MONITOR_EXHAUSTED_TEXT = 'Monitor bounds are already exhausted';

/** Paperclip supplies no error code for this refusal: status and the exact trimmed text identify it. */
export function isPaperclipMonitorExhausted(httpStatus: number, text: string | null | undefined): boolean {
  return httpStatus === 422 && (text ?? '').trim() === PAPERCLIP_MONITOR_EXHAUSTED_TEXT;
}

/** The single question of an «ask another agent» interaction and the limits of its texts (Paperclip answers it with free text). */
export const PAPERCLIP_ASK_QUESTION_ID = 'detail';
export const PAPERCLIP_ASK_QUESTION_MAX = 2000;
export const PAPERCLIP_ANSWER_MAX = 4000;
/** The wake reason Paperclip gives the addressee of a pending interaction (`routes/issues.ts`). */
export const PAPERCLIP_INTERACTION_PENDING_WAKE = 'interaction_pending';
const ASK_IDEMPOTENCY_KEY_MAX = 255;

const Text = z.string().min(1).max(4096).refine(value => value.trim().length > 0, 'Non-blank text required');
const IssueIds = z.array(z.uuid()).min(1).max(20)
  .refine(values => new Set(values).size === values.length, 'Blocking issue IDs must be unique');

/**
 * What a wait expects, declared with the identifiers the tools returned (`email_request_decision` gives `requestId`,
 * `research_start` gives `researchId`): the link is data, never an id written inside the free text of `action` or `notes`.
 */
export const PAPERCLIP_WAIT_REF_KINDS = ['decision', 'research'] as const;
export const PaperclipWaitRefSchema = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('decision'), requestId: DecisionRequestIdSchema }),
  z.strictObject({ kind: z.literal('research'), researchId: ResearchIdSchema }),
]);
export type PaperclipWaitRef = z.infer<typeof PaperclipWaitRefSchema>;

/** The only key by which references are compared: `decision:<requestId>` or `research:<researchId>`. */
export function paperclipWaitRefKey(ref: PaperclipWaitRef): string {
  return ref.kind === 'decision' ? `decision:${ref.requestId}` : `research:${ref.researchId}`;
}

export const PaperclipWaitsOnSchema = z.array(PaperclipWaitRefSchema).min(1).max(20)
  .refine(refs => new Set(refs.map(paperclipWaitRefKey)).size === refs.length, 'Waited-on references must be unique')
  .describe('The decisions or researches this wait expects, with their identifiers');

/**
 * Who unblocks a wait, declared by the agent with fixed words (the free text of `action` is never read to decide):
 * - `self`: an action of the agent itself;
 * - `external`: a contact or event outside the company's agents; the answer wakes the agent, which stays the owner;
 * - `company_agent`: another agent of the company, which Paperclip refuses (an agent names only itself, 403) and
 *   which is not awaited with this tool.
 */
export const PAPERCLIP_WAIT_UNBLOCKERS = ['self', 'external', 'company_agent'] as const;
export const PaperclipWaitUnblockerSchema = z.enum(PAPERCLIP_WAIT_UNBLOCKERS);
export type PaperclipWaitUnblocker = z.infer<typeof PaperclipWaitUnblockerSchema>;

/** The concrete action that unblocks the task, owned by the calling agent itself (Paperclip: agents name only themselves). */
export const PaperclipWaitingForSchema = z.strictObject({
  action: Text.max(2000),
  unblockedBy: PaperclipWaitUnblockerSchema.describe(
    'Who unblocks the wait: self (an action of your own), external (a contact or event outside the company agents); company_agent (another company agent) is refused',
  ),
  waitsOn: PaperclipWaitsOnSchema.optional(),
});

/** Closed list of the refusals of a wait declaration; the name is both the reason and the log code. */
export const PAPERCLIP_WAIT_REFUSALS = ['wait_for_company_agent'] as const;
export type PaperclipWaitRefusal = (typeof PAPERCLIP_WAIT_REFUSALS)[number];

export type PaperclipUnblockDescriptorResult =
  | { ok: true; descriptor: { owner: { agentId: string }; action: string } }
  | { ok: false; refusal: PaperclipWaitRefusal };

/**
 * The `unblockDescriptor` Paperclip stores (strict: only `owner` and `action`; the declaration stays in the call).
 * The refusal comes from the declared `unblockedBy`, never from `action`.
 */
export function paperclipUnblockDescriptor(waitingFor: PaperclipWaitingFor, agentId: string): PaperclipUnblockDescriptorResult {
  const owner = z.uuid().parse(agentId);
  const { action, unblockedBy } = PaperclipWaitingForSchema.parse(waitingFor);
  if (unblockedBy === 'company_agent') return { ok: false, refusal: 'wait_for_company_agent' };
  return { ok: true, descriptor: { owner: { agentId: owner }, action } };
}

/** One-shot check of an async job the agent owns: Paperclip wakes it (issue_monitor_due) after afterSeconds. */
export const PaperclipCheckLaterSchema = z.strictObject({
  afterSeconds: z.number().int().min(30).max(PAPERCLIP_CHECK_LATER_MAX_SECONDS),
  notes: Text.max(500),
  serviceName: Text.max(120).optional(),
  waitsOn: PaperclipWaitsOnSchema.optional(),
  followUp: PaperclipFollowUpSchema.optional(),
});

/** A decision asked of another agent (resolved from `roleRef` by the consumer): Paperclip interaction + task in_review. */
export const PaperclipAskSchema = z.strictObject({ roleRef: Text.max(120), question: Text.max(PAPERCLIP_ASK_QUESTION_MAX) });

/**
 * The Director's answer to a request has an outcome. When it is not a go-ahead it says how to fix (one move, who makes it,
 * which tool), and a prohibition also says what lifts it, using the two native forms of waiting Paperclip has: a blocker
 * on an issue or a scheduled check. Additive and optional: closures without `answer` are unchanged (the service enforces it, 8252).
 */
export const PAPERCLIP_ANSWER_OUTCOMES = ['approved', 'not_approved', 'forbidden'] as const;
export const PAPERCLIP_ANSWER_ACTORS = ['asker', 'director', 'referent'] as const;
export const PaperclipAnswerHowToFixSchema = z.strictObject({
  move: Text.max(500),
  who: z.enum(PAPERCLIP_ANSWER_ACTORS),
  tool: Text.max(80).optional(),
});
/**
 * The decision state belongs to services/memory. At the native recheck the consumer reads the request and outcome
 * with the existing internalMemoryDecisionRequestReadContract: params.requestId comes from this source; query.tenantId
 * and query.agentId identify the real reader. This reference grants no access. Neither elapsed time nor state decided
 * alone lifts a prohibition. Accessibility, scope, author and linkage are checked by the consumer before closure (8252).
 */
export const PaperclipAnswerCheckSourceSchema = z.strictObject({
  service: z.literal('memory'),
  requestId: DecisionRequestIdSchema.describe('Decision read by the check source'),
});
export type PaperclipAnswerCheckSource = z.infer<typeof PaperclipAnswerCheckSourceSchema>;

export const PaperclipAnswerLiftConditionSchema = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('blocked_by_issue'), issueId: z.uuid() }),
  z.strictObject({
    kind: z.literal('check_after'),
    afterSeconds: z.number().int().min(30).max(PAPERCLIP_CHECK_LATER_MAX_SECONDS),
    source: PaperclipAnswerCheckSourceSchema.optional(),
  }),
]);
export const PaperclipDirectorAnswerSchema = z.strictObject({
  outcome: z.enum(PAPERCLIP_ANSWER_OUTCOMES),
  howToFix: PaperclipAnswerHowToFixSchema.optional(),
  liftCondition: PaperclipAnswerLiftConditionSchema.optional(),
}).superRefine((value, ctx) => {
  if (value.outcome === 'approved') {
    if (value.howToFix !== undefined) ctx.addIssue({ code: 'custom', path: ['howToFix'], message: 'An approval carries no howToFix' });
    if (value.liftCondition !== undefined) ctx.addIssue({ code: 'custom', path: ['liftCondition'], message: 'An approval carries no liftCondition' });
  }
  if (value.outcome !== 'approved' && value.howToFix === undefined) {
    ctx.addIssue({ code: 'custom', path: ['howToFix'], message: 'An answer that is not a go-ahead says how to fix' });
  }
  if (value.outcome === 'not_approved' && value.liftCondition !== undefined) {
    ctx.addIssue({ code: 'custom', path: ['liftCondition'], message: 'Only a prohibition carries a liftCondition' });
  }
  if (value.outcome === 'forbidden' && value.liftCondition === undefined) {
    ctx.addIssue({ code: 'custom', path: ['liftCondition'], message: 'A prohibition says what lifts it' });
  }
});
export type PaperclipDirectorAnswer = z.infer<typeof PaperclipDirectorAnswerSchema>;

/**
 * How the Director resolved a request: answered it (`response`, or `clearance` = a go-ahead), handed the same task to the
 * colleague it belongs to (`reroute`, by agent id, never by role), or hit a technical fault meant for a person. Without
 * it a fault could not be told from an answer, and a fault cannot become a new task for another chief. Additive and
 * optional; the service consumes it (8385). A fault code is a short machine code, never free text to be parsed.
 */
export const PAPERCLIP_DIRECTOR_RESOLUTION_KINDS = ['answer', 'reroute', 'technical_fault'] as const;
export const PaperclipDirectorResolutionSchema = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('answer'), mode: z.enum(['response', 'clearance']) }),
  z.strictObject({ kind: z.literal('reroute'), assigneeAgentId: PaperclipAgentIdSchema }),
  z.strictObject({ kind: z.literal('technical_fault'), faultCode: Text.max(120) }),
]);
export type PaperclipDirectorResolution = z.infer<typeof PaperclipDirectorResolutionSchema>;

const ANSWER_OUTCOME_LINES = { approved: 'Esito: approvato.', not_approved: 'Esito: non approvato.', forbidden: 'Esito: vietato.' } as const;
const ANSWER_ACTOR_WORDS = { asker: 'tu', director: 'il Director', referent: 'il referente' } as const;

/** Fixed Italian lines (the readers are the company's agents) composed from the answer; pure. */
export function paperclipDirectorAnswerLines(answer: PaperclipDirectorAnswer): string {
  const lines: string[] = [ANSWER_OUTCOME_LINES[answer.outcome]];
  if (answer.howToFix !== undefined) {
    const tool = answer.howToFix.tool === undefined ? '' : `; strumento: ${answer.howToFix.tool}`;
    lines.push(`Come correggere: ${answer.howToFix.move} (chi: ${ANSWER_ACTOR_WORDS[answer.howToFix.who]}${tool}).`);
  }
  const lift = answer.liftCondition;
  if (lift?.kind === 'blocked_by_issue') {
    lines.push(`Il divieto cade quando l'incarico ${lift.issueId} è chiuso: blocca il tuo incarico con blockedByIssueIds.`);
  } else if (lift?.kind === 'check_after') {
    lines.push(`Il divieto va ricontrollato fra ${lift.afterSeconds} secondi: usa un controllo programmato (checkLater afterSeconds ${lift.afterSeconds}).`);
    if (lift.source !== undefined) {
      lines.push(`Fonte del ricontrollo: Memoria, richiesta ${lift.source.requestId}. Al ricontrollo nativo rileggi la richiesta e l'esito: né il tempo trascorso né lo stato decided danno da soli il via libera.`);
    }
  }
  return lines.join('\n');
}

/**
 * Lab requests (8382). The Lab used to receive free text: the topics never reached acceptanceCriteria and the closing
 * did not say which pages cover each topic. `labRequest` carries question, why and topics (written by the asker); the
 * parent and the addressee are service data, never trusted from the model. Additive and optional: the general create
 * contract is unchanged (8386 will require it for new Lab requests). No plan is required, the Director may ask the Lab
 * before a plan exists.
 */
const LabText = (max: number) => z.string().trim().min(1).max(max);
const LabTopic = LabText(PAPERCLIP_CRITERIO_MAX);
const uniqueTexts = (values: readonly string[]): boolean => new Set(values).size === values.length;
export const PaperclipLabRequestSchema = z.strictObject({
  question: LabText(2000),
  why: LabText(2000),
  topics: z.array(LabTopic).min(1).max(PAPERCLIP_CRITERI_MASSIMI).refine(uniqueTexts, 'Topics must be unique'),
  recipient: LabPublicationRecipientSchema,
});
export type PaperclipLabRequest = z.infer<typeof PaperclipLabRequestSchema>;

/** Native acceptance criteria are exactly the requested topics, not a second list with other names. */
export function paperclipLabAcceptanceCriteria(request: PaperclipLabRequest): string[] {
  return [...request.topics];
}

const LabPageSchema = z.strictObject({ slug: WikiPageSchema.shape.slug, version: WikiPageSchema.shape.version, digest: AssetSha256Schema });
const LabTopicRowSchema = z.discriminatedUnion('coverage', [
  z.strictObject({ topic: LabTopic, coverage: z.literal('covered'), pages: z.array(LabPageSchema).min(1).max(50) }),
  z.strictObject({ topic: LabTopic, coverage: z.literal('gap'), reason: LabText(2000) }),
]);
/** One row per requested topic: covered by published pages (slug, version, digest) or a declared gap with its reason. */
export const PaperclipLabAnswerSchema = z.strictObject({
  topics: z.array(LabTopicRowSchema).min(1).max(PAPERCLIP_CRITERI_MASSIMI)
    .refine(rows => uniqueTexts(rows.map(row => row.topic)), 'A topic is answered once'),
});
export type PaperclipLabAnswer = z.infer<typeof PaperclipLabAnswerSchema>;

/** Undefined when the answer has exactly one row for every requested topic and no other; else the problem. */
export function paperclipLabCoverageProblem(request: PaperclipLabRequest, answer: PaperclipLabAnswer): string | undefined {
  const requested = new Set(request.topics);
  const answered = new Set(answer.topics.map(row => row.topic));
  if (requested.size !== answered.size) return 'The answer must have exactly one row for each requested topic';
  if (answer.topics.length !== answered.size) return 'A topic is answered more than once';
  for (const topic of answered) if (!requested.has(topic)) return `Topic not requested: ${topic}`;
  return undefined;
}

/** What the asker decides on the Lab's answer: the parent is kept open, never closed by this review. */
export const PAPERCLIP_LAB_REVIEW_OUTCOMES = ['accepted', 'changes_requested'] as const;
export const PaperclipLabReviewSchema = z.strictObject({
  childIssueId: z.uuid(),
  answerCommentId: z.uuid(),
  outcome: z.enum(PAPERCLIP_LAB_REVIEW_OUTCOMES),
  comment: LabText(4000),
  missingTopics: z.array(LabTopic).min(1).max(PAPERCLIP_CRITERI_MASSIMI).refine(uniqueTexts, 'Missing topics must be unique').optional(),
}).superRefine((value, ctx) => {
  if (value.outcome === 'accepted' && value.missingTopics !== undefined) {
    ctx.addIssue({ code: 'custom', path: ['missingTopics'], message: 'An accepted answer has no missing topics' });
  }
  if (value.outcome === 'changes_requested' && value.missingTopics === undefined) {
    ctx.addIssue({ code: 'custom', path: ['missingTopics'], message: 'changes_requested names the missing topics' });
  }
});
export type PaperclipLabReview = z.infer<typeof PaperclipLabReviewSchema>;

/** The service-verified facts the request record adds to the contract; the model never supplies them. */
export const PaperclipLabRequestRecordSchema = PaperclipLabRequestSchema.safeExtend({
  requesterAgentId: z.uuid(), parentIssueId: z.uuid(),
});
export type PaperclipLabRequestRecord = z.infer<typeof PaperclipLabRequestRecordSchema>;

const LAB_MARKERS = { request: 'x9-lab-request:v1', answer: 'x9-lab-answer:v1', review: 'x9-lab-review:v1' } as const;
/** The records are service-owned: model prose may not carry any of their delimiters. */
export function paperclipLabFreeTextProblem(text: string): string | undefined {
  return Object.values(LAB_MARKERS).some(marker => text.includes(marker)) ? 'Reserved Lab record marker in free text' : undefined;
}
function labRecord(marker: string, value: unknown): string {
  const json = JSON.stringify(value);
  const problem = paperclipLabFreeTextProblem(json);
  if (problem !== undefined) throw new Error(problem);
  return '```' + marker + '\n' + json + '\n```';
}
/** Absent marker = historical text (undefined); a broken or doubled record throws, never falls back. */
function parseLabRecord<T>(marker: string, text: string, schema: z.ZodType<T>): T | undefined {
  const count = text.split(marker).length - 1;
  if (count === 0) return undefined;
  if (count !== 1) throw new Error(`Expected exactly one ${marker} record`);
  const match = new RegExp('(?:^|\\r?\\n)```' + marker + '\\r?\\n([\\s\\S]*?)\\r?\\n```(?=\\r?\\n|$)').exec(text);
  if (match === null) throw new Error(`Malformed ${marker} record`);
  return schema.parse(JSON.parse(match[1]!));
}
export const paperclipLabRequestRecord = (value: PaperclipLabRequestRecord): string =>
  labRecord(LAB_MARKERS.request, PaperclipLabRequestRecordSchema.parse(value));
export const parsePaperclipLabRequestRecord = (text: string): PaperclipLabRequestRecord | undefined =>
  parseLabRecord(LAB_MARKERS.request, text, PaperclipLabRequestRecordSchema);
/** The comment id is given by Paperclip when the record is posted, never by the Lab: it is not in the record. */
export const paperclipLabAnswerRecord = (value: PaperclipLabAnswer): string =>
  labRecord(LAB_MARKERS.answer, PaperclipLabAnswerSchema.parse(value));
export const parsePaperclipLabAnswerRecord = (text: string): PaperclipLabAnswer | undefined =>
  parseLabRecord(LAB_MARKERS.answer, text, PaperclipLabAnswerSchema);
export const paperclipLabReviewRecord = (value: PaperclipLabReview): string =>
  labRecord(LAB_MARKERS.review, PaperclipLabReviewSchema.parse(value));
export const parsePaperclipLabReviewRecord = (text: string): PaperclipLabReview | undefined =>
  parseLabRecord(LAB_MARKERS.review, text, PaperclipLabReviewSchema);

/**
 * `paperclip_review` with every durable disposition Paperclip accepts: `blocked` with what it waits for (tasks, or the
 * external action the agent owns), or the task kept `in_progress` with a scheduled check of an async job (P-15). The
 * check lives in review, not in a tool of its own, because a new write tool needs a policy decision of the agent
 * (agent-core asks a human for unknown writes) while review is already granted to every Paperclip agent.
 */
const NativeReviewBase = PaperclipReviewInputSchema.extend({
  status: z.enum(['in_review', 'done', 'blocked', 'in_progress']),
  blockedByIssueIds: IssueIds.optional(),
  waitingFor: PaperclipWaitingForSchema.optional(),
  checkLater: PaperclipCheckLaterSchema.optional(),
  answer: PaperclipDirectorAnswerSchema.optional(),
  resolution: PaperclipDirectorResolutionSchema.optional(),
  labAnswer: PaperclipLabAnswerSchema.optional(),
  labReview: PaperclipLabReviewSchema.optional(),
});
type NativeReviewValue = z.infer<typeof NativeReviewBase> & { ask?: unknown };
/** The resolution rules; each one needs the answer (8250) to be present, which the first guard enforces on its own. */
function checkResolution(value: NativeReviewValue, ctx: z.RefinementCtx, routes: boolean): void {
  const resolution = value.resolution;
  if (resolution === undefined) return;
  const issue = (path: string, message: string) => ctx.addIssue({ code: 'custom', path: [path], message });
  if (value.resolution !== undefined && value.answer === undefined) {
    issue('answer', 'A resolution needs the answer: no negative reply without how to fix');
  }
  if (value.comment === undefined) issue('comment', 'A resolution needs a non-empty comment');
  if (value.ask !== undefined || value.blockedByIssueIds !== undefined || value.waitingFor !== undefined || value.checkLater !== undefined) {
    issue('resolution', 'A resolution carries no ask or wait');
  }
  if (routes && value.status !== 'in_review') issue('status', 'reroute and technical_fault require status in_review (routing intent)');
  if (!routes && value.status !== 'done') issue('status', 'An answer resolution requires status done');
  const answer = value.answer;
  if (answer === undefined) return;
  if (answer.outcome !== 'approved' && (answer.howToFix?.tool === undefined || answer.howToFix.tool.length === 0)) {
    issue('answer', 'With a resolution, a negative answer names the tool of howToFix');
  }
  if (routes && answer.outcome === 'approved') issue('answer', 'reroute and technical_fault need an answer that is not approved');
  if (resolution.kind === 'answer' && resolution.mode === 'clearance' && answer.outcome !== 'approved') {
    issue('answer', 'clearance needs an approved answer');
  }
}
/** labAnswer closes the child as a result the asker must judge; labReview concerns the parent, which stays open. */
function checkLabReview(value: NativeReviewValue, ctx: z.RefinementCtx): void {
  const issue = (path: string, message: string) => ctx.addIssue({ code: 'custom', path: [path], message });
  const others = value.ask !== undefined || value.blockedByIssueIds !== undefined || value.waitingFor !== undefined
    || value.resolution !== undefined || value.answer !== undefined;
  if (value.labAnswer !== undefined) {
    if (value.status !== 'done' || others || value.checkLater !== undefined || value.labReview !== undefined) {
      issue('labAnswer', 'labAnswer requires status done and no other wait, answer, resolution or labReview');
    }
  }
  if (value.labReview !== undefined) {
    if (value.status !== 'in_progress' || value.checkLater === undefined || others) {
      issue('labReview', 'labReview keeps the parent in_progress with checkLater, never done, without answer, resolution or ask');
    }
  }
}
function checkNativeReview(value: NativeReviewValue, ctx: z.RefinementCtx): void {
  checkLabReview(value, ctx);
  if (value.ask !== undefined && (value.status !== 'in_review' || value.blockedByIssueIds !== undefined
    || value.waitingFor !== undefined || value.checkLater !== undefined)) {
    ctx.addIssue({ code: 'custom', path: ['ask'], message: 'ask requires status in_review and no other wait' });
  }
  const routes = value.resolution?.kind === 'reroute' || value.resolution?.kind === 'technical_fault';
  if (value.answer !== undefined && ((value.status !== 'done' && !routes) || value.ask !== undefined || value.blockedByIssueIds !== undefined
    || value.waitingFor !== undefined || value.checkLater !== undefined)) {
    ctx.addIssue({ code: 'custom', path: ['answer'], message: 'answer requires status done and no ask or wait' });
  }
  checkResolution(value, ctx, routes);
  if ((value.blockedByIssueIds !== undefined || value.waitingFor !== undefined) && value.status !== 'blocked') {
    ctx.addIssue({ code: 'custom', path: ['status'], message: 'A wait reason requires status blocked' });
  }
  if ((value.checkLater !== undefined) !== (value.status === 'in_progress')) {
    ctx.addIssue({ code: 'custom', path: ['checkLater'], message: 'Status in_progress is kept only with checkLater, and checkLater only with in_progress' });
  }
  if (value.blockedByIssueIds?.includes(value.issueId) === true) {
    ctx.addIssue({ code: 'custom', path: ['blockedByIssueIds'], message: 'A task cannot wait for itself' });
  }
}
export const PaperclipNativeReviewInputSchema = NativeReviewBase.extend({ ask: PaperclipAskSchema.optional() })
  .superRefine(checkNativeReview);

/** `paperclip_create_issue` that also declares the wait: the parent stays blocked until this child is done. */
export const PaperclipNativeCreateIssueInputSchema = PaperclipCreateIssueInputSchema.extend({
  waitForChild: z.boolean().optional(),
}).superRefine((value, ctx) => {
  if (value.waitForChild === true && (value.parentIssueId === undefined || value.assigneeRoleRef === undefined)) {
    ctx.addIssue({ code: 'custom', path: ['waitForChild'], message: 'Waiting for a child requires parentIssueId and assigneeRoleRef' });
  }
});

/** Create inputs (by role, by id, and their native forms with waitForChild) that can also carry `labRequest`. */
const LabRequestField = { labRequest: PaperclipLabRequestSchema.optional() };
function checkWaitForChild(value: { waitForChild?: boolean | undefined; parentIssueId?: string | undefined }, ctx: z.RefinementCtx, assignee: unknown, name: string): void {
  if (value.waitForChild === true && (value.parentIssueId === undefined || assignee === undefined)) {
    ctx.addIssue({ code: 'custom', path: ['waitForChild'], message: `Waiting for a child requires parentIssueId and ${name}` });
  }
}
export const PaperclipLabCreateIssueInputSchema = PaperclipCreateIssueInputSchema.extend(LabRequestField);
export const PaperclipLabCreateIssueAgentInputSchema = PaperclipCreateIssueAgentInputSchema.extend(LabRequestField);
export const PaperclipLabNativeCreateIssueInputSchema = PaperclipCreateIssueInputSchema.extend({ waitForChild: z.boolean().optional(), ...LabRequestField })
  .superRefine((value, ctx) => checkWaitForChild(value, ctx, value.assigneeRoleRef, 'assigneeRoleRef'));
export const PaperclipLabNativeCreateIssueAgentInputSchema = PaperclipCreateIssueAgentInputSchema.extend({ waitForChild: z.boolean().optional(), ...LabRequestField })
  .superRefine((value, ctx) => checkWaitForChild(value, ctx, value.assigneeAgentId, 'assigneeAgentId'));

const AnswerFields = {
  answersInteractionId: z.uuid().optional(),
};
function requireAnswerText(value: { answersInteractionId?: string | undefined; comment?: string | undefined }, ctx: z.RefinementCtx): void {
  if (value.answersInteractionId !== undefined && value.comment === undefined) {
    ctx.addIssue({ code: 'custom', path: ['comment'], message: 'Answering an interaction requires the answer text in comment' });
  }
}
/** `paperclip_assign` that can also answer a question another agent put to the assignee (the comment is the answer). */
export const PaperclipNativeAssignInputSchema = PaperclipAssignInputSchema.extend(AnswerFields).superRefine(requireAnswerText);
export const PaperclipNativeAssignRefInputSchema = PaperclipAssignRefInputSchema.extend(AnswerFields).superRefine(requireAnswerText);

const AskPrompt = Text.max(PAPERCLIP_ASK_QUESTION_MAX);
const AskPayload = z.strictObject({
  version: z.literal(1),
  questionSet: z.strictObject({
    schema: z.literal('paperclip.question_set.v1'),
    questions: z.tuple([z.strictObject({
      id: z.literal(PAPERCLIP_ASK_QUESTION_ID), prompt: AskPrompt, answerMode: z.literal('text'), required: z.literal(true),
    })]),
  }),
  questions: z.tuple([z.strictObject({
    id: z.literal(PAPERCLIP_ASK_QUESTION_ID), prompt: AskPrompt, selectionMode: z.literal('single'), required: z.literal(true),
    options: z.tuple([z.strictObject({ id: z.literal('text'), label: z.string().min(1).max(120), freeText: z.literal(true) })]),
  })]),
});
function requireSamePrompt(value: { payload: z.infer<typeof AskPayload> }, ctx: z.RefinementCtx): void {
  const [set] = value.payload.questionSet.questions;
  const [view] = value.payload.questions;
  if (set.prompt !== view.prompt) {
    ctx.addIssue({ code: 'custom', path: ['payload', 'questions', 0, 'prompt'], message: 'The two views must carry the same prompt' });
  }
}
/** Creation body of `POST /issues/:id/interactions` (kind ask_user_questions) with an addressee and no resolverPolicy. */
export const PaperclipAskInteractionBodySchema = z.strictObject({
  kind: z.literal('ask_user_questions'),
  idempotencyKey: z.string().min(1).max(ASK_IDEMPOTENCY_KEY_MAX),
  addresseeAgentId: z.uuid(),
  continuationPolicy: z.literal('wake_assignee'),
  payload: AskPayload,
}).superRefine(requireSamePrompt);
/** Body of `POST /issues/:id/interactions/:interactionId/respond` for that question: free text, no option. */
export const PaperclipAnswerInteractionBodySchema = z.strictObject({
  answers: z.tuple([z.strictObject({
    questionId: z.literal(PAPERCLIP_ASK_QUESTION_ID), optionIds: z.tuple([]), otherText: Text.max(PAPERCLIP_ANSWER_MAX),
  })]),
});

/** `ask:<issueId>:<callId>`, at most 255 characters (throws beyond). */
export function paperclipAskIdempotencyKey(issueId: string, callId: string): string {
  const key = `ask:${issueId}:${callId}`;
  if (key.length > ASK_IDEMPOTENCY_KEY_MAX) throw new Error('Ask idempotency key longer than 255 characters');
  return key;
}
export function paperclipAskInteractionBody(input: { question: string; addresseeAgentId: string; idempotencyKey: string }): PaperclipAskInteractionBody {
  return PaperclipAskInteractionBodySchema.parse({
    kind: 'ask_user_questions', idempotencyKey: input.idempotencyKey, addresseeAgentId: input.addresseeAgentId,
    continuationPolicy: 'wake_assignee',
    payload: {
      version: 1,
      questionSet: { schema: 'paperclip.question_set.v1', questions: [{ id: PAPERCLIP_ASK_QUESTION_ID, prompt: input.question, answerMode: 'text', required: true }] },
      questions: [{ id: PAPERCLIP_ASK_QUESTION_ID, prompt: input.question, selectionMode: 'single', required: true,
        options: [{ id: 'text', label: 'Risposta', freeText: true }] }],
    },
  });
}
export function paperclipAnswerInteractionBody(text: string): PaperclipAnswerInteractionBody {
  return PaperclipAnswerInteractionBodySchema.parse({
    answers: [{ questionId: PAPERCLIP_ASK_QUESTION_ID, optionIds: [], otherText: text.trim() }],
  });
}

/**
 * Closed vocabularies of the Paperclip interactions (cards in the issue thread). Source: Paperclip
 * packages/shared/src/constants.ts:259-267 (kinds), 269-294 (resolver policies), 331-348 (statuses, continuation policies) and
 * packages/shared/src/validators/issue.ts:1223-1227, 1448-1459, 1699-1711, 1866-1876 (outcomes). A value Paperclip adds later
 * fails a read here, loudly, instead of being read as something else.
 */
export const PAPERCLIP_INTERACTION_KINDS = [
  'suggest_tasks', 'ask_user_questions', 'request_confirmation', 'request_checkbox_confirmation', 'request_item_verdicts', 'connection_intent',
] as const;
/** The five kinds `POST /issues/:id/interactions` creates: `connection_intent` is made by the server only (validators/issue.ts:1944-2010). */
export const PAPERCLIP_INTERACTION_CREATABLE_KINDS = [
  'suggest_tasks', 'ask_user_questions', 'request_confirmation', 'request_checkbox_confirmation', 'request_item_verdicts',
] as const;
export const PAPERCLIP_INTERACTION_STATUSES = ['pending', 'accepted', 'rejected', 'answered', 'cancelled', 'expired', 'failed'] as const;
export const PAPERCLIP_CONTINUATION_POLICIES = ['none', 'wake_assignee', 'wake_assignee_on_accept'] as const;
/** Who may resolve a card. `anyone` is the default (the creating run included); `human_only` keeps agents out. */
export const PAPERCLIP_RESOLVER_POLICIES = ['anyone', 'not_creator', 'human_only'] as const;
/** Write-compatible aliases of one migration window (constants.ts:277-285): read them, never write them. */
export const PAPERCLIP_RESOLVER_POLICY_ALIASES = ['board_or_agents', 'board_only'] as const;
export const PAPERCLIP_QUESTION_OUTCOMES = ['skipped', 'withdrawn', 'issue_closed', 'addressee_deleted'] as const;
export const PAPERCLIP_QUESTION_EXPIRATION_REASONS = ['superseded_by_comment', 'superseded_by_newer_interaction'] as const;
export const PAPERCLIP_CONFIRMATION_OUTCOMES = [
  'accepted', 'rejected', 'superseded_by_comment', 'superseded_by_newer_request', 'stale_target', 'skipped', 'withdrawn', 'issue_closed',
  'addressee_deleted',
] as const;
export const PaperclipInteractionKindSchema = z.enum(PAPERCLIP_INTERACTION_KINDS);
export const PaperclipInteractionStatusSchema = z.enum(PAPERCLIP_INTERACTION_STATUSES);
export const PaperclipContinuationPolicySchema = z.enum(PAPERCLIP_CONTINUATION_POLICIES);
export const PaperclipResolverPolicySchema = z.enum(PAPERCLIP_RESOLVER_POLICIES);
export const PaperclipResolverPolicyReadSchema = z.enum([...PAPERCLIP_RESOLVER_POLICIES, ...PAPERCLIP_RESOLVER_POLICY_ALIASES]);
/** Paperclip normalizes the two aliases (constants.ts:296-302); the ponte does the same when it reads a card. */
export function paperclipNormalizeResolverPolicy(policy: z.infer<typeof PaperclipResolverPolicyReadSchema>): z.infer<typeof PaperclipResolverPolicySchema> {
  return policy === 'board_or_agents' ? 'anyone' : policy === 'board_only' ? 'human_only' : policy;
}
/** A card as Paperclip returns it, read tolerantly: the kind and the status are closed, the rest passes. */
export const PaperclipInteractionReadSchema = z.looseObject({
  id: z.guid(), kind: PaperclipInteractionKindSchema, status: PaperclipInteractionStatusSchema,
  addresseeAgentId: PaperclipAgentIdSchema.nullish(),
});
export const PaperclipQuestionResultSchema = z.looseObject({
  outcome: z.enum(PAPERCLIP_QUESTION_OUTCOMES).optional(), expirationReason: z.enum(PAPERCLIP_QUESTION_EXPIRATION_REASONS).optional(),
});
export const PaperclipConfirmationResultSchema = z.looseObject({ outcome: z.enum(PAPERCLIP_CONFIRMATION_OUTCOMES) });

/**
 * Where the question card of the bridge is narrower than Paperclip's `ask_user_questions` (validators/issue.ts:1251, 1270, 1371, 1390),
 * declared: one free-text question per card, and a prompt of at most 2000 characters where Paperclip takes 4000 (the bridge asks one thing at a time).
 */
export const PAPERCLIP_ASK_DECLARED_CHOICES = {
  questionsPerCard: { ours: 1, paperclip: 64 },
  promptMax: { ours: PAPERCLIP_ASK_QUESTION_MAX, paperclip: 4000 },
} as const;

/**
 * Who a question is put to, with the recipient as an id: `agent` (the card is addressed to that agent, Paperclip wakes it with
 * `interaction_pending`, no `resolverPolicy`: SKILL.md:169,602) or `person` (a human answers: `resolverPolicy: human_only`, nobody is
 * named, the card stays open to the eligible humans; `addresseeUserId` is not offered because the stack has no exact Paperclip user id,
 * api-reference.md:927-928). `PaperclipAskSchema.roleRef` is deprecated.
 */
export const PAPERCLIP_ASK_TARGETS = ['agent', 'person'] as const;
export const PaperclipAddressedAskSchema = z.discriminatedUnion('to', [
  z.strictObject({ to: z.literal('agent'), addresseeAgentId: PaperclipAgentIdSchema, question: AskPrompt }),
  z.strictObject({ to: z.literal('person'), question: AskPrompt }),
]);
export type PaperclipAddressedAsk = z.infer<typeof PaperclipAddressedAskSchema>;

/** `paperclip_review` that asks an agent or a person with the recipient as an id; same waits and same checks as the native review. */
export const PaperclipNativeReviewAddressedInputSchema = NativeReviewBase.extend({ ask: PaperclipAddressedAskSchema.optional() })
  .superRefine(checkNativeReview);

/** `paperclip_assign` by id that can also answer a question put to the assignee. */
export const PaperclipNativeAssignAgentInputSchema = PaperclipAssignAgentInputSchema.extend(AnswerFields).superRefine(requireAnswerText);
export const PaperclipNativeAssignAgentRefInputSchema = PaperclipAssignAgentRefInputSchema.extend(AnswerFields).superRefine(requireAnswerText);

/** `paperclip_create_issue` by id that also declares the wait: the parent stays blocked until the child is done. */
export const PaperclipNativeCreateIssueAgentInputSchema = PaperclipCreateIssueAgentInputSchema.extend({
  waitForChild: z.boolean().optional(),
}).superRefine((value, ctx) => {
  if (value.waitForChild === true && (value.parentIssueId === undefined || value.assigneeAgentId === undefined)) {
    ctx.addIssue({ code: 'custom', path: ['waitForChild'], message: 'Waiting for a child requires parentIssueId and assigneeAgentId' });
  }
});

/** Paperclip refuses an interaction an agent addresses to itself (422, services/issue-thread-interactions.ts:3384-3388). */
export const PAPERCLIP_ASK_REFUSALS = ['ask_to_self'] as const;
export type PaperclipAskRefusal = (typeof PAPERCLIP_ASK_REFUSALS)[number];
export function decidePaperclipAsk(selfAgentId: string, ask: PaperclipAddressedAsk): { ok: true } | { ok: false; refusal: PaperclipAskRefusal } {
  return ask.to === 'agent' && ask.addresseeAgentId === selfAgentId ? { ok: false, refusal: 'ask_to_self' } : { ok: true };
}

/**
 * Creation body of `POST /issues/:id/interactions` (kind ask_user_questions) for a PERSON: `resolverPolicy: human_only`,
 * `continuationPolicy: wake_assignee`, no addressee (api-reference.md:994-1002). The task then goes `in_review`, unchanged assignee,
 * after the card is verified `pending`; never a blocker with owner `user` or `board`.
 */
export const PaperclipAskPersonInteractionBodySchema = z.strictObject({
  kind: z.literal('ask_user_questions'),
  idempotencyKey: z.string().min(1).max(ASK_IDEMPOTENCY_KEY_MAX),
  title: z.string().trim().min(1).max(240).optional(),
  resolverPolicy: z.literal('human_only'),
  continuationPolicy: z.literal('wake_assignee'),
  payload: AskPayload,
}).superRefine(requireSamePrompt);
export type PaperclipAskPersonInteractionBody = z.infer<typeof PaperclipAskPersonInteractionBodySchema>;

/** `ask-person:<issueId>:<callId>`, at most 255 characters (throws beyond). */
export function paperclipAskPersonIdempotencyKey(issueId: string, callId: string): string {
  const key = `ask-person:${issueId}:${callId}`;
  if (key.length > ASK_IDEMPOTENCY_KEY_MAX) throw new Error('Ask idempotency key longer than 255 characters');
  return key;
}
export function paperclipAskPersonInteractionBody(
  input: { question: string; idempotencyKey: string; title?: string },
): PaperclipAskPersonInteractionBody {
  return PaperclipAskPersonInteractionBodySchema.parse({
    kind: 'ask_user_questions', idempotencyKey: input.idempotencyKey, ...(input.title === undefined ? {} : { title: input.title }),
    resolverPolicy: 'human_only', continuationPolicy: 'wake_assignee',
    payload: {
      version: 1,
      questionSet: { schema: 'paperclip.question_set.v1', questions: [{ id: PAPERCLIP_ASK_QUESTION_ID, prompt: input.question, answerMode: 'text', required: true }] },
      questions: [{ id: PAPERCLIP_ASK_QUESTION_ID, prompt: input.question, selectionMode: 'single', required: true,
        options: [{ id: 'text', label: 'Risposta', freeText: true }] }],
    },
  });
}

/**
 * The plan confirmation with the two policies Paperclip lets the creator choose. The default stays what it is today (no field:
 * `continuationPolicy: none`, `resolverPolicy: anyone`); `wake_assignee_on_accept` makes Paperclip wake the assignee when the
 * plan is accepted, which today nothing does (routes/issues.ts:2595-2602). Choosing it is an adoption decision, not made here.
 */
export const PaperclipConfermaConPoliticheCorpoSchema = PaperclipConfermaCorpoSchema.extend({
  resolverPolicy: PaperclipResolverPolicySchema.optional(),
  continuationPolicy: PaperclipContinuationPolicySchema.optional(),
});
export type PaperclipConfermaConPoliticheCorpo = z.infer<typeof PaperclipConfermaConPoliticheCorpoSchema>;

/** One-shot Paperclip monitor on a task the agent owns, for an async job it will check later (no recurring interval). */
export const PaperclipCheckLaterInputSchema = z.strictObject({
  issueId: z.uuid(),
  afterSeconds: z.number().int().min(30).max(PAPERCLIP_CHECK_LATER_MAX_SECONDS),
  notes: Text.max(500),
  serviceName: Text.max(120).optional(),
  waitsOn: PaperclipWaitsOnSchema.optional(),
  followUp: PaperclipFollowUpSchema.optional(),
});
export const PaperclipCheckLaterOutputSchema = z.strictObject({
  issue: PaperclipIssueViewSchema,
  nextCheckAt: z.iso.datetime({ offset: true }),
});

export type PaperclipAsk = z.infer<typeof PaperclipAskSchema>;
export type PaperclipNativeAssignInput = z.infer<typeof PaperclipNativeAssignInputSchema>;
export type PaperclipNativeAssignRefInput = z.infer<typeof PaperclipNativeAssignRefInputSchema>;
export type PaperclipAskInteractionBody = z.infer<typeof PaperclipAskInteractionBodySchema>;
export type PaperclipAnswerInteractionBody = z.infer<typeof PaperclipAnswerInteractionBodySchema>;
export type PaperclipWaitingFor = z.infer<typeof PaperclipWaitingForSchema>;
export type PaperclipCheckLater = z.infer<typeof PaperclipCheckLaterSchema>;
export type PaperclipNativeReviewInput = z.infer<typeof PaperclipNativeReviewInputSchema>;
export type PaperclipNativeCreateIssueInput = z.infer<typeof PaperclipNativeCreateIssueInputSchema>;
export type PaperclipCheckLaterInput = z.infer<typeof PaperclipCheckLaterInputSchema>;
export type PaperclipCheckLaterOutput = z.infer<typeof PaperclipCheckLaterOutputSchema>;
