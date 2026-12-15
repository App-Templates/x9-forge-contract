import { describe, expect, it } from 'vitest';
import {
  VIDEO_FOOTAGE_MAX_BYTES,
  VIDEO_FORMAT_OUR_WORK_ID,
  VIDEO_FORMAT_UPLOAD_MAX_BYTES,
  VIDEO_FORMAT_UPLOAD_MEDIA_TYPES,
  VideoFormatPublicSourceSchema,
  VideoFormatWorkUploadQuerySchema,
  VideoFormatWorkUploadRefusalSchema,
  VIDEO_FORMAT_IMAGE_MEDIA_TYPES,
  VIDEO_FORMAT_MAX_MEASURED_WORKS,
  VIDEO_FORMAT_MAX_SPEAKERS,
  VIDEO_FORMAT_MAX_SPEAKER_PAIRS,
  VIDEO_FORMAT_TRACK_MAX_EVENTS,
  VIDEO_FORMAT_WORK_MAX_SECONDS,
  VIDEO_MODEL_REF_MEDIA_TYPES,
  VideoFormatEventKindSchema,
  VideoFormatEngineRequestErrorSchema,
  VideoFormatMeasureStatusSchema,
  VideoFormatRefusalSchema,
  VideoFormatResearchRefusalSchema,
  VideoFormatSpanSchema,
  VideoFormatTrackKindSchema,
  VideoFormatTrackSourceSchema,
  VideoFormatWorkKindSchema,
  VideoFormatWorkDownloadFailureSchema,
  VideoFormatWorkListSchema,
  VideoFormatWorkPreparationSchema,
  VideoFormatWorkRefusalSchema,
  VideoFormatWorkSchema,
  VideoFormatSpeechPauseKindSchema,
  VideoFormatSpeechPausesSchema,
  VideoFormatRoomSchema,
  type VideoFormatSpeechPauseKind,
  type VideoFormatSpeechPauses,
  type VideoFormatRoom,
  type VideoFormatMeasuredTrack,
  type VideoFormatProtectedWork,
  type VideoFormatPublicWork,
  type VideoFormatWorkList,
  type VideoFormatWorkPreparation,
  type VideoFormatWorkSummary,
} from '../../../src/capability/video/index.js';

const at = '2026-12-12T10:00:00Z';
const track: VideoFormatMeasuredTrack = {
  status: 'misurata', source: 'audio', events: [], images: [], bandHz: null, minPauseS: null,
};
const event = { startS: 0, endS: 10, kind: 'piano' as const, speakerId: null, frame: 'piano-01.jpg' };
const image = { name: 'spettro.png', fromS: 0, toS: 360, widthPx: 4000, heightPx: 400 };
const speaker = {
  id: 'voce-1', label: 'Voce 1', name: 'René', nameSource: 'sottotitoli' as const,
  speakingSeconds: 148, sharePct: 41,
};
const pair = { a: 'voce-1', b: 'voce-2', exchanges: 9, sharePct: 60 };

const publicWork: VideoFormatPublicWork = {
  identity: { tenantId: 'tenant-1', ownerId: 'owner-1', agentId: 'agent-1' },
  formatId: 'a'.repeat(32),
  workId: 'boris-clip',
  kind: 'opera',
  title: 'Boris, clip',
  durationSeconds: 360,
  status: 'misurata',
  measuredWith: { id: 'misura-opera', version: 1 },
  measuredAt: at,
  revision: 1,
  access: 'pubblica',
  source: {
    method: 'scarico-pubblico', origin: 'canale ufficiale', url: 'https://example.com/clip',
    takenAt: at, takenBy: 'stefano',
  },
  tracks: {
    fotogrammi: {
      ...track, source: 'fotogrammi',
      events: Array.from({ length: 36 }, (_, i) => ({ ...event, startS: i * 10, endS: (i + 1) * 10 })),
    },
    formaOnda: track,
    spettro: { ...track, images: [image], bandHz: { minHz: 80, maxHz: 8000 } },
    pause: { ...track, minPauseS: 0.3 },
    chiParla: track,
    battuteRisate: { ...track, source: 'sottotitoli' },
    musica: track,
  },
  measures: {
    measuredSeconds: 360, shotCount: 36, meanShotSeconds: 3.1, wordsPerMinute: 171,
    pauseCount: 34, longestPauseSeconds: 2.4, meanPauseBeforeLineSeconds: 0.9,
    laughsPerMinute: 4.2, secondsBetweenJokes: 14, coldOpenSeconds: null, musicSharePct: 7,
    speakers: [speaker, { ...speaker, id: 'voce-2', name: null, nameSource: null },
      { ...speaker, id: 'voce-3', name: null, nameSource: null }],
    pairs: [pair],
  },
};

