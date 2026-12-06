# El Portal · Hotel, Spa y Restaurante en la Quebrada de Humahuaca

Plan de producto y desarrollo · Borrador para revisar · Diciembre de 2026

> Documento único de planificación. Conserva el circuito de reservas y la restricción de exclusión en PostgreSQL que definía la primera versión del plan, más las reglas de `AGENTS.md`. Cuando una decisión cambie, se actualizan este plan, `AGENTS.md` y las pruebas en el mismo cambio.

---

## 1. Qué es El Portal

El Portal es un hotel en la Quebrada de Humahuaca con dos servicios que también atienden al público que está de paso: un restaurante regional y un spa. La web tiene que servir a dos visitantes distintos sin confundirlos:

| Visitante | Qué busca | Qué tiene que encontrar en menos de un minuto |
|---|---|---|
| **Huésped** | Dormir en la quebrada | Disponibilidad por fechas y personas, tipos de habitación, precio total y un formulario corto |
| **Visitante de paso** | Merendar o un turno de spa | Horarios, menú, servicios, precios y reserva de turno |
| **Recepción** | Operar el día | Solicitudes nuevas, calendario de ocupación, confirmar, cancelar, cargar ventas telefónicas |
| **Administración** | Mantener el sitio | Editar habitaciones, precios, menú, fotos y textos en tres idiomas |

La portada no puede ser solo un buscador de habitaciones: el que entra a merendar se va si lo primero que ve es "elegí tu entrada y salida". La solución es una portada con dos caminos claros y el buscador de alojamiento visible arriba, sin ocupar toda la pantalla.

**Promesa al huésped:** solicitud en menos de dos minutos, respuesta de recepción en 24 horas hábiles, sin pago online y sin registro de cuenta.

---

## 2. Alcance

### Versión 1 (lo que se construye)

- Portada con buscador de alojamiento, accesos a Spa y Restaurante, ubicación y contacto.
- Cuatro tipos de habitación con ficha propia, fotos, capacidad, amenities y precio.
- Búsqueda de disponibilidad real por fechas y cantidad de personas.
- Solicitud de reserva pendiente con referencia, sin pago y sin cuenta.
- Consulta de la propia solicitud con referencia + email.
- Reserva online de turnos de spa.
- Reserva online de mesas de restaurante por franja horaria.
- Panel de recepción: solicitudes, confirmación, cancelación, carga telefónica, conflictos.
- Panel de administración: habitaciones, precios, servicios, menú, fotos y textos en ES/EN/PT.
- Modo claro y oscuro, responsive, accesible.
- Tres idiomas con URL propia.
- Mapa embebido de Google y botón para abrir en Maps.
- Avisos de solicitud nueva por panel y email; WhatsApp con mensaje predefinido.

### Después de la versión 1 (no ahora)

- Pago online o seña con Mercado Pago.
- Cuentas de huésped, historial y favoritos.
- Cancelación o reprogramación online por parte del huésped.
- API oficial de WhatsApp Business.
- Facturación electrónica desde el sistema.
- Programa de fidelidad, códigos de descuento y paquetes.
- Integración automática con Booking/Airbnb (channel manager).
- Pedidos de comida a la habitación.
- Lista de espera y sugerencias automáticas de fechas alternativas.

### Fuera del proyecto

- Motor de reservas para terceros.
- App móvil nativa.
- Gestión de housekeeping, caja o stock.

---

## 3. Decisiones cerradas

| Tema | Decisión |
|---|---|
| Stack | Astro + HTML + CSS + JavaScript. Sin framework de UI. |
| Datos | PostgreSQL en Supabase, Auth de Supabase, RLS. |
| Despliegue | Cloudflare Workers con `@astrojs/cloudflare`. |
| Pago | Ninguno online. Se coordina en recepción. |
| Confirmación | Manual por recepción. La solicitud nace `pendiente`. |
| Tarifas | Fija por tipo de habitación, en ARS, con desayuno incluido. |
| Idiomas | Español (raíz), inglés (`/en/`), portugués (`/pt/`). |
| Contenido | Editable por el personal desde el panel. |
| Huésped | Sin cuenta. Consulta con referencia + email. |
| Mapa | Embed de Google sin API key + enlace a Maps. |
| Tema | Claro/oscuro con preferencia del sistema y conmutador manual. |
| Avisos | Panel + email + WhatsApp con mensaje predefinido. |

