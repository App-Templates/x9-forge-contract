import { z } from 'zod';
/** Bounds the prices of one entry: one per size, length or resolution. */
export declare const VIDEO_TARIFF_MAX_PRICES = 20;
/** The entry that pays for the transcript: with it expired no measure starts, so the studio shows it first. */
export declare const VIDEO_TARIFF_TRANSCRIPTION_ENTRY: "elevenlabs.trascrizione";
/** The amount travels as decimal text, so no digit is lost. */
export declare const VideoTariffPriceSchema: z.ZodObject<{
    chiave: z.ZodString;
    valore: z.ZodString;
}, z.core.$strict>;
export type VideoTariffPrice = z.infer<typeof VideoTariffPriceSchema>;
/** The entry of the health answer plus its prices: who confirms must see what is being confirmed. */
export declare const VideoTariffEntrySchema: z.ZodObject<{
    voce: z.ZodString;
    etichetta: z.ZodString;
    passi: z.ZodArray<z.ZodString>;
    controllatoIl: z.ZodString;
    scadeIl: z.ZodString;
    giorniRimasti: z.ZodNumber;
    stato: z.ZodEnum<{
        fresca: "fresca";
        in_scadenza: "in_scadenza";
        scaduta: "scaduta";
    }>;
    fonte: z.ZodString;
    bloccaLaSpesa: z.ZodBoolean;
    unita: z.ZodString;
    valuta: z.ZodString;
    prezzi: z.ZodArray<z.ZodObject<{
        chiave: z.ZodString;
        valore: z.ZodString;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type VideoTariffEntry = z.infer<typeof VideoTariffEntrySchema>;
/** An unreadable price file answers no entries and the error, never the prices shipped with the code. */
export declare const VideoTariffEntryListSchema: z.ZodObject<{
    inScadenza: z.ZodNumber;
    scadute: z.ZodNumber;
    errore: z.ZodNullable<z.ZodString>;
    voci: z.ZodArray<z.ZodObject<{
        voce: z.ZodString;
        etichetta: z.ZodString;
        passi: z.ZodArray<z.ZodString>;
        controllatoIl: z.ZodString;
        scadeIl: z.ZodString;
        giorniRimasti: z.ZodNumber;
        stato: z.ZodEnum<{
            fresca: "fresca";
            in_scadenza: "in_scadenza";
            scaduta: "scaduta";
        }>;
        fonte: z.ZodString;
        bloccaLaSpesa: z.ZodBoolean;
        unita: z.ZodString;
        valuta: z.ZodString;
        prezzi: z.ZodArray<z.ZodObject<{
            chiave: z.ZodString;
            valore: z.ZodString;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type VideoTariffEntryList = z.infer<typeof VideoTariffEntryListSchema>;
/** The studio writes `da` from the session of the person; the engine refuses one that differs from the query. */
export declare const VideoTariffConfirmRequestSchema: z.ZodObject<{
    voce: z.ZodString;
    fonte: z.ZodString;
    da: z.ZodString;
    /** The day the price was checked; absent: today. */
    il: z.ZodOptional<z.ZodString>;
    /** Absent: the prices of today are still right. */
    prezzi: z.ZodOptional<z.ZodArray<z.ZodObject<{
        chiave: z.ZodString;
        valore: z.ZodString;
    }, z.core.$strict>>>;
    /** Needed only when a price changes by more than half. */
    cambioForte: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>;
export type VideoTariffConfirmRequest = z.infer<typeof VideoTariffConfirmRequestSchema>;
/** The refusals the engine's price list already has. */
export declare const VideoTariffRefusalSchema: z.ZodEnum<{
    voce_sconosciuta: "voce_sconosciuta";
    fonte_non_valida: "fonte_non_valida";
    prezzo_non_valido: "prezzo_non_valido";
    data_futura: "data_futura";
    data_vecchia: "data_vecchia";
    cambio_forte: "cambio_forte";
    da_mancante: "da_mancante";
    listino_illeggibile: "listino_illeggibile";
}>;
export type VideoTariffRefusal = z.infer<typeof VideoTariffRefusalSchema>;
//# sourceMappingURL=listino.d.ts.map