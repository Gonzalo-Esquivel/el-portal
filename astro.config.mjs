import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

// TODO(dato): reemplazar por el dominio real cuando el hotel lo confirme.
export default defineConfig({
  site: 'https://elportal.example',
  // Las páginas públicas de esta etapa se prerenderizan; las rutas de API
  // y el panel usarán renderizado en el servidor (prerender = false).
  output: 'server',
  session: false,
  adapter: cloudflare({ imageService: 'compile' }),
});
