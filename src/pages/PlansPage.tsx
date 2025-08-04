
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, ArrowLeft, Crown, Sparkles, LogIn, Star } from "lucide-react";
import Header from "@/components/Header";
import { useSystemSettings } from "@/hooks/useSystemSettings";

const PlansPage = () => {
  const navigate = useNavigate();
  const { data: settings, isLoading } = useSystemSettings();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Carregando...</p>
        </div>
      </div>
    );
  }

  // Se os planos premium estão desativados, redirecionar para home
  if (!settings?.premium_plans_enabled) {
    navigate('/');
    return null;
  }

  const plans = [
    {
      id: "free",
      name: "Plano Gratuito",
      price: "Grátis",
      description: "Perfeito para começar sua jornada digital",
      features: [
        "Cadastro básico da empresa",
        "Informações de contato ",
        "Coloque seu endereço",
        "Visibilidade na comunidade"
      ],
      buttonText: "Começar Gratuitamente",
      popular: false,
      icon: <Sparkles className="h-6 w-6" />
    }
  ];

  const handlePlanSelect = (planId: string) => {
    navigate(`/cadastro?plano=${planId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      
      
      <div className="max-w-6xl mx-auto px-4 py-12">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => navigate('/')}
          className="gap-2 mb-8 hover:bg-white/50"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao início
        </Button>

        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            
          </div>
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent">
            Escolha seu Plano
          </h1>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto leading-relaxed">
            Selecione o plano ideal para destacar seu negócio e conectar com a comunidade de Barcarena
          </p>
          
          <div className="mt-8">
            <Button 
              variant="outline" 
              onClick={() => navigate('/auth')}
              className="gap-2 hover:bg-white/80 transition-all duration-200"
              size="lg"
            >
              <LogIn className="h-4 w-4" />
              Já tenho conta - Fazer Login
            </Button>
          </div>
        </div>

        {/* Card Centralizado */}
        <div className="flex justify-center">
          <div className="max-w-md w-full">
            {plans.map((plan) => (
              <Card 
                key={plan.id} 
                className="relative transition-all duration-300 hover:shadow-2xl hover:scale-105 border-2 border-blue-200 bg-white/90 backdrop-blur-sm"
              >
                {/* Badge de Recomendado */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  
                </div>
                
                <CardHeader className="text-center pb-6 pt-8">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100 shadow-lg">
                    <div className="text-blue-600">
                      {plan.icon}
                    </div>
                  </div>
                  <CardTitle className="text-3xl font-bold text-gray-900">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-blue-600">
                      {plan.price}
                    </span>
                  </div>
                  <CardDescription className="mt-3 text-gray-600 text-lg">
                    {plan.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4 px-8">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center bg-green-100 shadow-sm">
                        <Check className="h-4 w-4 text-green-600" />
                      </div>
                      <span className="text-gray-700 text-base">{feature}</span>
                    </div>
                  ))}
                </CardContent>
                
                <CardFooter className="px-8 pb-8">
                <Button 
  onClick={() => handlePlanSelect(plan.id)}
  className="w-full bg-[#21366b] hover:bg-[#1a2a56] text-white font-semibold py-3 text-lg shadow-lg hover:shadow-xl transition-all duration-200"
  size="lg"
>
  {plan.buttonText}
</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        {/* Informações Adicionais */}
        <div className="text-center mt-16">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 max-w-4xl mx-auto shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Por que escolher o Plano Gratuito?
            </h3>
            <div className="grid md:grid-cols-3 gap-6 mt-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Sparkles className="h-6 w-6 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Sem Custos</h4>
                <p className="text-gray-600 text-sm">Comece imediatamente sem nenhum investimento</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Check className="h-6 w-6 text-green-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Fácil de Usar</h4>
                <p className="text-gray-600 text-sm">Interface intuitiva e rápida de configurar</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Crown className="h-6 w-6 text-purple-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Visibilidade Local</h4>
                <p className="text-gray-600 text-sm">Apareça para clientes da região</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 text-lg">
            Tem dúvidas? Entre em contato conosco para mais informações.
          </p>
          <Button 
            variant="link" 
            className="text-blue-600 hover:text-blue-700 mt-2"
            onClick={() => navigate('/')}
          >
            Voltar ao início
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PlansPage;