**Valores provisorios** (se reemplazan cuando el hotel confirme):

- 4 tipos: Doble Quebrada (2 personas, 3 unidades), Doble Cardón (2, 2), Triple Humahuaca (3, 2), Suite Cerro (4, 1).
- Precios de ejemplo: 95.000 / 105.000 / 135.000 / 180.000 ARS por noche.
- Check-in 14:00, check-out 10:00.
- Cancelación sin cargo hasta 48 h antes; después se cobra la primera noche.
- Spa: turnos de 60 minutos, cupo por sala, sin seña.
- Restaurante: turnos de 90 minutos, merienda de 16:00 a 19:00 y cena de 20:00 a 23:00.

Todo valor provisorio está marcado con `TODO(dato)` en el código y en este documento.

---

## 4. Identidad visual

### Nombre

**El Portal** — «El Portal · Hotel, Spa y Restaurante». Para SEO local, el título de la portada incluye «Humahuaca, Jujuy».

### Paleta

Tokens semánticos; los componentes nunca usan colores literales.

| Token | Claro | Oscuro | Uso |
|---|---|---|---|
| `--fondo` | `#F5EBDD` | `#171310` | Fondo general |
| `--superficie` | `#FFF9F0` | `#241E19` | Tarjetas y formularios |
| `--texto` | `#2A211A` | `#F2E8D8` | Texto principal |
| `--texto-suave` | `#6B5A4A` | `#B9A894` | Texto secundario |
| `--primario` | `#B5542D` | `#E0895F` | CTA y enlaces |
| `--primario-texto` | `#FFFFFF` | `#1A120D` | Texto sobre primario |
| `--acento` | `#4E6B51` | `#8FAE8F` | Spa y naturaleza |
| `--acento-2` | `#2E6E8E` | `#7FB3CC` | Restaurante y agua |
| `--borde` | `#E2D3BE` | `#3A3128` | Bordes y separadores |
| `--error` | `#A33224` | `#F0A090` | Errores |
| `--exito` | `#3E6B47` | `#9CC9A5` | Confirmaciones |

Validar contraste AA (4,5:1 en texto normal) en ambos temas antes de cerrar. El terracota claro sobre fondo oscuro tiende a fallar si se usa como texto: usarlo como fondo o borde, no como color de párrafo.

### Tipografía

- Títulos: una serif con carácter (ej. *Fraunces* o *Lora*), autohospedada con `font-display: swap`.
- Texto: una sans legible (ej. *Inter* o *Source Sans 3*).
- Máximo dos familias y tres pesos para no cargar de más.

### Estilo

Fotografía grande, bordes suaves, mucho aire, texturas de adobe sutiles. Nada de degradados brillantes ni sombras duras. Las fotos de la quebrada son el protagonista; la interfaz no compite con ellas.

### Tema

- Script inline mínimo en el `<head>` que lee `localStorage` y, si no hay elección, `prefers-color-scheme`.
- `data-theme="claro|oscuro"` en `<html>`.
- El conmutador es un `<button>` con `aria-pressed` y texto accesible.
- Sin flash de tema incorrecto: el script corre antes de pintar.

---

## 5. Experiencia de uso

### Portada

1. Encabezado con logo, navegación (Alojamiento, Habitaciones, Spa, Restaurante, Ubicación) y selector de idioma + tema.
2. Hero con foto de la quebrada y el buscador de alojamiento encima: entrada, salida, personas, botón «Ver disponibilidad».
3. Dos tarjetas grandes: **Dormir en El Portal** y **Spa y Restaurante**.
4. Tipos de habitación en tarjetas con precio «desde».
5. Bloque de spa y restaurante con horarios y CTA de reserva.
6. Ubicación con mapa embebido, dirección, cómo llegar y WhatsApp.
7. Pie con datos fiscales, políticas, redes y créditos.

### Recorrido de reserva de habitación

1. `/alojamiento` — el huésped elige fechas y personas. El navegador valida formato; el servidor valida reglas.
2. Resultado — tarjetas de tipos con unidades libres y total en ARS. Si no hay nada, mensaje claro + WhatsApp + sugerencia de fechas cercanas.
3. `/alojamiento/[tipo]` — ficha con fotos, amenities y formulario de solicitud.
4. Formulario — nombre, email, teléfono/WhatsApp, personas, comentarios, aceptación de políticas. Muestra el total que se va a guardar.
5. Confirmación — «Solicitud recibida», referencia corta, qué pasa ahora, enlace para consultar y botón de WhatsApp.
6. `/mi-solicitud` — referencia + email. Muestra estado, fechas, total y contacto del hotel.

