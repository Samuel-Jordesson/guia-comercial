
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Store, LogIn, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSystemSettings } from "@/hooks/useSystemSettings";

const BusinessOwnerCTA = () => {
  const navigate = useNavigate();
  const { data: settings } = useSystemSettings();

  const handleCadastro = () => {
    if (settings?.premium_plans_enabled) {
      navigate('/planos');
    } else {
      navigate('/cadastro');
    }
  };

  const handleLogin = () => {
    navigate('/auth');
  };

  return (
    <Card className="p-8 bg-gradient-to-br from-[#21366B]/5 via-[#1a2a56]/10 to-[#21366B]/5 border-2 border-[#21366B]/20 shadow-xl backdrop-blur-sm relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2321366B' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>
      
      <div className="text-center relative z-10">
        <div className="w-20 h-20 bg-gradient-to-br from-[#21366B] to-[#1a2a56] rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
          <Store className="h-10 w-10 text-white" />
        </div>
        
        <h3 className="text-2xl font-bold text-[#21366B] mb-4">
          Tem uma empresa em Barcarena?
        </h3>
        
        <p className="text-gray-700 mb-8 leading-relaxed max-w-2xl mx-auto">
          Cadastre sua empresa gratuitamente e apareça nos resultados de busca. 
          Conecte-se com mais clientes e faça parte da comunidade comercial de Barcarena!
        </p>
        
        <div className="space-y-4 max-w-md mx-auto">
          <Button 
            onClick={handleCadastro}
            className="w-full bg-gradient-to-r from-[#21366B] to-[#1a2a56] hover:from-[#1a2a56] hover:to-[#21366B] text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 btn-portal"
          >
            <Plus className="h-6 w-6 mr-3" />
            Cadastrar
          </Button>
          
          <Button 
            onClick={handleLogin}
            variant="outline"
            className="w-full border-2 border-[#21366B] text-[#21366B] hover:bg-[#21366B] hover:text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 btn-portal"
          >
            <LogIn className="h-6 w-6 mr-3" />
            Login
          </Button>
        </div>
        
        <div className="mt-8 flex justify-center items-center gap-6 text-sm">
          <span className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            Cadastro grátis
          </span>
          <span className="flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            Aprovação rápida
          </span>
          
        </div>
      </div>
    </Card>
  );
};

export default BusinessOwnerCTA;
