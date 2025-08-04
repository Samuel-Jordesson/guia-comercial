
import { useState, useMemo } from "react";
import { useBusinesses } from "@/hooks/useBusinesses";
import { useCategories } from "@/hooks/useCategories";

export const useSearch = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { data: businesses } = useBusinesses();
  const { data: categories } = useCategories();

  const searchResults = useMemo(() => {
    if (!searchTerm.trim()) return [];

    const term = searchTerm.toLowerCase().trim();
    const results: Array<{ type: 'business' | 'category'; data: any }> = [];

    // Buscar em empresas
    businesses?.forEach(business => {
      if (
        business.name.toLowerCase().includes(term) ||
        business.description?.toLowerCase().includes(term) ||
        business.categories?.name.toLowerCase().includes(term)
      ) {
        results.push({ type: 'business', data: business });
      }
    });

    // Buscar em categorias
    categories?.forEach(category => {
      if (category.name.toLowerCase().includes(term)) {
        results.push({ type: 'category', data: category });
      }
    });

    return results;
  }, [searchTerm, businesses, categories]);

  return {
    searchTerm,
    setSearchTerm,
    searchResults,
    isSearching: searchTerm.trim().length > 0
  };
};
