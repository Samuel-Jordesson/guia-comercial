
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Phone, MapPin, Clock, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBusinesses } from "@/hooks/useBusinesses";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const ServicePage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { data: businesses, isLoading } = useBusinesses();
  const [photos, setPhotos] = useState<any[]>([]);

  const business = businesses?.find(b => b.id === serviceId);

  useEffect(() => {
    if (business?.id) {
      fetchBusinessPhotos();
    }
  }, [business?.id]);

  const fetchBusinessPhotos = async () => {
    if (!business?.id) return;
    
    try {
      const { data, error } = await supabase
        .from('business_photos')
        .select('*')
        .eq('business_id', business.id)
        .order('order_index');

      if (error) throw error;
      setPhotos(data || []);
    } catch (error) {
      console.error('Erro ao buscar fotos:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!business) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Serviço não encontrado</h1>
          <Button onClick={() => navigate('/')}>Voltar ao início</Button>
        </div>
      </div>
    );
  }

  const handleCall = () => {
    window.open(`tel:${business.phone}`, '_self');
  };

  const handleLocation = () => {
    const query = encodeURIComponent(business.address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate(`/categoria/${business.category_id}`)}
            className="gap-2 mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para {business.categories?.name}
          </Button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white p-6 rounded-lg shadow">
          {/* Header com logo e informações básicas */}
          <div className="flex items-start gap-6 mb-6">
            {business.logo_url && (
              <div className="w-20 h-20 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                <img 
                  src={business.logo_url} 
                  alt={`Logo ${business.name}`}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{business.name}</h1>
              <p className="text-blue-600 mb-2">{business.categories?.name}</p>
              <p className="text-gray-600">{business.description}</p>
            </div>
          </div>

          {/* Imagem principal do estabelecimento */}
          {business.image_url && (
            <div className="mb-6">
              <div className="w-full aspect-[16/9] rounded-lg overflow-hidden bg-gray-100">
                <img 
                  src={business.image_url} 
                  alt={business.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          {/* Galeria de fotos - apenas para plano premium */}
          {photos.length > 0 && business.plan === 'premium' && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-4">Galeria de Fotos</h3>
              {photos.length === 1 ? (
                <div className="w-full aspect-[16/9] rounded-lg overflow-hidden bg-gray-100">
                  <img 
                    src={photos[0].photo_url} 
                    alt={`Foto do ${business.name}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <Carousel className="w-full">
                  <CarouselContent>
                    {photos.map((photo, index) => (
                      <CarouselItem key={photo.id}>
                        <div className="aspect-[16/9] rounded-lg overflow-hidden bg-gray-100">
                          <img 
                            src={photo.photo_url} 
                            alt={`Foto ${index + 1} do ${business.name}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
              )}
            </div>
          )}

          {/* Informações de contato */}
          <div className="space-y-4 mb-6">
            <h3 className="text-xl font-semibold">Informações de Contato</h3>
            
            <div className="flex items-center gap-3 text-gray-700">
              <Phone className="h-5 w-5 text-blue-500 flex-shrink-0" />
              <span className="text-lg">{business.phone}</span>
            </div>
            
            <div className="flex items-center gap-3 text-gray-700">
              <MapPin className="h-5 w-5 text-blue-500 flex-shrink-0" />
              <span>{business.address}</span>
            </div>
            
            {business.hours && (
              <div className="flex items-center gap-3 text-gray-700">
                <Clock className="h-5 w-5 text-blue-500 flex-shrink-0" />
                <span>{business.hours}</span>
              </div>
            )}
          </div>

          {/* Links de redes sociais - apenas para plano premium */}
          {business.plan === 'premium' && (business.facebook_url || business.instagram_url || business.linkedin_url || business.website_url) && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-4">Redes Sociais</h3>
              <div className="flex gap-4">
                {business.facebook_url && (
                  <a href={business.facebook_url} target="_blank" rel="noopener noreferrer" 
                     className="text-blue-600 hover:underline">Facebook</a>
                )}
                {business.instagram_url && (
                  <a href={business.instagram_url} target="_blank" rel="noopener noreferrer"
                     className="text-pink-600 hover:underline">Instagram</a>
                )}
                {business.linkedin_url && (
                  <a href={business.linkedin_url} target="_blank" rel="noopener noreferrer"
                     className="text-blue-700 hover:underline">LinkedIn</a>
                )}
                {business.website_url && (
                  <a href={business.website_url} target="_blank" rel="noopener noreferrer"
                     className="text-gray-600 hover:underline">Website</a>
                )}
              </div>
            </div>
          )}

          {/* Botões de ação */}
          <div className="flex gap-4">
            <Button 
              onClick={handleCall}
              className="flex-1 bg-green-600 hover:bg-green-700"
              size="lg"
            >
              <Phone className="h-5 w-5 mr-2" />
              Ligar Agora
            </Button>
            <Button 
              onClick={handleLocation}
              variant="outline"
              className="flex-1"
              size="lg"
            >
              <MapPin className="h-5 w-5 mr-2" />
              Ver Localização
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicePage;
