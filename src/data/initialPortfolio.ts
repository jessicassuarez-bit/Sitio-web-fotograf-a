import {
  PhotoCategory,
  PhotoItem,
  PhotographerProfile,
  PressItem,
  SeriesItem,
} from '../types/portfolio';

export const INITIAL_PROFILE: PhotographerProfile = {
  name: 'Valeria Mendoza',
  locations: 'Madrid · Ciudad de México',
  availability: 'Disponible para encargos 2026',
  headline: 'La luz como arquitectura de la memoria.',
  leadCopy:
    'Fotografía editorial, retrato en formato medio y ensayo arquitectónico. Cada serie nace de la observación paciente del espacio, la textura matérica y la luz natural.',
  bio: 'Durante más de una década he documentado espacios brutalistas, talleres artesanales y retratos editoriales entre Europa y América Latina. Trabajo alternando respaldo digital de formato medio y película química de 120mm en cuarto oscuro propio.',
  processNote:
    'Todas las copias de colección se producen en papel de algodón baritado con tintas pigmentadas de archivo y edición numerada.',
  email: 'estudio@valeriamendoza.com',
  instagram: '@valeriamendoza.foto',
  heroImageUrl: '/src/assets/images/hero_photographer_portrait_1796130745217.jpg',
  heroCaption: 'Autorretrato en estudio · Hasselblad 500C/M · Planar 80mm f/2.8',
};

export const INITIAL_PHOTOS: PhotoItem[] = [
  {
    id: 'pab-hormigon-01',
    title: 'Pabellón de Hormigón y Agua',
    category: 'Arquitectura',
    year: '2026',
    location: 'Basilea, Suiza',
    client: 'Arquitectura Viva',
    description:
      'Estudio de reflejos geométricos al ocaso sobre el estanque perimetral del pabellón de hormigón visto. Exposición única sin filtros graduales.',
    imageUrl: '/src/assets/images/portfolio_architecture_pavilion_1796130745384.jpg',
    aspect: 'wide',
    featured: true,
    exif: {
      camera: 'Hasselblad X2D 100C',
      lens: 'XCD 38mm V',
      aperture: 'f/8.0',
      shutter: '1/125 s',
      iso: 'ISO 64',
    },
  },
  {
    id: 'maestro-alfarero-02',
    title: 'Manos de Barro y Silencio',
    category: 'Retrato',
    year: '2025',
    location: 'Oaxaca, México',
    client: 'Monografía Artesanos del Sur',
    description:
      'Retrato documental del maestro ceramista en su torno con luz lateral de ventanal norte, revelado en sales de plata.',
    imageUrl: '/src/assets/images/portfolio_monochrome_portrait_1796130746918.jpg',
    aspect: 'portrait',
    exif: {
      camera: 'Leica M11 Monochrom',
      lens: 'Summilux-M 50mm ASPH',
      aperture: 'f/2.0',
      shutter: '1/250 s',
      iso: 'ISO 400',
    },
  },
  {
    id: 'struktur-editorial-03',
    title: 'Struktur: Geometría Textil',
    category: 'Editorial',
    year: '2025',
    location: 'Berlín, Alemania',
    client: 'Revista Struktur — Ed. 12',
    description:
      'Doble página editorial explorando el diálogo entre sastrería arquitectónica en lana virgen y lucernarios industriales.',
    imageUrl: '/src/assets/images/portfolio_fashion_editorial_1796130745730.jpg',
    aspect: 'landscape',
    exif: {
      camera: 'Hasselblad H6D-100c',
      lens: 'HC 80mm f/2.8',
      aperture: 'f/4.0',
      shutter: '1/500 s',
      iso: 'ISO 100',
    },
  },
  {
    id: 'crepusculo-lluvia-04',
    title: 'Tránsito bajo el Arco',
    category: 'Documental',
    year: '2025',
    location: 'Lyon, Francia',
    client: 'Ensayo Hora Azul',
    description:
      'Instantánea callejera tras la lluvia de otoño. El contraste térmico entre el cielo cobalto y el tungsteno cálido de los cafés.',
    imageUrl: '/src/assets/images/portfolio_documentary_dusk_1796130746862.jpg',
    aspect: 'landscape',
    exif: {
      camera: 'Leica M6 TTL',
      lens: 'Summicron-M 35mm',
      aperture: 'f/2.8',
      shutter: '1/60 s',
      iso: 'ISO 800',
    },
  },
  {
    id: 'naturaleza-basalto-05',
    title: 'Ofrenda en Basalto y Olivo',
    category: 'Naturaleza muerta',
    year: '2026',
    location: 'Madrid, España',
    client: 'Galería Espacio Mínimo',
    description:
      'Bodegón de estudio sobre pizarra volcánica con iluminación cenital difusa, resaltando la porosidad mate del gres negro.',
    imageUrl: '/src/assets/images/portfolio_still_life_ceramic_1796130746488.jpg',
    aspect: 'square',
    exif: {
      camera: 'Hasselblad 500C/M',
      lens: 'Macro-Planar 120mm',
      aperture: 'f/11',
      shutter: '1/15 s',
      iso: 'ISO 100',
    },
  },
];

