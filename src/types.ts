export type PageRoute = 'home' | 'about' | 'products' | 'gallery' | 'contact';

export type ProductId =
  | 'nature-breeze'
  | 'water-heater'
  | 'water-distiller'
  | 'cloths-dryer'
  | 'envac-storex'
  | 'alms'
  | 'mbbs'
  | 'energy-efficiency'
  | 'fabrications';

export interface ProductVariation {
  name: string;
  capacity: string;
  idealFor: string;
  efficiency: string;
  keyFeatures: string[];
}

export interface SchematicNode {
  id: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  title: string;
  description: string;
  status?: string;
  metric?: string;
}

export interface ProductSchematicData {
  title: string;
  subtitle: string;
  nodes: SchematicNode[];
  energyFlowText: string;
}

export interface Product {
  id: ProductId;
  name: string;
  shortName: string;
  tagline: string;
  category: string;
  summary: string;
  fullDescription: string;
  keyHighlights: string[];
  schematicData: ProductSchematicData;
  specs: { label: string; value: string }[];
  variations: ProductVariation[];
  targetAudience: {
    who: string[];
    why: string[];
    painPointsSolved: string[];
  };
  heroImage: string;
  illustrationImage?: string;
}

export interface GalleryItem {
  id: string;
  productId: ProductId;
  productName: string;
  title: string;
  location: string;
  description: string;
  imageUrl: string;
  aspectRatio: 'square' | 'tall' | 'wide' | 'big';
  installedYear: string;
  capacityMetric: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  location: string;
  image: string;
  quote: string;
  productUsed: string;
  rating: number;
}

export interface Achievement {
  id: string;
  stat: string;
  label: string;
  description: string;
}
