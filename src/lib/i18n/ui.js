/**
 * Textos de interfaz en los tres idiomas del sitio.
 * Mantener las mismas claves en ES/EN/PT: `npm test` lo verifica.
 * El español es la base y el idioma de respaldo.
 */

export const IDIOMAS = ['es', 'en', 'pt'];

export const NOMBRES_IDIOMA = {
  es: 'Español',
  en: 'English',
  pt: 'Português',
};

export const RUTAS_INICIO = {
  es: '/',
  en: '/en/',
  pt: '/pt/',
};

export const LOCALES = {
  es: 'es-AR',
  en: 'en-US',
  pt: 'pt-BR',
};

export const ui = {
  es: {
    avisoDemo: 'Sitio de demostración · Datos ficticios',
    saltarContenido: 'Saltar al contenido',
    irAlInicio: 'Ir al inicio',
    marcaTagline: 'Hotel · Spa · Restaurante',
    navEtiqueta: 'Navegación principal',
    navAlojamiento: 'Alojamiento',
    navHabitaciones: 'Habitaciones',
    navServicios: 'Spa y restaurante',
    navUbicacion: 'Ubicación',
    idiomaEtiqueta: 'Idioma',
    temaEtiqueta: 'Tema',
    temaActivarOscuro: 'Activar tema oscuro',
    temaActivarClaro: 'Activar tema claro',

    metaTitulo: 'El Portal · Hotel, Spa y Restaurante en Humahuaca, Jujuy',
    metaDescripcion:
      'Hotel de adobe en la Quebrada de Humahuaca con spa y restaurante regional. Cuatro tipos de habitación, desayuno incluido y solicitud de reserva sin pago online.',

    heroEtiqueta: 'Quebrada de Humahuaca · Jujuy, Argentina',
    heroTitulo: 'Descansar en el corazón de la quebrada',
    heroTexto:
      'Un hotel de adobe entre cerros, a minutos de Humahuaca. Desayuno incluido, spa y cocina regional para huéspedes y visitantes.',
    heroFotoAlt: 'Ilustración de los cerros de la Quebrada de Humahuaca al atardecer',
    heroDato1: '4 tipos de habitación',
    heroDato2: 'Desayuno incluido',
    heroDato3: 'Sin pago online',

    buscadorTitulo: 'Buscá tu estadía',
    buscadorEtiqueta: 'Buscador de alojamiento',
    entrada: 'Entrada',
    salida: 'Salida',
    personas: 'Personas',
    personas1: '1 persona',
    personas2: '2 personas',
    personas3: '3 personas',
    personas4: '4 personas',
    verDisponibilidad: 'Ver disponibilidad',
    buscadorNota: 'Respondemos en 24 h hábiles. Sin pago online.',
    errorFechas: 'La salida tiene que ser posterior a la entrada.',
    demoBusqueda:
      'Esta demo todavía no consulta disponibilidad real. La búsqueda se conecta en la etapa 3; mientras tanto, podés ver los cuatro tipos de habitación.',

    caminosEtiqueta: 'Dos formas de visitarnos',
    dormirEtiqueta: 'Alojamiento',
    dormirTitulo: 'Dormir en El Portal',
    dormirTexto:
      'Cuatro tipos de habitación con desayuno incluido, entre cerros y paredes de adobe.',
    dormirDato1: '4 tipos de habitación',
    dormirDato2: 'Desayuno incluido',
    dormirDato3: 'Solicitud sin cuenta',
    dormirCta: 'Ver habitaciones',
    visitaEtiqueta: 'Spa y restaurante',
    visitaTitulo: 'Una tarde en El Portal',
    visitaTexto:
      'Meriendas regionales, cena de autor y turnos de spa abiertos a quien pasa por Humahuaca.',
    visitaDato1: 'Spa · turnos de 60 min',
    visitaDato2: 'Merienda 16:00–19:00',
    visitaDato3: 'Cena 20:00–23:00',
    visitaCta: 'Conocer los servicios',
    proximamente: 'Muy pronto',

    habitacionesEtiqueta: 'Alojamiento',
    habitacionesTitulo: 'Cuatro formas de quedarse',
    habitacionesTexto:
      'Tarifas por noche en pesos argentinos, con desayuno incluido. Los valores y las fotos son provisorios.',
    desde: 'Desde',
    porNoche: 'por noche',
    notaTarifas:
      'Tarifas de ejemplo con desayuno incluido. El total se confirma al enviar la solicitud.',
    consultarDisponibilidad: 'Consultar disponibilidad',

    serviciosEtiqueta: 'Para huéspedes y visitantes',
    serviciosTitulo: 'Spa y restaurante',
    serviciosTexto:
      'Dos motivos para quedarse un rato más. La reserva online de turnos y mesas se habilita en una próxima etapa.',
    spaTitulo: 'Spa de la quebrada',
    spaTexto:
      'Masajes, baños de hierbas de altura y una sala de descanso frente al cerro.',
    spaHorario: 'Turnos de 60 minutos · Sin seña',
    restauranteTitulo: 'Cocina regional',
    restauranteTexto:
      'Productos de la quebrada, meriendas largas y una cena tranquila al volver del paseo.',
    restauranteHorario: 'Merienda 16:00–19:00 · Cena 20:00–23:00',
    serviciosNota:
      'La reserva de turnos y mesas llega en la etapa 6. Por ahora, estos datos son de muestra.',

    ubicacionEtiqueta: 'Dónde estamos',
    ubicacionTitulo: 'En plena Quebrada de Humahuaca',
    ubicacionTexto:
      'A pocos minutos del centro de Humahuaca, Jujuy. La dirección exacta, el teléfono y el mapa definitivo se confirman en la etapa de datos del hotel.',
    direccion: 'Humahuaca, Jujuy, Argentina',
    checkIn: 'Check-in 14:00',
    checkOut: 'Check-out 10:00',
    abrirMapa: 'Abrir en Google Maps',
    mapaTitulo: 'Mapa de Humahuaca, Jujuy',
    mapaNota:
      'Mapa de referencia. El mapa interactivo se suma en una próxima etapa.',
    contacto: 'Contacto',
    contactoPendiente: 'WhatsApp y teléfono a confirmar',

    pieTexto: 'El Portal · Hotel, Spa y Restaurante. Humahuaca, Jujuy, Argentina.',
    pieDemo: 'Maqueta de las fases 1 y 2 · Datos ficticios',
    pieNavegacion: 'Navegación',
    pieIdiomas: 'Idiomas',
    piePoliticas: 'Políticas, datos fiscales y habilitación pendientes.',
    pieCreditos: 'Sitio de demostración, sin reservas reales.',
    volverArriba: 'Volver arriba',
  },

  en: {
    avisoDemo: 'Demo site · Fictional data',
    saltarContenido: 'Skip to content',
    irAlInicio: 'Go to home',
    marcaTagline: 'Hotel · Spa · Restaurant',
    navEtiqueta: 'Main navigation',
    navAlojamiento: 'Accommodation',
    navHabitaciones: 'Rooms',
    navServicios: 'Spa & Restaurant',
    navUbicacion: 'Location',
    idiomaEtiqueta: 'Language',
    temaEtiqueta: 'Theme',
    temaActivarOscuro: 'Switch to dark theme',
    temaActivarClaro: 'Switch to light theme',

    metaTitulo: 'El Portal · Hotel, Spa & Restaurant in Humahuaca, Jujuy',
    metaDescripcion:
      'Adobe hotel in the Quebrada de Humahuaca with a spa and regional restaurant. Four room types, breakfast included and a booking request with no online payment.',

    heroEtiqueta: 'Quebrada de Humahuaca · Jujuy, Argentina',
    heroTitulo: 'Rest in the heart of the Quebrada',
    heroTexto:
      'An adobe hotel among the hills, minutes from Humahuaca. Breakfast included, plus a spa and regional kitchen for guests and visitors.',
    heroFotoAlt: 'Illustration of the Quebrada de Humahuaca hills at sunset',
    heroDato1: '4 room types',
    heroDato2: 'Breakfast included',
    heroDato3: 'No online payment',

    buscadorTitulo: 'Find your stay',
    buscadorEtiqueta: 'Accommodation search',
    entrada: 'Check-in',
    salida: 'Check-out',
    personas: 'Guests',
    personas1: '1 guest',
    personas2: '2 guests',
    personas3: '3 guests',
    personas4: '4 guests',
    verDisponibilidad: 'Check availability',
    buscadorNota: 'We reply within 24 business hours. No online payment.',
    errorFechas: 'Check-out must be after check-in.',
    demoBusqueda:
      'This demo does not check real availability yet. Search is connected in stage 3; for now, browse the four room types.',

    caminosEtiqueta: 'Two ways to visit',
    dormirEtiqueta: 'Accommodation',
    dormirTitulo: 'Sleep at El Portal',
    dormirTexto:
      'Four room types with breakfast included, among hills and adobe walls.',
    dormirDato1: '4 room types',
    dormirDato2: 'Breakfast included',
    dormirDato3: 'Request without an account',
    dormirCta: 'See rooms',
    visitaEtiqueta: 'Spa & Restaurant',
    visitaTitulo: 'An afternoon at El Portal',
    visitaTexto:
      'Regional afternoon snacks, a chef’s dinner and spa sessions open to anyone passing through Humahuaca.',
    visitaDato1: 'Spa · 60-minute sessions',
    visitaDato2: 'Snacks 4–7 pm',
    visitaDato3: 'Dinner 8–11 pm',
    visitaCta: 'Explore the services',
    proximamente: 'Coming soon',

    habitacionesEtiqueta: 'Accommodation',
    habitacionesTitulo: 'Four ways to stay',
    habitacionesTexto:
      'Nightly rates in Argentine pesos, breakfast included. Rates and photos are provisional.',
    desde: 'From',
    porNoche: 'per night',
    notaTarifas:
      'Sample rates with breakfast included. The total is confirmed when you send your request.',
    consultarDisponibilidad: 'Check availability',

    serviciosEtiqueta: 'For guests and visitors',
    serviciosTitulo: 'Spa & Restaurant',
    serviciosTexto:
      'Two reasons to stay a little longer. Online booking for spa sessions and tables opens in a later stage.',
    spaTitulo: 'Quebrada Spa',
    spaTexto:
      'Massages, high-altitude herb baths and a rest room facing the hills.',
    spaHorario: '60-minute sessions · No deposit',
    restauranteTitulo: 'Regional kitchen',
    restauranteTexto:
      'Local produce, long afternoon snacks and a quiet dinner after a day out.',
    restauranteHorario: 'Snacks 4–7 pm · Dinner 8–11 pm',
    serviciosNota:
      'Spa and table booking arrives in stage 6. For now, this information is a sample.',

    ubicacionEtiqueta: 'Where we are',
    ubicacionTitulo: 'In the heart of the Quebrada de Humahuaca',
    ubicacionTexto:
      'A few minutes from downtown Humahuaca, Jujuy. The exact address, phone number and final map are confirmed during the hotel data stage.',
    direccion: 'Humahuaca, Jujuy, Argentina',
    checkIn: 'Check-in 2 pm',
    checkOut: 'Check-out 10 am',
    abrirMapa: 'Open in Google Maps',
    mapaTitulo: 'Map of Humahuaca, Jujuy',
    mapaNota:
      'Reference map. The interactive map will be added in a later stage.',
    contacto: 'Contact',
    contactoPendiente: 'WhatsApp and phone to be confirmed',

    pieTexto: 'El Portal · Hotel, Spa & Restaurant. Humahuaca, Jujuy, Argentina.',
    pieDemo: 'Phase 1–2 mockup · Fictional data',
    pieNavegacion: 'Navigation',
    pieIdiomas: 'Languages',
    piePoliticas: 'Policies, tax details and licensing pending.',
    pieCreditos: 'Demo site, no real bookings.',
    volverArriba: 'Back to top',
  },

  pt: {
    avisoDemo: 'Site de demonstração · Dados fictícios',
    saltarContenido: 'Pular para o conteúdo',
    irAlInicio: 'Ir para o início',
    marcaTagline: 'Hotel · Spa · Restaurante',
    navEtiqueta: 'Navegação principal',
    navAlojamiento: 'Hospedagem',
    navHabitaciones: 'Quartos',
    navServicios: 'Spa e restaurante',
    navUbicacion: 'Localização',
    idiomaEtiqueta: 'Idioma',
    temaEtiqueta: 'Tema',
    temaActivarOscuro: 'Ativar tema escuro',
    temaActivarClaro: 'Ativar tema claro',

    metaTitulo: 'El Portal · Hotel, Spa e Restaurante em Humahuaca, Jujuy',
    metaDescripcion:
      'Hotel de adobe na Quebrada de Humahuaca com spa e restaurante regional. Quatro tipos de quarto, café da manhã incluído e solicitação sem pagamento online.',

    heroEtiqueta: 'Quebrada de Humahuaca · Jujuy, Argentina',
    heroTitulo: 'Descansar no coração da Quebrada',
    heroTexto:
      'Um hotel de adobe entre morros, a poucos minutos de Humahuaca. Café da manhã incluído, spa e cozinha regional para hóspedes e visitantes.',
    heroFotoAlt: 'Ilustração dos morros da Quebrada de Humahuaca ao pôr do sol',
    heroDato1: '4 tipos de quarto',
    heroDato2: 'Café da manhã incluído',
    heroDato3: 'Sem pagamento online',

    buscadorTitulo: 'Encontre sua estadia',
    buscadorEtiqueta: 'Busca de hospedagem',
    entrada: 'Check-in',
    salida: 'Check-out',
    personas: 'Pessoas',
    personas1: '1 pessoa',
    personas2: '2 pessoas',
    personas3: '3 pessoas',
    personas4: '4 pessoas',
    verDisponibilidad: 'Ver disponibilidade',
    buscadorNota: 'Respondemos em até 24 h úteis. Sem pagamento online.',
    errorFechas: 'A saída deve ser posterior à entrada.',
    demoBusqueda:
      'Esta demonstração ainda não consulta disponibilidade real. A busca será conectada na etapa 3; por enquanto, veja os quatro tipos de quarto.',

    caminosEtiqueta: 'Duas formas de nos visitar',
    dormirEtiqueta: 'Hospedagem',
    dormirTitulo: 'Dormir no El Portal',
    dormirTexto:
      'Quatro tipos de quarto com café da manhã incluído, entre morros e paredes de adobe.',
    dormirDato1: '4 tipos de quarto',
    dormirDato2: 'Café da manhã incluído',
    dormirDato3: 'Solicitação sem conta',
    dormirCta: 'Ver quartos',
    visitaEtiqueta: 'Spa e restaurante',
    visitaTitulo: 'Uma tarde no El Portal',
    visitaTexto:
      'Lanches regionais, jantar autoral e sessões de spa abertas a quem passa por Humahuaca.',
    visitaDato1: 'Spa · sessões de 60 min',
    visitaDato2: 'Lanches 16h–19h',
    visitaDato3: 'Jantar 20h–23h',
    visitaCta: 'Conhecer os serviços',
    proximamente: 'Em breve',

    habitacionesEtiqueta: 'Hospedagem',
    habitacionesTitulo: 'Quatro jeitos de ficar',
    habitacionesTexto:
      'Diárias em pesos argentinos, com café da manhã incluído. Valores e fotos são provisórios.',
    desde: 'A partir de',
    porNoche: 'por noite',
    notaTarifas:
      'Valores de exemplo com café da manhã incluído. O total é confirmado no envio da solicitação.',
    consultarDisponibilidad: 'Consultar disponibilidade',

    serviciosEtiqueta: 'Para hóspedes e visitantes',
    serviciosTitulo: 'Spa e restaurante',
    serviciosTexto:
      'Dois motivos para ficar mais um pouco. A reserva online de sessões e mesas chega em uma próxima etapa.',
    spaTitulo: 'Spa da Quebrada',
    spaTexto:
      'Massagens, banhos de ervas da altitude e uma sala de descanso diante do morro.',
    spaHorario: 'Sessões de 60 minutos · Sem sinal',
    restauranteTitulo: 'Cozinha regional',
    restauranteTexto:
      'Produtos da Quebrada, lanches demorados e um jantar tranquilo na volta do passeio.',
    restauranteHorario: 'Lanches 16h–19h · Jantar 20h–23h',
    serviciosNota:
      'A reserva de sessões e mesas chega na etapa 6. Por enquanto, estas informações são uma amostra.',

    ubicacionEtiqueta: 'Onde estamos',
    ubicacionTitulo: 'No coração da Quebrada de Humahuaca',
    ubicacionTexto:
      'A poucos minutos do centro de Humahuaca, Jujuy. O endereço exato, o telefone e o mapa definitivo serão confirmados na etapa de dados do hotel.',
    direccion: 'Humahuaca, Jujuy, Argentina',
    checkIn: 'Check-in 14h',
    checkOut: 'Check-out 10h',
    abrirMapa: 'Abrir no Google Maps',
    mapaTitulo: 'Mapa de Humahuaca, Jujuy',
    mapaNota:
      'Mapa de referência. O mapa interativo será adicionado em uma próxima etapa.',
    contacto: 'Contato',
    contactoPendiente: 'WhatsApp e telefone a confirmar',

    pieTexto: 'El Portal · Hotel, Spa e Restaurante. Humahuaca, Jujuy, Argentina.',
    pieDemo: 'Maquete das fases 1 e 2 · Dados fictícios',
    pieNavegacion: 'Navegação',
    pieIdiomas: 'Idiomas',
    piePoliticas: 'Políticas, dados fiscais e licenças pendentes.',
    pieCreditos: 'Site de demonstração, sem reservas reais.',
    volverArriba: 'Voltar ao topo',
  },
};

/** Devuelve el texto de una clave, con español como respaldo. */
export function t(lang, clave) {
  return ui[lang]?.[clave] ?? ui.es[clave] ?? clave;
}

/** «Para 2 personas» / «Sleeps 2» / «Para 2 pessoas». */
export function personasEtiqueta(cantidad, lang) {
  if (lang === 'en') return `Sleeps ${cantidad}`;
  if (lang === 'pt') return `Para ${cantidad} pessoa${cantidad === 1 ? '' : 's'}`;
  return `Para ${cantidad} persona${cantidad === 1 ? '' : 's'}`;
}