const protectedWork: VideoFormatProtectedWork = {
  ...publicWork,
  workId: 'serie-protetta',
  access: 'protetta',
  source: {
    method: 'pacchetto-browser', origin: 'piattaforma', takenAt: at, takenBy: 'stefano',
    packageDigest: 'a1'.repeat(32),
  },
  tracks: {
    ...publicWork.tracks,
    formaOnda: { status: 'assente-opera-protetta' },
    spettro: { status: 'assente-opera-protetta' },
    musica: { status: 'assente-opera-protetta' },
  },
  measures: {
    ...publicWork.measures!, meanPauseBeforeLineSeconds: null, musicSharePct: null,
    speechPauses: null, room: null,
  },
};

const ourEpisode: VideoFormatPublicWork = {
  ...publicWork,
  workId: 'la-carbonara',
  kind: 'nostra-puntata',
  title: 'La carbonara',
  source: { ...publicWork.source, method: 'nostro-montato', url: null },
};

const summary = (work: VideoFormatPublicWork | VideoFormatProtectedWork): VideoFormatWorkSummary => ({
  workId: work.workId, kind: work.kind, title: work.title, access: work.access,
  origin: work.source.origin, durationSeconds: work.durationSeconds, measuredSeconds: 360,
  status: work.status, tracksMeasured: work.access === 'protetta' ? 4 : 7,
});
const list: VideoFormatWorkList = {
  formatId: publicWork.formatId,
  works: [publicWork, protectedWork, ourEpisode].map(summary),
};

type Path = (string | number)[];
/** Copies a valid value and replaces (or adds) the single field at path. */
function change(value: unknown, path: Path, next: unknown): unknown {
  const copy = structuredClone(value) as Record<string | number, unknown>;
  let node = copy;
  for (const key of path.slice(0, -1)) node = node[key] as Record<string | number, unknown>;
  node[path[path.length - 1]!] = next;
  return copy;
}
const accepts = (value: unknown) => VideoFormatWorkSchema.safeParse(value).success;

// SUMMARY: gate mutation, not run here: removing preparations.optional() must
// fail "accepts the current production list without preparations"; restore it afterwards.
describe('stato dello scarico', () => {
  const pending: VideoFormatWorkPreparation = { workId: 'opera-in-corso', state: 'in-corso' };
  const failed: VideoFormatWorkPreparation = {
    workId: 'opera-fallita', state: 'fallita', failure: 'sito_non_ammesso',
  };

  it('accepts the current production list without preparations', () => {
    expect(VideoFormatWorkListSchema.parse(list)).toEqual(list);
  });

  it('accepts ongoing and failed downloads together', () => {
    const value: VideoFormatWorkList = { ...list, preparations: [pending, failed] };
    expect(VideoFormatWorkListSchema.parse(value)).toEqual(value);
    expect(VideoFormatWorkPreparationSchema.parse(pending)).toEqual(pending);
    expect(VideoFormatWorkPreparationSchema.parse(failed)).toEqual(failed);
  });

  it.each([
    ['failure without a reason', { workId: 'opera-fallita', state: 'fallita' }],
    ['ongoing download with a failure', { ...pending, failure: 'sito_non_ammesso' }],
    ['ready download', { ...pending, state: 'pronta' }],
    ['unknown failure', { ...failed, failure: 'sconosciuta' }],
    ['extra field in ongoing download', { ...pending, extra: true }],
    ['extra field in failed download', { ...failed, extra: true }],
  ])('rejects %s', (_name, preparation) => {
    expect(VideoFormatWorkListSchema.safeParse({ ...list, preparations: [preparation] }).success).toBe(false);
  });

  it('accepts twelve preparations and rejects thirteen', () => {
    const preparations = Array.from({ length: 13 }, (_, i) => ({ ...pending, workId: `opera-${i}` }));
    expect(VideoFormatWorkListSchema.safeParse({ ...list, preparations: preparations.slice(0, 12) }).success).toBe(true);
    expect(VideoFormatWorkListSchema.safeParse({ ...list, preparations }).success).toBe(false);
  });

  it('fixes download and generic engine codes in order', () => {
    expect(VideoFormatWorkDownloadFailureSchema.options).toEqual([
      'url_non_valida', 'host_non_risolto', 'rete_interna', 'tempo_scaduto',
      'troppi_redirect', 'errore_http', 'non_e_un_video', 'sito_non_ammesso',
      'pagina_non_scaricabile', 'video_troppo_grande', 'video_troppo_lungo',
      'scarico_fallito', 'limiti_non_validi', 'niente_audio', 'errore_interno',
    ]);
    expect(VideoFormatEngineRequestErrorSchema.options).toEqual(['identita_non_valida', 'richiesta_non_valida']);
    for (const code of VideoFormatEngineRequestErrorSchema.options) {
      expect(VideoFormatResearchRefusalSchema.options).not.toContain(code);
      expect(VideoFormatRefusalSchema.options).not.toContain(code);
    }
  });
});

