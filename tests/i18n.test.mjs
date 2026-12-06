import test from 'node:test';
import assert from 'node:assert/strict';

import { HABITACIONES } from '../src/lib/demo/habitaciones.js';
import { formatearPrecio } from '../src/lib/i18n/formato.js';
import {
  IDIOMAS,
  RUTAS_INICIO,
  personasEtiqueta,
  t,
  ui,
} from '../src/lib/i18n/ui.js';

test('ES, EN y PT tienen exactamente las mismas claves', () => {
  const clavesEs = Object.keys(ui.es).sort();

  for (const lang of IDIOMAS) {
    assert.deepEqual(Object.keys(ui[lang]).sort(), clavesEs, `faltan claves en ${lang}`);
  }
});

test('ningún texto de interfaz queda vacío', () => {
  for (const lang of IDIOMAS) {
    for (const [clave, valor] of Object.entries(ui[lang])) {
      assert.equal(typeof valor, 'string', `${lang}.${clave} no es texto`);
      assert.ok(valor.trim().length > 0, `${lang}.${clave} está vacío`);
    }
  }
});

test('el respaldo de traducción siempre cae en español', () => {
  assert.equal(t('en', 'heroTitulo'), ui.en.heroTitulo);
  assert.equal(t('fr', 'heroTitulo'), ui.es.heroTitulo);
  assert.equal(t('en', 'claveInexistente'), 'claveInexistente');
});

test('cada idioma tiene su ruta de inicio', () => {
  assert.deepEqual(RUTAS_INICIO, { es: '/', en: '/en/', pt: '/pt/' });
});

test('hay cuatro tipos de habitación ficticios con textos en tres idiomas', () => {
  assert.equal(HABITACIONES.length, 4);

  const slugs = new Set(HABITACIONES.map((habitacion) => habitacion.slug));
  assert.equal(slugs.size, 4, 'los slugs deben ser únicos');

  for (const habitacion of HABITACIONES) {
    assert.ok(habitacion.capacidad >= 1 && habitacion.capacidad <= 4);
    assert.ok(habitacion.precioNoche > 0);
    assert.ok(habitacion.unidades > 0);

    for (const lang of IDIOMAS) {
      const texto = habitacion.textos[lang];
      assert.ok(texto, `${habitacion.slug} no tiene textos en ${lang}`);
      assert.ok(texto.nombre.trim());
      assert.ok(texto.descripcion.trim());
      assert.ok(texto.alt.trim());
      assert.ok(texto.amenities.length >= 3);
    }
  }
});

test('los importes se muestran en ARS con el formato de cada idioma', () => {
  assert.match(formatearPrecio(95000, 'es'), /95[.\s]000/);
  assert.match(formatearPrecio(95000, 'en'), /95,000/);
  assert.match(formatearPrecio(95000, 'pt'), /95[.\s]000/);

  for (const lang of IDIOMAS) {
    assert.match(formatearPrecio(95000, lang), /ARS/);
  }
});

test('la etiqueta de capacidad se traduce', () => {
  assert.equal(personasEtiqueta(2, 'es'), 'Para 2 personas');
  assert.equal(personasEtiqueta(2, 'en'), 'Sleeps 2');
  assert.equal(personasEtiqueta(2, 'pt'), 'Para 2 pessoas');
});
