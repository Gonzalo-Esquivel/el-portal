# Instrucciones del proyecto de reservas de Humahuaca

Leé `PLAN_PORTAL.md` en la raíz para entender el circuito del hotel y ubicá la etapa que indique Gonzalo. Si la tarea modifica una regla de negocio acordada, hacé visible la decisión y actualizá el plan y sus pruebas junto con el cambio.

## Herramientas y estructura

- Usá Astro y JavaScript, componentes `.astro` con HTML y estilos CSS. La portada y las fotos pueden ser estáticas. Las rutas de disponibilidad, solicitudes y recepción trabajan con datos actuales en el servidor.
- Concentrá los accesos a datos y las validaciones de negocio en `src/lib/servidor/`. Las rutas HTTP viven en `src/pages/api/`. Usá PostgreSQL y Supabase Auth, con el adaptador `@astrojs/cloudflare` para el despliegue en Workers.
- Guardá los cambios del esquema como migraciones SQL en `supabase/migrations/`. En desarrollo y pruebas usá habitaciones y contactos ficticios. En Git versioná ejemplos de configuración con valores vacíos. Guardá los secretos en el entorno del servidor.

## Reglas de reserva

- Usá `habitacion_id`, `entrada`, `salida` y `personas` en el formulario y en la interfaz pública de las rutas. Si la tarifa cambió entre la consulta y el envío, mostrá el nuevo total y pedí al huésped que lo acepte antes de guardar.
- Una reserva corresponde a una habitación física. La estadía incluye la fecha de entrada y termina antes de la noche de la fecha de salida. Validá habitación activa, fechas, cantidad de personas y capacidad en el servidor. Usá fechas locales de calendario.
- La solicitud pública entra como `pendiente`. El huésped recibe el mensaje «Solicitud recibida» y una referencia. El personal autorizado puede pasarla a `confirmada` o `cancelada`, y puede cancelar una confirmada. Solo el estado `confirmada` ocupa noches.
- La base garantiza que dos confirmadas de la misma habitación jamás compartan una noche, incluso si se actualizan a la vez. Al fallar una confirmación por conflicto, conservá la solicitud y mostrale a recepción que la habitación se ocupó.
- Reconocé los reintentos de un mismo envío. El servidor calcula el total en ARS a partir de la tarifa guardada y conserva en la reserva el total acordado. El hotel también carga las reservas telefónicas en el mismo inventario.
- El público puede buscar disponibilidad y enviar solicitudes pendientes. Para listar contactos o confirmar y cancelar, verificá sesión y rol de recepción. Aplicá permisos en Supabase a las tablas y operaciones expuestas.

## Entrega de cada tarea

Trabajá sobre el resultado específico pedido, respetá los nombres y patrones que ya existan y explicá en español cómo verificar el cambio. Usá los comandos definidos en `package.json`. Para cambios de inventario, probá noches superpuestas, nueva entrada el día de salida, cancelación y confirmaciones concurrentes. Para cambios al formulario, probá reenvío y fallos de red. Indicá qué verificaste, qué quedó pendiente y dónde retomarlo.
