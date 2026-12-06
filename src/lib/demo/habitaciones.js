/**
 * Datos ficticios de la etapa 1–2. No hay base de datos ni disponibilidad real.
 * TODO(dato): reemplazar nombres, capacidades, unidades, precios y fotos
 * cuando el hotel confirme los valores de la fase 0.
 */
export const HABITACIONES = [
  {
    slug: 'doble-quebrada',
    capacidad: 2,
    unidades: 3,
    precioNoche: 95000,
    orden: 1,
    imagen: '/fotos/doble-quebrada.svg',
    textos: {
      es: {
        nombre: 'Doble Quebrada',
        descripcion:
          'Dos camas de una plaza y un ventanal a los cerros. Ideal para parejas o amigos que recorren la quebrada.',
        alt: 'Habitación doble con ventanal a los cerros de la Quebrada de Humahuaca',
        amenities: ['Desayuno incluido', 'Wi-Fi', 'Calefacción', 'Vista a los cerros'],
      },
      en: {
        nombre: 'Quebrada Double',
        descripcion:
          'Two single beds and a large window onto the hills. Ideal for couples or friends exploring the Quebrada.',
        alt: 'Double room with a window facing the hills of the Quebrada de Humahuaca',
        amenities: ['Breakfast included', 'Wi-Fi', 'Heating', 'Hill view'],
      },
      pt: {
        nombre: 'Quarto Duplo Quebrada',
        descripcion:
          'Duas camas de solteiro e uma janela ampla para os morros. Ideal para casais ou amigos que percorrem a Quebrada.',
        alt: 'Quarto duplo com janela para os morros da Quebrada de Humahuaca',
        amenities: ['Café da manhã incluído', 'Wi-Fi', 'Aquecimento', 'Vista para os morros'],
      },
    },
  },
  {
    slug: 'doble-cardon',
    capacidad: 2,
    unidades: 2,
    precioNoche: 105000,
    orden: 2,
    imagen: '/fotos/doble-cardon.svg',
    textos: {
      es: {
        nombre: 'Doble Cardón',
        descripcion:
          'Cama matrimonial, rincón de lectura y detalles de adobe. Un refugio tranquilo para dos.',
        alt: 'Habitación doble con cama matrimonial y detalles de adobe',
        amenities: ['Desayuno incluido', 'Wi-Fi', 'Cama matrimonial', 'Calefacción'],
      },
      en: {
        nombre: 'Cardón Double',
        descripcion:
          'A queen bed, a reading nook and adobe details. A quiet retreat for two.',
        alt: 'Double room with a queen bed and adobe details',
        amenities: ['Breakfast included', 'Wi-Fi', 'Queen bed', 'Heating'],
      },
      pt: {
        nombre: 'Quarto Duplo Cardón',
        descripcion:
          'Cama de casal, canto de leitura e detalhes em adobe. Um refúgio tranquilo para dois.',
        alt: 'Quarto duplo com cama de casal e detalhes em adobe',
        amenities: ['Café da manhã incluído', 'Wi-Fi', 'Cama de casal', 'Aquecimento'],
      },
    },
  },
  {
    slug: 'triple-humahuaca',
    capacidad: 3,
    unidades: 2,
    precioNoche: 135000,
    orden: 3,
    imagen: '/fotos/triple-humahuaca.svg',
    textos: {
      es: {
        nombre: 'Triple Humahuaca',
        descripcion:
          'Tres camas y espacio para compartir. Pensada para familias chicas o viajes de amigos.',
        alt: 'Habitación triple con tres camas y ventanal a la quebrada',
        amenities: ['Desayuno incluido', 'Wi-Fi', '3 camas', 'Calefacción'],
      },
      en: {
        nombre: 'Humahuaca Triple',
        descripcion:
          'Three beds and room to share. Made for small families or trips with friends.',
        alt: 'Triple room with three beds and a window onto the Quebrada',
        amenities: ['Breakfast included', 'Wi-Fi', '3 beds', 'Heating'],
      },
      pt: {
        nombre: 'Quarto Triplo Humahuaca',
        descripcion:
          'Três camas e espaço para compartilhar. Pensado para famílias pequenas ou viagens com amigos.',
        alt: 'Quarto triplo com três camas e janela para a Quebrada',
        amenities: ['Café da manhã incluído', 'Wi-Fi', '3 camas', 'Aquecimento'],
      },
    },
  },
  {
    slug: 'suite-cerro',
    capacidad: 4,
    unidades: 1,
    precioNoche: 180000,
    orden: 4,
    imagen: '/fotos/suite-cerro.svg',
    textos: {
      es: {
        nombre: 'Suite Cerro',
        descripcion:
          'Cama king, sala pequeña y terraza privada con vista a la quebrada. La habitación más amplia.',
        alt: 'Suite amplia con cama king y terraza privada frente al cerro',
        amenities: ['Desayuno incluido', 'Wi-Fi', 'Cama king', 'Terraza privada', 'Bañera'],
      },
      en: {
        nombre: 'Cerro Suite',
        descripcion:
          'King bed, a small living area and a private terrace overlooking the Quebrada. Our most spacious room.',
        alt: 'Spacious suite with a king bed and a private terrace facing the hills',
        amenities: ['Breakfast included', 'Wi-Fi', 'King bed', 'Private terrace', 'Bathtub'],
      },
      pt: {
        nombre: 'Suíte Cerro',
        descripcion:
          'Cama king, pequena sala e terraço privado com vista para a Quebrada. O quarto mais amplo.',
        alt: 'Suíte ampla com cama king e terraço privado diante do morro',
        amenities: ['Café da manhã incluído', 'Wi-Fi', 'Cama king', 'Terraço privado', 'Banheira'],
      },
    },
  },
];
