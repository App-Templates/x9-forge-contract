/**
 * Mutations that must turn this file red:
 * - package document as `z.object` (not strict): "video field in the package";
 * - 'video/mp4' added to the frame media types: "video/mp4 frame".
 */
import { describe, expect, it } from 'vitest';
import {
  VIDEO_FORMAT_PACKAGE_FRAME_MAX_BYTES,
  VIDEO_FORMAT_PACKAGE_FRAME_MEDIA_TYPES,
  VIDEO_FORMAT_PACKAGE_MAX_CUES,
  VIDEO_FORMAT_PACKAGE_MAX_FRAMES,
  VideoFormatPackageRefusalSchema,
  VideoFormatProtectedPackageDocumentSchema,
  VideoFormatProtectedPackageSchema,
} from '../../../src/capability/video/index.js';

const cue = { startS: 12, endS: 14.5, text: 'Dai, dai, dai!', speaker: 'René' };
const frame = {
  name: 'scena-0001.jpg', atS: 12, sha256: 'a'.repeat(64), bytes: 120000,
  mediaType: 'image/jpeg' as const, widthPx: 1920, heightPx: 1080,
};
const provenance = {
  service: 'Netflix', title: 'Boris, stagione 1, puntata 3',
  capturedFrom: 'browser-di-chi-guarda' as const, capturedAt: '2026-12-14T10:00:00Z',
  capturedBy: 'stefano', procedure: { id: 'pacchetto-browser', version: 1 },
};
const subtitles = {
  language: 'it',
  cues: [cue, { ...cue, startS: 15, endS: 16, speaker: null }, { ...cue, startS: 17, endS: 18 }],
};
const frames = [
  frame,
  { ...frame, name: 'scena-0002.png', atS: 14, mediaType: 'image/png' as const },
];
const pack = { durationSeconds: 1380, provenance, subtitles, frames };
const saved = {
  ...pack, formatId: 'c'.repeat(32), workId: 'boris-s1e3', digest: 'b'.repeat(64),
  recordedAt: '2026-12-14T10:05:00Z', framesReceived: 2, framesRejectedBlack: 0,
};

const accepts = (value: unknown) => VideoFormatProtectedPackageDocumentSchema.safeParse(value).success;
const withFrame = (change: object) => ({ ...pack, frames: [{ ...frame, ...change }] });
const withCue = (change: object) => ({ ...pack, subtitles: { ...subtitles, cues: [{ ...cue, ...change }] } });
const withProvenance = (change: object) => ({ ...pack, provenance: { ...provenance, ...change } });

describe('protected work package', () => {
  it('accepts the package of an episode and the stored package', () => {
    expect(VideoFormatProtectedPackageDocumentSchema.parse(pack)).toEqual(pack);
    expect(VideoFormatProtectedPackageSchema.parse(saved)).toEqual(saved);
  });

  it.each(['video', 'audio', 'audioUrl', 'videoUrl', 'media'])('refuses a %s field in the package', (field) => {
    expect(accepts({ ...pack, [field]: 'https://example.test/file' })).toBe(false);
    expect(VideoFormatProtectedPackageSchema.safeParse({ ...saved, [field]: 'x' }).success).toBe(false);
  });

  it('refuses an audio field in the provenance', () => {
    expect(accepts(withProvenance({ audio: 'traccia.mp3' }))).toBe(false);
  });

  it.each(['video/mp4', 'audio/mpeg', 'video/webm'])('refuses a %s frame', (mediaType) => {
    expect(accepts(withFrame({ mediaType }))).toBe(false);
  });

  it('only declares still image types', () => {
    expect([...VIDEO_FORMAT_PACKAGE_FRAME_MEDIA_TYPES]).toEqual(['image/png', 'image/jpeg']);
    expect(VIDEO_FORMAT_PACKAGE_FRAME_MEDIA_TYPES.filter((type) => /^(video|audio)\//.test(type))).toEqual([]);
  });

  it.each([
    ['screen recording', withProvenance({ capturedFrom: 'registrazione-schermo' })],
    ['no capturedBy', withProvenance({ capturedBy: undefined })],
    ['no capturedAt', withProvenance({ capturedAt: undefined })],
    ['no service', withProvenance({ service: undefined })],
    ['no cues', { ...pack, subtitles: { ...subtitles, cues: [] } }],
    ['too many cues', { ...pack, subtitles: { ...subtitles, cues: Array(VIDEO_FORMAT_PACKAGE_MAX_CUES + 1).fill(cue) } }],
    ['no frames', { ...pack, frames: [] }],
    ['too many frames', { ...pack, frames: Array(VIDEO_FORMAT_PACKAGE_MAX_FRAMES + 1).fill(frame) }],
    ['empty text', withCue({ text: '' })],
    ['long text', withCue({ text: 'a'.repeat(501) })],
    ['language name', { ...pack, subtitles: { ...subtitles, language: 'italiano' } }],
    ['short sha256', withFrame({ sha256: 'a'.repeat(63) })],
    ['empty frame', withFrame({ bytes: 0 })],
    ['heavy frame', withFrame({ bytes: VIDEO_FORMAT_PACKAGE_FRAME_MAX_BYTES + 1 })],
    ['path as name', withFrame({ name: '../a.jpg' })],
    ['no duration', { ...pack, durationSeconds: 0 }],
    ['extra in provenance', withProvenance({ extra: 1 })],
    ['extra in procedure', withProvenance({ procedure: { ...provenance.procedure, extra: 1 } })],
    ['extra in subtitles', { ...pack, subtitles: { ...subtitles, extra: 1 } }],
    ['extra in cue', withCue({ extra: 1 })],
    ['extra in frame', withFrame({ extra: 1 })],
  ])('refuses: %s', (_case, value) => {
    expect(accepts(value)).toBe(false);
  });

  it('names its refusals', () => {
    expect(VideoFormatPackageRefusalSchema.options).toEqual([
      'format_sconosciuto', 'opera_sconosciuta', 'opera_non_protetta', 'pacchetto_doppio',
      'pacchetto_incompleto', 'fotogramma_sconosciuto', 'fotogramma_diverso', 'fotogramma_nero',
      'motore_non_disponibile',
    ]);
  });
});
