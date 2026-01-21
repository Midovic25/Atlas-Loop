import React, { useState, useEffect } from 'react';
import { Sparkles, MapPin, Package, Leaf, ArrowRight, RefreshCw } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { getAIRecommendations, defaultUserLocation } from '@/lib/ai-recommendation';
import { Material } from '@/lib/materials';
import { Button } from '@/components/ui/button';

interface AIRecommendationsProps {
  onSelectMaterial: (material: Material) => void;
  userLocation?: { lat: number; lng: number };
}

export default function AIRecommendations({
  onSelectMaterial,
  userLocation = defaultUserLocation,
}: AIRecommendationsProps) {
  const { t, lang } = useLanguage();
  const [recommendations, setRecommendations] = useState<Material[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchRecommendations = () => {
    setIsLoading(true);
    // Simulate AI processing delay
    setTimeout(() => {
      const results = getAIRecommendations(userLocation);
      setRecommendations(results);
      setIsLoading(false);
    }, 800);
  };

  useEffect(() => {
    fetchRecommendations();
  }, [userLocation]);

  return (
    <div className="bg-gradient-to-br from-primary/5 via-atlas-teal/5 to-atlas-emerald/5 rounded-2xl p-6 border border-primary/20">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-atlas-teal flex items-center justify-center shadow-lg">
            <Sparkles className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">{t.aiTitle}</h3>
            <p className="text-sm text-muted-foreground">{t.aiDescription}</p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={fetchRecommendations}
          disabled={isLoading}
          className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
          {lang === 'fr' ? 'Actualiser' : 'تحديث'}
        </Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-pulse flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-primary animate-pulse" />
            </div>
            <p className="text-muted-foreground">
              {lang === 'fr' ? 'Analyse IA en cours...' : 'جاري تحليل الذكاء الاصطناعي...'}
            </p>
          </div>
        </div>
      ) : recommendations.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          {t.noRecommendations}
        </div>
      ) : (
        <div className="grid gap-4">
          {recommendations.map((material, index) => (
            <div
              key={material.id}
              className="bg-card rounded-xl p-4 shadow-sm hover:shadow-md transition-all border border-border hover:border-primary/50 cursor-pointer group"
              onClick={() => onSelectMaterial(material)}
            >
              <div className="flex items-start gap-4">
                {/* Rank Badge */}
                <div className="flex-shrink-0">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                      index === 0
                        ? 'bg-gradient-to-br from-yellow-400 to-amber-500'
                        : index === 1
                        ? 'bg-gradient-to-br from-gray-300 to-gray-400'
                        : index === 2
                        ? 'bg-gradient-to-br from-amber-600 to-amber-700'
                        : 'bg-gradient-to-br from-primary to-atlas-teal'
                    }`}
                  >
                    #{index + 1}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {material.name[lang]}
                    </h4>
                    <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                      {material.quality}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {material.location} • {material.distance} km
                    </span>
                    <span className="flex items-center gap-1">
                      <Package className="w-4 h-4" />
                      {material.quantity} {t[material.unit]}
                    </span>
                    <span className="flex items-center gap-1 text-atlas-emerald">
                      <Leaf className="w-4 h-4" />
                      {material.co2Saved} t CO₂
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-primary">
                        {material.price.toLocaleString()}
                      </span>
                      <span className="text-sm text-muted-foreground ml-1">{t.dh}</span>
                    </div>
                    <div className="flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-sm font-medium">{t.viewDetails}</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
