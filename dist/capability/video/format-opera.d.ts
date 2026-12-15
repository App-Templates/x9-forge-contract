import { z } from 'zod';
/** A whole work up to three hours; the engine measures it in pieces. */
export declare const VIDEO_FORMAT_WORK_MAX_SECONDS = 10800;
/** Bounds one track's timeline to a stored document that can still be browsed. */
export declare const VIDEO_FORMAT_TRACK_MAX_EVENTS = 5000;
/** Bounds the voices told apart in one work. */
export declare const VIDEO_FORMAT_MAX_SPEAKERS = 20;
/** Keeps only the exchanges between voices that can be reviewed. */
export declare const VIDEO_FORMAT_MAX_SPEAKER_PAIRS = 50;
/** The selected works plus our own episode. */
export declare const VIDEO_FORMAT_MAX_MEASURED_WORKS: number;
/** Track images are the same kinds of image the engine already takes. */
export declare const VIDEO_FORMAT_IMAGE_MEDIA_TYPES: readonly ["image/png", "image/jpeg"];
export declare const VideoFormatSecondSchema: z.ZodNumber;
export type VideoFormatSecond = z.infer<typeof VideoFormatSecondSchema>;
/** The engine checks endS >= startS. */
export declare const VideoFormatSpanSchema: z.ZodObject<{
    startS: z.ZodNumber;
    endS: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatSpan = z.infer<typeof VideoFormatSpanSchema>;
export declare const VideoFormatWorkKindSchema: z.ZodEnum<{
    opera: "opera";
    "nostra-puntata": "nostra-puntata";
}>;
export type VideoFormatWorkKind = z.infer<typeof VideoFormatWorkKindSchema>;
export declare const VideoFormatMeasureStatusSchema: z.ZodEnum<{
    "in-corso": "in-corso";
    "da-misurare": "da-misurare";
    misurata: "misurata";
    fallita: "fallita";
}>;
export type VideoFormatMeasureStatus = z.infer<typeof VideoFormatMeasureStatusSchema>;
/** Two works are comparable when measured with the same tool and version. */
export declare const VideoFormatToolSchema: z.ZodObject<{
    id: z.ZodString;
    version: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatTool = z.infer<typeof VideoFormatToolSchema>;
export declare const VideoFormatPublicSourceSchema: z.ZodObject<{
    method: z.ZodEnum<{
        "scarico-pubblico": "scarico-pubblico";
        "nostro-montato": "nostro-montato";
        "file-caricato": "file-caricato";
    }>;
    origin: z.ZodString;
    url: z.ZodNullable<z.ZodURL>;
    takenAt: z.ZodString;
    takenBy: z.ZodString;
}, z.core.$strict>;
export type VideoFormatPublicSource = z.infer<typeof VideoFormatPublicSourceSchema>;
/** A protected work arrives as a browser package: there is no address to fetch. */
export declare const VideoFormatProtectedSourceSchema: z.ZodObject<{
    method: z.ZodLiteral<"pacchetto-browser">;
    origin: z.ZodString;
    takenAt: z.ZodString;
    takenBy: z.ZodString;
    packageDigest: z.ZodString;
}, z.core.$strict>;
export type VideoFormatProtectedSource = z.infer<typeof VideoFormatProtectedSourceSchema>;
/** Option order is the order of the timeline tracks. */
export declare const VideoFormatTrackKindSchema: z.ZodEnum<{
    fotogrammi: "fotogrammi";
    "forma-onda": "forma-onda";
    spettro: "spettro";
    pause: "pause";
    "chi-parla": "chi-parla";
    "battute-risate": "battute-risate";
    musica: "musica";
}>;
export type VideoFormatTrackKind = z.infer<typeof VideoFormatTrackKindSchema>;
export declare const VideoFormatTrackSourceSchema: z.ZodEnum<{
    audio: "audio";
    fotogrammi: "fotogrammi";
    trascrizione: "trascrizione";
    sottotitoli: "sottotitoli";
}>;
export type VideoFormatTrackSource = z.infer<typeof VideoFormatTrackSourceSchema>;
export declare const VideoFormatEventKindSchema: z.ZodEnum<{
    musica: "musica";
    piano: "piano";
    pausa: "pausa";
    parlato: "parlato";
    battuta: "battuta";
    risata: "risata";
}>;
export type VideoFormatEventKind = z.infer<typeof VideoFormatEventKindSchema>;
export declare const VideoFormatSpeakerIdSchema: z.ZodString;
export type VideoFormatSpeakerId = z.infer<typeof VideoFormatSpeakerIdSchema>;
/** A bare file name, never a path. */
export declare const VideoFormatImageNameSchema: z.ZodString;
export type VideoFormatImageName = z.infer<typeof VideoFormatImageNameSchema>;
export declare const VideoFormatTrackEventSchema: z.ZodObject<{
    startS: z.ZodNumber;
    endS: z.ZodNumber;
    kind: z.ZodEnum<{
        musica: "musica";
        piano: "piano";
        pausa: "pausa";
        parlato: "parlato";
        battuta: "battuta";
        risata: "risata";
    }>;
    speakerId: z.ZodNullable<z.ZodString>;
    frame: z.ZodNullable<z.ZodString>;
}, z.core.$strict>;
export type VideoFormatTrackEvent = z.infer<typeof VideoFormatTrackEventSchema>;
export declare const VideoFormatTrackImageSchema: z.ZodObject<{
    name: z.ZodString;
    fromS: z.ZodNumber;
    toS: z.ZodNumber;
    widthPx: z.ZodNumber;
    heightPx: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatTrackImage = z.infer<typeof VideoFormatTrackImageSchema>;
export declare const VideoFormatMeasuredTrackSchema: z.ZodObject<{
    status: z.ZodEnum<{
        "da-misurare": "da-misurare";
        misurata: "misurata";
        fallita: "fallita";
    }>;
    source: z.ZodNullable<z.ZodEnum<{
        audio: "audio";
        fotogrammi: "fotogrammi";
        trascrizione: "trascrizione";
        sottotitoli: "sottotitoli";
    }>>;
    events: z.ZodArray<z.ZodObject<{
        startS: z.ZodNumber;
        endS: z.ZodNumber;
        kind: z.ZodEnum<{
            musica: "musica";
            piano: "piano";
            pausa: "pausa";
            parlato: "parlato";
            battuta: "battuta";
            risata: "risata";
        }>;
        speakerId: z.ZodNullable<z.ZodString>;
        frame: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>>;
    images: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        fromS: z.ZodNumber;
        toS: z.ZodNumber;
        widthPx: z.ZodNumber;
        heightPx: z.ZodNumber;
    }, z.core.$strict>>;
    bandHz: z.ZodNullable<z.ZodObject<{
        minHz: z.ZodNumber;
        maxHz: z.ZodNumber;
    }, z.core.$strict>>;
    minPauseS: z.ZodNullable<z.ZodNumber>;
}, z.core.$strict>;
export type VideoFormatMeasuredTrack = z.infer<typeof VideoFormatMeasuredTrackSchema>;
export declare const VideoFormatAbsentTrackSchema: z.ZodObject<{
    status: z.ZodLiteral<"assente-opera-protetta">;
}, z.core.$strict>;
export type VideoFormatAbsentTrack = z.infer<typeof VideoFormatAbsentTrackSchema>;
export declare const VideoFormatPublicTracksSchema: z.ZodObject<{
    fotogrammi: z.ZodObject<{
        status: z.ZodEnum<{
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
        }>;
        source: z.ZodNullable<z.ZodEnum<{
            audio: "audio";
            fotogrammi: "fotogrammi";
            trascrizione: "trascrizione";
            sottotitoli: "sottotitoli";
        }>>;
        events: z.ZodArray<z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
            kind: z.ZodEnum<{
                musica: "musica";
                piano: "piano";
                pausa: "pausa";
                parlato: "parlato";
                battuta: "battuta";
                risata: "risata";
            }>;
            speakerId: z.ZodNullable<z.ZodString>;
            frame: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
        images: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            fromS: z.ZodNumber;
            toS: z.ZodNumber;
            widthPx: z.ZodNumber;
            heightPx: z.ZodNumber;
        }, z.core.$strict>>;
        bandHz: z.ZodNullable<z.ZodObject<{
            minHz: z.ZodNumber;
            maxHz: z.ZodNumber;
        }, z.core.$strict>>;
        minPauseS: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
    formaOnda: z.ZodObject<{
        status: z.ZodEnum<{
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
        }>;
        source: z.ZodNullable<z.ZodEnum<{
            audio: "audio";
            fotogrammi: "fotogrammi";
            trascrizione: "trascrizione";
            sottotitoli: "sottotitoli";
        }>>;
        events: z.ZodArray<z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
            kind: z.ZodEnum<{
                musica: "musica";
                piano: "piano";
                pausa: "pausa";
                parlato: "parlato";
                battuta: "battuta";
                risata: "risata";
            }>;
            speakerId: z.ZodNullable<z.ZodString>;
            frame: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
        images: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            fromS: z.ZodNumber;
            toS: z.ZodNumber;
            widthPx: z.ZodNumber;
            heightPx: z.ZodNumber;
        }, z.core.$strict>>;
        bandHz: z.ZodNullable<z.ZodObject<{
            minHz: z.ZodNumber;
            maxHz: z.ZodNumber;
        }, z.core.$strict>>;
        minPauseS: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
    spettro: z.ZodObject<{
        status: z.ZodEnum<{
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
        }>;
        source: z.ZodNullable<z.ZodEnum<{
            audio: "audio";
            fotogrammi: "fotogrammi";
            trascrizione: "trascrizione";
            sottotitoli: "sottotitoli";
        }>>;
        events: z.ZodArray<z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
            kind: z.ZodEnum<{
                musica: "musica";
                piano: "piano";
                pausa: "pausa";
                parlato: "parlato";
                battuta: "battuta";
                risata: "risata";
            }>;
            speakerId: z.ZodNullable<z.ZodString>;
            frame: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
        images: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            fromS: z.ZodNumber;
            toS: z.ZodNumber;
            widthPx: z.ZodNumber;
            heightPx: z.ZodNumber;
        }, z.core.$strict>>;
        bandHz: z.ZodNullable<z.ZodObject<{
            minHz: z.ZodNumber;
            maxHz: z.ZodNumber;
        }, z.core.$strict>>;
        minPauseS: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
    pause: z.ZodObject<{
        status: z.ZodEnum<{
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
        }>;
        source: z.ZodNullable<z.ZodEnum<{
            audio: "audio";
            fotogrammi: "fotogrammi";
            trascrizione: "trascrizione";
            sottotitoli: "sottotitoli";
        }>>;
        events: z.ZodArray<z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
            kind: z.ZodEnum<{
                musica: "musica";
                piano: "piano";
                pausa: "pausa";
                parlato: "parlato";
                battuta: "battuta";
                risata: "risata";
            }>;
            speakerId: z.ZodNullable<z.ZodString>;
            frame: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
        images: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            fromS: z.ZodNumber;
            toS: z.ZodNumber;
            widthPx: z.ZodNumber;
            heightPx: z.ZodNumber;
        }, z.core.$strict>>;
        bandHz: z.ZodNullable<z.ZodObject<{
            minHz: z.ZodNumber;
            maxHz: z.ZodNumber;
        }, z.core.$strict>>;
        minPauseS: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
    chiParla: z.ZodObject<{
        status: z.ZodEnum<{
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
        }>;
        source: z.ZodNullable<z.ZodEnum<{
            audio: "audio";
            fotogrammi: "fotogrammi";
            trascrizione: "trascrizione";
            sottotitoli: "sottotitoli";
        }>>;
        events: z.ZodArray<z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
            kind: z.ZodEnum<{
                musica: "musica";
                piano: "piano";
                pausa: "pausa";
                parlato: "parlato";
                battuta: "battuta";
                risata: "risata";
            }>;
            speakerId: z.ZodNullable<z.ZodString>;
            frame: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
        images: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            fromS: z.ZodNumber;
            toS: z.ZodNumber;
            widthPx: z.ZodNumber;
            heightPx: z.ZodNumber;
        }, z.core.$strict>>;
        bandHz: z.ZodNullable<z.ZodObject<{
            minHz: z.ZodNumber;
            maxHz: z.ZodNumber;
        }, z.core.$strict>>;
        minPauseS: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
    battuteRisate: z.ZodObject<{
        status: z.ZodEnum<{
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
        }>;
        source: z.ZodNullable<z.ZodEnum<{
            audio: "audio";
            fotogrammi: "fotogrammi";
            trascrizione: "trascrizione";
            sottotitoli: "sottotitoli";
        }>>;
        events: z.ZodArray<z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
            kind: z.ZodEnum<{
                musica: "musica";
                piano: "piano";
                pausa: "pausa";
                parlato: "parlato";
                battuta: "battuta";
                risata: "risata";
            }>;
            speakerId: z.ZodNullable<z.ZodString>;
            frame: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
        images: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            fromS: z.ZodNumber;
            toS: z.ZodNumber;
            widthPx: z.ZodNumber;
            heightPx: z.ZodNumber;
        }, z.core.$strict>>;
        bandHz: z.ZodNullable<z.ZodObject<{
            minHz: z.ZodNumber;
            maxHz: z.ZodNumber;
        }, z.core.$strict>>;
        minPauseS: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
    musica: z.ZodObject<{
        status: z.ZodEnum<{
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
        }>;
        source: z.ZodNullable<z.ZodEnum<{
            audio: "audio";
            fotogrammi: "fotogrammi";
            trascrizione: "trascrizione";
            sottotitoli: "sottotitoli";
        }>>;
        events: z.ZodArray<z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
            kind: z.ZodEnum<{
                musica: "musica";
                piano: "piano";
                pausa: "pausa";
                parlato: "parlato";
                battuta: "battuta";
                risata: "risata";
            }>;
            speakerId: z.ZodNullable<z.ZodString>;
            frame: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
        images: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            fromS: z.ZodNumber;
            toS: z.ZodNumber;
            widthPx: z.ZodNumber;
            heightPx: z.ZodNumber;
        }, z.core.$strict>>;
        bandHz: z.ZodNullable<z.ZodObject<{
            minHz: z.ZodNumber;
            maxHz: z.ZodNumber;
        }, z.core.$strict>>;
        minPauseS: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
}, z.core.$strict>;
export type VideoFormatPublicTracks = z.infer<typeof VideoFormatPublicTracksSchema>;
/** A protected work has no audio tracks: protections are never bypassed. */
export declare const VideoFormatProtectedTracksSchema: z.ZodObject<{
    fotogrammi: z.ZodObject<{
        status: z.ZodEnum<{
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
        }>;
        source: z.ZodNullable<z.ZodEnum<{
            audio: "audio";
            fotogrammi: "fotogrammi";
            trascrizione: "trascrizione";
            sottotitoli: "sottotitoli";
        }>>;
        events: z.ZodArray<z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
            kind: z.ZodEnum<{
                musica: "musica";
                piano: "piano";
                pausa: "pausa";
                parlato: "parlato";
                battuta: "battuta";
                risata: "risata";
            }>;
            speakerId: z.ZodNullable<z.ZodString>;
            frame: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
        images: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            fromS: z.ZodNumber;
            toS: z.ZodNumber;
            widthPx: z.ZodNumber;
            heightPx: z.ZodNumber;
        }, z.core.$strict>>;
        bandHz: z.ZodNullable<z.ZodObject<{
            minHz: z.ZodNumber;
            maxHz: z.ZodNumber;
        }, z.core.$strict>>;
        minPauseS: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
    pause: z.ZodObject<{
        status: z.ZodEnum<{
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
        }>;
        source: z.ZodNullable<z.ZodEnum<{
            audio: "audio";
            fotogrammi: "fotogrammi";
            trascrizione: "trascrizione";
            sottotitoli: "sottotitoli";
        }>>;
        events: z.ZodArray<z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
            kind: z.ZodEnum<{
                musica: "musica";
                piano: "piano";
                pausa: "pausa";
                parlato: "parlato";
                battuta: "battuta";
                risata: "risata";
            }>;
            speakerId: z.ZodNullable<z.ZodString>;
            frame: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
        images: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            fromS: z.ZodNumber;
            toS: z.ZodNumber;
            widthPx: z.ZodNumber;
            heightPx: z.ZodNumber;
        }, z.core.$strict>>;
        bandHz: z.ZodNullable<z.ZodObject<{
            minHz: z.ZodNumber;
            maxHz: z.ZodNumber;
        }, z.core.$strict>>;
        minPauseS: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
    chiParla: z.ZodObject<{
        status: z.ZodEnum<{
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
        }>;
        source: z.ZodNullable<z.ZodEnum<{
            audio: "audio";
            fotogrammi: "fotogrammi";
            trascrizione: "trascrizione";
            sottotitoli: "sottotitoli";
        }>>;
        events: z.ZodArray<z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
            kind: z.ZodEnum<{
                musica: "musica";
                piano: "piano";
                pausa: "pausa";
                parlato: "parlato";
                battuta: "battuta";
                risata: "risata";
            }>;
            speakerId: z.ZodNullable<z.ZodString>;
            frame: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
        images: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            fromS: z.ZodNumber;
            toS: z.ZodNumber;
            widthPx: z.ZodNumber;
            heightPx: z.ZodNumber;
        }, z.core.$strict>>;
        bandHz: z.ZodNullable<z.ZodObject<{
            minHz: z.ZodNumber;
            maxHz: z.ZodNumber;
        }, z.core.$strict>>;
        minPauseS: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
    battuteRisate: z.ZodObject<{
        status: z.ZodEnum<{
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
        }>;
        source: z.ZodNullable<z.ZodEnum<{
            audio: "audio";
            fotogrammi: "fotogrammi";
            trascrizione: "trascrizione";
            sottotitoli: "sottotitoli";
        }>>;
        events: z.ZodArray<z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
            kind: z.ZodEnum<{
                musica: "musica";
                piano: "piano";
                pausa: "pausa";
                parlato: "parlato";
                battuta: "battuta";
                risata: "risata";
            }>;
            speakerId: z.ZodNullable<z.ZodString>;
            frame: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
        images: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            fromS: z.ZodNumber;
            toS: z.ZodNumber;
            widthPx: z.ZodNumber;
            heightPx: z.ZodNumber;
        }, z.core.$strict>>;
        bandHz: z.ZodNullable<z.ZodObject<{
            minHz: z.ZodNumber;
            maxHz: z.ZodNumber;
        }, z.core.$strict>>;
        minPauseS: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
    formaOnda: z.ZodObject<{
        status: z.ZodLiteral<"assente-opera-protetta">;
    }, z.core.$strict>;
    spettro: z.ZodObject<{
        status: z.ZodLiteral<"assente-opera-protetta">;
    }, z.core.$strict>;
    musica: z.ZodObject<{
        status: z.ZodLiteral<"assente-opera-protetta">;
    }, z.core.$strict>;
}, z.core.$strict>;
export type VideoFormatProtectedTracks = z.infer<typeof VideoFormatProtectedTracksSchema>;
export declare const VideoFormatSpeakerSchema: z.ZodObject<{
    id: z.ZodString;
    label: z.ZodString;
    name: z.ZodNullable<z.ZodString>;
    nameSource: z.ZodNullable<z.ZodEnum<{
        sottotitoli: "sottotitoli";
        "scritto-da-te": "scritto-da-te";
    }>>;
    speakingSeconds: z.ZodNumber;
    sharePct: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatSpeaker = z.infer<typeof VideoFormatSpeakerSchema>;
export declare const VideoFormatSpeakerPairSchema: z.ZodObject<{
    a: z.ZodString;
    b: z.ZodString;
    exchanges: z.ZodNumber;
    sharePct: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatSpeakerPair = z.infer<typeof VideoFormatSpeakerPairSchema>;
export declare const VideoFormatSpeechPauseKindSchema: z.ZodEnum<{
    muta: "muta";
    "con-la-sala": "con-la-sala";
}>;
export type VideoFormatSpeechPauseKind = z.infer<typeof VideoFormatSpeechPauseKindSchema>;
/** Pauses of a voice that goes on talking; a change of voice is not one of them. */
export declare const VideoFormatSpeechPausesSchema: z.ZodObject<{
    minPauseS: z.ZodNumber;
    silentCount: z.ZodNumber;
    medianSilentSeconds: z.ZodNullable<z.ZodNumber>;
    longestSilentSeconds: z.ZodNullable<z.ZodNumber>;
    withRoomCount: z.ZodNumber;
    medianWithRoomSeconds: z.ZodNullable<z.ZodNumber>;
    /** Laughs that follow a silence closely, and how long that silence is: the pause before the joke. */
    beforeLaughCount: z.ZodNumber;
    medianBeforeLaughSeconds: z.ZodNullable<z.ZodNumber>;
    moments: z.ZodArray<z.ZodObject<{
        startS: z.ZodNumber;
        endS: z.ZodNumber;
        kind: z.ZodEnum<{
            muta: "muta";
            "con-la-sala": "con-la-sala";
        }>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type VideoFormatSpeechPauses = z.infer<typeof VideoFormatSpeechPausesSchema>;
/** How the room answers; medianRestartSeconds counts from the start of the laugh. */
export declare const VideoFormatRoomSchema: z.ZodObject<{
    laughCount: z.ZodNumber;
    laughSeconds: z.ZodNumber;
    laughSharePct: z.ZodNumber;
    medianLaughSeconds: z.ZodNullable<z.ZodNumber>;
    longestLaughSeconds: z.ZodNullable<z.ZodNumber>;
    applauseCount: z.ZodNumber;
    applauseSeconds: z.ZodNumber;
    restartCount: z.ZodNumber;
    medianRestartSeconds: z.ZodNullable<z.ZodNumber>;
    restartsBeforeEnd: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatRoom = z.infer<typeof VideoFormatRoomSchema>;
/** Null means not measured, or "not there" for the cold open. */
export declare const VideoFormatWorkMeasuresSchema: z.ZodObject<{
    measuredSeconds: z.ZodNumber;
    shotCount: z.ZodNumber;
    meanShotSeconds: z.ZodNullable<z.ZodNumber>;
    wordsPerMinute: z.ZodNullable<z.ZodNumber>;
    pauseCount: z.ZodNullable<z.ZodNumber>;
    longestPauseSeconds: z.ZodNullable<z.ZodNumber>;
    meanPauseBeforeLineSeconds: z.ZodNullable<z.ZodNumber>;
    laughsPerMinute: z.ZodNullable<z.ZodNumber>;
    secondsBetweenJokes: z.ZodNullable<z.ZodNumber>;
    coldOpenSeconds: z.ZodNullable<z.ZodNumber>;
    musicSharePct: z.ZodNullable<z.ZodNumber>;
    speakers: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        name: z.ZodNullable<z.ZodString>;
        nameSource: z.ZodNullable<z.ZodEnum<{
            sottotitoli: "sottotitoli";
            "scritto-da-te": "scritto-da-te";
        }>>;
        speakingSeconds: z.ZodNumber;
        sharePct: z.ZodNumber;
    }, z.core.$strict>>;
    pairs: z.ZodArray<z.ZodObject<{
        a: z.ZodString;
        b: z.ZodString;
        exchanges: z.ZodNumber;
        sharePct: z.ZodNumber;
    }, z.core.$strict>>;
    /** Computed from the saved transcript when the work is read; absent or null: not computed, never zero. */
    speechPauses: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        minPauseS: z.ZodNumber;
        silentCount: z.ZodNumber;
        medianSilentSeconds: z.ZodNullable<z.ZodNumber>;
        longestSilentSeconds: z.ZodNullable<z.ZodNumber>;
        withRoomCount: z.ZodNumber;
        medianWithRoomSeconds: z.ZodNullable<z.ZodNumber>;
        /** Laughs that follow a silence closely, and how long that silence is: the pause before the joke. */
        beforeLaughCount: z.ZodNumber;
        medianBeforeLaughSeconds: z.ZodNullable<z.ZodNumber>;
        moments: z.ZodArray<z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
            kind: z.ZodEnum<{
                muta: "muta";
                "con-la-sala": "con-la-sala";
            }>;
        }, z.core.$strict>>;
    }, z.core.$strict>>>;
    room: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        laughCount: z.ZodNumber;
        laughSeconds: z.ZodNumber;
        laughSharePct: z.ZodNumber;
        medianLaughSeconds: z.ZodNullable<z.ZodNumber>;
        longestLaughSeconds: z.ZodNullable<z.ZodNumber>;
        applauseCount: z.ZodNumber;
        applauseSeconds: z.ZodNumber;
        restartCount: z.ZodNumber;
        medianRestartSeconds: z.ZodNullable<z.ZodNumber>;
        restartsBeforeEnd: z.ZodNumber;
    }, z.core.$strict>>>;
}, z.core.$strict>;
export type VideoFormatWorkMeasures = z.infer<typeof VideoFormatWorkMeasuresSchema>;
/** The measures that need the audio stay empty on a protected work. */
export declare const VideoFormatProtectedMeasuresSchema: z.ZodObject<{
    measuredSeconds: z.ZodNumber;
    shotCount: z.ZodNumber;
    meanShotSeconds: z.ZodNullable<z.ZodNumber>;
    wordsPerMinute: z.ZodNullable<z.ZodNumber>;
    pauseCount: z.ZodNullable<z.ZodNumber>;
    longestPauseSeconds: z.ZodNullable<z.ZodNumber>;
    laughsPerMinute: z.ZodNullable<z.ZodNumber>;
    secondsBetweenJokes: z.ZodNullable<z.ZodNumber>;
    coldOpenSeconds: z.ZodNullable<z.ZodNumber>;
    speakers: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        name: z.ZodNullable<z.ZodString>;
        nameSource: z.ZodNullable<z.ZodEnum<{
            sottotitoli: "sottotitoli";
            "scritto-da-te": "scritto-da-te";
        }>>;
        speakingSeconds: z.ZodNumber;
        sharePct: z.ZodNumber;
    }, z.core.$strict>>;
    pairs: z.ZodArray<z.ZodObject<{
        a: z.ZodString;
        b: z.ZodString;
        exchanges: z.ZodNumber;
        sharePct: z.ZodNumber;
    }, z.core.$strict>>;
    meanPauseBeforeLineSeconds: z.ZodNull;
    musicSharePct: z.ZodNull;
    speechPauses: z.ZodOptional<z.ZodNull>;
    room: z.ZodOptional<z.ZodNull>;
}, z.core.$strict>;
export type VideoFormatProtectedMeasures = z.infer<typeof VideoFormatProtectedMeasuresSchema>;
export declare const VideoFormatPublicWorkSchema: z.ZodObject<{
    access: z.ZodLiteral<"pubblica">;
    source: z.ZodObject<{
        method: z.ZodEnum<{
            "scarico-pubblico": "scarico-pubblico";
            "nostro-montato": "nostro-montato";
            "file-caricato": "file-caricato";
        }>;
        origin: z.ZodString;
        url: z.ZodNullable<z.ZodURL>;
        takenAt: z.ZodString;
        takenBy: z.ZodString;
    }, z.core.$strict>;
    tracks: z.ZodObject<{
        fotogrammi: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        formaOnda: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        spettro: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        pause: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        chiParla: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        battuteRisate: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        musica: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
    }, z.core.$strict>;
    measures: z.ZodNullable<z.ZodObject<{
        measuredSeconds: z.ZodNumber;
        shotCount: z.ZodNumber;
        meanShotSeconds: z.ZodNullable<z.ZodNumber>;
        wordsPerMinute: z.ZodNullable<z.ZodNumber>;
        pauseCount: z.ZodNullable<z.ZodNumber>;
        longestPauseSeconds: z.ZodNullable<z.ZodNumber>;
        meanPauseBeforeLineSeconds: z.ZodNullable<z.ZodNumber>;
        laughsPerMinute: z.ZodNullable<z.ZodNumber>;
        secondsBetweenJokes: z.ZodNullable<z.ZodNumber>;
        coldOpenSeconds: z.ZodNullable<z.ZodNumber>;
        musicSharePct: z.ZodNullable<z.ZodNumber>;
        speakers: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            label: z.ZodString;
            name: z.ZodNullable<z.ZodString>;
            nameSource: z.ZodNullable<z.ZodEnum<{
                sottotitoli: "sottotitoli";
                "scritto-da-te": "scritto-da-te";
            }>>;
            speakingSeconds: z.ZodNumber;
            sharePct: z.ZodNumber;
        }, z.core.$strict>>;
        pairs: z.ZodArray<z.ZodObject<{
            a: z.ZodString;
            b: z.ZodString;
            exchanges: z.ZodNumber;
            sharePct: z.ZodNumber;
        }, z.core.$strict>>;
        /** Computed from the saved transcript when the work is read; absent or null: not computed, never zero. */
        speechPauses: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            minPauseS: z.ZodNumber;
            silentCount: z.ZodNumber;
            medianSilentSeconds: z.ZodNullable<z.ZodNumber>;
            longestSilentSeconds: z.ZodNullable<z.ZodNumber>;
            withRoomCount: z.ZodNumber;
            medianWithRoomSeconds: z.ZodNullable<z.ZodNumber>;
            /** Laughs that follow a silence closely, and how long that silence is: the pause before the joke. */
            beforeLaughCount: z.ZodNumber;
            medianBeforeLaughSeconds: z.ZodNullable<z.ZodNumber>;
            moments: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    muta: "muta";
                    "con-la-sala": "con-la-sala";
                }>;
            }, z.core.$strict>>;
        }, z.core.$strict>>>;
        room: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            laughCount: z.ZodNumber;
            laughSeconds: z.ZodNumber;
            laughSharePct: z.ZodNumber;
            medianLaughSeconds: z.ZodNullable<z.ZodNumber>;
            longestLaughSeconds: z.ZodNullable<z.ZodNumber>;
            applauseCount: z.ZodNumber;
            applauseSeconds: z.ZodNumber;
            restartCount: z.ZodNumber;
            medianRestartSeconds: z.ZodNullable<z.ZodNumber>;
            restartsBeforeEnd: z.ZodNumber;
        }, z.core.$strict>>>;
    }, z.core.$strict>>;
    identity: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    formatId: z.ZodString;
    workId: z.ZodString;
    kind: z.ZodEnum<{
        opera: "opera";
        "nostra-puntata": "nostra-puntata";
    }>;
    title: z.ZodString;
    durationSeconds: z.ZodNumber;
    status: z.ZodEnum<{
        "in-corso": "in-corso";
        "da-misurare": "da-misurare";
        misurata: "misurata";
        fallita: "fallita";
    }>;
    measuredWith: z.ZodNullable<z.ZodObject<{
        id: z.ZodString;
        version: z.ZodNumber;
    }, z.core.$strict>>;
    measuredAt: z.ZodNullable<z.ZodString>;
    revision: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatPublicWork = z.infer<typeof VideoFormatPublicWorkSchema>;
