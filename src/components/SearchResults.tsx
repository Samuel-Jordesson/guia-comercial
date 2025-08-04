
import { useNavigate } from "react-router-dom";
import { Building2, Tag } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface SearchResultsProps {
  results: Array<{ type: 'business' | 'category'; data: any }>;
  onClose: () => void;
}

const SearchResults = ({ results, onClose }: SearchResultsProps) => {
  const navigate = useNavigate();

  const handleBusinessClick = (business: any) => {
    navigate(`/servico/${business.id}`);
    onClose();
  };

  const handleCategoryClick = (category: any) => {
    navigate(`/categoria/${category.id}`);
    onClose();
  };

  if (results.length === 0) {
    return (
      <Card className="absolute top-full left-0 right-0 mt-2 p-4 bg-white shadow-lg border z-50">
        <p className="text-gray-500 text-center">Nenhum resultado encontrado</p>
      </Card>
    );
  }

  return (
    <Card className="absolute top-full left-0 right-0 mt-2 p-2 bg-white shadow-lg border z-50 max-h-96 overflow-y-auto">
      <div className="space-y-1">
        {results.map((result, index) => (
          <div key={`${result.type}-${result.data.id}-${index}`}>
            {result.type === 'business' ? (
              <Button
                variant="ghost"
                className="w-full justify-start p-3 h-auto"
                onClick={() => handleBusinessClick(result.data)}
              >
                <div className="flex items-center gap-3">
                  <Building2 className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  <div className="text-left">
                    <div className="font-medium">{result.data.name}</div>
                    <div className="text-sm text-gray-500">
                      {result.data.categories?.name}
                    </div>
                  </div>
                </div>
              </Button>
            ) : (
              <Button
                variant="ghost"
                className="w-full justify-start p-3 h-auto"
                onClick={() => handleCategoryClick(result.data)}
              >
                <div className="flex items-center gap-3">
                  <Tag className="h-4 w-4 text-green-500 flex-shrink-0" />
                  <div className="text-left">
                    <div className="font-medium">{result.data.name}</div>
                    <div className="text-sm text-gray-500">Categoria</div>
                  </div>
                </div>
              </Button>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
};

export default SearchResults;
