/**
 * SUMMARY (7860): optional tariff list, preserving existing health passthrough.
 * Health is in the Python parity corpus; a tariff-list case was added there.
 * Gate mutation (not run here): remove VideoEngineTariffSchema.strict();
 * "rejects an extra field in a tariff entry" must turn red.
 * Targeted qrun result: that extra-field case passed (1/1); other cases were not run.
 * Acceptance, type checks and mutations remain with the gate.
 * Choice: dates use the existing quote YYYY-MM-DD pattern; names are nonempty strings.
 */
import { describe, expect, it } from 'vitest';
import {
  VideoEngineHealthSchema,
  VideoEngineTariffStateSchema,
  VideoEngineTariffSchema,
  VideoEngineTariffListSchema,
  type VideoEngineHealth,
  type VideoEngineTariffState,
  type VideoEngineTariff,
  type VideoEngineTariffList,
} from '../../../src/capability/video/index.js';

const health: VideoEngineHealth = {
  ok: true, ffmpeg: true, ffprobe: true, paid_enabled: false,
  providers: { demo: true },
};
const tariff: VideoEngineTariff = {
  voce: 'fal-frames', etichetta: 'Frame generation', passi: ['fotogrammi'],
  controllatoIl: '2026-12-15', scadeIl: '2026-12-20', giorniRimasti: 5,
  stato: 'in_scadenza', fonte: 'https://fal.ai/pricing', bloccaLaSpesa: false,
};
const list: VideoEngineTariffList = {
  voci: [tariff], inScadenza: 1, scadute: 0, errore: null,
};

describe('engine health tariff list', () => {
  it('preserves current health without a tariff list', () => {
    expect(VideoEngineHealthSchema.parse(health)).toEqual(health);
  });

  it('preserves health with a valid tariff list', () => {
    const body = { ...health, listino: list };
    expect(VideoEngineHealthSchema.parse(body)).toEqual(body);
    expect(VideoEngineTariffListSchema.parse(list)).toEqual(list);
  });

  it.each<VideoEngineTariffState>(['fresca', 'in_scadenza', 'scaduta'])('accepts tariff state %s', stato => {
    expect(VideoEngineTariffStateSchema.parse(stato)).toBe(stato);
    const entry = { ...tariff, stato, giorniRimasti: -1, bloccaLaSpesa: true };
    expect(VideoEngineTariffSchema.parse(entry)).toEqual(entry);
  });

  it.each([
    ['unknown state', { stato: 'sconosciuta' }],
    ['non-ISO check date', { controllatoIl: '15/12/2026' }],
    ['non-ISO expiry date', { scadeIl: '2026-12-20T00:00:00Z' }],
    ['HTTP source', { fonte: 'http://fal.ai/pricing' }],
    ['invalid URL', { fonte: 'https://' }],
    ['empty name', { voce: '' }],
    ['empty label', { etichetta: '' }],
    ['empty step', { passi: [''] }],
    ['too many steps', { passi: Array.from({ length: 21 }, () => 'voce') }],
    ['fractional days', { giorniRimasti: 1.5 }],
    ['non-boolean spending block', { bloccaLaSpesa: 'true' }],
  ])('rejects %s in health', (_name, change) => {
    expect(VideoEngineHealthSchema.safeParse({
      ...health, listino: { ...list, voci: [{ ...tariff, ...change }] },
    }).success).toBe(false);
  });

  it('rejects an extra field in a tariff entry', () => {
    expect(VideoEngineHealthSchema.safeParse({
      ...health, listino: { ...list, voci: [{ ...tariff, extra: true }] },
    }).success).toBe(false);
  });

  it.each([
    { voci: Array.from({ length: 201 }, () => tariff) },
    { inScadenza: -1 }, { inScadenza: 0.5 },
    { scadute: -1 }, { scadute: 0.5 },
    { errore: '' }, { errore: 'e'.repeat(65) }, { errore: undefined },
    { extra: true },
  ])('rejects malformed tariff lists: %j', change => {
    expect(VideoEngineHealthSchema.safeParse({ ...health, listino: { ...list, ...change } }).success).toBe(false);
  });

  it('accepts list and step limits and a reported error', () => {
    const entry = { ...tariff, passi: Array.from({ length: 20 }, () => 'voce') };
    const body = { ...list, voci: Array.from({ length: 200 }, () => entry), errore: 'e'.repeat(64) };
    expect(VideoEngineTariffListSchema.parse(body)).toEqual(body);
    expect(VideoEngineTariffListSchema.parse({ voci: [], inScadenza: 0, scadute: 0, errore: null })).toEqual({
      voci: [], inScadenza: 0, scadute: 0, errore: null,
    });
  });
});
