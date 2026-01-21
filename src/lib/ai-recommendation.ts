import { Material, materials } from './materials';

export interface Company {
  name: string;
  location: string;
  coordinates: { lat: number; lng: number };
  wasteTypes: string[];
}

// Calculate distance between two points using Haversine formula
function calculateDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// AI Recommendation Engine
export function getAIRecommendations(
  userLocation: { lat: number; lng: number },
  preferredCategories?: string[],
  maxDistance?: number
): Material[] {
  const maxDist = maxDistance || 100; // Default 100km radius
  
  // Calculate distances and filter
  const materialsWithDistance = materials
    .filter((m) => m.available)
    .map((material) => ({
      ...material,
      calculatedDistance: calculateDistance(
        userLocation.lat,
        userLocation.lng,
        material.coordinates.lat,
        material.coordinates.lng
      ),
    }))
    .filter((m) => m.calculatedDistance <= maxDist);

  // Sort by distance and relevance score
  const scored = materialsWithDistance.map((material) => {
    let score = 100 - material.calculatedDistance; // Closer is better
    
    // Bonus for preferred categories
    if (preferredCategories?.includes(material.category)) {
      score += 20;
    }
    
    // Bonus for high quality
    if (material.quality === 'A') {
      score += 15;
    } else if (material.quality === 'B') {
      score += 8;
    }
    
    // Bonus for good price (suggested price close to market)
    const priceDiff = Math.abs(material.price - material.suggestedPrice) / material.price;
    if (priceDiff < 0.1) {
      score += 10;
    }
    
    // Bonus for CO2 savings
    score += material.co2Saved * 2;
    
    return { ...material, score };
  });

  // Sort by score and return top recommendations
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(({ score, calculatedDistance, ...material }) => ({
      ...material,
      distance: Math.round(calculatedDistance),
    }));
}

// Get recommendations based on company's waste types
export function getRecommendationsForCompany(company: Company): Material[] {
  return getAIRecommendations(
    company.coordinates,
    company.wasteTypes,
    150 // Search within 150km
  );
}

// Simple matching algorithm for similar waste types
export function findSimilarMaterials(
  material: Material,
  maxDistance: number = 50
): Material[] {
  return materials
    .filter((m) => m.id !== material.id && m.category === material.category && m.available)
    .map((m) => ({
      ...m,
      calculatedDistance: calculateDistance(
        material.coordinates.lat,
        material.coordinates.lng,
        m.coordinates.lat,
        m.coordinates.lng
      ),
    }))
    .filter((m) => m.calculatedDistance <= maxDistance)
    .sort((a, b) => a.calculatedDistance - b.calculatedDistance)
    .slice(0, 3)
    .map(({ calculatedDistance, ...m }) => ({
      ...m,
      distance: Math.round(calculatedDistance),
    }));
}

// Default user location (Casablanca)
export const defaultUserLocation = {
  lat: 33.5731,
  lng: -7.5898,
};
