import { describe, expect, it } from 'vitest';
import {
  VIDEO_TARIFF_TRANSCRIPTION_ENTRY,
  VideoTariffConfirmRequestSchema,
  VideoTariffEntryListSchema,
  VideoTariffEntrySchema,
  VideoTariffRefusalSchema,
} from '../../../src/capability/video/listino.js';
import { VideoEngineTariffSchema } from '../../../src/capability/video/engine.js';

const entry = {
  voce: 'elevenlabs.trascrizione',
  etichetta: 'Transcript',
  passi: ['transcribe'],
  controllatoIl: '2026-12-01',
  scadeIl: '2026-12-21',
  giorniRimasti: 6,
  stato: 'in_scadenza',
  fonte: 'https://example.com/pricing',
  bloccaLaSpesa: true,
  unita: 'per hour',
  valuta: 'USD',
  prezzi: [{ chiave: 'scribe', valore: '0.40' }],
};
const base = { voce: 'elevenlabs.trascrizione', fonte: 'https://example.com/p', da: 'person' };

describe('VideoTariffEntrySchema', () => {
  it('accepts a full entry and has the engine keys plus the three new ones', () => {
    expect(VideoTariffEntrySchema.safeParse(entry).success).toBe(true);
    expect(Object.keys(VideoTariffEntrySchema.shape).sort()).toEqual(
      [...Object.keys(VideoEngineTariffSchema.shape), 'unita', 'valuta', 'prezzi'].sort(),
    );
  });
  it('rejects empty prices', () => {
    expect(VideoTariffEntrySchema.safeParse({ ...entry, prezzi: [] }).success).toBe(false);
  });
});

describe('VideoTariffEntryListSchema', () => {
  it('accepts an empty list with listino_illeggibile', () => {
    const r = VideoTariffEntryListSchema.safeParse({ voci: [], inScadenza: 0, scadute: 0, errore: 'listino_illeggibile' });
    expect(r.success).toBe(true);
  });
});

describe('VideoTariffConfirmRequestSchema', () => {
  it('accepts the transcript entry as voce', () => {
    expect(VideoTariffConfirmRequestSchema.safeParse({ ...base, voce: VIDEO_TARIFF_TRANSCRIPTION_ENTRY }).success).toBe(true);
  });
  it('accepts minimal and full requests', () => {
    expect(VideoTariffConfirmRequestSchema.safeParse(base).success).toBe(true);
    expect(VideoTariffConfirmRequestSchema.safeParse({
      ...base, il: '2026-12-15', prezzi: [{ chiave: 'a', valore: '1' }, { chiave: 'b', valore: '0.25' }], cambioForte: true,
    }).success).toBe(true);
  });
  it.each([
    ['da missing', { voce: base.voce, fonte: base.fonte }],
    ['da empty', { ...base, da: '' }],
    ['http source', { ...base, fonte: 'http://example.com' }],
    ['bare https', { ...base, fonte: 'https://' }],
    ['no scheme', { ...base, fonte: 'example.com' }],
    ['spaces', { ...base, fonte: 'https://exa mple.com' }],
    ['day in dd/mm/yyyy', { ...base, il: '20/12/2026' }],
    ['day with time', { ...base, il: '2026-12-20T10:00' }],
    ['empty day', { ...base, il: '' }],
    ['negative value', { ...base, prezzi: [{ chiave: 'a', valore: '-1' }] }],
    ['comma value', { ...base, prezzi: [{ chiave: 'a', valore: '0,2' }] }],
    ['exponent value', { ...base, prezzi: [{ chiave: 'a', valore: '1e3' }] }],
    ['empty value', { ...base, prezzi: [{ chiave: 'a', valore: '' }] }],
    ['NaN value', { ...base, prezzi: [{ chiave: 'a', valore: 'NaN' }] }],
    ['key with =', { ...base, prezzi: [{ chiave: 'a=b', valore: '1' }] }],
    ['extra field', { ...base, extra: 1 }],
  ])('rejects %s', (_n, body) => {
    expect(VideoTariffConfirmRequestSchema.safeParse(body).success).toBe(false);
  });
});

describe('VideoTariffRefusalSchema', () => {
  it('has the eight refusals', () => {
    expect(VideoTariffRefusalSchema.options).toHaveLength(8);
  });
});