### Recorrido de spa y restaurante

- `/spa` — servicios, duración, precio, fotos, horarios y reserva de turno.
- `/restaurante` — menú por categorías, alérgenos, horarios y reserva de mesa por franja.
- Ambos comparten el mismo patrón: elegir servicio o mesa, elegir día y horario disponible, dejar datos, confirmar.
- Los turnos de spa y las mesas tienen confirmación automática si el cupo existe, porque no dependen de una decisión humana. Si el hotel prefiere revisarlos, se cambia a `pendiente` con una bandera de configuración.

### Panel de recepción

- Inicio con lo urgente: solicitudes pendientes, llegadas de hoy, salidas de hoy, conflictos.
- Lista de reservas con filtros por estado, fecha y tipo.
- Detalle con acciones: confirmar, cancelar, contactar, copiar referencia.
- Carga telefónica: mismo formulario público, con origen `telefono` y sin enviar emails al huésped.
- Al confirmar y chocar con otra confirmada: mensaje «esa habitación se ocupó», la solicitud sigue pendiente y se ofrece moverla a otra unidad libre.

### Panel de administración

- Habitaciones: tipos, unidades, capacidad, precio, estado, fotos, textos por idioma.
- Spa: servicios, duración, precio, salas, horarios, días cerrados.
- Restaurante: categorías, platos, alérgenos, precios, mesas, franjas.
- Contenido general: portada, textos institucionales, datos de contacto, políticas.
- Usuarios: alta y baja de personal, rol asignado.
- Todo formulario con pestañas ES/EN/PT y vista previa.

---

## 6. Idiomas

- Español en `/`, inglés en `/en/`, portugués en `/pt/`.
- Rutas espejo: `/habitaciones`, `/en/rooms`, `/pt/quartos`. Las rutas traducidas ayudan al SEO; si complica, se mantienen iguales en los tres idiomas y se traduce solo el contenido.
- `hreflang` recíproco en cada página, más `x-default` apuntando al español.
- Selector con **nombres de idioma**, no banderas: «Español · English · Português». Una bandera representa un país, no una lengua.
- Primera visita: se respeta `Accept-Language`; después manda la elección guardada.
- El formulario guarda el idioma en que se completó, para que recepción responda en ese idioma.
- Fechas con `America/Argentina/Jujuy`, moneda ARS, formato según idioma.
- Textos de interfaz en archivos de traducción; contenido de base en tablas de textos por idioma.
- Si falta una traducción, se muestra español con un aviso discreto. Nunca una página mezclada sin avisar.
- El panel de administración queda en español.

---

## 7. Arquitectura

```
Navegador
   │  HTML estático + islas de JS
   ▼
Astro en Cloudflare Workers
   ├── src/pages/            páginas públicas y /admin
   ├── src/pages/api/        rutas HTTP
   ├── src/lib/servidor/     reglas de negocio, validación, acceso a datos
   └── src/components/       .astro reutilizables
   │
   ├── Supabase (PostgreSQL + Auth + Storage)
   └── Resend (email transaccional)
```

### Capas

`ruta HTTP` → `validación` → `servicio` → `repositorio` → `Supabase`

- **Ruta**: lee la petición, llama al servicio, traduce el resultado a HTTP. No tiene reglas de negocio.
- **Validación**: esquemas de entrada, tipos, límites. Un solo lugar por formulario.
- **Servicio**: disponibilidad, tarifas, estados, permisos. Funciones puras donde se pueda.
- **Repositorio**: consultas a Supabase. Ninguna consulta SQL fuera de acá.

Patrones que sí se usan: repositorio, servicio, máquina de estados de la reserva, idempotencia, estrategia de tarifas, tokens de diseño. No se usa Clean Architecture completa ni DDD: es estructura de más para este tamaño.

### Estructura de carpetas

