import { z } from 'zod';
/** Bounds the one set of analyses and the models built on it. */
export declare const VIDEO_ANALYSIS_MAX_ANALYSES = 40;
export declare const VIDEO_ANALYSIS_MAX_PROFILES = 40;
/** Every analysis Controtempo knows, for any video. A model turns some on and never adds its own. */
export declare const VideoAnalysisIdSchema: z.ZodEnum<{
    voce: "voce";
    "chi-parla": "chi-parla";
    musica: "musica";
    "apertura-a-freddo": "apertura-a-freddo";
    "parole-al-minuto": "parole-al-minuto";
    "spazio-protagonista": "spazio-protagonista";
    "ritmo-immagine": "ritmo-immagine";
    suono: "suono";
    silenzi: "silenzi";
    "pause-del-parlato": "pause-del-parlato";
    "risposta-della-sala": "risposta-della-sala";
    "battute-e-risate": "battute-e-risate";
    "attesa-fra-le-voci": "attesa-fra-le-voci";
    coppie: "coppie";
    racconto: "racconto";
    "volto-in-scena": "volto-in-scena";
    "racconto-comico": "racconto-comico";
}>;
export type VideoAnalysisId = z.infer<typeof VideoAnalysisIdSchema>;
export declare const VideoAnalysisAppliesToSchema: z.ZodEnum<{
    persona: "persona";
    parlato: "parlato";
    tutti: "tutti";
    dialogo: "dialogo";
    sala: "sala";
    comico: "comico";
}>;
export type VideoAnalysisAppliesTo = z.infer<typeof VideoAnalysisAppliesToSchema>;
export declare const VideoAnalysisSourceSchema: z.ZodEnum<{
    audio: "audio";
    parlato: "parlato";
    immagine: "immagine";
    letture: "letture";
    volto: "volto";
}>;
export type VideoAnalysisSource = z.infer<typeof VideoAnalysisSourceSchema>;
/** The fields of a measured work, so that a page can tell which numbers an analysis owns. */
export declare const VideoAnalysisMeasureSchema: z.ZodEnum<{
    room: "room";
    measuredSeconds: "measuredSeconds";
    shotCount: "shotCount";
    meanShotSeconds: "meanShotSeconds";
    wordsPerMinute: "wordsPerMinute";
    pauseCount: "pauseCount";
    longestPauseSeconds: "longestPauseSeconds";
    meanPauseBeforeLineSeconds: "meanPauseBeforeLineSeconds";
    laughsPerMinute: "laughsPerMinute";
    secondsBetweenJokes: "secondsBetweenJokes";
    coldOpenSeconds: "coldOpenSeconds";
    musicSharePct: "musicSharePct";
    speakers: "speakers";
    pairs: "pairs";
    speechPauses: "speechPauses";
}>;
export type VideoAnalysisMeasure = z.infer<typeof VideoAnalysisMeasureSchema>;
/** `ready` is false while the analysis belongs to the set but is not built: a page never shows it as present. */
export declare const VideoAnalysisSchema: z.ZodObject<{
    id: z.ZodEnum<{
        voce: "voce";
        "chi-parla": "chi-parla";
        musica: "musica";
        "apertura-a-freddo": "apertura-a-freddo";
        "parole-al-minuto": "parole-al-minuto";
        "spazio-protagonista": "spazio-protagonista";
        "ritmo-immagine": "ritmo-immagine";
        suono: "suono";
        silenzi: "silenzi";
        "pause-del-parlato": "pause-del-parlato";
        "risposta-della-sala": "risposta-della-sala";
        "battute-e-risate": "battute-e-risate";
        "attesa-fra-le-voci": "attesa-fra-le-voci";
        coppie: "coppie";
        racconto: "racconto";
        "volto-in-scena": "volto-in-scena";
        "racconto-comico": "racconto-comico";
    }>;
    name: z.ZodString;
    summary: z.ZodString;
    appliesTo: z.ZodEnum<{
        persona: "persona";
        parlato: "parlato";
        tutti: "tutti";
        dialogo: "dialogo";
        sala: "sala";
        comico: "comico";
    }>;
    source: z.ZodEnum<{
        audio: "audio";
        parlato: "parlato";
        immagine: "immagine";
        letture: "letture";
        volto: "volto";
    }>;
    paid: z.ZodBoolean;
    ready: z.ZodBoolean;
    tracks: z.ZodArray<z.ZodEnum<{
        fotogrammi: "fotogrammi";
        "forma-onda": "forma-onda";
        spettro: "spettro";
        pause: "pause";
        "chi-parla": "chi-parla";
        "battute-risate": "battute-risate";
        musica: "musica";
    }>>;
    measures: z.ZodArray<z.ZodEnum<{
        room: "room";
        measuredSeconds: "measuredSeconds";
        shotCount: "shotCount";
        meanShotSeconds: "meanShotSeconds";
        wordsPerMinute: "wordsPerMinute";
        pauseCount: "pauseCount";
        longestPauseSeconds: "longestPauseSeconds";
        meanPauseBeforeLineSeconds: "meanPauseBeforeLineSeconds";
        laughsPerMinute: "laughsPerMinute";
        secondsBetweenJokes: "secondsBetweenJokes";
        coldOpenSeconds: "coldOpenSeconds";
        musicSharePct: "musicSharePct";
        speakers: "speakers";
        pairs: "pairs";
        speechPauses: "speechPauses";
    }>>;
    compared: z.ZodArray<z.ZodEnum<{
        "apertura-a-freddo": "apertura-a-freddo";
        "durata-media-piani": "durata-media-piani";
        "parole-al-minuto": "parole-al-minuto";
        "pausa-prima-battuta": "pausa-prima-battuta";
        "battuta-ogni": "battuta-ogni";
        "spazio-protagonista": "spazio-protagonista";
        "musica-sul-totale": "musica-sul-totale";
    }>>;
}, z.core.$strict>;
export type VideoAnalysis = z.infer<typeof VideoAnalysisSchema>;
export declare const VideoAnalysisProfileSchema: z.ZodObject<{
    id: z.ZodString;
    version: z.ZodNumber;
    name: z.ZodString;
    summary: z.ZodString;
    analyses: z.ZodArray<z.ZodEnum<{
        voce: "voce";
        "chi-parla": "chi-parla";
        musica: "musica";
        "apertura-a-freddo": "apertura-a-freddo";
        "parole-al-minuto": "parole-al-minuto";
        "spazio-protagonista": "spazio-protagonista";
        "ritmo-immagine": "ritmo-immagine";
        suono: "suono";
        silenzi: "silenzi";
        "pause-del-parlato": "pause-del-parlato";
        "risposta-della-sala": "risposta-della-sala";
        "battute-e-risate": "battute-e-risate";
        "attesa-fra-le-voci": "attesa-fra-le-voci";
        coppie: "coppie";
        racconto: "racconto";
        "volto-in-scena": "volto-in-scena";
        "racconto-comico": "racconto-comico";
    }>>;
}, z.core.$strict>;
export type VideoAnalysisProfile = z.infer<typeof VideoAnalysisProfileSchema>;
/** The engine checks that ids are unique and that every analysis of a model is in the set. */
export declare const VideoAnalysisCatalogSchema: z.ZodObject<{
    analyses: z.ZodArray<z.ZodObject<{
        id: z.ZodEnum<{
            voce: "voce";
            "chi-parla": "chi-parla";
            musica: "musica";
            "apertura-a-freddo": "apertura-a-freddo";
            "parole-al-minuto": "parole-al-minuto";
            "spazio-protagonista": "spazio-protagonista";
            "ritmo-immagine": "ritmo-immagine";
            suono: "suono";
            silenzi: "silenzi";
            "pause-del-parlato": "pause-del-parlato";
            "risposta-della-sala": "risposta-della-sala";
            "battute-e-risate": "battute-e-risate";
            "attesa-fra-le-voci": "attesa-fra-le-voci";
            coppie: "coppie";
            racconto: "racconto";
            "volto-in-scena": "volto-in-scena";
            "racconto-comico": "racconto-comico";
        }>;
        name: z.ZodString;
        summary: z.ZodString;
        appliesTo: z.ZodEnum<{
            persona: "persona";
            parlato: "parlato";
            tutti: "tutti";
            dialogo: "dialogo";
            sala: "sala";
            comico: "comico";
        }>;
        source: z.ZodEnum<{
            audio: "audio";
            parlato: "parlato";
            immagine: "immagine";
            letture: "letture";
            volto: "volto";
        }>;
        paid: z.ZodBoolean;
        ready: z.ZodBoolean;
        tracks: z.ZodArray<z.ZodEnum<{
            fotogrammi: "fotogrammi";
            "forma-onda": "forma-onda";
            spettro: "spettro";
            pause: "pause";
            "chi-parla": "chi-parla";
            "battute-risate": "battute-risate";
            musica: "musica";
        }>>;
        measures: z.ZodArray<z.ZodEnum<{
            room: "room";
            measuredSeconds: "measuredSeconds";
            shotCount: "shotCount";
            meanShotSeconds: "meanShotSeconds";
            wordsPerMinute: "wordsPerMinute";
            pauseCount: "pauseCount";
            longestPauseSeconds: "longestPauseSeconds";
            meanPauseBeforeLineSeconds: "meanPauseBeforeLineSeconds";
            laughsPerMinute: "laughsPerMinute";
            secondsBetweenJokes: "secondsBetweenJokes";
            coldOpenSeconds: "coldOpenSeconds";
            musicSharePct: "musicSharePct";
            speakers: "speakers";
            pairs: "pairs";
            speechPauses: "speechPauses";
        }>>;
        compared: z.ZodArray<z.ZodEnum<{
            "apertura-a-freddo": "apertura-a-freddo";
            "durata-media-piani": "durata-media-piani";
            "parole-al-minuto": "parole-al-minuto";
            "pausa-prima-battuta": "pausa-prima-battuta";
            "battuta-ogni": "battuta-ogni";
            "spazio-protagonista": "spazio-protagonista";
            "musica-sul-totale": "musica-sul-totale";
        }>>;
    }, z.core.$strict>>;
    profiles: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        version: z.ZodNumber;
        name: z.ZodString;
        summary: z.ZodString;
        analyses: z.ZodArray<z.ZodEnum<{
            voce: "voce";
            "chi-parla": "chi-parla";
            musica: "musica";
            "apertura-a-freddo": "apertura-a-freddo";
            "parole-al-minuto": "parole-al-minuto";
            "spazio-protagonista": "spazio-protagonista";
            "ritmo-immagine": "ritmo-immagine";
            suono: "suono";
            silenzi: "silenzi";
            "pause-del-parlato": "pause-del-parlato";
            "risposta-della-sala": "risposta-della-sala";
            "battute-e-risate": "battute-e-risate";
            "attesa-fra-le-voci": "attesa-fra-le-voci";
            coppie: "coppie";
            racconto: "racconto";
            "volto-in-scena": "volto-in-scena";
            "racconto-comico": "racconto-comico";
        }>>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type VideoAnalysisCatalog = z.infer<typeof VideoAnalysisCatalogSchema>;
export declare const VideoAnalysisProfileRequestSchema: z.ZodObject<{
    profile: z.ZodObject<{
        id: z.ZodString;
        version: z.ZodNumber;
    }, z.core.$strict>;
}, z.core.$strict>;
export type VideoAnalysisProfileRequest = z.infer<typeof VideoAnalysisProfileRequestSchema>;
/** formatId is the id of a format or of a measured video: they share the archive. */
export declare const VideoAnalysisProfileChoiceSchema: z.ZodObject<{
    formatId: z.ZodString;
    profile: z.ZodObject<{
        id: z.ZodString;
        version: z.ZodNumber;
    }, z.core.$strict>;
}, z.core.$strict>;
export type VideoAnalysisProfileChoice = z.infer<typeof VideoAnalysisProfileChoiceSchema>;
export declare const VideoAnalysisRefusalSchema: z.ZodEnum<{
    profilo_sconosciuto: "profilo_sconosciuto";
}>;
export type VideoAnalysisRefusal = z.infer<typeof VideoAnalysisRefusalSchema>;
//# sourceMappingURL=analisi.d.ts.map