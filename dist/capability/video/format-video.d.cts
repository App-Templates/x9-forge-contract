import { z } from 'zod';
/** The only work of a measured video: every work route is called with this id. */
export declare const VIDEO_MEASURED_WORK_ID: "video";
/** Bounds the videos one agent measures without a format; formats have their own limit. */
export declare const VIDEO_MEASURED_MAX_VIDEOS = 50;
/** A link leads to a public page; a file is sent afterwards with the work upload route. */
export declare const VideoMeasuredVideoSourceSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"link">;
    url: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    kind: z.ZodLiteral<"file">;
}, z.core.$strict>], "kind">;
export type VideoMeasuredVideoSource = z.infer<typeof VideoMeasuredVideoSourceSchema>;
export declare const VideoMeasuredVideoCreateRequestSchema: z.ZodObject<{
    requestedBy: z.ZodString;
    title: z.ZodString;
    source: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"link">;
        url: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"file">;
    }, z.core.$strict>], "kind">;
    /** Absent: every analysis. */
    profile: z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        version: z.ZodNumber;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type VideoMeasuredVideoCreateRequest = z.infer<typeof VideoMeasuredVideoCreateRequestSchema>;
export declare const VideoMeasuredVideoStateSchema: z.ZodEnum<{
    "in-corso": "in-corso";
    "da-misurare": "da-misurare";
    misurata: "misurata";
    fallita: "fallita";
    "attesa-file": "attesa-file";
    "in-scarico": "in-scarico";
    "scarico-fallito": "scarico-fallito";
}>;
export type VideoMeasuredVideoState = z.infer<typeof VideoMeasuredVideoStateSchema>;
/** A video measured without brief nor researches. Its id is the formatId of every work and measure route. */
export declare const VideoMeasuredVideoSchema: z.ZodObject<{
    id: z.ZodString;
    identity: z.ZodObject<{
        agentId: z.ZodString;
        ownerId: z.ZodString;
        tenantId: z.ZodString;
    }, z.core.$strict>;
    title: z.ZodString;
    workId: z.ZodLiteral<"video">;
    /** Sent back in the quote and start of the measure. */
    selectionRevision: z.ZodNumber;
    source: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"link">;
        url: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"file">;
    }, z.core.$strict>], "kind">;
    profile: z.ZodObject<{
        id: z.ZodString;
        version: z.ZodNumber;
    }, z.core.$strict>;
    state: z.ZodEnum<{
        "in-corso": "in-corso";
        "da-misurare": "da-misurare";
        misurata: "misurata";
        fallita: "fallita";
        "attesa-file": "attesa-file";
        "in-scarico": "in-scarico";
        "scarico-fallito": "scarico-fallito";
    }>;
    /** Set only with `scarico-fallito`. */
    failure: z.ZodNullable<z.ZodEnum<{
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
    }>>;
    durationSeconds: z.ZodNullable<z.ZodNumber>;
    spentUsd: z.ZodNumber;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, z.core.$strict>;
export type VideoMeasuredVideo = z.infer<typeof VideoMeasuredVideoSchema>;
export declare const VideoMeasuredVideoListSchema: z.ZodObject<{
    videos: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        identity: z.ZodObject<{
            agentId: z.ZodString;
            ownerId: z.ZodString;
            tenantId: z.ZodString;
        }, z.core.$strict>;
        title: z.ZodString;
        workId: z.ZodLiteral<"video">;
        /** Sent back in the quote and start of the measure. */
        selectionRevision: z.ZodNumber;
        source: z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"link">;
            url: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            kind: z.ZodLiteral<"file">;
        }, z.core.$strict>], "kind">;
        profile: z.ZodObject<{
            id: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strict>;
        state: z.ZodEnum<{
            "in-corso": "in-corso";
            "da-misurare": "da-misurare";
            misurata: "misurata";
            fallita: "fallita";
            "attesa-file": "attesa-file";
            "in-scarico": "in-scarico";
            "scarico-fallito": "scarico-fallito";
        }>;
        /** Set only with `scarico-fallito`. */
        failure: z.ZodNullable<z.ZodEnum<{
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
        }>>;
        durationSeconds: z.ZodNullable<z.ZodNumber>;
        spentUsd: z.ZodNumber;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type VideoMeasuredVideoList = z.infer<typeof VideoMeasuredVideoListSchema>;
export declare const VideoMeasuredVideoRefusalSchema: z.ZodEnum<{
    motore_non_disponibile: "motore_non_disponibile";
    profilo_sconosciuto: "profilo_sconosciuto";
    troppi_video: "troppi_video";
}>;
export type VideoMeasuredVideoRefusal = z.infer<typeof VideoMeasuredVideoRefusalSchema>;
//# sourceMappingURL=format-video.d.ts.map