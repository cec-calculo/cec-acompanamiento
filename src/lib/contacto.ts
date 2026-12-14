export const WHATSAPP_NUMERO = "51920807467";

export const WHATSAPP_MENSAJE =
  "Hola, quiero mi acompañamiento de Cálculo. Te cuento mi situación:";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(
  WHATSAPP_MENSAJE,
)}`;

/** Prefijo de la ruta cuando se publica en una subcarpeta (GitHub Pages). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
