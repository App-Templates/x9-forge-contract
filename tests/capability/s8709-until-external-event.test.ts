import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { canonicalJson } from '../../src/organization/action-plan.js';
import {
  PAPERCLIP_CHECK_LATER_MAX_SECONDS,
  PAPERCLIP_MONITOR_MAX_ATTEMPTS_CAP,
  PaperclipCheckLaterInputSchema,
  PaperclipCheckLaterSchema,
  PaperclipFollowUpSchema,
  PaperclipNativeReviewInputSchema,
  paperclipMonitorBounds,
} from '../../src/capability/paperclip/native-wait.js';

const issueId = '7600a758-725e-40fa-aee7-6a9dbba70404';
// Synthetic notes/service; a daily one-shot check, explicitly rearmed by the owner.
const check = { afterSeconds: 86400, notes: 'Check whether materials arrived', serviceName: 'external-materials' };
const explicitFollowUp = { mode: 'until_external_event' } as const;

it('s8709 accepts and translates external event', () => {
  // All imports already exist on 390c2c36: the initial failure must be schema validation.
  const followUp = PaperclipFollowUpSchema.parse(explicitFollowUp);
  expect(followUp).toEqual(explicitFollowUp);
  const later = { ...check, followUp };
  expect(PaperclipCheckLaterSchema.parse(later)).toEqual(later);
  expect(PaperclipCheckLaterInputSchema.parse({ issueId, ...later })).toEqual({ issueId, ...later });
  const review = { issueId, status: 'in_progress', checkLater: later };
  expect(PaperclipNativeReviewInputSchema.parse(review)).toEqual(review);
  for (const count of [0, 8, 100, 101]) {
    const bounds = paperclipMonitorBounds(followUp, count);
    expect(bounds).toEqual({ maxAttempts: null, recoveryPolicy: 'wake_owner' });
    expect(bounds).not.toHaveProperty('timeoutAt');
  }
});

