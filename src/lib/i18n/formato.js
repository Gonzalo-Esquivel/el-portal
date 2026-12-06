import { LOCALES } from './ui.js';

/**
 * Formato de importes en ARS según el idioma de la página.
 * El precio se guarda en pesos; el servidor siempre recalcula el total.
 */
export function formatearPrecio(valor, lang) {
  return new Intl.NumberFormat(LOCALES[lang] ?? LOCALES.es, {
    style: 'currency',
    currency: 'ARS',
    currencyDisplay: 'code',
    maximumFractionDigits: 0,
  }).format(valor);
}
