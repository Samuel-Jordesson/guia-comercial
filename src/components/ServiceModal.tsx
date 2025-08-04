import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Clock, Globe, Facebook, Instagram, Linkedin } from "lucide-react";
import SimpleMap from "./SimpleMap";

interface BusinessPhoto {
  id: string;
  business_id: string;
  photo_url: string;
}

interface Business {
  id: string;
  category_id: string;
  user_id: string;
  name: string;
  description: string;
  address: string;
  phone: string;
  website_url: string;
  facebook_url: string;
  instagram_url: string;
  linkedin_url: string;
  logo_url: string;
  image_url: string;
  hours: string;
  plan: string;
  premium_order: number | null;
  premium_paid_at: string | null;
  status: string;
  created_at: string;
  business_photos: BusinessPhoto[] | null;
}

interface ServiceModalProps {
  business: Business | null;
  isOpen: boolean;
  onClose: () => void;
}

const ServiceModal = ({ business, isOpen, onClose }: ServiceModalProps) => {
  if (!business) return null;

  const isPremium = business.plan === 'premium';

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {business.logo_url && (
              <img 
                src={business.logo_url} 
                alt={business.name}
                className="w-8 h-8 object-contain"
              />
            )}
            {business.name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Imagem principal */}
          {business.image_url && (
            <div className="w-full aspect-[16/6] overflow-hidden rounded-lg bg-gray-100">
              <img 
                src={business.image_url} 
                alt={business.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Galeria de fotos premium */}
          {isPremium && business.business_photos && business.business_photos.length > 0 && (
            <div>
              <h4 className="font-semibold mb-3">Galeria de Fotos</h4>
              <div className="grid grid-cols-3 gap-2">
                {business.business_photos.slice(0, 3).map((photo, index) => (
                  <div key={index} className="aspect-[16/9] overflow-hidden rounded bg-gray-100">
                    <img 
                      src={photo.photo_url} 
                      alt={`${business.name} - Foto ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Descrição */}
          {business.description && (
            <div>
              <h4 className="font-semibold mb-2">Sobre</h4>
              <p className="text-gray-600">{business.description}</p>
            </div>
          )}

          {/* Informações de contato */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-600" />
                <span>{business.phone}</span>
              </div>
              
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-blue-600 mt-1" />
                <span className="text-sm">{business.address}</span>
              </div>
              
              {business.hours && (
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-blue-600" />
                  <span className="text-sm">{business.hours}</span>
                </div>
              )}
            </div>

            {/* Mini mapa para premium */}
            {isPremium && (
              <div>
                <h4 className="font-semibold mb-2">Localização</h4>
                <SimpleMap address={business.address} className="w-full h-32 rounded" />
              </div>
            )}
          </div>

          {/* Links premium (website e redes sociais) */}
          {isPremium && (
            <div>
              <h4 className="font-semibold mb-3">Links</h4>
              <div className="flex flex-wrap gap-2">
                {business.website_url && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.open(business.website_url, '_blank')}
                    className="gap-2"
                  >
                    <Globe className="h-4 w-4" />
                    Website
                  </Button>
                )}
                
                {business.facebook_url && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.open(business.facebook_url, '_blank')}
                    className="gap-2"
                  >
                    <Facebook className="h-4 w-4" />
                    Facebook
                  </Button>
                )}
                
                {business.instagram_url && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.open(business.instagram_url, '_blank')}
                    className="gap-2"
                  >
                    <Instagram className="h-4 w-4" />
                    Instagram
                  </Button>
                )}
                
                {business.linkedin_url && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.open(business.linkedin_url, '_blank')}
                    className="gap-2"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ServiceModal;
