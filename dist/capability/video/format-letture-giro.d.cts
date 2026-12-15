import { z } from 'zod';
/** The smaller of the two routes; cap-ricerca allows the same. */
export declare const VIDEO_FORMAT_READING_MANDATE_MAX_CHARS = 16000;
/** Bounds the number of mandates needed to cover a measured work. */
export declare const VIDEO_FORMAT_READING_MAX_PARTS = 8;
/** The regia does not report its model: the name says the route; the two names must differ for the cross-check. */
export declare const VIDEO_FORMAT_READER_MODELS: {
    readonly astra: "gpt-6-astra";
    readonly fable: "claude-regia";
};
/** A reading as one model gives it: who checks it and the outcome are added by the engine. */
export declare const VideoFormatGivenReadingSchema: z.ZodObject<{
    text: z.ZodString;
    kind: z.ZodEnum<{
        blocco: "blocco";
        gancio: "gancio";
        ruolo: "ruolo";
    }>;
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
    role: z.ZodNullable<z.ZodEnum<{
        protagonista: "protagonista";
        spalla: "spalla";
        guastafeste: "guastafeste";
        altro: "altro";
    }>>;
    label: z.ZodString;
    block: z.ZodNullable<z.ZodEnum<{
        "apertura-a-freddo": "apertura-a-freddo";
        problema: "problema";
        peggiora: "peggiora";
        "si-risolve": "si-risolve";
        coda: "coda";
    }>>;
    speakerId: z.ZodNullable<z.ZodString>;
    span: z.ZodObject<{
        startS: z.ZodNumber;
        endS: z.ZodNumber;
    }, z.core.$strict>;
    hook: z.ZodNullable<z.ZodEnum<{
        apertura: "apertura";
        meta: "meta";
        chiusura: "chiusura";
        nessuno: "nessuno";
    }>>;
}, z.core.$strict>;
export type VideoFormatGivenReading = z.infer<typeof VideoFormatGivenReadingSchema>;
/** The JSON block each reader writes in its answer. */
export declare const VideoFormatGivenReadingsDocumentSchema: z.ZodObject<{
    readings: z.ZodArray<z.ZodObject<{
        text: z.ZodString;
        kind: z.ZodEnum<{
            blocco: "blocco";
            gancio: "gancio";
            ruolo: "ruolo";
        }>;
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
        role: z.ZodNullable<z.ZodEnum<{
            protagonista: "protagonista";
            spalla: "spalla";
            guastafeste: "guastafeste";
            altro: "altro";
        }>>;
        label: z.ZodString;
        block: z.ZodNullable<z.ZodEnum<{
            "apertura-a-freddo": "apertura-a-freddo";
            problema: "problema";
            peggiora: "peggiora";
            "si-risolve": "si-risolve";
            coda: "coda";
        }>>;
        speakerId: z.ZodNullable<z.ZodString>;
        span: z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
        }, z.core.$strict>;
        hook: z.ZodNullable<z.ZodEnum<{
            apertura: "apertura";
            meta: "meta";
            chiusura: "chiusura";
            nessuno: "nessuno";
        }>>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type VideoFormatGivenReadingsDocument = z.infer<typeof VideoFormatGivenReadingsDocumentSchema>;
export declare const VideoFormatReadingPartIndexSchema: z.ZodNumber;
export type VideoFormatReadingPartIndex = z.infer<typeof VideoFormatReadingPartIndexSchema>;
export declare const VideoFormatReadingPartSchema: z.ZodObject<{
    index: z.ZodNumber;
    fromS: z.ZodNumber;
    toS: z.ZodNumber;
    mandate: z.ZodString;
    mandateDigest: z.ZodString;
    shortened: z.ZodBoolean;
}, z.core.$strict>;
export type VideoFormatReadingPart = z.infer<typeof VideoFormatReadingPartSchema>;
/** Same mandates for both readers; recomputed from the saved measures. */
export declare const VideoFormatReadingMandatesSchema: z.ZodObject<{
    formatId: z.ZodString;
    workId: z.ZodString;
    workRevision: z.ZodNumber;
    parts: z.ZodArray<z.ZodObject<{
        index: z.ZodNumber;
        fromS: z.ZodNumber;
        toS: z.ZodNumber;
        mandate: z.ZodString;
        mandateDigest: z.ZodString;
        shortened: z.ZodBoolean;
    }, z.core.$strict>>;
    composedAt: z.ZodString;
}, z.core.$strict>;
export type VideoFormatReadingMandates = z.infer<typeof VideoFormatReadingMandatesSchema>;
export declare const VideoFormatReadingQuoteRequestSchema: z.ZodObject<{
    workRevision: z.ZodNumber;
    astraTariff: z.ZodOptional<z.ZodObject<{
        tariffDate: z.ZodString;
        confirmed: z.ZodBoolean;
        minimumUsd: z.ZodNumber;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type VideoFormatReadingQuoteRequest = z.infer<typeof VideoFormatReadingQuoteRequestSchema>;
export declare const VideoFormatReadingQuoteSchema: z.ZodObject<{
    id: z.ZodString;
    workId: z.ZodString;
    workRevision: z.ZodNumber;
    parts: z.ZodNumber;
    readers: z.ZodObject<{
        astra: z.ZodObject<{
            estimatedUsd: z.ZodNullable<z.ZodNumber>;
            capUsd: z.ZodNumber;
        }, z.core.$strict>;
        fable: z.ZodObject<{
            estimatedUsd: z.ZodNullable<z.ZodNumber>;
            capUsd: z.ZodNumber;
        }, z.core.$strict>;
    }, z.core.$strict>;
    estimatedUsd: z.ZodNullable<z.ZodNumber>;
    capUsd: z.ZodNumber;
    tariffDate: z.ZodString;
    tariffFresh: z.ZodBoolean;
    expiresAt: z.ZodString;
}, z.core.$strict>;
export type VideoFormatReadingQuote = z.infer<typeof VideoFormatReadingQuoteSchema>;
export declare const VideoFormatReadingStartRequestSchema: z.ZodObject<{
    quoteId: z.ZodString;
    workRevision: z.ZodNumber;
    approvedUsd: z.ZodNumber;
    approvedBy: z.ZodString;
}, z.core.$strict>;
export type VideoFormatReadingStartRequest = z.infer<typeof VideoFormatReadingStartRequestSchema>;
export declare const VideoFormatReadingBoxStateSchema: z.ZodEnum<{
    fallita: "fallita";
    "in-coda": "in-coda";
    lanciata: "lanciata";
    consegnata: "consegnata";
}>;
export type VideoFormatReadingBoxState = z.infer<typeof VideoFormatReadingBoxStateSchema>;
export declare const VideoFormatReadingBoxSchema: z.ZodObject<{
    reader: z.ZodEnum<{
        astra: "astra";
        fable: "fable";
    }>;
    part: z.ZodNumber;
    state: z.ZodEnum<{
        fallita: "fallita";
        "in-coda": "in-coda";
        lanciata: "lanciata";
        consegnata: "consegnata";
    }>;
    researchId: z.ZodNullable<z.ZodString>;
    model: z.ZodNullable<z.ZodString>;
    failure: z.ZodNullable<z.ZodObject<{
        reason: z.ZodEnum<{
            tetto_esaurito: "tetto_esaurito";
            ricerca_fallita: "ricerca_fallita";
            tempo_scaduto: "tempo_scaduto";
            via_non_disponibile: "via_non_disponibile";
            rapporto_non_valido: "rapporto_non_valido";
        }>;
        detail: z.ZodString;
        failedAt: z.ZodString;
    }, z.core.$strict>>;
    readingsGiven: z.ZodNullable<z.ZodNumber>;
    readingsDropped: z.ZodNullable<z.ZodNumber>;
    spentUsd: z.ZodNullable<z.ZodNumber>;
    launchedAt: z.ZodNullable<z.ZodString>;
    finishedAt: z.ZodNullable<z.ZodString>;
}, z.core.$strict>;
export type VideoFormatReadingBox = z.infer<typeof VideoFormatReadingBoxSchema>;
/** una-sola: every part of one reader delivered, the other reader failed: readings stay unchecked and are not saved as cross-checked. */
export declare const VideoFormatReadingRunStatusSchema: z.ZodEnum<{
    complete: "complete";
    "in-corso": "in-corso";
    fallita: "fallita";
    "una-sola": "una-sola";
}>;
export type VideoFormatReadingRunStatus = z.infer<typeof VideoFormatReadingRunStatusSchema>;
export declare const VideoFormatReadingRunSchema: z.ZodObject<{
    formatId: z.ZodString;
    workId: z.ZodString;
    workRevision: z.ZodNumber;
    approval: z.ZodObject<{
        quoteId: z.ZodString;
        approvedUsd: z.ZodNumber;
        approvedBy: z.ZodString;
        approvedAt: z.ZodString;
    }, z.core.$strict>;
    boxes: z.ZodArray<z.ZodObject<{
        reader: z.ZodEnum<{
            astra: "astra";
            fable: "fable";
        }>;
        part: z.ZodNumber;
        state: z.ZodEnum<{
            fallita: "fallita";
            "in-coda": "in-coda";
            lanciata: "lanciata";
            consegnata: "consegnata";
        }>;
        researchId: z.ZodNullable<z.ZodString>;
        model: z.ZodNullable<z.ZodString>;
        failure: z.ZodNullable<z.ZodObject<{
            reason: z.ZodEnum<{
                tetto_esaurito: "tetto_esaurito";
                ricerca_fallita: "ricerca_fallita";
                tempo_scaduto: "tempo_scaduto";
                via_non_disponibile: "via_non_disponibile";
                rapporto_non_valido: "rapporto_non_valido";
            }>;
            detail: z.ZodString;
            failedAt: z.ZodString;
        }, z.core.$strict>>;
        readingsGiven: z.ZodNullable<z.ZodNumber>;
        readingsDropped: z.ZodNullable<z.ZodNumber>;
        spentUsd: z.ZodNullable<z.ZodNumber>;
        launchedAt: z.ZodNullable<z.ZodString>;
        finishedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>>;
    status: z.ZodEnum<{
        complete: "complete";
        "in-corso": "in-corso";
        fallita: "fallita";
        "una-sola": "una-sola";
    }>;
    attempts: z.ZodNumber;
    startedAt: z.ZodString;
    finishedAt: z.ZodNullable<z.ZodString>;
}, z.core.$strict>;
export type VideoFormatReadingRun = z.infer<typeof VideoFormatReadingRunSchema>;
export declare const VideoFormatReadingLaunchDocumentSchema: z.ZodObject<{
    researchId: z.ZodString;
    model: z.ZodString;
}, z.core.$strict>;
export type VideoFormatReadingLaunchDocument = z.infer<typeof VideoFormatReadingLaunchDocumentSchema>;
export declare const VideoFormatReadingFailureDocumentSchema: z.ZodObject<{
    reason: z.ZodEnum<{
        tetto_esaurito: "tetto_esaurito";
        ricerca_fallita: "ricerca_fallita";
        tempo_scaduto: "tempo_scaduto";
        via_non_disponibile: "via_non_disponibile";
        rapporto_non_valido: "rapporto_non_valido";
    }>;
    detail: z.ZodString;
    /** What the reader spent before failing; null when the service does not say, absent when nothing was started. */
    spentUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strict>;
export type VideoFormatReadingFailureDocument = z.infer<typeof VideoFormatReadingFailureDocumentSchema>;
/** The engine finds and checks the readings block itself. */
export declare const VideoFormatReadingDeliveryDocumentSchema: z.ZodObject<{
    markdown: z.ZodString;
    model: z.ZodString;
    spentUsd: z.ZodNullable<z.ZodNumber>;
}, z.core.$strict>;
export type VideoFormatReadingDeliveryDocument = z.infer<typeof VideoFormatReadingDeliveryDocumentSchema>;
export declare const VideoFormatReadingRunRefusalSchema: z.ZodEnum<{
    format_sconosciuto: "format_sconosciuto";
    revisione_cambiata: "revisione_cambiata";
    motore_non_disponibile: "motore_non_disponibile";
    preventivo_scaduto: "preventivo_scaduto";
    preventivo_diverso: "preventivo_diverso";
    spesa_non_approvata: "spesa_non_approvata";
    tetto_superato: "tetto_superato";
    tariffa_scaduta: "tariffa_scaduta";
    esito_gia_registrato: "esito_gia_registrato";
    opera_sconosciuta: "opera_sconosciuta";
    misura_mancante: "misura_mancante";
    tetto_mancante: "tetto_mancante";
    stesso_modello: "stesso_modello";
    testo_mancante: "testo_mancante";
    testo_troppo_lungo: "testo_troppo_lungo";
    letture_gia_avviate: "letture_gia_avviate";
    giro_non_avviato: "giro_non_avviato";
    consegna_doppia: "consegna_doppia";
}>;
export type VideoFormatReadingRunRefusal = z.infer<typeof VideoFormatReadingRunRefusalSchema>;
//# sourceMappingURL=format-letture-giro.d.ts.map