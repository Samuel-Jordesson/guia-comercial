
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import CategoryCard from "@/components/CategoryCard";
import BusinessOwnerCTA from "@/components/BusinessOwnerCTA";
import { useCategories } from "@/hooks/useCategories";
import { useBusinesses } from "@/hooks/useBusinesses";
import { Loader2, MapPin, Users, TrendingUp } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  const { data: categories, isLoading: categoriesLoading } = useCategories();
  const { data: businesses } = useBusinesses();

  const handleCategoryClick = (categoryId: string) => {
    navigate(`/categoria/${categoryId}`);
  };

  // Contar empresas por categoria
  const getBusinessCountForCategory = (categoryId: string) => {
    return businesses?.filter(business => business.category_id === categoryId).length || 0;
  };

  if (categoriesLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="spinner-portal mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Carregando categorias...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4 py-16">
        {/* Seção de categorias */}
        <section className="mb-20 animate-fade-in-up">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#21366B] mb-4">
              Explore por Categoria
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Encontre exatamente o que você procura navegando pelas categorias disponíveis. 
              Cada categoria reúne empresas especializadas para atender suas necessidades.
            </p>
          </div>
          
          {/* Layout responsivo: coluna no mobile, grid no desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-30 xl:grid-cols-4 gap-6">
            {categories?.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                businessCount={getBusinessCountForCategory(category.id)}
                onClick={() => handleCategoryClick(category.id)}
              />
            ))}
          </div>
        </section>

        {/* Seção de destaque */}
        <section className="mb-20 animate-fade-in-up">
          <div className="bg-gradient-to-br from-[#21366B] to-[#1a2a56] rounded-2xl p-8 text-white text-center card-hover">
            <h3 className="text-3xl font-bold mb-4">
              Encontre o que você precisa em Barcarena
            </h3>
            <p className="text-xl text-blue-100 mb-6 max-w-2xl mx-auto">
              O Guia Comercial conecta você aos estabelecimentos da cidade.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 card-hover">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span>Empresas verificadas</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 card-hover">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span>Informações atualizadas</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 card-hover">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span>Fácil de usar</span>
              </div>
            </div>
          </div>
        </section>

        {/* CTA para empresários */}
        <section className="max-w-4xl mx-auto animate-fade-in-up">
          <BusinessOwnerCTA />
        </section>
      </main>
    </div>
  );
};

export default Index;
