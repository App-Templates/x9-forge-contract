"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideoTariffRefusalSchema = exports.VideoTariffConfirmRequestSchema = exports.VideoTariffEntryListSchema = exports.VideoTariffEntrySchema = exports.VideoTariffPriceSchema = exports.VIDEO_TARIFF_TRANSCRIPTION_ENTRY = exports.VIDEO_TARIFF_MAX_PRICES = void 0;
const zod_1 = require("zod");
const engine_js_1 = require("./engine.cjs");
/** Bounds the prices of one entry: one per size, length or resolution. */
exports.VIDEO_TARIFF_MAX_PRICES = 20;
/** The entry that pays for the transcript: with it expired no measure starts, so the studio shows it first. */
exports.VIDEO_TARIFF_TRANSCRIPTION_ENTRY = 'elevenlabs.trascrizione';
/** The amount travels as decimal text, so no digit is lost. */
exports.VideoTariffPriceSchema = zod_1.z.strictObject({
    chiave: zod_1.z.string().min(1).max(60).regex(/^[^=]+$/),
    valore: zod_1.z.string().max(20).regex(/^\d+(\.\d+)?$/),
});
/** The entry of the health answer plus its prices: who confirms must see what is being confirmed. */
exports.VideoTariffEntrySchema = engine_js_1.VideoEngineTariffSchema.extend({
    unita: zod_1.z.string().min(1).max(120),
    valuta: zod_1.z.string().min(1).max(8),
    prezzi: zod_1.z.array(exports.VideoTariffPriceSchema).min(1).max(exports.VIDEO_TARIFF_MAX_PRICES),
}).strict();
/** An unreadable price file answers no entries and the error, never the prices shipped with the code. */
exports.VideoTariffEntryListSchema = engine_js_1.VideoEngineTariffListSchema.extend({
    voci: zod_1.z.array(exports.VideoTariffEntrySchema).max(200),
}).strict();
/** The studio writes `da` from the session of the person; the engine refuses one that differs from the query. */
exports.VideoTariffConfirmRequestSchema = zod_1.z.strictObject({
    voce: zod_1.z.string().min(1).max(120),
    fonte: zod_1.z.string().max(500).regex(/^https:\/\/[^\s]+$/),
    da: zod_1.z.string().min(1).max(256),
    /** The day the price was checked; absent: today. */
    il: zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    /** Absent: the prices of today are still right. */
    prezzi: zod_1.z.array(exports.VideoTariffPriceSchema).min(1).max(exports.VIDEO_TARIFF_MAX_PRICES).optional(),
    /** Needed only when a price changes by more than half. */
    cambioForte: zod_1.z.boolean().optional(),
});
/** The refusals the engine's price list already has. */
exports.VideoTariffRefusalSchema = zod_1.z.enum([
    'voce_sconosciuta', 'fonte_non_valida', 'prezzo_non_valido', 'data_futura', 'data_vecchia', 'cambio_forte',
    'da_mancante', 'listino_illeggibile',
]);
//# sourceMappingURL=listino.js.map