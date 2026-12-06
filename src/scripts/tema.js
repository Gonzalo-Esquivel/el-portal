const CLAVE_TEMA = 'tema';
const raiz = document.documentElement;
const boton = document.querySelector('[data-conmutador-tema]');
const preferenciaSistema = window.matchMedia('(prefers-color-scheme: dark)');

function leerTemaGuardado() {
  try {
    const guardado = localStorage.getItem(CLAVE_TEMA);
    return guardado === 'claro' || guardado === 'oscuro' ? guardado : null;
  } catch (error) {
    return null;
  }
}

function temaDelSistema() {
  return preferenciaSistema.matches ? 'oscuro' : 'claro';
}

function actualizarBoton(tema) {
  if (!boton) return;

  const esOscuro = tema === 'oscuro';
  const etiqueta = esOscuro ? boton.dataset.etiquetaClaro : boton.dataset.etiquetaOscuro;

  boton.setAttribute('aria-pressed', String(esOscuro));
  if (etiqueta) {
    boton.setAttribute('aria-label', etiqueta);
    boton.setAttribute('title', etiqueta);
  }

  const metaTema = document.querySelector('meta[name="theme-color"]');
  if (metaTema) {
    const fondo = getComputedStyle(raiz).getPropertyValue('--fondo').trim();
    if (fondo) metaTema.setAttribute('content', fondo);
  }
}

function aplicarTema(tema, persistir) {
  raiz.dataset.theme = tema;

  if (persistir) {
    try {
      localStorage.setItem(CLAVE_TEMA, tema);
    } catch (error) {
      // Sin almacenamiento el tema sigue funcionando durante la visita.
    }
  }

  actualizarBoton(tema);
}

// El script inline del <head> ya resolvió el tema inicial.
aplicarTema(raiz.dataset.theme === 'oscuro' ? 'oscuro' : 'claro', false);

boton?.addEventListener('click', () => {
  const actual = raiz.dataset.theme === 'oscuro' ? 'oscuro' : 'claro';
  aplicarTema(actual === 'oscuro' ? 'claro' : 'oscuro', true);
});

// Si no hay elección guardada, acompañar el cambio del sistema.
preferenciaSistema.addEventListener('change', () => {
  if (!leerTemaGuardado()) {
    aplicarTema(temaDelSistema(), false);
  }
});

// Mantener sincronizadas dos pestañas abiertas del sitio.
window.addEventListener('storage', (evento) => {
  if (evento.key !== CLAVE_TEMA) return;
  if (evento.newValue === 'claro' || evento.newValue === 'oscuro') {
    aplicarTema(evento.newValue, false);
  }
});