// Mutazioni (le esegue il cancello, non committarle):
// - VideoFormatMeasuredTrackSchema al posto della traccia assente in formaOnda della protetta:
//   rosso «forma d'onda misurata»;
// - tolto .max(VIDEO_FORMAT_WORK_MAX_SECONDS) da DurationSchema: rosso «durata 10801».
describe('opera misurata', () => {
  // SUMMARY 7930: acceptance, types and mutations are delegated to the gate, not run here.
  // M1: remove the protected speechPauses override; this case must fail, then restore it.
  // M2: require speechPauses on public measures; existing works must fail, then restore it.
  it('carries speech pauses and the room only on a public work, and never requires them', () => {
    const kind: VideoFormatSpeechPauseKind = 'muta';
    const speechPauses: VideoFormatSpeechPauses = {
      minPauseS: 0.3, silentCount: 2, medianSilentSeconds: 0.7, longestSilentSeconds: 1,
      withRoomCount: 1, medianWithRoomSeconds: 2, beforeLaughCount: 1,
      medianBeforeLaughSeconds: 0.5,
      moments: [{ startS: 1, endS: 2, kind }, { startS: 3, endS: 5, kind: 'con-la-sala' }],
    };
    const room: VideoFormatRoom = {
      laughCount: 2, laughSeconds: 4, laughSharePct: 10, medianLaughSeconds: 2,
      longestLaughSeconds: 3, applauseCount: 1, applauseSeconds: 2, restartCount: 2,
      medianRestartSeconds: 1.5, restartsBeforeEnd: 1,
    };
    expect(VideoFormatSpeechPauseKindSchema.options).toEqual(['muta', 'con-la-sala']);
    expect(VideoFormatSpeechPausesSchema.parse(speechPauses)).toEqual(speechPauses);
    expect(VideoFormatRoomSchema.parse(room)).toEqual(room);
    const measured = { ...publicWork, measures: { ...publicWork.measures!, speechPauses, room } };
    expect(VideoFormatWorkSchema.parse(measured)).toEqual(measured);
    expect(accepts(publicWork)).toBe(true);
    for (const work of [publicWork, protectedWork]) {
      const empty = { ...work, measures: { ...work.measures!, speechPauses: null, room: null } };
      expect(VideoFormatWorkSchema.parse(empty)).toEqual(empty);
    }
    // Keep an old protected work with neither new field valid as well.
    const { speechPauses: _pauses, room: _room, ...oldMeasures } = protectedWork.measures!;
    expect(accepts({ ...protectedWork, measures: oldMeasures })).toBe(true);
    expect(accepts(change(protectedWork, ['measures', 'speechPauses'], speechPauses))).toBe(false);
    expect(accepts(change(protectedWork, ['measures', 'room'], room))).toBe(false);
    expect(accepts(change(measured, ['measures', 'speechPauses', 'moments'],
      Array.from({ length: 5001 }, () => speechPauses.moments[0])))).toBe(false);
    expect(accepts(change(measured, ['measures', 'speechPauses', 'moments', 0, 'kind'], 'imbarazzo'))).toBe(false);
    expect(accepts(change(measured, ['measures', 'room', 'laughSharePct'], 101))).toBe(false);
    expect(accepts(change(measured, ['measures', 'room', 'emotion'], 'happy'))).toBe(false);
  });

  it('accetta opera pubblica, opera protetta, nostra puntata ed elenco', () => {
    for (const work of [publicWork, protectedWork, ourEpisode]) {
      expect(VideoFormatWorkSchema.parse(work)).toEqual(work);
    }
    expect(VideoFormatWorkListSchema.parse(list)).toEqual(list);
    expect(accepts({ ...publicWork, measures: null, measuredWith: null, measuredAt: null })).toBe(true);
  });

  it.each<[string, Path, unknown]>([
    ['forma d\'onda misurata', ['tracks', 'formaOnda'], track],
    ['spettro da misurare', ['tracks', 'spettro'], { ...track, status: 'da-misurare' }],
    ['musica misurata', ['tracks', 'musica'], track],
    ['quota di musica', ['measures', 'musicSharePct'], 7],
    ['pausa prima della battuta', ['measures', 'meanPauseBeforeLineSeconds'], 0.9],
    ['campo audio', ['audio'], 'a.wav'],
    ['campo video', ['video'], 'v.mp4'],
    ['campo url', ['url'], 'https://example.com'],
    ['url nella fonte', ['source', 'url'], 'https://example.com'],
    ['audio nella fonte', ['source', 'audio'], 'a.wav'],
    ['video nella fonte', ['source', 'video'], 'v.mp4'],
    ['senza impronta del pacchetto', ['source', 'packageDigest'], undefined],
    ['scarico pubblico', ['source', 'method'], 'scarico-pubblico'],
  ])('rifiuta l\'opera protetta con %s', (_name, path, next) => {
    expect(accepts(change(protectedWork, path, next))).toBe(false);
  });

  it.each<[string, Path, unknown]>([
    ['traccia assente', ['tracks', 'formaOnda'], { status: 'assente-opera-protetta' }],
    ['accesso sconosciuto', ['access'], 'altro'],
    ['durata 0', ['durationSeconds'], 0],
    ['durata 10801', ['durationSeconds'], 10801],
    ['inizio negativo', ['tracks', 'fotogrammi', 'events', 0, 'startS'], -1],
    ['voce con lettera', ['tracks', 'fotogrammi', 'events', 0, 'speakerId'], 'voce-a'],
    ['quota 101', ['measures', 'speakers', 0, 'sharePct'], 101],
    ['21 voci', ['measures', 'speakers'], Array(21).fill(speaker)],
    ['51 coppie', ['measures', 'pairs'], Array(51).fill(pair)],
    ['5001 eventi', ['tracks', 'fotogrammi', 'events'], Array(5001).fill(event)],
    ['201 immagini', ['tracks', 'spettro', 'images'], Array(201).fill(image)],
    ['immagine fuori cartella', ['tracks', 'spettro', 'images', 0, 'name'], '../x.png'],
    ['attrezzo maiuscolo', ['measuredWith', 'id'], 'Attrezzo'],
    ['identità senza agente', ['identity', 'agentId'], undefined],
  ])('rifiuta l\'opera pubblica con %s', (_name, path, next) => {
    expect(accepts(change(publicWork, path, next))).toBe(false);
  });

  it.each<[string, Path]>([
    ['opera', []],
    ['identità', ['identity']],
    ['attrezzo', ['measuredWith']],
    ['fonte', ['source']],
    ['tracce', ['tracks']],
    ['traccia', ['tracks', 'spettro']],
    ['banda', ['tracks', 'spettro', 'bandHz']],
    ['immagine', ['tracks', 'spettro', 'images', 0]],
    ['evento', ['tracks', 'fotogrammi', 'events', 0]],
    ['misure', ['measures']],
    ['voce', ['measures', 'speakers', 0]],
    ['coppia', ['measures', 'pairs', 0]],
  ])('rifiuta un campo in più in: %s', (_name, path) => {
    for (const work of [publicWork, protectedWork]) {
      // the protected work has no spectrum: its extra field goes in the absent track
      const target = work.access === 'protetta' && path[1] === 'spettro' ? path.slice(0, 2) : path;
      expect(accepts(change(work, [...target, 'extra'], true))).toBe(false);
    }
  });

  it('limita l\'elenco e rifiuta campi in più', () => {
    const works = (n: number) => ({ ...list, works: Array(n).fill(summary(publicWork)) });
    expect(VideoFormatWorkListSchema.safeParse(works(13)).success).toBe(true);
    expect(VideoFormatWorkListSchema.safeParse(works(14)).success).toBe(false);
    for (const path of [['extra'], ['works', 0, 'extra']]) {
      expect(VideoFormatWorkListSchema.safeParse(change(list, path, true)).success).toBe(false);
    }
    expect(VideoFormatSpanSchema.safeParse({ startS: 0, endS: 1 }).success).toBe(true);
    expect(VideoFormatSpanSchema.safeParse({ startS: 0, endS: 1, extra: true }).success).toBe(false);
  });

  it('fissa costanti ed elenchi', () => {
    expect([
      VIDEO_FORMAT_WORK_MAX_SECONDS, VIDEO_FORMAT_TRACK_MAX_EVENTS, VIDEO_FORMAT_MAX_SPEAKERS,
      VIDEO_FORMAT_MAX_SPEAKER_PAIRS, VIDEO_FORMAT_MAX_MEASURED_WORKS,
    ]).toEqual([10800, 5000, 20, 50, 13]);
    expect(VIDEO_FORMAT_IMAGE_MEDIA_TYPES).toBe(VIDEO_MODEL_REF_MEDIA_TYPES);
    expect(VideoFormatTrackKindSchema.options).toEqual([
      'fotogrammi', 'forma-onda', 'spettro', 'pause', 'chi-parla', 'battute-risate', 'musica',
    ]);
    expect(VideoFormatTrackSourceSchema.options).toEqual(['audio', 'fotogrammi', 'trascrizione', 'sottotitoli']);
    expect(VideoFormatEventKindSchema.options).toEqual(['piano', 'pausa', 'parlato', 'battuta', 'risata', 'musica']);
    expect(VideoFormatWorkKindSchema.options).toEqual(['opera', 'nostra-puntata']);
    expect(VideoFormatMeasureStatusSchema.options).toEqual(['da-misurare', 'in-corso', 'misurata', 'fallita']);
    expect(VideoFormatWorkRefusalSchema.options).toEqual([
      'format_sconosciuto', 'opera_sconosciuta', 'opera_non_scelta', 'misura_mancante',
      'immagine_sconosciuta', 'motore_non_disponibile',
    ]);
  });
});

