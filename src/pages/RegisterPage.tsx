
// Página de registro de empresa com redirecionamento automático para dashboard
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Building2, User, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import BusinessForm from "@/components/admin/BusinessForm";
import LGPDModal from "@/components/LGPDModal";
import PremiumBanner from "@/components/PremiumBanner";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  
  // Estados para controlar o modal LGPD e dados do formulário
  const [showLGPDModal, setShowLGPDModal] = useState(false);
  const [formData, setFormData] = useState<any>(null);
  const [authData, setAuthData] = useState({ email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  
  // Pegar plano selecionado da URL
  const plan = searchParams.get('plano') || 'free';

  // Função para atualizar dados de autenticação
  const handleAuthChange = (field: string, value: string) => {
    setAuthData(prev => ({ ...prev, [field]: value }));
  };

  // Função chamada quando o formulário é submetido
  const handleFormSubmit = (data: any) => {
    // Validar campos obrigatórios de autenticação
    if (!authData.email || !authData.password) {
      toast({
        title: "Erro",
        description: "Por favor, preencha email e senha para criar sua conta",
        variant: "destructive"
      });
      return;
    }

    // Validar confirmação de senha
    if (authData.password !== authData.confirmPassword) {
      toast({
        title: "Erro", 
        description: "As senhas não coincidem",
        variant: "destructive"
      });
      return;
    }

    // Salvar dados e mostrar modal LGPD
    setFormData({ ...data, ...authData, plan });
    setShowLGPDModal(true);
  };

  // Função para upgrade para premium
  const handleUpgradeToPremium = () => {
    // Navegar para página de cadastro premium
    navigate('/cadastro?plano=premium');
  };

  // Função para processar cadastro após aceite da LGPD
  const handleLGPDAccept = async () => {
    setLoading(true);
    setShowLGPDModal(false);
    
    try {
      // Criar conta do usuário no Supabase Auth
      const { data: authResult, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/guia-comercial/dashboard`
        }
      });

      if (authError) throw authError;

      if (authResult.user) {
        // Preparar dados da empresa
        const businessData = {
          name: formData.name,
          phone: formData.phone,
          description: formData.description,
          address: formData.address,
          hours: formData.hours,
          category_id: formData.category_id,
          plan: formData.plan,
          user_id: authResult.user.id,
          lgpd_accepted: true,
          facebook_url: formData.facebook_url || null,
          instagram_url: formData.instagram_url || null,
          linkedin_url: formData.linkedin_url || null,
          website_url: formData.website_url || null
        };

        // Inserir empresa no banco
        const { data: businessResult, error: businessError } = await supabase
          .from('businesses')
          .insert([businessData])
          .select()
          .single();

        if (businessError) throw businessError;

        // Se for plano premium, redirecionar para checkout
        if (formData.plan === 'premium') {
          navigate(`/checkout?businessId=${businessResult.id}`);
          return;
        }

        toast({
          title: "Sucesso!",
          description: "Empresa cadastrada com sucesso! Redirecionando para dashboard..."
        });

        // Redirecionar para dashboard para edição
        setTimeout(() => {
          navigate('/dashboard');
        }, 1000);
      }
    } catch (error: any) {
      console.error('Erro no cadastro:', error);
      toast({
        title: "Erro",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header minimalista */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate('/planos')}
            className="gap-2 text-gray-600 hover:text-[#21366B] hover:bg-gray-100"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar aos planos
          </Button>
        </div>
      </div>

      {/* Conteúdo principal */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header da página */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#21366B]/10 text-[#21366B] px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Building2 className="h-4 w-4" />
            {plan === 'premium' ? 'Plano Premium' : 'Plano Gratuito'}
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Cadastre sua Empresa
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Preencha as informações da sua empresa e crie sua conta de acesso ao Guia Comercial de Barcarena
          </p>
        </div>

        {/* Banner Premium - apenas para plano grátis */}
        {plan === 'free' && (
          <div className="mb-8">
            <PremiumBanner onUpgrade={handleUpgradeToPremium} />
          </div>
        )}

        {/* Formulário principal */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Coluna da esquerda - Dados de acesso */}
          <div className="lg:col-span-1">
            <Card className="p-6 border-0 shadow-lg bg-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#21366B]/10 rounded-full flex items-center justify-center">
                  <User className="h-5 w-5 text-[#21366B]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Dados de Acesso</h3>
                  <p className="text-sm text-gray-500">Crie sua conta</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={authData.email}
                    onChange={(e) => handleAuthChange('email', e.target.value)}
                    placeholder="seu@email.com"
                    className="mt-1 border-gray-300 focus:border-[#21366B] focus:ring-[#21366B]"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="password" className="text-sm font-medium text-gray-700">Senha *</Label>
                  <Input
                    id="password"
                    type="password"
                    value={authData.password}
                    onChange={(e) => handleAuthChange('password', e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="mt-1 border-gray-300 focus:border-[#21366B] focus:ring-[#21366B]"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">Confirmar Senha *</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={authData.confirmPassword}
                    onChange={(e) => handleAuthChange('confirmPassword', e.target.value)}
                    placeholder="Confirme sua senha"
                    className="mt-1 border-gray-300 focus:border-[#21366B] focus:ring-[#21366B]"
                    required
                  />
                </div>
              </div>

              {/* Informações de segurança */}
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-[#21366B] mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-[#21366B]">Segurança</p>
                    <p className="text-xs text-gray-600 mt-1">
                      Sua conta será protegida e seus dados ficarão seguros conosco.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Coluna da direita - Dados da empresa */}
          <div className="lg:col-span-2">
            <Card className="p-6 border-0 shadow-lg bg-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#21366B]/10 rounded-full flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-[#21366B]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Dados da Empresa</h3>
                  <p className="text-sm text-gray-500">Informações do seu negócio</p>
                </div>
              </div>

              {/* Formulário de dados da empresa */}
              <BusinessForm 
                onSave={handleFormSubmit}
                showSocialMedia={plan === 'premium'}
                showWebsite={plan === 'premium'}
                submitButtonText={loading ? "Cadastrando..." : "Cadastrar Empresa"}
                disabled={loading}
              />
            </Card>
          </div>
        </div>

        {/* Informações adicionais */}
        <div className="mt-12 text-center">
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 max-w-2xl mx-auto shadow-sm">
            <p className="text-gray-600 text-sm">
              Ao cadastrar sua empresa, você concorda com nossos{" "}
              <Button variant="link" className="text-[#21366B] p-0 h-auto font-medium">
                Termos de Uso
              </Button>{" "}
              e{" "}
              <Button variant="link" className="text-[#21366B] p-0 h-auto font-medium">
                Política de Privacidade
              </Button>
            </p>
          </div>
        </div>
      </div>

      {/* Modal LGPD */}
      <LGPDModal
        isOpen={showLGPDModal}
        onAccept={handleLGPDAccept}
        onClose={() => setShowLGPDModal(false)}
      />
    </div>
  );
};

export default RegisterPage;
