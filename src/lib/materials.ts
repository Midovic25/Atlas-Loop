export interface Material {
  id: number;
  name: { fr: string; ar: string };
  category: string;
  quantity: number;
  unit: 'ton' | 'kg';
  price: number;
  suggestedPrice: number;
  location: string;
  distance: number;
  seller: string;
  co2Saved: number;
  quality: 'A' | 'B' | 'C';
  available: boolean;
  image: string;
  coordinates: { lat: number; lng: number };
}

export const materials: Material[] = [
  {
    id: 1,
    name: { fr: 'Plastique PET recyclé', ar: 'بلاستيك PET معاد تدويره' },
    category: 'plastic',
    quantity: 5,
    unit: 'ton',
    price: 3500,
    suggestedPrice: 3200,
    location: 'Casablanca',
    distance: 5,
    seller: 'Industries Alpha',
    co2Saved: 2.5,
    quality: 'A',
    available: true,
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="200"%3E%3Crect fill="%234ade80" width="300" height="200"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="24" fill="white"%3EPlastique PET%3C/text%3E%3C/svg%3E',
    coordinates: { lat: 33.5731, lng: -7.5898 }
  },
  {
    id: 2,
    name: { fr: 'Ferraille acier', ar: 'خردة الصلب' },
    category: 'metal',
    quantity: 10,
    unit: 'ton',
    price: 2800,
    suggestedPrice: 2900,
    location: 'Casablanca',
    distance: 12,
    seller: 'Metal Récup Maroc',
    co2Saved: 15.3,
    quality: 'B',
    available: true,
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="200"%3E%3Crect fill="%2364748b" width="300" height="200"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="24" fill="white"%3EFerraille Acier%3C/text%3E%3C/svg%3E',
    coordinates: { lat: 33.5950, lng: -7.6187 }
  },
  {
    id: 3,
    name: { fr: 'Carton ondulé', ar: 'كرتون مضلع' },
    category: 'paper',
    quantity: 3,
    unit: 'ton',
    price: 1200,
    suggestedPrice: 1100,
    location: 'Mohammedia',
    distance: 25,
    seller: 'Papier Vert',
    co2Saved: 4.2,
    quality: 'A',
    available: true,
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="200"%3E%3Crect fill="%23f59e0b" width="300" height="200"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="24" fill="white"%3ECarton Ondulé%3C/text%3E%3C/svg%3E',
    coordinates: { lat: 33.6866, lng: -7.3825 }
  },
  {
    id: 4,
    name: { fr: 'Chutes textile coton', ar: 'نفايات نسيج قطني' },
    category: 'textile',
    quantity: 2,
    unit: 'ton',
    price: 800,
    suggestedPrice: 850,
    location: 'Casablanca',
    distance: 8,
    seller: 'Textile Eco',
    co2Saved: 3.1,
    quality: 'B',
    available: true,
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="200"%3E%3Crect fill="%2306b6d4" width="300" height="200"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="24" fill="white"%3ETextile Coton%3C/text%3E%3C/svg%3E',
    coordinates: { lat: 33.5412, lng: -7.6341 }
  },
  {
    id: 5,
    name: { fr: 'Composants électroniques', ar: 'مكونات إلكترونية' },
    category: 'electronic',
    quantity: 500,
    unit: 'kg',
    price: 15000,
    suggestedPrice: 14500,
    location: 'Rabat',
    distance: 85,
    seller: 'E-Waste Solutions',
    co2Saved: 1.8,
    quality: 'A',
    available: true,
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="200"%3E%3Crect fill="%238b5cf6" width="300" height="200"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="20" fill="white"%3EComposants Électro%3C/text%3E%3C/svg%3E',
    coordinates: { lat: 34.0209, lng: -6.8416 }
  },
  {
    id: 6,
    name: { fr: 'Aluminium recyclé', ar: 'ألومنيوم معاد تدويره' },
    category: 'metal',
    quantity: 8,
    unit: 'ton',
    price: 4500,
    suggestedPrice: 4200,
    location: 'Tanger',
    distance: 320,
    seller: 'North Metal SA',
    co2Saved: 12.5,
    quality: 'A',
    available: true,
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="200"%3E%3Crect fill="%23a1a1aa" width="300" height="200"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="24" fill="white"%3EAluminium%3C/text%3E%3C/svg%3E',
    coordinates: { lat: 35.7595, lng: -5.8340 }
  },
  {
    id: 7,
    name: { fr: 'HDPE industriel', ar: 'HDPE صناعي' },
    category: 'plastic',
    quantity: 15,
    unit: 'ton',
    price: 2900,
    suggestedPrice: 2800,
    location: 'Kénitra',
    distance: 45,
    seller: 'Plastimar',
    co2Saved: 8.2,
    quality: 'B',
    available: true,
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="200"%3E%3Crect fill="%2322c55e" width="300" height="200"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="24" fill="white"%3EHDPE%3C/text%3E%3C/svg%3E',
    coordinates: { lat: 34.2610, lng: -6.5802 }
  }
];

export const sustainabilityMetrics = {
  totalCO2Saved: 145.2,
  wasteRecycled: 248,
  activePartners: 127,
  localMatches: 89
};