```
src/
  components/        tarjetas, formularios, buscador, conmutador de tema
  layouts/           base, público, admin
  pages/
    index.astro
    alojamiento/     búsqueda, ficha, solicitud, confirmación
    spa/             servicios y reserva de turno
    restaurante/     menú y reserva de mesa
    mi-solicitud.astro
    admin/           acceso, recepción, contenido, usuarios
    api/             disponibilidad, solicitudes, turnos, mesas, admin
  lib/
    servidor/        supabase, disponibilidad, reservas, spa, restaurante, auth, email
    validacion/      esquemas compartidos
    i18n/            textos y utilidades
  styles/            tokens, base, componentes
  middleware.ts      sesión, rol y locale
supabase/migrations/ SQL numerado
tests/               unitarios, integración y SQL
```

---

## 8. Modelo de datos

### Núcleo de alojamiento

| Tabla | Campos principales |
|---|---|
| `tipos_habitacion` | `id`, `slug`, `capacidad`, `precio_noche`, `activo`, `orden` |
| `tipo_habitacion_textos` | `tipo_id`, `idioma`, `nombre`, `descripcion`, `amenities` |
| `habitaciones` | `id`, `tipo_id`, `nombre_interno`, `activo` — una fila por unidad física |
| `habitacion_fotos` | `id`, `tipo_id`, `url`, `alt`, `orden` |
| `reservas` | `id`, `referencia`, `habitacion_id`, `entrada`, `salida`, `personas`, `nombre`, `email`, `telefono`, `estado`, `total`, `moneda`, `origen`, `idioma`, `clave_envio`, `creada_en`, `confirmada_en`, `cancelada_en` |

### Servicios

| Tabla | Campos principales |
|---|---|
| `spa_servicios` | `id`, `slug`, `duracion_min`, `precio`, `activo` |
| `spa_servicio_textos` | `servicio_id`, `idioma`, `nombre`, `descripcion` |
| `spa_salas` | `id`, `nombre`, `activo` |
| `spa_turnos` | `id`, `referencia`, `servicio_id`, `sala_id`, `inicio`, `fin`, `nombre`, `email`, `telefono`, `estado`, `clave_envio` |
| `restaurante_mesas` | `id`, `nombre`, `capacidad`, `activo` |
| `restaurante_franjas` | `id`, `hora_inicio`, `hora_fin`, `activo` |
| `restaurante_reservas` | `id`, `referencia`, `mesa_id`, `fecha`, `franja_id`, `personas`, `nombre`, `email`, `telefono`, `estado`, `clave_envio` |
| `menu_categorias` | `id`, `slug`, `orden`, `activo` |
| `menu_categoria_textos` | `categoria_id`, `idioma`, `nombre` |
| `menu_platos` | `id`, `categoria_id`, `precio`, `alergenos`, `activo`, `orden` |
| `menu_plato_textos` | `plato_id`, `idioma`, `nombre`, `descripcion` |

### Contenido y personal

| Tabla | Campos principales |
|---|---|
| `contenido` | `clave`, `idioma`, `titulo`, `cuerpo` — textos institucionales y legales |
| `personal` | `user_id` (Auth), `nombre`, `rol`, `activo` |
| `registro_auditoria` | `id`, `user_id`, `accion`, `entidad`, `entidad_id`, `detalle`, `creada_en` |

### Reglas en la base

**Ocupación de habitaciones.** Una noche se cuenta por su fecha de inicio; `[entrada, salida)`. Solo `confirmada` ocupa.

```sql
create extension if not exists btree_gist;

alter table reservas
  add constraint reservas_sin_solape
  exclude using gist (
    habitacion_id with =,
    daterange(entrada, salida, '[)') with &&
  ) where (estado = 'confirmada');
```

**Turnos de spa.** Un recurso no puede tener dos turnos superpuestos.

```sql
alter table spa_turnos
  add constraint spa_sin_solape
  exclude using gist (
    sala_id with =,
    tstzrange(inicio, fin, '[)') with &&
  ) where (estado = 'confirmado');
```

**Mesas de restaurante.** Una mesa ocupa una franja por fecha.

```sql
alter table restaurante_reservas
  add constraint mesa_franja_unica
  unique (mesa_id, fecha, franja_id);
```

**Idempotencia.** `clave_envio` única por tabla de reservas. Un reintento devuelve la misma fila, no crea otra.

**Importes.** `numeric(12,2)` en ARS, calculado en el servidor desde el precio guardado al momento de la solicitud. El total acordado se conserva aunque cambie la tarifa.

**Estados.** `pendiente → confirmada → cancelada`. Una cancelación conserva la fila y libera las noches. No se borra nunca una reserva.

---

## 9. Rutas

### Públicas