export const INITIAL_SERIES: SeriesItem[] = [
  {
    id: 'series-monolitos',
    index: '01',
    title: 'Monolitos en Reposo',
    category: 'Arquitectura',
    year: '2024 – 2026',
    location: 'Suiza, España y México',
    framesCount: 24,
    synopsis:
      'Investigación visual sobre la permanencia del hormigón armado frente al agua y la luz rasante del invierno.',
    coverUrl: '/src/assets/images/portfolio_architecture_pavilion_1796130745384.jpg',
  },
  {
    id: 'series-oficios',
    index: '02',
    title: 'Memoria del Oficio',
    category: 'Retrato',
    year: '2023 – 2025',
    location: 'Oaxaca y Toledo',
    framesCount: 32,
    synopsis:
      'Retratos en blanco y negro de maestros alfareros, luthiers y tejedores en el silencio de sus talleres.',
    coverUrl: '/src/assets/images/portfolio_monochrome_portrait_1796130746918.jpg',
  },
  {
    id: 'series-siluetas',
    index: '03',
    title: 'Siluetas de Atrio',
    category: 'Editorial',
    year: '2025',
    location: 'Berlín y París',
    framesCount: 18,
    synopsis:
      'Serie de moda conceptual que sitúa prendas escultóricas dentro de museos vacíos antes de su apertura.',
    coverUrl: '/src/assets/images/portfolio_fashion_editorial_1796130745730.jpg',
  },
  {
    id: 'series-nocturnos',
    index: '04',
    title: 'Lluvia sobre Adoquín',
    category: 'Documental',
    year: '2024 – 2025',
    location: 'Lyon y Lisboa',
    framesCount: 28,
    synopsis:
      'Crónica nocturna en película de 35mm sobre la vida solitaria en pasajes históricos durante la hora azul.',
    coverUrl: '/src/assets/images/portfolio_documentary_dusk_1796130746862.jpg',
  },
];

export const INITIAL_PRESS: PressItem[] = [
  {
    id: 'press-1',
    year: '2026',
    title: 'Exposición individual: Geometrías del Silencio',
    publication: 'Galería Espacio Mínimo',
    city: 'Madrid',
    type: 'Exposición',
  },
  {
    id: 'press-2',
    year: '2025',
    title: 'Portafolio destacado: Luz y materia en el sur',
    publication: 'Architectural Digest España',
    city: 'Madrid',
    type: 'Publicación',
  },
  {
    id: 'press-3',
    year: '2025',
    title: 'Finalista Premio Internacional de Fotografía Documental',
    publication: 'PHotoESPAÑA',
    city: 'Madrid',
    type: 'Reconocimiento',
  },
  {
    id: 'press-4',
    year: '2024',
    title: 'Monografía impresa: Struktur Issue 12',
    publication: 'Struktur Editions',
    city: 'Berlín',
    type: 'Editorial',
  },
  {
    id: 'press-5',
    year: '2024',
    title: 'Selección Oficial Muestra Latinoamericana de Retrato',
    publication: 'Centro de la Imagen',
    city: 'Ciudad de México',
    type: 'Exposición',
  },
];

export const CATEGORY_FILTERS: PhotoCategory[] = [
  'Todas',
  'Arquitectura',
  'Editorial',
  'Retrato',
  'Documental',
  'Naturaleza muerta',
];
