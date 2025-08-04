
// Componente para exibir card de negócio com destaque premium
import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Crown, Star, Phone, MapPin } from "lucide-react";

interface BusinessCardProps {
  business: {
    id: string;
    name: string;
    description: string | null;
    phone: string;
    address: string;
    logo_url: string | null;
    image_url: string | null;
    plan: string | null;
    premium_order: number | null;
    categories: {
      name: string;
      icon: string;
    };
  };
  onClick: () => void;
}

const BusinessCard = React.memo(({ business, onClick }: BusinessCardProps) => {
  // Verificar se é premium
  const isPremium = business.plan === 'premium';
  
  return (
    <Card 
      className={`cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-105 relative z-10 group card-hover hover-lift ${
        isPremium 
          ? 'ring-2 ring-[#21366B] bg-gradient-to-br from-[#21366B]/5 to-white shadow-lg' 
          : 'bg-white border-gray-200 hover:border-[#21366B]'
      }`}
      onClick={onClick}
    >
      <div className="p-6">
        {/* Header com badge premium */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            {/* Logo da empresa - apenas premium */}
            {isPremium && business.logo_url ? (
              <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100 shadow-md">
                <img 
                  src={business.logo_url} 
                  alt={`Logo ${business.name}`}
                  className="w-full h-full object-cover img-portal"
                  onError={(e) => {
                    // Fallback se imagem não carregar
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            ) : (
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#21366B] to-[#1a2a56] flex items-center justify-center shadow-md">
                <span className="text-white text-sm font-bold">{business.name.charAt(0)}</span>
              </div>
            )}
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-1 group-hover:text-[#21366B] transition-colors duration-300">
                {business.name}
              </h3>
              <p className="text-sm text-[#21366B] font-medium">
                {business.categories.name}
              </p>
            </div>
          </div>
          
        </div>

        {/* Descrição */}
        {business.description && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
            {business.description}
          </p>
        )}

        {/* Informações de contato */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Phone className="h-4 w-4 text-[#21366B]" />
            <span>{business.phone}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <MapPin className="h-4 w-4 text-[#21366B]" />
            <span className="line-clamp-1">{business.address}</span>
          </div>
        </div>

        {/* Imagem da empresa (se disponível) - Formato 16:9 */}
        {business.image_url && (
          <div className="w-full aspect-[16/6] rounded-lg overflow-hidden bg-gray-100 shadow-sm">
            <img 
              src={business.image_url} 
              alt={business.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 img-portal"
              onError={(e) => {
                // Fallback se imagem não carregar
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        )}
      </div>
    </Card>
  );
});

export default BusinessCard;
