
import { useState, useRef, useEffect } from "react";
import { Search, MapPin, Building2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useSearch } from "@/hooks/useSearch";
import SearchResults from "@/components/SearchResults";
import { useBusinesses } from "@/hooks/useBusinesses";

const Header = () => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const { searchTerm, setSearchTerm, searchResults, isSearching } = useSearch();
  const { data: businesses } = useBusinesses();
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const businessCount = businesses?.length || 0;

  return (
    <header className="relative z-20 bg-gradient-to-br from-[#21366B] via-[#1a2a56] to-[#21366B] py-16 px-4 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>
      
      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Hero Section */}
        <div className="mb-12 animate-fade-in-up">
          <div className="flex items-center justify-center mb-6">
            <Building2 className="h-12 w-12 text-white mr-4" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Guia Comercial
            </h1>
          </div>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Descubra os melhores estabelecimentos de Barcarena. 
            Encontre serviços, produtos e empresas com facilidade.
          </p>
        </div>

        {/* Search Section */}
        <div className="relative max-w-2xl mx-auto mb-8" ref={searchRef}>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 z-10" />
            <Input 
              placeholder="Buscar serviços, empresas ou categorias..." 
              className="pl-12 py-4 rounded-full border-0 bg-white/95 backdrop-blur-sm shadow-lg text-lg placeholder-gray-500 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#21366B] input-portal"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
            />
          </div>
          
          {isSearchFocused && isSearching && (
            <SearchResults 
              results={searchResults} 
              onClose={() => setIsSearchFocused(false)}
            />
          )}
        </div>
        
        {/* Stats Section */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 text-white">
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 card-hover">
            <MapPin className="h-5 w-5 text-blue-200" />
            <span className="font-medium">{businessCount} empresas ativas</span>
          </div>
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 card-hover">
            <Building2 className="h-5 w-5 text-blue-200" />
            <span className="font-medium">8 categorias</span>
          </div>
          
        </div>
      </div>
    </header>
  );
};

export default Header;