describe('s8709 additive follow-up contract', () => {
  it('rejects hybrid, unknown, coerced, empty and extra-keyed follow-ups at every entry point', () => {
    for (const followUp of [
      { ...explicitFollowUp, attempts: 1 }, { mode: 'bounded_only' }, { mode: null },
      { ...explicitFollowUp, timeoutAt: '2026-12-01T00:00:00.000Z' }, { ...explicitFollowUp, extra: true },
      {}, { attempts: null }, { attempts: 0 }, { attempts: 6 }, { attempts: 1.5 },
      { attempts: '1' }, { attempts: 1, extra: true }, null,
    ]) {
      const later = { ...check, followUp };
      expect(PaperclipFollowUpSchema.safeParse(followUp).success).toBe(false);
      expect(PaperclipCheckLaterSchema.safeParse(later).success).toBe(false);
      expect(PaperclipCheckLaterInputSchema.safeParse({ issueId, ...later }).success).toBe(false);
      expect(PaperclipNativeReviewInputSchema.safeParse({ issueId, status: 'in_progress', checkLater: later }).success).toBe(false);
    }
  });

  it('keeps blocked waits separate and preserves check time, service, reference and strictness bounds', () => {
    const later = { ...check, followUp: explicitFollowUp };
    const waitingFor = { action: 'The contact sends materials', unblockedBy: 'external' };
    expect(PaperclipNativeReviewInputSchema.safeParse({ issueId, status: 'blocked', waitingFor, checkLater: later }).success).toBe(false);
    expect(PaperclipNativeReviewInputSchema.safeParse({ issueId, status: 'blocked', waitingFor: { ...waitingFor, followUp: explicitFollowUp } }).success).toBe(false);
    expect(PaperclipNativeReviewInputSchema.safeParse({ issueId, status: 'blocked', followUp: explicitFollowUp }).success).toBe(false);
    expect(PaperclipNativeReviewInputSchema.safeParse({ issueId, status: 'in_progress', checkLater: later, extra: true }).success).toBe(false);
    const ref = { kind: 'decision', requestId: '11111111-1111-4111-8111-111111111111' };
    for (const afterSeconds of [30, PAPERCLIP_CHECK_LATER_MAX_SECONDS]) {
      const valid = { ...later, afterSeconds, serviceName: 's'.repeat(120), waitsOn: [ref] };
      expect(PaperclipCheckLaterSchema.parse(valid)).toEqual(valid);
      expect(PaperclipCheckLaterInputSchema.parse({ issueId, ...valid })).toEqual({ issueId, ...valid });
    }
    for (const invalid of [
      { ...later, afterSeconds: 29 }, { ...later, afterSeconds: 604801 }, { ...later, afterSeconds: 30.5 },
      { ...later, serviceName: '' }, { ...later, serviceName: ' ' }, { ...later, serviceName: 's'.repeat(121) },
      { ...later, waitsOn: [] }, { ...later, waitsOn: [ref, ref] },
      { ...later, waitsOn: [{ ...ref, requestId: 'bad' }] },
      { ...later, waitsOn: [{ ...ref, kind: 'unknown' }] },
      { ...later, waitsOn: [{ ...ref, extra: true }] }, { ...later, extra: true },
    ]) {
      expect(PaperclipCheckLaterSchema.safeParse(invalid).success).toBe(false);
      expect(PaperclipCheckLaterInputSchema.safeParse({ issueId, ...invalid }).success).toBe(false);
      expect(PaperclipNativeReviewInputSchema.safeParse({ issueId, status: 'in_progress', checkLater: invalid }).success).toBe(false);
    }
  });

  it('preserves the 390c2c36 numeric matrix, invalid counts and absence of bounds', () => {
    // Frozen rows from the original builder; columns are attempts 1..5, not a second implementation.
    const rows = [
      { count: 0, expected: [1, 2, 3, 4, 5] },
      { count: 8, expected: [9, 10, 11, 12, 13] },
      { count: 98, expected: [99, 100, 100, 100, 100] },
      { count: 100, expected: [100, 100, 100, 100, 100] },
      { count: 101, expected: [100, 100, 100, 100, 100] },
      ...[-1, 2.5, Number.NaN, Infinity, -Infinity].map(count => ({ count, expected: [1, 2, 3, 4, 5] })),
    ];
    expect(PAPERCLIP_MONITOR_MAX_ATTEMPTS_CAP).toBe(100);
    for (const { count, expected } of rows) {
      expect(paperclipMonitorBounds(undefined, count)).toBeUndefined();
      for (const attempts of [1, 2, 3, 4, 5]) {
        const followUp = PaperclipFollowUpSchema.parse({ attempts });
        expect(followUp).toEqual({ attempts });
        expect(paperclipMonitorBounds(followUp, count)).toEqual({ maxAttempts: expected[attempts - 1], recoveryPolicy: 'wake_owner' });
      }
    }
    expect(paperclipMonitorBounds({ attempts: 3 })).toEqual({ maxAttempts: 3, recoveryPolicy: 'wake_owner' });
    expect(paperclipMonitorBounds(undefined)).toBeUndefined();
  });

  it('keeps saved 390c2c36 forms, JSON, canonical bytes and SHA-256 without introducing mode', () => {
    // Legacy JSON bytes follow the schema key order on 390c2c36. No current serializer creates the baseline.
    const savedChecks = [
      '{"afterSeconds":86400,"notes":"Check whether materials arrived","serviceName":"external-materials"}',
      ...[1, 2, 3, 4, 5].map(attempts => `{"afterSeconds":86400,"notes":"Check whether materials arrived","serviceName":"external-materials","followUp":{"attempts":${attempts}}}`),
    ];
    for (const saved of savedChecks) {
      const forms = [
        { schema: PaperclipCheckLaterSchema, json: saved },
        { schema: PaperclipCheckLaterInputSchema, json: `{"issueId":"${issueId}",${saved.slice(1)}` },
        { schema: PaperclipNativeReviewInputSchema, json: `{"issueId":"${issueId}","status":"in_progress","checkLater":${saved}}` },
      ];
      for (const { schema, json } of forms) {
        const legacy: unknown = JSON.parse(json);
        const parsed = schema.parse(legacy);
        const currentJson = JSON.stringify(parsed);
        const canonical = canonicalJson(parsed);
        const baselineCanonical = canonicalJson(legacy);
        expect(parsed).toEqual(legacy);
        expect(currentJson).toBe(json);
        expect(canonical).toBe(baselineCanonical);
        expect(createHash('sha256').update(currentJson).digest('hex')).toBe(createHash('sha256').update(json).digest('hex'));
        expect(createHash('sha256').update(canonical).digest('hex')).toBe(createHash('sha256').update(baselineCanonical).digest('hex'));
        expect(currentJson).not.toContain('"mode"');
      }
    }
  });

  it('documents numeric limits, explicit unbounded rearming and one-shot checks', () => {
    const description = PaperclipFollowUpSchema.description ?? '';
    for (const text of ['from now', '100', 'Numeric maxAttempts', 'until_external_event', 'no attempt ceiling', 'no timeout', 'one-shot', 'explicit rearming', 'seven days', 'blocked waits have no monitor']) {
      expect(description).toContain(text);
    }
    expect(description).not.toContain('absolute cap');
  });
});

