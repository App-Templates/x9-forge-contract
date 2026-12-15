import { z } from 'zod';
/** Keeps the format bible small enough to review. */
export declare const VIDEO_FORMAT_MAX_RULES = 200;
/** Bounds examples to the number of works available for measurement. */
export declare const VIDEO_FORMAT_MAX_RULE_EXAMPLES: number;
export declare const VideoFormatRuleIdSchema: z.ZodString;
export type VideoFormatRuleId = z.infer<typeof VideoFormatRuleIdSchema>;
export declare const VideoFormatRuleSourceSchema: z.ZodEnum<{
    misurata: "misurata";
    detta: "detta";
}>;
export type VideoFormatRuleSource = z.infer<typeof VideoFormatRuleSourceSchema>;
export declare const VideoFormatRuleStatusSchema: z.ZodEnum<{
    approvata: "approvata";
    proposta: "proposta";
    scartata: "scartata";
}>;
export type VideoFormatRuleStatus = z.infer<typeof VideoFormatRuleStatusSchema>;
export declare const VideoFormatRuleStepSchema: z.ZodEnum<{
    copione: "copione";
    montaggio: "montaggio";
}>;
export type VideoFormatRuleStep = z.infer<typeof VideoFormatRuleStepSchema>;
/** Where the rule acts when an episode is produced: a machine check on a step, or a preset field. */
export declare const VideoFormatRuleTargetSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    form: z.ZodLiteral<"controllo">;
    step: z.ZodEnum<{
        copione: "copione";
        montaggio: "montaggio";
    }>;
}, z.core.$strict>, z.ZodObject<{
    form: z.ZodLiteral<"campo-preset">;
    field: z.ZodString;
}, z.core.$strict>], "form">;
export type VideoFormatRuleTarget = z.infer<typeof VideoFormatRuleTargetSchema>;
/** The point of a work that shows the rule; the engine checks the work and the span. */
export declare const VideoFormatRuleExampleSchema: z.ZodObject<{
    workId: z.ZodString;
    span: z.ZodObject<{
        startS: z.ZodNumber;
        endS: z.ZodNumber;
    }, z.core.$strict>;
    value: z.ZodNullable<z.ZodNumber>;
}, z.core.$strict>;
export type VideoFormatRuleExample = z.infer<typeof VideoFormatRuleExampleSchema>;
export declare const VideoFormatMeasuredRuleSchema: z.ZodObject<{
    source: z.ZodLiteral<"misurata">;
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
    band: z.ZodObject<{
        min: z.ZodNullable<z.ZodNumber>;
        max: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
    id: z.ZodString;
    status: z.ZodEnum<{
        approvata: "approvata";
        proposta: "proposta";
        scartata: "scartata";
    }>;
    target: z.ZodDiscriminatedUnion<[z.ZodObject<{
        form: z.ZodLiteral<"controllo">;
        step: z.ZodEnum<{
            copione: "copione";
            montaggio: "montaggio";
        }>;
    }, z.core.$strict>, z.ZodObject<{
        form: z.ZodLiteral<"campo-preset">;
        field: z.ZodString;
    }, z.core.$strict>], "form">;
    examples: z.ZodArray<z.ZodObject<{
        workId: z.ZodString;
        span: z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
        }, z.core.$strict>;
        value: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>>;
    decidedBy: z.ZodNullable<z.ZodString>;
    decidedAt: z.ZodNullable<z.ZodString>;
}, z.core.$strict>;
export type VideoFormatMeasuredRule = z.infer<typeof VideoFormatMeasuredRuleSchema>;
export declare const VideoFormatSaidRuleSchema: z.ZodObject<{
    source: z.ZodLiteral<"detta">;
    title: z.ZodString;
    detail: z.ZodNullable<z.ZodString>;
    unit: z.ZodNullable<z.ZodEnum<{
        "parole-al-minuto": "parole-al-minuto";
        secondi: "secondi";
        percento: "percento";
    }>>;
    band: z.ZodNullable<z.ZodObject<{
        min: z.ZodNullable<z.ZodNumber>;
        max: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>>;
    writtenBy: z.ZodString;
    writtenAt: z.ZodString;
    id: z.ZodString;
    status: z.ZodEnum<{
        approvata: "approvata";
        proposta: "proposta";
        scartata: "scartata";
    }>;
    target: z.ZodDiscriminatedUnion<[z.ZodObject<{
        form: z.ZodLiteral<"controllo">;
        step: z.ZodEnum<{
            copione: "copione";
            montaggio: "montaggio";
        }>;
    }, z.core.$strict>, z.ZodObject<{
        form: z.ZodLiteral<"campo-preset">;
        field: z.ZodString;
    }, z.core.$strict>], "form">;
    examples: z.ZodArray<z.ZodObject<{
        workId: z.ZodString;
        span: z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
        }, z.core.$strict>;
        value: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>>;
    decidedBy: z.ZodNullable<z.ZodString>;
    decidedAt: z.ZodNullable<z.ZodString>;
}, z.core.$strict>;
export type VideoFormatSaidRule = z.infer<typeof VideoFormatSaidRuleSchema>;
/** The engine checks: an approved rule has at least one example; a rule without example stays proposed and acts nowhere. */
export declare const VideoFormatRuleSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    source: z.ZodLiteral<"misurata">;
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
    band: z.ZodObject<{
        min: z.ZodNullable<z.ZodNumber>;
        max: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>;
    id: z.ZodString;
    status: z.ZodEnum<{
        approvata: "approvata";
        proposta: "proposta";
        scartata: "scartata";
    }>;
    target: z.ZodDiscriminatedUnion<[z.ZodObject<{
        form: z.ZodLiteral<"controllo">;
        step: z.ZodEnum<{
            copione: "copione";
            montaggio: "montaggio";
        }>;
    }, z.core.$strict>, z.ZodObject<{
        form: z.ZodLiteral<"campo-preset">;
        field: z.ZodString;
    }, z.core.$strict>], "form">;
    examples: z.ZodArray<z.ZodObject<{
        workId: z.ZodString;
        span: z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
        }, z.core.$strict>;
        value: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>>;
    decidedBy: z.ZodNullable<z.ZodString>;
    decidedAt: z.ZodNullable<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    source: z.ZodLiteral<"detta">;
    title: z.ZodString;
    detail: z.ZodNullable<z.ZodString>;
    unit: z.ZodNullable<z.ZodEnum<{
        "parole-al-minuto": "parole-al-minuto";
        secondi: "secondi";
        percento: "percento";
    }>>;
    band: z.ZodNullable<z.ZodObject<{
        min: z.ZodNullable<z.ZodNumber>;
        max: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>>;
    writtenBy: z.ZodString;
    writtenAt: z.ZodString;
    id: z.ZodString;
    status: z.ZodEnum<{
        approvata: "approvata";
        proposta: "proposta";
        scartata: "scartata";
    }>;
    target: z.ZodDiscriminatedUnion<[z.ZodObject<{
        form: z.ZodLiteral<"controllo">;
        step: z.ZodEnum<{
            copione: "copione";
            montaggio: "montaggio";
        }>;
    }, z.core.$strict>, z.ZodObject<{
        form: z.ZodLiteral<"campo-preset">;
        field: z.ZodString;
    }, z.core.$strict>], "form">;
    examples: z.ZodArray<z.ZodObject<{
        workId: z.ZodString;
        span: z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
        }, z.core.$strict>;
        value: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>>;
    decidedBy: z.ZodNullable<z.ZodString>;
    decidedAt: z.ZodNullable<z.ZodString>;
}, z.core.$strict>], "source">;
export type VideoFormatRule = z.infer<typeof VideoFormatRuleSchema>;
/** Discarded rules are not counted. */
export declare const VideoFormatBibleCountsSchema: z.ZodObject<{
    total: z.ZodNumber;
    measured: z.ZodNumber;
    said: z.ZodNumber;
    proposed: z.ZodNumber;
    withExample: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatBibleCounts = z.infer<typeof VideoFormatBibleCountsSchema>;
/** Measured rules are recomputed from the saved measures at every read. */
export declare const VideoFormatBibleSchema: z.ZodObject<{
    formatId: z.ZodString;
    revision: z.ZodNumber;
    rules: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        source: z.ZodLiteral<"misurata">;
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
        band: z.ZodObject<{
            min: z.ZodNullable<z.ZodNumber>;
            max: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>;
        id: z.ZodString;
        status: z.ZodEnum<{
            approvata: "approvata";
            proposta: "proposta";
            scartata: "scartata";
        }>;
        target: z.ZodDiscriminatedUnion<[z.ZodObject<{
            form: z.ZodLiteral<"controllo">;
            step: z.ZodEnum<{
                copione: "copione";
                montaggio: "montaggio";
            }>;
        }, z.core.$strict>, z.ZodObject<{
            form: z.ZodLiteral<"campo-preset">;
            field: z.ZodString;
        }, z.core.$strict>], "form">;
        examples: z.ZodArray<z.ZodObject<{
            workId: z.ZodString;
            span: z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
            }, z.core.$strict>;
            value: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>>;
        decidedBy: z.ZodNullable<z.ZodString>;
        decidedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        source: z.ZodLiteral<"detta">;
        title: z.ZodString;
        detail: z.ZodNullable<z.ZodString>;
        unit: z.ZodNullable<z.ZodEnum<{
            "parole-al-minuto": "parole-al-minuto";
            secondi: "secondi";
            percento: "percento";
        }>>;
        band: z.ZodNullable<z.ZodObject<{
            min: z.ZodNullable<z.ZodNumber>;
            max: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>>;
        writtenBy: z.ZodString;
        writtenAt: z.ZodString;
        id: z.ZodString;
        status: z.ZodEnum<{
            approvata: "approvata";
            proposta: "proposta";
            scartata: "scartata";
        }>;
        target: z.ZodDiscriminatedUnion<[z.ZodObject<{
            form: z.ZodLiteral<"controllo">;
            step: z.ZodEnum<{
                copione: "copione";
                montaggio: "montaggio";
            }>;
        }, z.core.$strict>, z.ZodObject<{
            form: z.ZodLiteral<"campo-preset">;
            field: z.ZodString;
        }, z.core.$strict>], "form">;
        examples: z.ZodArray<z.ZodObject<{
            workId: z.ZodString;
            span: z.ZodObject<{
                startS: z.ZodNumber;
                endS: z.ZodNumber;
            }, z.core.$strict>;
            value: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strict>>;
        decidedBy: z.ZodNullable<z.ZodString>;
        decidedAt: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>], "source">>;
    counts: z.ZodObject<{
        total: z.ZodNumber;
        measured: z.ZodNumber;
        said: z.ZodNumber;
        proposed: z.ZodNumber;
        withExample: z.ZodNumber;
    }, z.core.$strict>;
    composedAt: z.ZodString;
}, z.core.$strict>;
export type VideoFormatBible = z.infer<typeof VideoFormatBibleSchema>;
export declare const VideoFormatSaidRuleRequestSchema: z.ZodObject<{
    title: z.ZodString;
    detail: z.ZodNullable<z.ZodString>;
    target: z.ZodDiscriminatedUnion<[z.ZodObject<{
        form: z.ZodLiteral<"controllo">;
        step: z.ZodEnum<{
            copione: "copione";
            montaggio: "montaggio";
        }>;
    }, z.core.$strict>, z.ZodObject<{
        form: z.ZodLiteral<"campo-preset">;
        field: z.ZodString;
    }, z.core.$strict>], "form">;
    unit: z.ZodNullable<z.ZodEnum<{
        "parole-al-minuto": "parole-al-minuto";
        secondi: "secondi";
        percento: "percento";
    }>>;
    band: z.ZodNullable<z.ZodObject<{
        min: z.ZodNullable<z.ZodNumber>;
        max: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>>;
    examples: z.ZodArray<z.ZodObject<{
        workId: z.ZodString;
        span: z.ZodObject<{
            startS: z.ZodNumber;
            endS: z.ZodNumber;
        }, z.core.$strict>;
        value: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strict>>;
    writtenBy: z.ZodString;
    baseRevision: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatSaidRuleRequest = z.infer<typeof VideoFormatSaidRuleRequestSchema>;
export declare const VideoFormatRuleDecisionSchema: z.ZodEnum<{
    approva: "approva";
    scarta: "scarta";
}>;
export type VideoFormatRuleDecision = z.infer<typeof VideoFormatRuleDecisionSchema>;
export declare const VideoFormatRuleDecisionRequestSchema: z.ZodObject<{
    decision: z.ZodEnum<{
        approva: "approva";
        scarta: "scarta";
    }>;
    decidedBy: z.ZodString;
    baseRevision: z.ZodNumber;
}, z.core.$strict>;
export type VideoFormatRuleDecisionRequest = z.infer<typeof VideoFormatRuleDecisionRequestSchema>;
export declare const VideoFormatBibleRefusalSchema: z.ZodEnum<{
    format_sconosciuto: "format_sconosciuto";
    revisione_cambiata: "revisione_cambiata";
    motore_non_disponibile: "motore_non_disponibile";
    regola_sconosciuta: "regola_sconosciuta";
    regola_senza_esempio: "regola_senza_esempio";
    regola_gia_decisa: "regola_gia_decisa";
    esempio_fuori_opera: "esempio_fuori_opera";
    troppe_regole: "troppe_regole";
}>;
export type VideoFormatBibleRefusal = z.infer<typeof VideoFormatBibleRefusalSchema>;
//# sourceMappingURL=format-regole.d.ts.map