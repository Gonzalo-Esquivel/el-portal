// El contenido permanece visible sin JS o con movimiento reducido.
if (
  'IntersectionObserver' in window &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
  const elementos = document.querySelectorAll(
    '.caminos .camino, .cabecera-seccion, .rejilla-habitaciones > li, .servicio, .ubicacion__info, .ubicacion__mapa, [data-aparecer]',
  );
  document.documentElement.classList.add('animaciones-activas');
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue;
        entrada.target.classList.add('aparecio');
        observador.unobserve(entrada.target);
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px 40px 0px' },
  );
  elementos.forEach((elemento) => observador.observe(elemento));
}
