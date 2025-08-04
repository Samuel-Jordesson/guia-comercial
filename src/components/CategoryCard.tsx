
// Componente para exibir card de categoria com ícone minimalista
import { Card } from "@/components/ui/card";
import { categories } from "@/data/categories";

interface CategoryCardProps {
  category: {
    id: string;
    name: string;
    icon: string;
  };
  businessCount: number;
  onClick: () => void;
}

const CategoryCard = ({ category, businessCount, onClick }: CategoryCardProps) => {
  // Buscar o ícone Lucide correspondente
  const categoryData = categories.find(cat => cat.id === category.id);
  const LucideIcon = categoryData?.lucideIcon;

  return (
    <Card 
      className="p-6 cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-105 bg-white border-2 border-[#21366B] rounded-xl"
      onClick={onClick}
    >
      <div className="flex flex-col items-center text-center space-y-4">
        {/* Ícone com gradiente do Portal Barcarena */}
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#21366B] to-[#1a2a56] flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
          {LucideIcon ? (
            <LucideIcon className="h-8 w-8 text-white" />
          ) : (
            <span className="text-2xl">{category.icon}</span>
          )}
        </div>
        
        {/* Nome da categoria */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-1 group-hover:text-[#21366B] transition-colors duration-300">
            {category.name}
          </h3>
          
          {/* Contador de empresas */}
          <p className="text-sm text-gray-500 group-hover:text-[#1a2a56] transition-colors duration-300">
            {businessCount} {businessCount === 1 ? 'empresa' : 'empresas'}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default CategoryCard;
