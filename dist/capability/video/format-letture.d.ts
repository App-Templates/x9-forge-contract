import { z } from 'zod';
/** Bounds the cross-checked readings to a reviewable document per work. */
export declare const VIDEO_FORMAT_MAX_READINGS_PER_WORK = 200;
/** Keeps the comparison table small enough to read across all selected works. */
export declare const VIDEO_FORMAT_MAX_COMPARED_MEASURES = 30;
export declare const VideoFormatReadingKindSchema: z.ZodEnum<{
    blocco: "blocco";
    gancio: "gancio";
    ruolo: "ruolo";
}>;
export type VideoFormatReadingKind = z.infer<typeof VideoFormatReadingKindSchema>;
/** Option order follows the typical episode. */
export declare const VideoFormatStoryBlockSchema: z.ZodEnum<{
    "apertura-a-freddo": "apertura-a-freddo";
    problema: "problema";
    peggiora: "peggiora";
    "si-risolve": "si-risolve";
    coda: "coda";
}>;
export type VideoFormatStoryBlock = z.infer<typeof VideoFormatStoryBlockSchema>;
export declare const VideoFormatHookSchema: z.ZodEnum<{
    apertura: "apertura";
    meta: "meta";
    chiusura: "chiusura";
    nessuno: "nessuno";
}>;
export type VideoFormatHook = z.infer<typeof VideoFormatHookSchema>;
export declare const VideoFormatCharacterRoleSchema: z.ZodEnum<{
    protagonista: "protagonista";
    spalla: "spalla";
    guastafeste: "guastafeste";
    altro: "altro";
}>;
export type VideoFormatCharacterRole = z.infer<typeof VideoFormatCharacterRoleSchema>;
export declare const VideoFormatReadingOutcomeSchema: z.ZodEnum<{
    confermata: "confermata";
    smentita: "smentita";
    "da-rileggere": "da-rileggere";
}>;
export type VideoFormatReadingOutcome = z.infer<typeof VideoFormatReadingOutcomeSchema>;
export declare const VideoFormatReaderSchema: z.ZodObject<{
    model: z.ZodString;
    route: z.ZodEnum<{
        "cap-ricerca": "cap-ricerca";
        regia: "regia";
    }>;
    at: z.ZodString;
}, z.core.$strict>;
export type VideoFormatReader = z.infer<typeof VideoFormatReaderSchema>;
/** The engine checks distinct models (stesso_modello) and fields by kind:
 * block only for blocco; hook for blocco/gancio; speakerId and role only for ruolo.
 */