export declare const VideoFormatProtectedWorkSchema: z.ZodObject<{
    access: z.ZodLiteral<"protetta">;
    source: z.ZodObject<{
        method: z.ZodLiteral<"pacchetto-browser">;
        origin: z.ZodString;
        takenAt: z.ZodString;
        takenBy: z.ZodString;
        packageDigest: z.ZodString;
    }, z.core.$strict>;
    tracks: z.ZodObject<{
        fotogrammi: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        pause: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        chiParla: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        battuteRisate: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        formaOnda: z.ZodObject<{
            status: z.ZodLiteral<"assente-opera-protetta">;
        }, z.core.$strict>;
        spettro: z.ZodObject<{
            status: z.ZodLiteral<"assente-opera-protetta">;
        }, z.core.$strict>;
        musica: z.ZodObject<{
            status: z.ZodLiteral<"assente-opera-protetta">;
        }, z.core.$strict>;
    }, z.core.$strict>;
    measures: z.ZodNullable<z.ZodObject<{
        measuredSeconds: z.ZodNumber;
        shotCount: z.ZodNumber;
        meanShotSeconds: z.ZodNullable<z.ZodNumber>;
        wordsPerMinute: z.ZodNullable<z.ZodNumber>;
        pauseCount: z.ZodNullable<z.ZodNumber>;
        longestPauseSeconds: z.ZodNullable<z.ZodNumber>;
        laughsPerMinute: z.ZodNullable<z.ZodNumber>;
        secondsBetweenJokes: z.ZodNullable<z.ZodNumber>;
        coldOpenSeconds: z.ZodNullable<z.ZodNumber>;
        speakers: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            label: z.ZodString;
            name: z.ZodNullable<z.ZodString>;
            nameSource: z.ZodNullable<z.ZodEnum<{
                sottotitoli: "sottotitoli";
                "scritto-da-te": "scritto-da-te";
            }>>;
            speakingSeconds: z.ZodNumber;
            sharePct: z.ZodNumber;
        }, z.core.$strict>>;
        pairs: z.ZodArray<z.ZodObject<{
            a: z.ZodString;
            b: z.ZodString;
            exchanges: z.ZodNumber;
            sharePct: z.ZodNumber;
        }, z.core.$strict>>;
        meanPauseBeforeLineSeconds: z.ZodNull;
        musicSharePct: z.ZodNull;
        speechPauses: z.ZodOptional<z.ZodNull>;
        room: z.ZodOptional<z.ZodNull>;
    }, z.core.$strict>>;
    identity: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    formatId: z.ZodString;
    workId: z.ZodString;
    kind: z.ZodEnum<{
        opera: "opera";
        "nostra-puntata": "nostra-puntata";
    }>;
    title: z.ZodString;
    durationSeconds: z.ZodNumber;
    status: z.ZodEnum<{
        "in-corso": "in-corso";
        "da-misurare": "da-misurare";
        misurata: "misurata";
        fallita: "fallita";
    }>;
    measuredWith: z.ZodNullable<z.ZodObject<{
        id: z.ZodString;
        version: z.ZodNumber;
    }, z.core.$strict>>;
    measuredAt: z.ZodNullable<z.ZodString>;
    revision: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatProtectedWork = z.infer<typeof VideoFormatProtectedWorkSchema>;
