function fechaLocalHoy() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, '0');
  const dia = String(hoy.getDate()).padStart(2, '0');
  return `${hoy.getFullYear()}-${mes}-${dia}`;
}

function mostrarEstado(estado, texto, tipo) {
  estado.textContent = texto;
  estado.dataset.tipo = tipo;
  estado.hidden = false;
}

document.querySelectorAll('[data-buscador]').forEach((formulario) => {
  const entrada = formulario.querySelector('[name="entrada"]');
  const salida = formulario.querySelector('[name="salida"]');
  const estado = formulario.querySelector('[data-estado]');

  if (!entrada || !salida || !estado) return;

  const hoy = fechaLocalHoy();
  entrada.min = hoy;
  salida.min = hoy;

  entrada.addEventListener('change', () => {
    salida.min = entrada.value || hoy;
    if (salida.value && entrada.value && salida.value <= entrada.value) {
      salida.value = '';
    }
    salida.removeAttribute('aria-invalid');
  });

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    if (!formulario.reportValidity()) return;

    if (entrada.value && salida.value && salida.value <= entrada.value) {
      salida.setAttribute('aria-invalid', 'true');
      mostrarEstado(estado, formulario.dataset.mensajeError, 'error');
      salida.focus();
      return;
    }

    formulario.querySelectorAll('[aria-invalid]').forEach((campo) => {
      campo.removeAttribute('aria-invalid');
    });
    mostrarEstado(estado, formulario.dataset.mensajeDemo, 'info');

    const destino = document.getElementById('habitaciones');
    if (destino) {
      const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      destino.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'start' });
    }
  });
});
