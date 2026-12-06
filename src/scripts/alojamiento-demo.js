import { buscarMuestra, fechaLocal, fechasEjemplo } from '../lib/demo/busqueda.js';
import { d } from '../lib/i18n/demo.js';
import { formatearPrecio } from '../lib/i18n/formato.js';
import { rutaHabitacion } from '../lib/i18n/rutas.js';

const formulario = document.querySelector('[data-busqueda-demo]');

if (formulario) {
  const lang = formulario.dataset.lang;
  const entrada = formulario.elements.namedItem('entrada');
  const salida = formulario.elements.namedItem('salida');
  const personas = formulario.elements.namedItem('personas');
  const estado = document.querySelector('[data-estado-busqueda]');
  const lista = document.querySelector('[data-resultados-demo]');
  const hoy = fechaLocal();

  entrada.min = hoy;
  salida.min = hoy;

  entrada.addEventListener('change', () => {
    salida.min = entrada.value || hoy;
  });

  function nodo(tag, texto, clase) {
    const elemento = document.createElement(tag);
    if (texto) elemento.textContent = texto;
    if (clase) elemento.className = clase;
    return elemento;
  }

  function mostrarMensaje(texto, error = false) {
    estado.textContent = texto;
    if (error) estado.dataset.error = '';
    else estado.removeAttribute('data-error');
  }

  function crearTarjeta(habitacion, noches) {
    const texto = habitacion.textos[lang] ?? habitacion.textos.es;
    const li = nodo('li');
    const articulo = nodo('article', null, 'demo-card');
    const imagen = nodo('img');
    imagen.src = habitacion.imagen;
    imagen.alt = texto.alt;
    imagen.width = 800;
    imagen.height = 600;
    const cuerpo = nodo('div', null, 'demo-card__body');
    const titulo = nodo('h3', texto.nombre);
    const descripcion = nodo('p', texto.descripcion);
    const unidades = nodo(
      'p',
      `${habitacion.unidadesMuestra} ${d(lang, 'unidadesEjemplo')}`,
    );
    const total = nodo('p');
    const importe = nodo('strong', formatearPrecio(habitacion.totalMuestra, lang));
    total.append(`${d(lang, 'totalEjemplo')}: `, importe, ` · ${noches} ${d(lang, 'noches')}`);

    const acciones = nodo('div', null, 'demo-card__acciones');
    const enlace = nodo('a', d(lang, 'detalle'), 'boton boton--fantasma');
    enlace.href = rutaHabitacion(lang, habitacion.slug);
    const simular = nodo('button', d(lang, 'simularSolicitud'), 'boton');
    simular.type = 'button';
    simular.addEventListener('click', () => {
      mostrarMensaje(`${texto.nombre} · ${d(lang, 'solicitudHecha')}`);
      estado.scrollIntoView({ block: 'nearest' });
      estado.focus();
    });
    acciones.append(enlace, simular);
    cuerpo.append(titulo, descripcion, unidades, total, acciones);
    articulo.append(imagen, cuerpo);
    li.append(articulo);
    return li;
  }

  function buscar(desplazar = false) {
    const resultado = buscarMuestra(
      { entrada: entrada.value, salida: salida.value, personas: personas.value },
      hoy,
    );
    lista.replaceChildren();

    if (resultado.error) {
      mostrarMensaje(d(lang, 'resultadoError'), true);
      return;
    }

    const parametros = new URLSearchParams({
      entrada: entrada.value,
      salida: salida.value,
      personas: personas.value,
    });
    history.replaceState(null, '', `${location.pathname}?${parametros}`);

    if (resultado.habitaciones.length === 0) {
      mostrarMensaje(d(lang, 'resultadoVacio'));
    } else {
      mostrarMensaje(
        `${d(lang, 'resultadoTitulo')}: ${resultado.noches} ${d(lang, 'noches')} · ${d(lang, 'aviso')}`,
      );
      lista.append(
        ...resultado.habitaciones.map((habitacion) =>
          crearTarjeta(habitacion, resultado.noches),
        ),
      );
    }

    if (desplazar) {
      document.getElementById('resultados')?.scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        block: 'start',
      });
    }
  }

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    buscar(true);
  });

  document.querySelector('[data-ejemplo-sin-cupo]')?.addEventListener('click', () => {
    const ejemplo = fechasEjemplo(hoy);
    entrada.value = ejemplo.entrada;
    salida.value = ejemplo.salida;
    personas.value = '2';
    buscar(true);
  });

  const parametros = new URLSearchParams(location.search);
  if (parametros.has('entrada') || parametros.has('salida')) {
    entrada.value = parametros.get('entrada') ?? '';
    salida.value = parametros.get('salida') ?? '';
    personas.value = parametros.get('personas') ?? '2';
    buscar();
  }
}
