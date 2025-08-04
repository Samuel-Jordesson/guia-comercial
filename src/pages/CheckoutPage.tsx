
// Página de checkout para pagamento do plano premium via Mercado Pago
import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, CreditCard, Shield, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useCreateStripeCheckout } from "@/hooks/useStripe";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  
  // Estados para controlar o checkout
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [userBusiness, setUserBusiness] = useState<any>(null);
  
  // Hook para criar checkout Stripe
  const createCheckout = useCreateStripeCheckout();
  
  // Informações do plano premium
  const premiumPrice = 29.90;
  const businessId = searchParams.get('businessId');

  // Verificar autenticação e buscar dados do usuário
  useEffect(() => {
    checkUserAndBusiness();
  }, [businessId]);

  const checkUserAndBusiness = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast({
          title: "Erro",
          description: "Você precisa estar logado para fazer o upgrade",
          variant: "destructive"
        });
        navigate('/auth');
        return;
      }

      setUser(user);

      // Buscar negócio do usuário
      if (businessId) {
        const { data: business, error } = await supabase
          .from('businesses')
          .select('*')
          .eq('id', businessId)
          .eq('user_id', user.id)
          .single();

        if (error || !business) {
          toast({
            title: "Erro",
            description: "Negócio não encontrado ou você não tem permissão",
            variant: "destructive"
          });
          navigate('/dashboard');
          return;
        }

        setUserBusiness(business);
      }
    } catch (error) {
      console.error('Erro ao verificar usuário:', error);
      navigate('/auth');
    }
  };

  // Função para processar pagamento via Stripe
  const handlePayment = async () => {
    if (!userBusiness) {
      toast({
        title: "Erro",
        description: "Negócio não encontrado",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);

    try {
      const result = await createCheckout.mutateAsync(userBusiness.id);
      if (result?.url) {
        // Redirecionar para Stripe checkout
        window.location.href = result.url;
      }
    } catch (error: any) {
      console.error('Erro no pagamento:', error);
      toast({
        title: "Erro",
        description: error.message || "Erro ao processar pagamento",
        variant: "destructive"
      });
      setLoading(false);
    }
  };

  if (!userBusiness) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate('/dashboard')}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar ao Dashboard
          </Button>
        </div>
      </div>

      {/* Conteúdo do checkout */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Upgrade para Premium
          </h1>
          <p className="text-gray-600">
            Destaque sua empresa e ganhe mais visibilidade
          </p>
        </div>

        {/* Resumo do negócio */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Resumo do Upgrade
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="font-medium">Empresa:</span>
                <span>{userBusiness.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Plano atual:</span>
                <span className="text-gray-600">Gratuito</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Novo plano:</span>
                <span className="text-blue-600 font-medium">Premium</span>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-green-600">R$ {premiumPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Benefícios premium */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Benefícios Premium
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Posição prioritária na categoria (top 3)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Destaque visual com cor azul</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Galeria de até 3 fotos adicionais</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Links para redes sociais</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Link para website</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Botão de pagamento */}
        <Card>
          <CardContent className="pt-6">
            <Button 
              onClick={handlePayment}
              disabled={loading}
              className="w-full h-12 text-lg bg-blue-600 hover:bg-blue-700"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Processando...
                </>
              ) : (
                <>
                  <CreditCard className="h-5 w-5 mr-2" />
                  Pagar com Stripe
                </>
              )}
            </Button>
            
            <div className="mt-4 text-center text-sm text-gray-500">
              <p>Pagamento seguro via Stripe</p>
              <p>Cartão de crédito e outros métodos</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CheckoutPage;