| Ruta | Qué hace |
|---|---|
| `GET /` | Portada |
| `GET /alojamiento` | Buscador y resultados |
| `GET /habitaciones/[tipo]` | Ficha del tipo |
| `POST /api/disponibilidad` | Consulta por fechas y personas |
| `POST /api/solicitudes` | Crea solicitud pendiente idempotente |
| `GET /mi-solicitud` | Consulta con referencia + email |
| `GET /spa` · `POST /api/spa/turnos` | Servicios y reserva de turno |
| `GET /restaurante` · `POST /api/restaurante/reservas` | Menú y reserva de mesa |
| `GET /en/*` · `GET /pt/*` | Versiones en inglés y portugués |

### Administración

| Ruta | Rol |
|---|---|
| `GET /admin/acceso` | Público (login) |
| `GET /admin` | recepcion |
| `GET /admin/reservas` · `PATCH /api/admin/reservas/[id]` | recepcion |
| `GET /admin/spa` · `GET /admin/restaurante` | recepcion |
| `GET /admin/contenido` · `PATCH /api/admin/contenido` | admin |
| `GET /admin/habitaciones` · `PATCH /api/admin/habitaciones` | admin |
| `GET /admin/usuarios` · `POST /api/admin/usuarios` | admin |

Las rutas dinámicas llevan `export const prerender = false`.

---

## 10. Seguridad y privacidad

**Principio:** la interfaz no protege nada. Todo se verifica en el servidor y en la base.

- **Sin registro público** de personal. Las cuentas las crea la administración. El primer usuario se crea a mano en Supabase.
- Rol guardado en `personal.rol` (o `app_metadata`), **nunca** en `user_metadata`, que el usuario puede editar.
- Middleware de Astro que exige sesión y rol en cada ruta de `/admin` y en cada API de administración.
- **RLS activado en todas las tablas expuestas.** El público:
  - lee tipos, fotos, servicios, menú y contenido activo;
  - inserta solicitudes y turnos solo con estado inicial y `clave_envio`;
  - no lee nombres, emails ni teléfonos de nadie;
  - no puede confirmar ni cancelar.
- La `service_role` key solo existe en el servidor. El navegador usa la clave publicable.
- Fechas, capacidad y precios se recalculan en el servidor; nunca se confía en el total del formulario.
- **Turnstile** en formularios públicos y límite de envíos por IP y por email.
- Cookies de sesión `httpOnly`, `secure`, `sameSite=lax`. MFA opcional para admin.
- Registro de auditoría de confirmaciones, cancelaciones y cambios de contenido.
- Emails transaccionales desde el dominio verificado, con enlace de consulta, sin datos sensibles innecesarios.
- Política de privacidad según Ley 25.326, con finalidad, plazo de conservación y forma de pedir baja.
- Sin analítica de terceros al inicio; si se agrega, con consentimiento previo.

---

## 11. SEO local

- Páginas estáticas y rápidas. Objetivo: Core Web Vitals en verde en móvil.
- Un `h1` por página, títulos y descripciones únicos por idioma.
- JSON-LD: `Hotel` / `LodgingBusiness`, `HotelRoom` por tipo, `Restaurant`, `DaySpa`, con dirección, `geo`, horarios, rango de precios y `sameAs`.
- `sitemap.xml` y `robots.txt` generados, con las tres versiones de idioma.
- Open Graph y Twitter Card con fotos reales.
- Contenido local: «hotel en Humahuaca», «spa en la Quebrada», «restaurante regional», atractivos cercanos.
- Google Business Profile del hotel, del restaurante y del spa, con el mismo nombre, dirección y teléfono (NAP consistente).
- Fotos con `alt` descriptivo y peso optimizado; `width` y `height` para evitar saltos.
- Recién si se suman más idiomas, se amplía `hreflang`.

---

## 12. Fases y criterios de aceptación

