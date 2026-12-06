export const RUTAS = {
  es: {
    inicio: '/',
    alojamiento: '/alojamiento/',
    habitaciones: '/habitaciones/',
    spa: '/spa/',
    restaurante: '/restaurante/',
  },
  en: {
    inicio: '/en/',
    alojamiento: '/en/accommodation/',
    habitaciones: '/en/rooms/',
    spa: '/en/spa/',
    restaurante: '/en/restaurant/',
  },
  pt: {
    inicio: '/pt/',
    alojamiento: '/pt/hospedagem/',
    habitaciones: '/pt/quartos/',
    spa: '/pt/spa/',
    restaurante: '/pt/restaurante/',
  },
};

export function rutaHabitacion(lang, slug) {
  return `${RUTAS[lang].habitaciones}${slug}/`;
}

export function rutasAlternas(seccion, slug) {
  return Object.fromEntries(
    Object.entries(RUTAS).map(([lang, rutas]) => [
      lang,
      seccion === 'detalle' ? rutaHabitacion(lang, slug) : rutas[seccion],
    ]),
  );
}
