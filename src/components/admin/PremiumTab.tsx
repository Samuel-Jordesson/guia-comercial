
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Crown, Edit, Trash2, Calendar, DollarSign } from "lucide-react";

interface PremiumTabProps {
  businesses: any[];
  categories: any[];
  onEditBusiness: (business: any) => void;
  onDeleteBusiness: (id: string) => void;
  formatDate: (dateString: string) => string;
}

const PremiumTab = ({ 
  businesses, 
  categories, 
  onEditBusiness, 
  onDeleteBusiness, 
  formatDate 
}: PremiumTabProps) => {
  // Filtrar apenas empresas premium
  const premiumBusinesses = businesses?.filter(b => b.plan === 'premium') || [];

  // Agrupar empresas premium por categoria
  const premiumByCategory = premiumBusinesses.reduce((acc, business) => {
    const categoryId = business.category_id;
    if (!acc[categoryId]) {
      acc[categoryId] = [];
    }
    acc[categoryId].push(business);
    return acc;
  }, {} as Record<string, any[]>);

  // Calcular estatísticas
  const totalPremium = premiumBusinesses.length;
  const totalRevenue = premiumBusinesses.length * 50; // Assumindo R$ 50 por premium

  return (
    <div className="space-y-6">
      {/* Estatísticas do Premium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Crown className="h-8 w-8 text-yellow-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800">{totalPremium}</h3>
            <p className="text-gray-600">Empresas Premium</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800">R$ {totalRevenue}</h3>
            <p className="text-gray-600">Receita Total</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800">{Object.keys(premiumByCategory).length}</h3>
            <p className="text-gray-600">Categorias Ativas</p>
          </CardContent>
        </Card>
      </div>

      {/* Lista de empresas premium por categoria */}
      <div className="space-y-6">
        {categories?.map((category) => {
          const categoryPremium = premiumByCategory[category.id] || [];
          
          if (categoryPremium.length === 0) return null;
          
          return (
            <Card key={category.id}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{category.icon}</span>
                    {category.name} Premium
                  </div>
                  <Badge className="bg-yellow-500">
                    {categoryPremium.length}/3 Vagas
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {categoryPremium
                    .sort((a, b) => (a.premium_order || 0) - (b.premium_order || 0))
                    .map((business) => (
                    <div key={business.id} className="flex items-center justify-between p-4 border-2 border-yellow-200 rounded-lg bg-yellow-50">
                      <div className="flex items-center gap-4">
                        {/* Logo da empresa */}
                        {business.logo_url && (
                          <img 
                            src={business.logo_url} 
                            alt={business.name}
                            className="w-12 h-12 object-contain rounded border"
                          />
                        )}
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium text-gray-800">{business.name}</h4>
                            <Badge className="bg-yellow-500">
                              <Crown className="h-3 w-3 mr-1" />
                              Posição #{business.premium_order}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600">{business.phone}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-500 mt-1">
                            <span>Premium desde: {formatDate(business.premium_paid_at)}</span>
                            <span>•</span>
                            <span>Status: {business.status}</span>
                          </div>
                          {/* Informações adicionais para premium */}
                          {business.facebook_url && (
                            <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mr-1 mt-1">
                              Facebook
                            </span>
                          )}
                          {business.instagram_url && (
                            <span className="inline-block bg-pink-100 text-pink-800 text-xs px-2 py-1 rounded mr-1 mt-1">
                              Instagram
                            </span>
                          )}
                          {business.linkedin_url && (
                            <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mr-1 mt-1">
                              LinkedIn
                            </span>
                          )}
                          {business.website_url && (
                            <span className="inline-block bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded mr-1 mt-1">
                              Website
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => onEditBusiness(business)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="text-red-600"
                          onClick={() => onDeleteBusiness(business.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
        
        {/* Mensagem se não há empresas premium */}
        {totalPremium === 0 && (
          <Card>
            <CardContent className="p-8 text-center">
              <Crown className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-600 mb-2">
                Nenhuma empresa premium encontrada
              </h3>
              <p className="text-gray-500">
                As empresas que adquirirem o plano premium aparecerão aqui.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default PremiumTab;