| Fase | Qué se hace | Terminada cuando |
|---|---|---|
| **0 · Datos del hotel** | Reemplazar los `TODO(dato)`: tipos, unidades, precios, contacto, menu, spa, políticas | Recepción puede recorrer en papel una reserva web, una telefónica y una cancelación, y decir qué noches quedan libres |
| **1 · Base del proyecto** | Astro, Cloudflare, Supabase, tokens, layout, tema, i18n | La portada vacía compila, cambia de tema sin flash y navega en ES/EN/PT |
| **2 · Interfaz pública** | Portada, habitaciones, spa, restaurante, ubicación, con datos ficticios | En el celular se completa el recorrido visual y hay mensajes para fecha inválida y sin disponibilidad. La demo está identificada como tal |
| **3 · Datos y búsqueda** | Migraciones, RLS, disponibilidad real | Cambiar una capacidad o cargar una ocupación cambia el resultado sin recompilar |
| **4 · Solicitud** | Envío idempotente, total en servidor, referencia, consulta | Doble clic y reintento dejan una sola fila. Un fallo nunca muestra éxito falso |
| **5 · Recepción** | Login, listado, confirmar, cancelar, carga telefónica, auditoría | Dos confirmaciones simultáneas dejan una sola confirmada. Cancelar libera la noche |
| **6 · Spa y restaurante** | Turnos, mesas, cupos, panel | No se puede reservar dos veces el mismo recurso en el mismo horario |
| **7 · Contenido** | Panel de administración con ES/EN/PT | El personal cambia un precio y una foto sin tocar código |
| **8 · Piloto** | Emails, Turnstile, backups, despliegue | El circuito funciona con la PC apagada y se probó una restauración |
| **9 · Apertura** | Dominio, Google Business, capacitación, manual | Recepción opera sola y conoce el canal alternativo si la web falla |

---

## 13. Pruebas obligatorias

**Inventario**

- Noches superpuestas: 10–12 y 11–13 no pueden confirmarse en la misma unidad.
- Nueva entrada el día de salida: 10–12 y 12–14 sí pueden.
- Cancelación libera las noches.
- Dos confirmaciones concurrentes: una gana, la otra recibe conflicto.
- Personas por encima de la capacidad: rechazado.
- Fechas invertidas o iguales: rechazado.
- Habitación inactiva: no aparece ni se puede reservar.
- Tarifa cambiada entre búsqueda y envío: se muestra el nuevo total y se pide aceptación.

**Formulario**

- Doble clic: una sola solicitud.
- Pérdida de conexión y reintento: misma referencia.
- Falla del servidor: mensaje de error, nunca confirmación falsa.
- Email inválido y campos vacíos: mensajes claros y accesibles.

**Spa y restaurante**

- Dos turnos del mismo recurso a la misma hora: solo uno.
- Turno fuera de horario o en día cerrado: rechazado.
- Mesa con más personas que su capacidad: rechazado.
- Cancelación libera la franja.

**Seguridad**

- Visitante sin sesión no accede a `/admin` ni a las APIs de administración.
- Recepción no puede editar contenido ni usuarios.
- El público no puede leer contactos ni cambiar estados.
- Un reintento con otra `clave_envio` y mismos datos no duplica.

**Interfaz**

- Teclado completo, foco visible, contraste AA en ambos temas.
- `prefers-reduced-motion` respetado.
- Sin desbordes horizontales entre 320 px y 1440 px.
- Cambio de tema sin flash y persistente.

**Datos**

- Exportación y restauración probadas en una base de prueba.

---

## 14. Costos y operación

| Concepto | Costo estimado |
|---|---|
| Dominio | pago anual, a definir |
| Supabase | gratis al inicio; el plan pago si supera 500 MB o se quiere evitar la pausa por inactividad |
| Cloudflare Workers | gratis dentro de las cuotas |
| Resend | gratis hasta el límite diario |
| WhatsApp API | no se usa en v1 |
| Fotos y textos | a definir si se contrata |

Decisiones operativas pendientes:

- Quién paga las cuentas y con qué tarjeta.
- Quién es el contacto técnico y quién cubre vacaciones.
- Frecuencia de exportación de datos y dónde se guardan.
- Manual de una página para recepción.
- Canal alternativo si la web no responde: teléfono y WhatsApp directo.

---

## 15. Riesgos

| Riesgo | Mitigación |
|---|---|
| Sobreventa por ventas en Booking/Airbnb/WhatsApp | Recepción bloquea manualmente; a futuro, channel manager |
| El plan gratuito de Supabase se pausa | Exportaciones periódicas y plan pago cuando el hotel dependa del sistema |
| El personal no carga las reservas telefónicas | Capacitación y una sola fuente de verdad: el panel |
| Emails que caen en spam | Dominio verificado, SPF/DKIM, remitente real |
| Traducciones desactualizadas | Aviso visible cuando falta un idioma; revisión antes de publicar |
| Fotos provisorias que quedan | Lista de fotos pendientes en la fase 0 |
| Pocas solicitudes y mucha expectativa | Medir consultas, no solo reservas; el sitio sirve aunque el teléfono cierre la venta |
| Dependencia de una sola persona | Documentación en el repo y `AGENTS.md` actualizado |

