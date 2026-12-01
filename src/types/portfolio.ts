export type PhotoCategory =
  | 'Todas'
  | 'Editorial'
  | 'Arquitectura'
  | 'Retrato'
  | 'Documental'
  | 'Naturaleza muerta';

export interface ExifData {
  camera: string;
  lens: string;
  aperture: string;
  shutter: string;
  iso: string;
}

export interface PhotoItem {
  id: string;
  title: string;
  category: Exclude<PhotoCategory, 'Todas'>;
  year: string;
  location: string;
  client: string;
  description: string;
  imageUrl: string;
  aspect: 'wide' | 'portrait' | 'landscape' | 'square';
  featured?: boolean;
  exif: ExifData;
}

export interface SeriesItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<PhotoCategory, 'Todas'>;
  year: string;
  location: string;
  framesCount: number;
  synopsis: string;
  coverUrl: string;
}

export interface PressItem {
  id: string;
  year: string;
  title: string;
  publication: string;
  city: string;
  type: string;
}

export interface PhotographerProfile {
  name: string;
  locations: string;
  availability: string;
  headline: string;
  leadCopy: string;
  bio: string;
  processNote: string;
  email: string;
  instagram: string;
  heroImageUrl: string;
  heroCaption: string;
}
