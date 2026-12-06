import test from 'node:test';
import assert from 'node:assert/strict';
import { buscarMuestra, fechasEjemplo, milisegundosFecha } from '../src/lib/demo/busqueda.js';
import { demo } from '../src/lib/i18n/demo.js';
import { RUTAS, rutaHabitacion, rutasAlternas } from '../src/lib/i18n/rutas.js';

test('los textos de demo están completos en los tres idiomas', () => {
  const claves = Object.keys(demo.es).sort();
  for (const lang of ['en', 'pt']) {
    assert.deepEqual(Object.keys(demo[lang]).sort(), claves);
  }
});

test('hay rutas espejo para las secciones y habitaciones', () => {
  for (const lang of ['es', 'en', 'pt']) {
    for (const seccion of ['inicio', 'alojamiento', 'habitaciones', 'spa', 'restaurante']) {
      assert.ok(RUTAS[lang][seccion].startsWith('/'));
    }
    assert.ok(rutaHabitacion(lang, 'doble-cardon').endsWith('/doble-cardon/'));
  }
  assert.equal(rutasAlternas('spa').en, '/en/spa/');
});

test('valida fechas de calendario y huéspedes sin aceptar fechas invertidas', () => {
  assert.equal(milisegundosFecha('2027-02-29'), null);
  assert.equal(buscarMuestra({ entrada: '2027-01-12', salida: '2027-01-12', personas: 2 }, '2027-01-01').error, 'fechas');
  assert.equal(buscarMuestra({ entrada: '2027-01-12', salida: '2027-01-11', personas: 2 }, '2027-01-01').error, 'fechas');
  assert.equal(buscarMuestra({ entrada: '2027-01-12', salida: '2027-01-13', personas: 5 }, '2027-01-01').error, 'fechas');
  assert.equal(buscarMuestra({ entrada: '2026-12-31', salida: '2027-01-02', personas: 2 }, '2027-01-01').error, 'fechas');
});

test('la búsqueda ficticia calcula noches, capacidad y total de muestra', () => {
  const resultado = buscarMuestra({ entrada: '2027-01-03', salida: '2027-01-05', personas: 3 }, '2027-01-01');
  assert.equal(resultado.noches, 2);
  assert.equal(resultado.habitaciones.length, 2);
  assert.equal(resultado.habitaciones[0].totalMuestra, 270000);
  assert.ok(resultado.habitaciones.every((habitacion) => habitacion.capacidad >= 3));
});

test('el escenario sin cupo es solo un fixture, con extremos [entrada, salida)', () => {
  const ejemplo = fechasEjemplo('2027-01-01'); // 8 al 10
  assert.deepEqual(ejemplo, { entrada: '2027-01-08', salida: '2027-01-10' });
  assert.equal(buscarMuestra({ ...ejemplo, personas: 2 }, '2027-01-01').habitaciones.length, 0);
  assert.equal(buscarMuestra({ entrada: '2027-01-07', salida: '2027-01-08', personas: 2 }, '2027-01-01').habitaciones.length, 4);
  assert.equal(buscarMuestra({ entrada: '2027-01-10', salida: '2027-01-11', personas: 2 }, '2027-01-01').habitaciones.length, 4);
});