---

## 16. Datos que faltan (`TODO(dato)`)

- [ ] Nombres, capacidad y unidades reales de los 4 tipos
- [ ] Precios por noche y qué incluyen
- [ ] Dirección exacta y enlace de Google Maps
- [ ] WhatsApp, email y teléfono
- [ ] Dominio y si ya existe Google Business Profile
- [ ] Horarios de restaurante, menú y precios
- [ ] Servicios de spa, duración y precios
- [ ] Cantidad de mesas y de salas de spa
- [ ] Política de cancelación y seña definitiva
- [ ] Check-in, check-out, mascotas y menores
- [ ] Datos fiscales y habilitación para el pie de página
- [ ] Logo y fotos reales
- [ ] Quién mantiene el sitio y quién paga las cuentas

---

## 17. Cómo retomar con otro modelo

Compartí siempre: el objetivo, el último commit, los archivos tocados y la prueba pendiente. Para arrancar una sesión nueva:

> Leé `AGENTS.md` y `PLAN_PORTAL.md`. Estamos en la fase **N**. La última tarea fue **…** y quedó pendiente **…**. Trabajá solo en eso, respetá los nombres de campos y las reglas de la base, y al terminar decime qué archivos tocaste, cómo probarlo y qué quedó pendiente.

Reglas de trabajo:

- Un agente edita una tarea por vez.
- Revisar con `git diff` y `git status` antes de cada commit.
- Probar el caso concreto antes de dar la tarea por terminada.
- Si cambia una regla de negocio, actualizar este plan y las pruebas en el mismo cambio.

---

## Anexo · Primer día en la PC

### Organizar la PC

| Lugar | Qué hacés ahí | Ejemplo |
|---|---|---|
| Herdr | Un espacio para la carpeta del proyecto, dividido en paneles. | Conservás a la vista el agente y la salida del servidor. |
| Panel 1 · OpenCode | Un agente principal, en español, una tarea por vez. | «Agregá el buscador y probalo a 360 px». |
| Panel 2 · PowerShell | Servidor local de Astro. | `npm run dev`. Abrís la dirección que imprime. |
| Panel 3 · PowerShell | Pruebas y versiones. | `git status`, `git diff`, `npm run build`. |
| Codex CLI, opcional | Segunda lectura de un cambio concreto. | `/review` sobre los cambios locales antes del commit. |

Git guarda versiones en la PC; GitHub una copia remota. En producción el navegador del hotel habla con la app publicada y tu PC puede estar apagada.

### Crear el proyecto

Con Node.js LTS instalado, desde la carpeta del proyecto:

```powershell
npm create astro@latest .
npm install
```

Elegí plantilla mínima, JavaScript sin TypeScript, dependencias y Git. Después, cuando llegue la fase 3:

```powershell
npx astro add cloudflare
npm install @supabase/supabase-js
```

Y en la fase de acceso privado:

```powershell
npm install @supabase/ssr
```

`npm run dev` levanta el sitio; `npm run build` comprueba que compile. Las rutas dinámicas llevan `export const prerender = false`. En Workers, las credenciales van como secretos del entorno, nunca en el repo.

### Datos de prueba del inventario

Precargá la Doble Norte ocupada del 10 al 12 y la Doble Sur libre.

- Búsqueda del 11 al 13 para dos personas: solo aparece la Sur.
- Búsqueda del 12 al 13: pueden aparecer las dos (la Sur queda libre desde el 12).
- Si la Sur admite dos personas, una búsqueda para tres la excluye.
- Una reserva del 10 al 12 y otra del 12 al 14 en la misma unidad son válidas: la noche del 12 pertenece a la segunda.

Estos mismos datos sirven como prueba para cualquier modelo que trabaje en el proyecto.

### Mantener el criterio

Vos decidís qué necesita el hotel y qué cambio entra. Para cada tarea indicá el comportamiento esperado y un ejemplo que lo demuestre. Dejá que un solo agente edite esa tarea y revisá el resultado antes del commit.

Para retomar con otro modelo, compartí el objetivo, el último commit, los archivos modificados y la prueba pendiente.
