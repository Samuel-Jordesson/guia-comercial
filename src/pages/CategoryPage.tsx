
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import BusinessListItem from "@/components/BusinessListItem";
import BusinessOwnerCTA from "@/components/BusinessOwnerCTA";
import ServiceModal from "@/components/ServiceModal";
import { useCategories } from "@/hooks/useCategories";
import { useBusinesses } from "@/hooks/useBusinesses";
import { Loader2 } from "lucide-react";

const CategoryPage = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const [selectedBusiness, setSelectedBusiness] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { data: categories } = useCategories();
  const { data: businesses, isLoading } = useBusinesses(categoryId);
  
  const category = categories?.find(cat => cat.id === categoryId);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!category && !isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Categoria não encontrada</h1>
          <Button onClick={() => navigate('/')}>Voltar ao início</Button>
        </div>
      </div>
    );
  }

  const handleBusinessClick = (business: any) => {
    setSelectedBusiness(business);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header da categoria */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 md:py-6">
          <div className="flex items-center gap-4 mb-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigate('/')}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </Button>
          </div>
          
          {category && (
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-[#21366B] to-[#1a2a56] flex items-center justify-center">
                <span className="text-2xl">{category.icon || '📱'}</span>
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{category.name}</h1>
                <p className="text-gray-600 text-sm md:text-base">
                  {businesses?.length || 0} estabelecimentos encontrados
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Layout responsivo da lista de empresas */}
      <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 md:gap-8">
          {/* Lista de empresas - layout responsivo */}
          <div className="xl:col-span-3">
            {businesses && businesses.length > 0 ? (
              <div className="space-y-4">
                {businesses.map((business) => (
                  <BusinessListItem 
                    key={business.id}
                    business={business}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">{category?.icon || '📱'}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  Nenhuma empresa cadastrada ainda
                </h3>
                <p className="text-gray-500">
                  Seja o primeiro a cadastrar sua empresa nesta categoria!
                </p>
              </div>
            )}
          </div>
          
          {/* CTA lateral - oculto no mobile */}
          <div className="hidden xl:block xl:col-span-1">
            <div className="sticky top-8">
              <BusinessOwnerCTA />
            </div>
          </div>
        </div>
        
        {/* CTA no mobile - aparece no final */}
        <div className="xl:hidden mt-8">
          <BusinessOwnerCTA />
        </div>
      </div>

      {/* Modal do serviço */}
      <ServiceModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        business={selectedBusiness}
      />
    </div>
  );
};

export default CategoryPage;