export declare const VideoFormatWorkSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    access: z.ZodLiteral<"pubblica">;
    source: z.ZodObject<{
        method: z.ZodEnum<{
            "scarico-pubblico": "scarico-pubblico";
            "nostro-montato": "nostro-montato";
            "file-caricato": "file-caricato";
        }>;
        origin: z.ZodString;
        url: z.ZodNullable<z.ZodURL>;
        takenAt: z.ZodString;
        takenBy: z.ZodString;
    }, z.core.$strict>;
    tracks: z.ZodObject<{
        fotogrammi: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        formaOnda: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        spettro: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        pause: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        chiParla: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        battuteRisate: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        musica: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
    }, z.core.$strict>;
    measures: z.ZodNullable<z.ZodObject<{
        measuredSeconds: z.ZodNumber;
        shotCount: z.ZodNumber;
        meanShotSeconds: z.ZodNullable<z.ZodNumber>;
        wordsPerMinute: z.ZodNullable<z.ZodNumber>;
        pauseCount: z.ZodNullable<z.ZodNumber>;
        longestPauseSeconds: z.ZodNullable<z.ZodNumber>;
        meanPauseBeforeLineSeconds: z.ZodNullable<z.ZodNumber>;
        laughsPerMinute: z.ZodNullable<z.ZodNumber>;
        secondsBetweenJokes: z.ZodNullable<z.ZodNumber>;
        coldOpenSeconds: z.ZodNullable<z.ZodNumber>;
        musicSharePct: z.ZodNullable<z.ZodNumber>;
        speakers: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            label: z.ZodString;
            name: z.ZodNullable<z.ZodString>;
            nameSource: z.ZodNullable<z.ZodEnum<{
                sottotitoli: "sottotitoli";
                "scritto-da-te": "scritto-da-te";
            }>>;
            speakingSeconds: z.ZodNumber;
            sharePct: z.ZodNumber;
        }, z.core.$strict>>;
        pairs: z.ZodArray<z.ZodObject<{
            a: z.ZodString;
            b: z.ZodString;
            exchanges: z.ZodNumber;
            sharePct: z.ZodNumber;
        }, z.core.$strict>>;
        /** Computed from the saved transcript when the work is read; absent or null: not computed, never zero. */
        speechPauses: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            minPauseS: z.ZodNumber;
            silentCount: z.ZodNumber;
            medianSilentSeconds: z.ZodNullable<z.ZodNumber>;
            longestSilentSeconds: z.ZodNullable<z.ZodNumber>;
            withRoomCount: z.ZodNumber;
            medianWithRoomSeconds: z.ZodNullable<z.ZodNumber>;
            /** Laughs that follow a silence closely, and how long that silence is: the pause before the joke. */
            beforeLaughCount: z.ZodNumber;
            medianBeforeLaughSeconds: z.ZodNullable<z.ZodNumber>;
            moments: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    muta: "muta";
                    "con-la-sala": "con-la-sala";
                }>;
            }, z.core.$strict>>;
        }, z.core.$strict>>>;
        room: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            laughCount: z.ZodNumber;
            laughSeconds: z.ZodNumber;
            laughSharePct: z.ZodNumber;
            medianLaughSeconds: z.ZodNullable<z.ZodNumber>;
            longestLaughSeconds: z.ZodNullable<z.ZodNumber>;
            applauseCount: z.ZodNumber;
            applauseSeconds: z.ZodNumber;
            restartCount: z.ZodNumber;
            medianRestartSeconds: z.ZodNullable<z.ZodNumber>;
            restartsBeforeEnd: z.ZodNumber;
        }, z.core.$strict>>>;
    }, z.core.$strict>>;
    identity: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    formatId: z.ZodString;
    workId: z.ZodString;
    kind: z.ZodEnum<{
        opera: "opera";
        "nostra-puntata": "nostra-puntata";
    }>;
    title: z.ZodString;
    durationSeconds: z.ZodNumber;
    status: z.ZodEnum<{
        "in-corso": "in-corso";
        "da-misurare": "da-misurare";
        misurata: "misurata";
        fallita: "fallita";
    }>;
    measuredWith: z.ZodNullable<z.ZodObject<{
        id: z.ZodString;
        version: z.ZodNumber;
    }, z.core.$strict>>;
    measuredAt: z.ZodNullable<z.ZodString>;
    revision: z.ZodNumber;
}, z.core.$strict>, z.ZodObject<{
    access: z.ZodLiteral<"protetta">;
    source: z.ZodObject<{
        method: z.ZodLiteral<"pacchetto-browser">;
        origin: z.ZodString;
        takenAt: z.ZodString;
        takenBy: z.ZodString;
        packageDigest: z.ZodString;
    }, z.core.$strict>;
    tracks: z.ZodObject<{
        fotogrammi: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        pause: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        chiParla: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        battuteRisate: z.ZodObject<{
            status: z.ZodEnum<{
                "da-misurare": "da-misurare";
                misurata: "misurata";
                fallita: "fallita";
            }>;
            source: z.ZodNullable<z.ZodEnum<{
                audio: "audio";
                fotogrammi: "fotogrammi";
                trascrizione: "trascrizione";
                sottotitoli: "sottotitoli";
            }>>;
            events: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                kind: z.ZodEnum<{
                    musica: "musica";
                    piano: "piano";
                    pausa: "pausa";
                    parlato: "parlato";
                    battuta: "battuta";
                    risata: "risata";
                }>;
                speakerId: z.ZodNullable<z.ZodString>;
                frame: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
            images: z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                fromS: z.ZodNumber;
                toS: z.ZodNumber;
                widthPx: z.ZodNumber;
                heightPx: z.ZodNumber;
            }, z.core.$strict>>;
            bandHz: z.ZodNullable<z.ZodObject<{
                minHz: z.ZodNumber;
                maxHz: z.ZodNumber;
            }, z.core.$strict>>;
            minPauseS: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        formaOnda: z.ZodObject<{
            status: z.ZodLiteral<"assente-opera-protetta">;
        }, z.core.$strict>;
        spettro: z.ZodObject<{
            status: z.ZodLiteral<"assente-opera-protetta">;
        }, z.core.$strict>;
        musica: z.ZodObject<{
            status: z.ZodLiteral<"assente-opera-protetta">;
        }, z.core.$strict>;
    }, z.core.$strict>;
    measures: z.ZodNullable<z.ZodObject<{
        measuredSeconds: z.ZodNumber;
        shotCount: z.ZodNumber;
        meanShotSeconds: z.ZodNullable<z.ZodNumber>;
        wordsPerMinute: z.ZodNullable<z.ZodNumber>;
        pauseCount: z.ZodNullable<z.ZodNumber>;
        longestPauseSeconds: z.ZodNullable<z.ZodNumber>;
        laughsPerMinute: z.ZodNullable<z.ZodNumber>;
        secondsBetweenJokes: z.ZodNullable<z.ZodNumber>;
        coldOpenSeconds: z.ZodNullable<z.ZodNumber>;
        speakers: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            label: z.ZodString;
            name: z.ZodNullable<z.ZodString>;
            nameSource: z.ZodNullable<z.ZodEnum<{
                sottotitoli: "sottotitoli";
                "scritto-da-te": "scritto-da-te";
            }>>;
            speakingSeconds: z.ZodNumber;
            sharePct: z.ZodNumber;
        }, z.core.$strict>>;
        pairs: z.ZodArray<z.ZodObject<{
            a: z.ZodString;
            b: z.ZodString;
            exchanges: z.ZodNumber;
            sharePct: z.ZodNumber;
        }, z.core.$strict>>;
        meanPauseBeforeLineSeconds: z.ZodNull;
        musicSharePct: z.ZodNull;
        speechPauses: z.ZodOptional<z.ZodNull>;
        room: z.ZodOptional<z.ZodNull>;
    }, z.core.$strict>>;
    identity: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    formatId: z.ZodString;
    workId: z.ZodString;
    kind: z.ZodEnum<{
        opera: "opera";
        "nostra-puntata": "nostra-puntata";
    }>;
    title: z.ZodString;
    durationSeconds: z.ZodNumber;
    status: z.ZodEnum<{
        "in-corso": "in-corso";
        "da-misurare": "da-misurare";
        misurata: "misurata";
        fallita: "fallita";
    }>;
    measuredWith: z.ZodNullable<z.ZodObject<{
        id: z.ZodString;
        version: z.ZodNumber;
    }, z.core.$strict>>;
    measuredAt: z.ZodNullable<z.ZodString>;
    revision: z.ZodNumber;
}, z.core.$strict>], "access">;
export type VideoFormatWork = z.infer<typeof VideoFormatWorkSchema>;
export declare const VideoFormatWorkSummarySchema: z.ZodObject<{
    workId: z.ZodString;
    kind: z.ZodEnum<{
        opera: "opera";
        "nostra-puntata": "nostra-puntata";
    }>;
    title: z.ZodString;
    access: z.ZodEnum<{
        pubblica: "pubblica";
        protetta: "protetta";
    }>;
    origin: z.ZodString;
    durationSeconds: z.ZodNumber;
    measuredSeconds: z.ZodNumber;
    status: z.ZodEnum<{
        "in-corso": "in-corso";
        "da-misurare": "da-misurare";
        misurata: "misurata";
        fallita: "fallita";
    }>;
    tracksMeasured: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatWorkSummary = z.infer<typeof VideoFormatWorkSummarySchema>;
export declare const VideoFormatWorkDownloadFailureSchema: z.ZodEnum<{
    tempo_scaduto: "tempo_scaduto";
    url_non_valida: "url_non_valida";
    host_non_risolto: "host_non_risolto";
    rete_interna: "rete_interna";
    troppi_redirect: "troppi_redirect";
    errore_http: "errore_http";
    non_e_un_video: "non_e_un_video";
    sito_non_ammesso: "sito_non_ammesso";
    pagina_non_scaricabile: "pagina_non_scaricabile";
    video_troppo_grande: "video_troppo_grande";
    video_troppo_lungo: "video_troppo_lungo";
    scarico_fallito: "scarico_fallito";
    limiti_non_validi: "limiti_non_validi";
    niente_audio: "niente_audio";
    errore_interno: "errore_interno";
}>;
export type VideoFormatWorkDownloadFailure = z.infer<typeof VideoFormatWorkDownloadFailureSchema>;
export declare const VideoFormatWorkPreparationSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    workId: z.ZodString;
    state: z.ZodLiteral<"in-corso">;
}, z.core.$strict>, z.ZodObject<{
    workId: z.ZodString;
    state: z.ZodLiteral<"fallita">;
    failure: z.ZodEnum<{
        tempo_scaduto: "tempo_scaduto";
        url_non_valida: "url_non_valida";
        host_non_risolto: "host_non_risolto";
        rete_interna: "rete_interna";
        troppi_redirect: "troppi_redirect";
        errore_http: "errore_http";
        non_e_un_video: "non_e_un_video";
        sito_non_ammesso: "sito_non_ammesso";
        pagina_non_scaricabile: "pagina_non_scaricabile";
        video_troppo_grande: "video_troppo_grande";
        video_troppo_lungo: "video_troppo_lungo";
        scarico_fallito: "scarico_fallito";
        limiti_non_validi: "limiti_non_validi";
        niente_audio: "niente_audio";
        errore_interno: "errore_interno";
    }>;
}, z.core.$strict>], "state">;
export type VideoFormatWorkPreparation = z.infer<typeof VideoFormatWorkPreparationSchema>;
export declare const VideoFormatWorkListSchema: z.ZodObject<{
    formatId: z.ZodString;
    works: z.ZodArray<z.ZodObject<{
        workId: z.ZodString;
        kind: z.ZodEnum<{
            opera: "opera";
            "nostra-puntata": "nostra-puntata";
        }>;
        title: z.ZodString;
        access: z.ZodEnum<{
            pubblica: "pubblica";
            protetta: "protetta";
        }>;
        origin: z.ZodString;
        durationSeconds: z.ZodNumber;
        measuredSeconds: z.ZodNumber;
        status: z.ZodEnum<{
            "in-corso": "in-corso";
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
        }>;
        tracksMeasured: z.ZodNumber;
    }, z.core.$strict>>;
    /** Selected public works not downloaded yet; absent from engines before this field */
    preparations: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        workId: z.ZodString;
        state: z.ZodLiteral<"in-corso">;
    }, z.core.$strict>, z.ZodObject<{
        workId: z.ZodString;
        state: z.ZodLiteral<"fallita">;
        failure: z.ZodEnum<{
            tempo_scaduto: "tempo_scaduto";
            url_non_valida: "url_non_valida";
            host_non_risolto: "host_non_risolto";
            rete_interna: "rete_interna";
            troppi_redirect: "troppi_redirect";
            errore_http: "errore_http";
            non_e_un_video: "non_e_un_video";
            sito_non_ammesso: "sito_non_ammesso";
            pagina_non_scaricabile: "pagina_non_scaricabile";
            video_troppo_grande: "video_troppo_grande";
            video_troppo_lungo: "video_troppo_lungo";
            scarico_fallito: "scarico_fallito";
            limiti_non_validi: "limiti_non_validi";
            niente_audio: "niente_audio";
            errore_interno: "errore_interno";
        }>;
    }, z.core.$strict>], "state">>>;
}, z.core.$strict>;
export type VideoFormatWorkList = z.infer<typeof VideoFormatWorkListSchema>;
export declare const VideoFormatWorkRefusalSchema: z.ZodEnum<{
    format_sconosciuto: "format_sconosciuto";
    motore_non_disponibile: "motore_non_disponibile";
    opera_sconosciuta: "opera_sconosciuta";
    opera_non_scelta: "opera_non_scelta";
    misura_mancante: "misura_mancante";
    immagine_sconosciuta: "immagine_sconosciuta";
}>;
export type VideoFormatWorkRefusal = z.infer<typeof VideoFormatWorkRefusalSchema>;
/** Bounds the subtitles of one package to a manifest that stays reviewable. */
export declare const VIDEO_FORMAT_PACKAGE_MAX_CUES = 5000;
/** One frame every two seconds over a 20 minute episode. */
export declare const VIDEO_FORMAT_PACKAGE_MAX_FRAMES = 600;
/** A still picture taken from a screen fits well within this; each frame is uploaded alone. */
export declare const VIDEO_FORMAT_PACKAGE_FRAME_MAX_BYTES: number;
/** A frame is a still image: no video or audio type is ever accepted. */
export declare const VIDEO_FORMAT_PACKAGE_FRAME_MEDIA_TYPES: readonly ["image/png", "image/jpeg"];
export declare const VideoFormatSubtitleCueSchema: z.ZodObject<{
    startS: z.ZodNumber;
    endS: z.ZodNumber;
    text: z.ZodString;
    /** Who speaks, when the subtitles say it. */
    speaker: z.ZodNullable<z.ZodString>;
}, z.core.$strict>;
export type VideoFormatSubtitleCue = z.infer<typeof VideoFormatSubtitleCueSchema>;
export declare const VideoFormatPackageFrameSchema: z.ZodObject<{
    name: z.ZodString;
    atS: z.ZodNumber;
    sha256: z.ZodString;
    bytes: z.ZodNumber;
    mediaType: z.ZodEnum<{
        "image/png": "image/png";
        "image/jpeg": "image/jpeg";
    }>;
    widthPx: z.ZodNumber;
    heightPx: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatPackageFrame = z.infer<typeof VideoFormatPackageFrameSchema>;
/** The written procedure followed to take the package. */
export declare const VideoFormatPackageProcedureSchema: z.ZodObject<{
    id: z.ZodString;
    version: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatPackageProcedure = z.infer<typeof VideoFormatPackageProcedureSchema>;
export declare const VideoFormatPackageProvenanceSchema: z.ZodObject<{
    service: z.ZodString;
    title: z.ZodString;
    capturedFrom: z.ZodLiteral<"browser-di-chi-guarda">;
    capturedAt: z.ZodString;
    capturedBy: z.ZodString;
    procedure: z.ZodObject<{
        id: z.ZodString;
        version: z.ZodNumber;
    }, z.core.$strict>;
}, z.core.$strict>;
export type VideoFormatPackageProvenance = z.infer<typeof VideoFormatPackageProvenanceSchema>;
/**
 * Nessun campo per video o audio: le puntate protette non si scaricano e non si
 * registrano (Stefano, 12/12).
 */
export declare const VideoFormatProtectedPackageDocumentSchema: z.ZodObject<{
    durationSeconds: z.ZodNumber;
    provenance: z.ZodObject<{
        service: z.ZodString;
        title: z.ZodString;
        capturedFrom: z.ZodLiteral<"browser-di-chi-guarda">;
        capturedAt: z.ZodString;
        capturedBy: z.ZodString;
        procedure: z.ZodObject<{
            id: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strict>;
    }, z.core.$strict>;
    subtitles: z.ZodObject<{
        language: z.ZodString;
        cues: z.ZodArray<z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
            text: z.ZodString;
            /** Who speaks, when the subtitles say it. */
            speaker: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    frames: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        atS: z.ZodNumber;
        sha256: z.ZodString;
        bytes: z.ZodNumber;
        mediaType: z.ZodEnum<{
            "image/png": "image/png";
            "image/jpeg": "image/jpeg";
        }>;
        widthPx: z.ZodNumber;
        heightPx: z.ZodNumber;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type VideoFormatProtectedPackageDocument = z.infer<typeof VideoFormatProtectedPackageDocumentSchema>;
/** The stored package: the engine refuses black frames and counts them. */
export declare const VideoFormatProtectedPackageSchema: z.ZodObject<{
    durationSeconds: z.ZodNumber;
    provenance: z.ZodObject<{
        service: z.ZodString;
        title: z.ZodString;
        capturedFrom: z.ZodLiteral<"browser-di-chi-guarda">;
        capturedAt: z.ZodString;
        capturedBy: z.ZodString;
        procedure: z.ZodObject<{
            id: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strict>;
    }, z.core.$strict>;
    subtitles: z.ZodObject<{
        language: z.ZodString;
        cues: z.ZodArray<z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
            text: z.ZodString;
            /** Who speaks, when the subtitles say it. */
            speaker: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
    }, z.core.$strict>;
    frames: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        atS: z.ZodNumber;
        sha256: z.ZodString;
        bytes: z.ZodNumber;
        mediaType: z.ZodEnum<{
            "image/png": "image/png";
            "image/jpeg": "image/jpeg";
        }>;
        widthPx: z.ZodNumber;
        heightPx: z.ZodNumber;
    }, z.core.$strict>>;
    formatId: z.ZodString;
    workId: z.ZodString;
    digest: z.ZodString;
    recordedAt: z.ZodString;
    framesReceived: z.ZodNumber;
    framesRejectedBlack: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatProtectedPackage = z.infer<typeof VideoFormatProtectedPackageSchema>;
export declare const VideoFormatPackageRefusalSchema: z.ZodEnum<{
    format_sconosciuto: "format_sconosciuto";
    motore_non_disponibile: "motore_non_disponibile";
    opera_sconosciuta: "opera_sconosciuta";
    opera_non_protetta: "opera_non_protetta";
    pacchetto_doppio: "pacchetto_doppio";
    pacchetto_incompleto: "pacchetto_incompleto";
    fotogramma_sconosciuto: "fotogramma_sconosciuto";
    fotogramma_diverso: "fotogramma_diverso";
    fotogramma_nero: "fotogramma_nero";
}>;
export type VideoFormatPackageRefusal = z.infer<typeof VideoFormatPackageRefusalSchema>;
/** The one slot of our own episode in a format; measured with the same tool as the works. */
export declare const VIDEO_FORMAT_OUR_WORK_ID: "nostra-puntata";
export declare const VIDEO_FORMAT_UPLOAD_MEDIA_TYPES: readonly ["video/mp4"];
/** Same ceiling as the footage upload, already carried by cap-video. */
export declare const VIDEO_FORMAT_UPLOAD_MAX_BYTES: number;
export declare const VideoFormatWorkUploadQuerySchema: z.ZodObject<{
    agentId: z.ZodString;
    ownerId: z.ZodString;
    tenantId: z.ZodString;
    title: z.ZodString;
}, z.core.$strict>;
export type VideoFormatWorkUploadQuery = z.infer<typeof VideoFormatWorkUploadQuerySchema>;
export declare const VideoFormatWorkUploadRefusalSchema: z.ZodEnum<{
    format_sconosciuto: "format_sconosciuto";
    motore_non_disponibile: "motore_non_disponibile";
    scelta_mancante: "scelta_mancante";
    video_troppo_lungo: "video_troppo_lungo";
    niente_audio: "niente_audio";
    opera_non_ammessa: "opera_non_ammessa";
    opera_gia_caricata: "opera_gia_caricata";
    video_non_valido: "video_non_valido";
}>;
export type VideoFormatWorkUploadRefusal = z.infer<typeof VideoFormatWorkUploadRefusalSchema>;
/** Leaves room for the frame list inside a 1 MiB body. */
export declare const VIDEO_FORMAT_CAPTURE_SUBTITLES_MAX_CHARS = 900000;
export declare const VideoFormatCaptureFrameSchema: z.ZodObject<{
    fileName: z.ZodString;
    bytes: z.ZodNumber;
    sha256: z.ZodString;
    mediaType: z.ZodEnum<{
        "image/png": "image/png";
        "image/jpeg": "image/jpeg";
    }>;
    widthPx: z.ZodNumber;
    heightPx: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatCaptureFrame = z.infer<typeof VideoFormatCaptureFrameSchema>;
/** Where each frame's second comes from: written in the file name, or one every N seconds in name order. */
export declare const VideoFormatCaptureFrameTimesSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    from: z.ZodLiteral<"nome">;
}, z.core.$strict>, z.ZodObject<{
    from: z.ZodLiteral<"intervallo">;
    everyS: z.ZodNumber;
    startS: z.ZodNumber;
}, z.core.$strict>], "from">;
export type VideoFormatCaptureFrameTimes = z.infer<typeof VideoFormatCaptureFrameTimesSchema>;
export declare const VideoFormatPackageFromCaptureRequestSchema: z.ZodObject<{
    service: z.ZodString;
    title: z.ZodString;
    durationSeconds: z.ZodNumber;
    language: z.ZodString;
    subtitles: z.ZodObject<{
        fileName: z.ZodString;
        text: z.ZodString;
    }, z.core.$strict>;
    frames: z.ZodArray<z.ZodObject<{
        fileName: z.ZodString;
        bytes: z.ZodNumber;
        sha256: z.ZodString;
        mediaType: z.ZodEnum<{
            "image/png": "image/png";
            "image/jpeg": "image/jpeg";
        }>;
        widthPx: z.ZodNumber;
        heightPx: z.ZodNumber;
    }, z.core.$strict>>;
    frameTimes: z.ZodDiscriminatedUnion<[z.ZodObject<{
        from: z.ZodLiteral<"nome">;
    }, z.core.$strict>, z.ZodObject<{
        from: z.ZodLiteral<"intervallo">;
        everyS: z.ZodNumber;
        startS: z.ZodNumber;
    }, z.core.$strict>], "from">;
}, z.core.$strict>;
export type VideoFormatPackageFromCaptureRequest = z.infer<typeof VideoFormatPackageFromCaptureRequestSchema>;
/** The browser uploads each file under the name the studio gave it. */
export declare const VideoFormatPackageFromCaptureResultSchema: z.ZodObject<{
    package: z.ZodObject<{
        durationSeconds: z.ZodNumber;
        provenance: z.ZodObject<{
            service: z.ZodString;
            title: z.ZodString;
            capturedFrom: z.ZodLiteral<"browser-di-chi-guarda">;
            capturedAt: z.ZodString;
            capturedBy: z.ZodString;
            procedure: z.ZodObject<{
                id: z.ZodString;
                version: z.ZodNumber;
            }, z.core.$strict>;
        }, z.core.$strict>;
        subtitles: z.ZodObject<{
            language: z.ZodString;
            cues: z.ZodArray<z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
                text: z.ZodString;
                /** Who speaks, when the subtitles say it. */
                speaker: z.ZodNullable<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>;
        frames: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            atS: z.ZodNumber;
            sha256: z.ZodString;
            bytes: z.ZodNumber;
            mediaType: z.ZodEnum<{
                "image/png": "image/png";
                "image/jpeg": "image/jpeg";
            }>;
            widthPx: z.ZodNumber;
            heightPx: z.ZodNumber;
        }, z.core.$strict>>;
        formatId: z.ZodString;
        workId: z.ZodString;
        digest: z.ZodString;
        recordedAt: z.ZodString;
        framesReceived: z.ZodNumber;
        framesRejectedBlack: z.ZodNumber;
    }, z.core.$strict>;
    frameNames: z.ZodArray<z.ZodObject<{
        fileName: z.ZodString;
        name: z.ZodString;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type VideoFormatPackageFromCaptureResult = z.infer<typeof VideoFormatPackageFromCaptureResultSchema>;
export declare const VideoFormatCaptureRefusalSchema: z.ZodEnum<{
    sottotitoli_non_leggibili: "sottotitoli_non_leggibili";
    sottotitoli_vuoti: "sottotitoli_vuoti";
    tempo_del_fotogramma_mancante: "tempo_del_fotogramma_mancante";
    fotogrammi_fuori_durata: "fotogrammi_fuori_durata";
    fotogrammi_stesso_secondo: "fotogrammi_stesso_secondo";
    durata_troppo_corta: "durata_troppo_corta";
}>;
export type VideoFormatCaptureRefusal = z.infer<typeof VideoFormatCaptureRefusalSchema>;
/** The written procedure the studio page shows; the studio stamps it on the package. */
export declare const VIDEO_FORMAT_CAPTURE_PROCEDURE: {
    readonly id: "ov-ril-8881";
    readonly version: 1;
};
/** The only kind of audio served when listening to a point of a public work. */
export declare const VIDEO_FORMAT_LISTEN_MEDIA_TYPES: readonly ["audio/mpeg"];
/** Picture and sound are measured by the engine; speech by the paid transcription service. */
export declare const VideoFormatMeasurePartSchema: z.ZodEnum<{
    audio: "audio";
    parlato: "parlato";
    immagine: "immagine";
}>;
export type VideoFormatMeasurePart = z.infer<typeof VideoFormatMeasurePartSchema>;
/** An unknown tariff is null, never a zero-cost placeholder. */
export declare const VideoFormatMeasurePartQuoteSchema: z.ZodObject<{
    estimatedUsd: z.ZodNullable<z.ZodNumber>;
    paid: z.ZodBoolean;
    /** true: the speech of this same audio is already saved from an earlier run; nothing is spent again and estimatedUsd is 0. */
    alreadyPaid: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>;
export type VideoFormatMeasurePartQuote = z.infer<typeof VideoFormatMeasurePartQuoteSchema>;
export declare const VideoFormatMeasureQuoteRequestSchema: z.ZodObject<{
    selectionRevision: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatMeasureQuoteRequest = z.infer<typeof VideoFormatMeasureQuoteRequestSchema>;
/** The cap per work comes from the engine; audio is null on a protected work. */
export declare const VideoFormatMeasureQuoteSchema: z.ZodObject<{
    id: z.ZodString;
    workId: z.ZodString;
    selectionRevision: z.ZodNumber;
    durationSeconds: z.ZodNumber;
    parts: z.ZodObject<{
        immagine: z.ZodObject<{
            estimatedUsd: z.ZodNullable<z.ZodNumber>;
            paid: z.ZodBoolean;
            /** true: the speech of this same audio is already saved from an earlier run; nothing is spent again and estimatedUsd is 0. */
            alreadyPaid: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>;
        audio: z.ZodNullable<z.ZodObject<{
            estimatedUsd: z.ZodNullable<z.ZodNumber>;
            paid: z.ZodBoolean;
            /** true: the speech of this same audio is already saved from an earlier run; nothing is spent again and estimatedUsd is 0. */
            alreadyPaid: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>>;
        parlato: z.ZodObject<{
            estimatedUsd: z.ZodNullable<z.ZodNumber>;
            paid: z.ZodBoolean;
            /** true: the speech of this same audio is already saved from an earlier run; nothing is spent again and estimatedUsd is 0. */
            alreadyPaid: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strict>;
    }, z.core.$strict>;
    estimatedUsd: z.ZodNullable<z.ZodNumber>;
    capUsd: z.ZodNumber;
    tariffDate: z.ZodString;
    tariffFresh: z.ZodBoolean;
    expiresAt: z.ZodString;
}, z.core.$strict>;
export type VideoFormatMeasureQuote = z.infer<typeof VideoFormatMeasureQuoteSchema>;
export declare const VideoFormatMeasureStartRequestSchema: z.ZodObject<{
    quoteId: z.ZodString;
    selectionRevision: z.ZodNumber;
    approvedUsd: z.ZodNumber;
    approvedBy: z.ZodString;
}, z.core.$strict>;
export type VideoFormatMeasureStartRequest = z.infer<typeof VideoFormatMeasureStartRequestSchema>;
export declare const VideoFormatMeasurePartStatusSchema: z.ZodEnum<{
    "da-fare": "da-fare";
    "in-corso": "in-corso";
    fallita: "fallita";
    fatta: "fatta";
}>;
export type VideoFormatMeasurePartStatus = z.infer<typeof VideoFormatMeasurePartStatusSchema>;
/** A stored measure always carries the approval of its spend. */
export declare const VideoFormatMeasureRunSchema: z.ZodObject<{
    formatId: z.ZodString;
    workId: z.ZodString;
    selectionRevision: z.ZodNumber;
    approval: z.ZodObject<{
        quoteId: z.ZodString;
        approvedUsd: z.ZodNumber;
        approvedBy: z.ZodString;
        approvedAt: z.ZodString;
    }, z.core.$strict>;
    status: z.ZodEnum<{
        "in-corso": "in-corso";
        "da-misurare": "da-misurare";
        misurata: "misurata";
        fallita: "fallita";
    }>;
    parts: z.ZodObject<{
        immagine: z.ZodEnum<{
            "da-fare": "da-fare";
            "in-corso": "in-corso";
            fallita: "fallita";
            fatta: "fatta";
        }>;
        audio: z.ZodNullable<z.ZodEnum<{
            "da-fare": "da-fare";
            "in-corso": "in-corso";
            fallita: "fallita";
            fatta: "fatta";
        }>>;
        parlato: z.ZodEnum<{
            "da-fare": "da-fare";
            "in-corso": "in-corso";
            fallita: "fallita";
            fatta: "fatta";
        }>;
    }, z.core.$strict>;
    spentUsd: z.ZodNullable<z.ZodNumber>;
    error: z.ZodNullable<z.ZodString>;
    startedAt: z.ZodString;
    finishedAt: z.ZodNullable<z.ZodString>;
}, z.core.$strict>;
export type VideoFormatMeasureRun = z.infer<typeof VideoFormatMeasureRunSchema>;
/** The engine refuses a protected work and a stretch over 60 seconds. */
export declare const VideoFormatListenQuerySchema: z.ZodObject<{
    fromS: z.ZodString;
    toS: z.ZodString;
    agentId: z.ZodString;
    ownerId: z.ZodString;
    tenantId: z.ZodString;
}, z.core.$strict>;
export type VideoFormatListenQuery = z.infer<typeof VideoFormatListenQuerySchema>;
export declare const VideoFormatMeasureRefusalSchema: z.ZodEnum<{
    format_sconosciuto: "format_sconosciuto";
    motore_non_disponibile: "motore_non_disponibile";
    preventivo_scaduto: "preventivo_scaduto";
    preventivo_diverso: "preventivo_diverso";
    spesa_non_approvata: "spesa_non_approvata";
    tetto_superato: "tetto_superato";
    tariffa_scaduta: "tariffa_scaduta";
    opera_sconosciuta: "opera_sconosciuta";
    niente_audio: "niente_audio";
    opera_non_scelta: "opera_non_scelta";
    scelta_cambiata: "scelta_cambiata";
    misura_gia_avviata: "misura_gia_avviata";
    chiave_mancante: "chiave_mancante";
}>;
export type VideoFormatMeasureRefusal = z.infer<typeof VideoFormatMeasureRefusalSchema>;
/** The engine is missing a non-secret setting of the measure; a separate enum so that consumers that map every measure refusal keep compiling. */
export declare const VideoFormatMeasureSetupRefusalSchema: z.ZodEnum<{
    tetto_mancante: "tetto_mancante";
}>;
export type VideoFormatMeasureSetupRefusal = z.infer<typeof VideoFormatMeasureSetupRefusalSchema>;
//# sourceMappingURL=format-opera.d.ts.map