import { z } from 'zod';
import { VideoEngineTariffListSchema, VideoEngineTariffSchema } from './engine.js';

/** Bounds the prices of one entry: one per size, length or resolution. */
export const VIDEO_TARIFF_MAX_PRICES = 20;
/** The entry that pays for the transcript: with it expired no measure starts, so the studio shows it first. */
export const VIDEO_TARIFF_TRANSCRIPTION_ENTRY = 'elevenlabs.trascrizione' as const;

/** The amount travels as decimal text, so no digit is lost. */
export const VideoTariffPriceSchema = z.strictObject({
  chiave: z.string().min(1).max(60).regex(/^[^=]+$/),
  valore: z.string().max(20).regex(/^\d+(\.\d+)?$/),
});
export type VideoTariffPrice = z.infer<typeof VideoTariffPriceSchema>;

/** The entry of the health answer plus its prices: who confirms must see what is being confirmed. */
export const VideoTariffEntrySchema = VideoEngineTariffSchema.extend({
  unita: z.string().min(1).max(120),
  valuta: z.string().min(1).max(8),
  prezzi: z.array(VideoTariffPriceSchema).min(1).max(VIDEO_TARIFF_MAX_PRICES),
}).strict();
export type VideoTariffEntry = z.infer<typeof VideoTariffEntrySchema>;

/** An unreadable price file answers no entries and the error, never the prices shipped with the code. */
export const VideoTariffEntryListSchema = VideoEngineTariffListSchema.extend({
  voci: z.array(VideoTariffEntrySchema).max(200),
}).strict();
export type VideoTariffEntryList = z.infer<typeof VideoTariffEntryListSchema>;

/** The studio writes `da` from the session of the person; the engine refuses one that differs from the query. */
export const VideoTariffConfirmRequestSchema = z.strictObject({
  voce: z.string().min(1).max(120),
  fonte: z.string().max(500).regex(/^https:\/\/[^\s]+$/),
  da: z.string().min(1).max(256),
  /** The day the price was checked; absent: today. */
  il: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  /** Absent: the prices of today are still right. */
  prezzi: z.array(VideoTariffPriceSchema).min(1).max(VIDEO_TARIFF_MAX_PRICES).optional(),
  /** Needed only when a price changes by more than half. */
  cambioForte: z.boolean().optional(),
});
export type VideoTariffConfirmRequest = z.infer<typeof VideoTariffConfirmRequestSchema>;

/** The refusals the engine's price list already has. */
export const VideoTariffRefusalSchema = z.enum([
  'voce_sconosciuta', 'fonte_non_valida', 'prezzo_non_valido', 'data_futura', 'data_vecchia', 'cambio_forte',
  'da_mancante', 'listino_illeggibile',
]);
export type VideoTariffRefusal = z.infer<typeof VideoTariffRefusalSchema>;