describe('our episode and the uploaded public work', () => {
  const source = { method: 'file-caricato', origin: 'sito', url: null, takenAt: at, takenBy: 'stefano' };
  const scope = { tenantId: 'tenant-1', ownerId: 'owner-1', agentId: 'agent-1' };

  it('accepts the uploaded-file source and the sources of today, not other methods', () => {
    expect(VideoFormatPublicSourceSchema.safeParse(source).success).toBe(true);
    for (const method of ['scarico-pubblico', 'nostro-montato']) {
      expect(VideoFormatPublicSourceSchema.safeParse({ ...source, method }).success).toBe(true);
    }
    expect(VideoFormatPublicSourceSchema.safeParse({ ...source, method: 'caricato' }).success).toBe(false);
  });

  it('requires a title in the upload query and rejects extra keys', () => {
    expect(VideoFormatWorkUploadQuerySchema.safeParse({ ...scope, title: 'La carbonara' }).success).toBe(true);
    expect(VideoFormatWorkUploadQuerySchema.safeParse(scope).success).toBe(false);
    expect(VideoFormatWorkUploadQuerySchema.safeParse({ ...scope, title: 'x', extra: 1 }).success).toBe(false);
  });

  it('carries the one slot, the mp4 type and the footage ceiling', () => {
    expect(VIDEO_FORMAT_OUR_WORK_ID).toBe('nostra-puntata');
    expect([...VIDEO_FORMAT_UPLOAD_MEDIA_TYPES]).toEqual(['video/mp4']);
    expect(VIDEO_FORMAT_UPLOAD_MAX_BYTES).toBe(VIDEO_FOOTAGE_MAX_BYTES);
  });

  it('lists the upload refusals one by one', () => {
    expect(VideoFormatWorkUploadRefusalSchema.options).toEqual([
      'format_sconosciuto', 'scelta_mancante', 'opera_non_ammessa', 'opera_gia_caricata',
      'video_non_valido', 'video_troppo_lungo', 'niente_audio', 'motore_non_disponibile',
    ]);
  });
});
