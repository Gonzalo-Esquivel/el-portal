import { fechaLocal, milisegundosFecha } from '../lib/demo/busqueda.js';
import { d } from '../lib/i18n/demo.js';

document.querySelectorAll('[data-simulador]').forEach((formulario) => {
  const dia = formulario.elements.namedItem('dia');
  const estado = formulario.parentElement.querySelector('[data-estado-simulador]');
  dia.min = fechaLocal();

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    if (!formulario.reportValidity()) return;

    const fecha = milisegundosFecha(dia.value);
    if (fecha === null || fecha < milisegundosFecha(fechaLocal())) {
      estado.textContent = d(formulario.dataset.lang, 'fechaError');
      estado.dataset.error = '';
      estado.hidden = false;
      dia.focus();
      return;
    }

    estado.removeAttribute('data-error');
    estado.textContent = d(
      formulario.dataset.lang,
      formulario.dataset.tipo === 'spa' ? 'spaExito' : 'restoExito',
    );
    estado.hidden = false;
  });
});