it('s8709 GOO-466 reconstructed readback preserves the live count and separates timeout from attempt exhaustion', () => {
  // Supplied facts, reconstructed locally; NOT a complete DB snapshot or execution of the Paperclip server.
  // Company/agent omitted because unattested; notes, service and times below are synthetic.
  const saved = '{"identifier":"GOO-466","id":"7600a758-725e-40fa-aee7-6a9dbba70404","executionPolicy":null,"monitorAttemptCount":8,"executionState":{"monitor":{"attemptCount":8,"maxAttempts":8,"recoveryPolicy":"wake_owner"}}}';
  type Readback = {
    identifier: string; id: string; executionPolicy: null; monitorAttemptCount: number;
    executionState: { monitor: { attemptCount: number; maxAttempts: number; recoveryPolicy: string } };
  };
  const issue: Readback = JSON.parse(saved);
  const readAgain: Readback = JSON.parse(saved);
  expect(issue).toEqual(readAgain);
  expect(issue.executionPolicy).toBeNull();
  expect(paperclipMonitorBounds(undefined, issue.monitorAttemptCount)).toBeUndefined();

  // LOCAL ORACLE ONLY: Paperclip v2026.1005.0 server/src/services/issue-execution-policy.ts:294-302,
  // doc/execution-semantics.md:588. Nullable maxAttempts: packages/shared/src/validators/issue.ts:418-426.
  const exhaustion = (monitor: { maxAttempts: number | null; timeoutAt?: string }, count: number) => {
    const timeout = monitor.timeoutAt !== undefined && Date.parse(monitor.timeoutAt) <= Date.parse('2026-12-01T12:00:00.000Z');
    const attempts = monitor.maxAttempts !== null && count >= monitor.maxAttempts;
    return { timeout, attempts, exhausted: timeout || attempts };
  };
  expect(exhaustion(issue.executionState.monitor, 8)).toEqual({ timeout: false, attempts: true, exhausted: true });
  for (const count of [8, 101]) {
    const input = PaperclipCheckLaterInputSchema.parse({ issueId: issue.id, ...check, followUp: explicitFollowUp });
    const translated = paperclipMonitorBounds(input.followUp, count);
    expect(translated).toEqual({ maxAttempts: null, recoveryPolicy: 'wake_owner' });
    if (translated === undefined) throw new Error('Explicit follow-up must produce monitor bounds');
    const proposal = { nextCheckAt: '2026-12-02T12:00:00.000Z', notes: input.notes, ...translated };
    expect(proposal).not.toHaveProperty('timeoutAt');
    const liveReadback = { ...issue, monitorAttemptCount: count, executionState: { monitor: { ...issue.executionState.monitor, attemptCount: count } } };
    const before = JSON.stringify(liveReadback);
    expect(exhaustion(proposal, liveReadback.monitorAttemptCount)).toEqual({ timeout: false, attempts: false, exhausted: false });
    expect(liveReadback.executionState.monitor.attemptCount).toBe(count);
    expect(liveReadback.monitorAttemptCount).toBe(count);
    expect(JSON.stringify(liveReadback)).toBe(before);
    expect(exhaustion({ ...proposal, timeoutAt: '2026-11-30T12:00:00.000Z' }, count)).toEqual({ timeout: true, attempts: false, exhausted: true });
  }
  expect(JSON.stringify(issue)).toBe(saved);
  expect(issue).toEqual(JSON.parse(saved));
});
