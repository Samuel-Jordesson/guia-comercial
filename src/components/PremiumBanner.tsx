import { Crown, Star, Image, Globe, Users, ArrowRight, Sparkles, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface PremiumBannerProps {
  onUpgrade: () => void;
}

const PremiumBanner = ({ onUpgrade }: PremiumBannerProps) => {
  const premiumFeatures = [
    { icon: <Crown className="h-4 w-4" />, text: "Logo da empresa", color: "text-yellow-600" },
    { icon: <Image className="h-4 w-4" />, text: "Galeria de fotos", color: "text-blue-600" },
    { icon: <Users className="h-4 w-4" />, text: "Redes sociais", color: "text-purple-600" },
    { icon: <Star className="h-4 w-4" />, text: "Destaque nas buscas", color: "text-orange-600" },
    { icon: <Globe className="h-4 w-4" />, text: "Website próprio", color: "text-green-600" }
  ];

  return (
    <Card className="p-8 border-2 border-[#21366B] bg-gradient-to-br from-[#21366B]/5 via-[#1a2a56]/10 to-[#21366B]/5 shadow-xl backdrop-blur-sm relative overflow-hidden card-hover">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2321366B' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>
      
      {/* Header do card */}
      <div className="flex items-center gap-4 mb-6 relative z-10">
        <div className="w-12 h-12 bg-gradient-to-br from-[#21366B] to-[#1a2a56] rounded-full flex items-center justify-center shadow-lg">
          <Sparkles className="h-6 w-6 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-[#21366B]">
            Upgrade para Premium
          </h3>
          <p className="text-gray-600">
            Destaque sua empresa na comunidade de Barcarena
          </p>
        </div>
      </div>

      {/* Descrição e preço */}
      <div className="mb-6 relative z-10">
        <p className="text-gray-700 text-base leading-relaxed mb-4">
          Tenha muito mais visibilidade e recursos exclusivos para destacar seu negócio no Guia Comercial de Barcarena. 
          Conecte-se com mais clientes e cresça seu negócio.
        </p>
        
        <div className="flex items-center gap-6 mb-6">
          <div className="text-3xl font-bold text-[#21366B]">
            R$ 29,90
          </div>
          <div className="text-sm">
            <div className="line-through text-gray-500">R$ 99,90</div>
            <div className="text-green-600 font-semibold">70% de desconto</div>
          </div>
        </div>
      </div>

      {/* Recursos Premium em Lista */}
      <div className="mb-6 relative z-10">
        <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <CheckCircle className="h-5 w-5 text-green-600" />
          Recursos Premium Inclusos:
        </h4>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {premiumFeatures.map((feature, index) => (
            <div key={index} className="flex flex-col items-center gap-2 p-3 bg-white/80 rounded-lg backdrop-blur-sm border border-white/30 text-center shadow-sm hover:shadow-md transition-shadow duration-300 card-hover">
              <div className={`w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm ${feature.color}`}>
                {feature.icon}
              </div>
              <span className="text-xs font-medium text-gray-700 leading-tight">
                {feature.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Botão de ação */}
      <div className="text-center relative z-10">
        <Button 
          onClick={onUpgrade}
          className="bg-gradient-to-r from-[#21366B] to-[#1a2a56] hover:from-[#1a2a56] hover:to-[#21366B] text-white font-semibold px-8 py-4 text-lg gap-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 btn-portal"
          size="default"
        >
          <Crown className="h-5 w-5" />
          Virar Premium Agora
          <ArrowRight className="h-5 w-5" />
        </Button>
        
        <p className="text-sm text-gray-500 mt-3">
          Pagamento seguro via Stripe • Cancelamento a qualquer momento
        </p>
      </div>
    </Card>
  );
};

export default PremiumBanner;