export declare const VideoFormatReadingSchema: z.ZodObject<{
    id: z.ZodString;
    kind: z.ZodEnum<{
        blocco: "blocco";
        gancio: "gancio";
        ruolo: "ruolo";
    }>;
    label: z.ZodString;
    text: z.ZodString;
    span: z.ZodObject<{
        startS: z.ZodNumber;
        endS: z.ZodNumber;
    }, z.core.$strict>;
    block: z.ZodNullable<z.ZodEnum<{
        "apertura-a-freddo": "apertura-a-freddo";
        problema: "problema";
        peggiora: "peggiora";
        "si-risolve": "si-risolve";
        coda: "coda";
    }>>;
    hook: z.ZodNullable<z.ZodEnum<{
        apertura: "apertura";
        meta: "meta";
        chiusura: "chiusura";
        nessuno: "nessuno";
    }>>;
    speakerId: z.ZodNullable<z.ZodString>;
    role: z.ZodNullable<z.ZodEnum<{
        protagonista: "protagonista";
        spalla: "spalla";
        guastafeste: "guastafeste";
        altro: "altro";
    }>>;
    givenBy: z.ZodObject<{
        model: z.ZodString;
        route: z.ZodEnum<{
            "cap-ricerca": "cap-ricerca";
            regia: "regia";
        }>;
        at: z.ZodString;
    }, z.core.$strict>;
    checkedBy: z.ZodObject<{
        model: z.ZodString;
        route: z.ZodEnum<{
            "cap-ricerca": "cap-ricerca";
            regia: "regia";
        }>;
        at: z.ZodString;
    }, z.core.$strict>;
    outcome: z.ZodEnum<{
        confermata: "confermata";
        smentita: "smentita";
        "da-rileggere": "da-rileggere";
    }>;
    outcomeNote: z.ZodNullable<z.ZodString>;
    evidence: z.ZodNullable<z.ZodObject<{
        track: z.ZodEnum<{
            fotogrammi: "fotogrammi";
            "forma-onda": "forma-onda";
            spettro: "spettro";
            pause: "pause";
            "chi-parla": "chi-parla";
            "battute-risate": "battute-risate";
            musica: "musica";
        }>;
        span: z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
        }, z.core.$strict>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type VideoFormatReading = z.infer<typeof VideoFormatReadingSchema>;
/** The work identity comes from the route, as for the research comparison. */
export declare const VideoFormatReadingsDocumentSchema: z.ZodObject<{
    workRevision: z.ZodNumber;
    readings: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        kind: z.ZodEnum<{
            blocco: "blocco";
            gancio: "gancio";
            ruolo: "ruolo";
        }>;
        label: z.ZodString;
        text: z.ZodString;
        span: z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
        }, z.core.$strict>;
        block: z.ZodNullable<z.ZodEnum<{
            "apertura-a-freddo": "apertura-a-freddo";
            problema: "problema";
            peggiora: "peggiora";
            "si-risolve": "si-risolve";
            coda: "coda";
        }>>;
        hook: z.ZodNullable<z.ZodEnum<{
            apertura: "apertura";
            meta: "meta";
            chiusura: "chiusura";
            nessuno: "nessuno";
        }>>;
        speakerId: z.ZodNullable<z.ZodString>;
        role: z.ZodNullable<z.ZodEnum<{
            protagonista: "protagonista";
            spalla: "spalla";
            guastafeste: "guastafeste";
            altro: "altro";
        }>>;
        givenBy: z.ZodObject<{
            model: z.ZodString;
            route: z.ZodEnum<{
                "cap-ricerca": "cap-ricerca";
                regia: "regia";
            }>;
            at: z.ZodString;
        }, z.core.$strict>;
        checkedBy: z.ZodObject<{
            model: z.ZodString;
            route: z.ZodEnum<{
                "cap-ricerca": "cap-ricerca";
                regia: "regia";
            }>;
            at: z.ZodString;
        }, z.core.$strict>;
        outcome: z.ZodEnum<{
            confermata: "confermata";
            smentita: "smentita";
            "da-rileggere": "da-rileggere";
        }>;
        outcomeNote: z.ZodNullable<z.ZodString>;
        evidence: z.ZodNullable<z.ZodObject<{
            track: z.ZodEnum<{
                fotogrammi: "fotogrammi";
                "forma-onda": "forma-onda";
                spettro: "spettro";
                pause: "pause";
                "chi-parla": "chi-parla";
                "battute-risate": "battute-risate";
                musica: "musica";
            }>;
            span: z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
            }, z.core.$strict>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type VideoFormatReadingsDocument = z.infer<typeof VideoFormatReadingsDocumentSchema>;
export declare const VideoFormatReadingsCountsSchema: z.ZodObject<{
    given: z.ZodNumber;
    confirmed: z.ZodNumber;
    refuted: z.ZodNumber;
    toReread: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatReadingsCounts = z.infer<typeof VideoFormatReadingsCountsSchema>;
export declare const VideoFormatReadingsSchema: z.ZodObject<{
    workRevision: z.ZodNumber;
    readings: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        kind: z.ZodEnum<{
            blocco: "blocco";
            gancio: "gancio";
            ruolo: "ruolo";
        }>;
        label: z.ZodString;
        text: z.ZodString;
        span: z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
        }, z.core.$strict>;
        block: z.ZodNullable<z.ZodEnum<{
            "apertura-a-freddo": "apertura-a-freddo";
            problema: "problema";
            peggiora: "peggiora";
            "si-risolve": "si-risolve";
            coda: "coda";
        }>>;
        hook: z.ZodNullable<z.ZodEnum<{
            apertura: "apertura";
            meta: "meta";
            chiusura: "chiusura";
            nessuno: "nessuno";
        }>>;
        speakerId: z.ZodNullable<z.ZodString>;
        role: z.ZodNullable<z.ZodEnum<{
            protagonista: "protagonista";
            spalla: "spalla";
            guastafeste: "guastafeste";
            altro: "altro";
        }>>;
        givenBy: z.ZodObject<{
            model: z.ZodString;
            route: z.ZodEnum<{
                "cap-ricerca": "cap-ricerca";
                regia: "regia";
            }>;
            at: z.ZodString;
        }, z.core.$strict>;
        checkedBy: z.ZodObject<{
            model: z.ZodString;
            route: z.ZodEnum<{
                "cap-ricerca": "cap-ricerca";
                regia: "regia";
            }>;
            at: z.ZodString;
        }, z.core.$strict>;
        outcome: z.ZodEnum<{
            confermata: "confermata";
            smentita: "smentita";
            "da-rileggere": "da-rileggere";
        }>;
        outcomeNote: z.ZodNullable<z.ZodString>;
        evidence: z.ZodNullable<z.ZodObject<{
            track: z.ZodEnum<{
                fotogrammi: "fotogrammi";
                "forma-onda": "forma-onda";
                spettro: "spettro";
                pause: "pause";
                "chi-parla": "chi-parla";
                "battute-risate": "battute-risate";
                musica: "musica";
            }>;
            span: z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
            }, z.core.$strict>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    formatId: z.ZodString;
    workId: z.ZodString;
    revision: z.ZodNumber;
    digest: z.ZodString;
    composedAt: z.ZodString;
    counts: z.ZodObject<{
        given: z.ZodNumber;
        confirmed: z.ZodNumber;
        refuted: z.ZodNumber;
        toReread: z.ZodNumber;
    }, z.core.$strict>;
}, z.core.$strict>;
export type VideoFormatReadings = z.infer<typeof VideoFormatReadingsSchema>;
/** Option order is the order of the comparison table rows. */
export declare const VideoFormatComparedMeasureSchema: z.ZodEnum<{
    "apertura-a-freddo": "apertura-a-freddo";
    "durata-media-piani": "durata-media-piani";
    "parole-al-minuto": "parole-al-minuto";
    "pausa-prima-battuta": "pausa-prima-battuta";
    "battuta-ogni": "battuta-ogni";
    "spazio-protagonista": "spazio-protagonista";
    "musica-sul-totale": "musica-sul-totale";
}>;
export type VideoFormatComparedMeasure = z.infer<typeof VideoFormatComparedMeasureSchema>;
export declare const VideoFormatMeasureUnitSchema: z.ZodEnum<{
    "parole-al-minuto": "parole-al-minuto";
    secondi: "secondi";
    percento: "percento";
}>;
export type VideoFormatMeasureUnit = z.infer<typeof VideoFormatMeasureUnitSchema>;
export declare const VideoFormatBandSchema: z.ZodObject<{
    min: z.ZodNullable<z.ZodNumber>;
    max: z.ZodNullable<z.ZodNumber>;
}, z.core.$strict>;
export type VideoFormatBand = z.infer<typeof VideoFormatBandSchema>;
export declare const VideoFormatComparisonCellSchema: z.ZodObject<{
    workId: z.ZodString;
    value: z.ZodNullable<z.ZodNumber>;
    missing: z.ZodNullable<z.ZodEnum<{
        "da-misurare": "da-misurare";
        "niente-audio": "niente-audio";
        "non-c-e": "non-c-e";
    }>>;
    inBand: z.ZodNullable<z.ZodBoolean>;
}, z.core.$strict>;
export type VideoFormatComparisonCell = z.infer<typeof VideoFormatComparisonCellSchema>;
export declare const VideoFormatComparedRowSchema: z.ZodObject<{
    measure: z.ZodEnum<{
        "apertura-a-freddo": "apertura-a-freddo";
        "durata-media-piani": "durata-media-piani";
        "parole-al-minuto": "parole-al-minuto";
        "pausa-prima-battuta": "pausa-prima-battuta";
        "battuta-ogni": "battuta-ogni";
        "spazio-protagonista": "spazio-protagonista";
        "musica-sul-totale": "musica-sul-totale";
    }>;
    unit: z.ZodEnum<{
        "parole-al-minuto": "parole-al-minuto";
        secondi: "secondi";
        percento: "percento";
    }>;
    band: z.ZodNullable<z.ZodObject<{
        min: z.ZodNullable<z.ZodNumber>;
        max: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>>;
    cells: z.ZodArray<z.ZodObject<{
        workId: z.ZodString;
        value: z.ZodNullable<z.ZodNumber>;
        missing: z.ZodNullable<z.ZodEnum<{
            "da-misurare": "da-misurare";
            "niente-audio": "niente-audio";
            "non-c-e": "non-c-e";
        }>>;
        inBand: z.ZodNullable<z.ZodBoolean>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type VideoFormatComparedRow = z.infer<typeof VideoFormatComparedRowSchema>;
export declare const VideoFormatWorksComparisonSchema: z.ZodObject<{
    formatId: z.ZodString;
    ourWorkId: z.ZodNullable<z.ZodString>;
    workIds: z.ZodArray<z.ZodString>;
    rows: z.ZodArray<z.ZodObject<{
        measure: z.ZodEnum<{
            "apertura-a-freddo": "apertura-a-freddo";
            "durata-media-piani": "durata-media-piani";
            "parole-al-minuto": "parole-al-minuto";
            "pausa-prima-battuta": "pausa-prima-battuta";
            "battuta-ogni": "battuta-ogni";
            "spazio-protagonista": "spazio-protagonista";
            "musica-sul-totale": "musica-sul-totale";
        }>;
        unit: z.ZodEnum<{
            "parole-al-minuto": "parole-al-minuto";
            secondi: "secondi";
            percento: "percento";
        }>;
        band: z.ZodNullable<z.ZodObject<{
            min: z.ZodNullable<z.ZodNumber>;
            max: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>>;
        cells: z.ZodArray<z.ZodObject<{
            workId: z.ZodString;
            value: z.ZodNullable<z.ZodNumber>;
            missing: z.ZodNullable<z.ZodEnum<{
                "da-misurare": "da-misurare";
                "niente-audio": "niente-audio";
                "non-c-e": "non-c-e";
            }>>;
            inBand: z.ZodNullable<z.ZodBoolean>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    composedAt: z.ZodString;
}, z.core.$strict>;
export type VideoFormatWorksComparison = z.infer<typeof VideoFormatWorksComparisonSchema>;
export declare const VideoFormatReadingRefusalSchema: z.ZodEnum<{
    format_sconosciuto: "format_sconosciuto";
    revisione_cambiata: "revisione_cambiata";
    motore_non_disponibile: "motore_non_disponibile";
    opera_sconosciuta: "opera_sconosciuta";
    misura_mancante: "misura_mancante";
    stesso_modello: "stesso_modello";
    letture_mancanti: "letture_mancanti";
}>;
export type VideoFormatReadingRefusal = z.infer<typeof VideoFormatReadingRefusalSchema>;
//# sourceMappingURL=format-letture.d.ts.map