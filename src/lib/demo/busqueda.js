import { HABITACIONES } from './habitaciones.js';

// Estas funciones solo alimentan una MAQUETA local, no el inventario del hotel.
export function fechaLocal(date = new Date()) {
  const mes = String(date.getMonth() + 1).padStart(2, '0');
  const dia = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${mes}-${dia}`;
}

export function milisegundosFecha(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso ?? '')) return null;
  const [año, mes, dia] = iso.split('-').map(Number);
  const valor = Date.UTC(año, mes - 1, dia);
  const fecha = new Date(valor);
  return fecha.getUTCFullYear() === año &&
    fecha.getUTCMonth() === mes - 1 &&
    fecha.getUTCDate() === dia
    ? valor
    : null;
}

export function fechasEjemplo(hoy = fechaLocal()) {
  const base = milisegundosFecha(hoy);
  const dia = 86_400_000;
  return {
    entrada: new Date(base + 7 * dia).toISOString().slice(0, 10),
    salida: new Date(base + 9 * dia).toISOString().slice(0, 10),
  };
}

export function buscarMuestra({ entrada, salida, personas }, hoy = fechaLocal()) {
  const inicio = milisegundosFecha(entrada);
  const fin = milisegundosFecha(salida);
  const hoyMs = milisegundosFecha(hoy);
  const cantidad = Number(personas);

  if (
    inicio === null ||
    fin === null ||
    inicio < hoyMs ||
    fin <= inicio ||
    !Number.isInteger(cantidad) ||
    cantidad < 1 ||
    cantidad > 4
  ) {
    return { error: 'fechas' };
  }

  const ejemplo = fechasEjemplo(hoy);
  const ejemploInicio = milisegundosFecha(ejemplo.entrada);
  const ejemploFin = milisegundosFecha(ejemplo.salida);
  const sinCupo = inicio < ejemploFin && fin > ejemploInicio;
  const noches = (fin - inicio) / 86_400_000;

  return {
    noches,
    habitaciones: sinCupo
      ? []
      : HABITACIONES.filter((habitacion) => habitacion.capacidad >= cantidad).map(
          (habitacion) => ({
            ...habitacion,
            unidadesMuestra: habitacion.unidades,
            totalMuestra: habitacion.precioNoche * noches,
          }),
        ),
  };
}
