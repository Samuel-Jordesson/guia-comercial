
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Edit, Eye, Crown, Building2, Phone, MapPin, Calendar, TrendingUp, Users, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import UpgradeButton from "@/components/UpgradeButton";
import PaymentSuccessHandler from "@/components/PaymentSuccessHandler";
import PremiumTimeRemaining from "@/components/PremiumTimeRemaining";
import BusinessForm from "@/components/admin/BusinessForm";

const DashboardPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [user, setUser] = useState<any>(null);
  const [userBusiness, setUserBusiness] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    checkUserAndBusiness();
  }, []);

  const checkUserAndBusiness = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/auth');
        return;
      }

      setUser(user);

      // Buscar negócio do usuário
      const { data: business, error } = await supabase
        .from('businesses')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Erro ao buscar negócio:', error);
      } else if (business) {
        setUserBusiness(business);
      }
    } catch (error) {
      console.error('Erro ao verificar usuário:', error);
      navigate('/auth');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveBusiness = async (formData: any) => {
    try {
      const { error } = await supabase
        .from('businesses')
        .update(formData)
        .eq('id', userBusiness.id)
        .eq('user_id', user.id);

      if (error) throw error;

      toast({
        title: "Sucesso!",
        description: "Empresa atualizada com sucesso"
      });

      setIsEditing(false);
      // Recarregar dados
      checkUserAndBusiness();
    } catch (error: any) {
      toast({
        title: "Erro",
        description: error.message,
        variant: "destructive"
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#21366B] to-[#1a2a5a]">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#47B354] mx-auto mb-4"></div>
          <p className="text-lg font-medium">Carregando...</p>
        </div>
      </div>
    );
  }

  const isPremium = userBusiness?.plan === 'premium';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <PaymentSuccessHandler />
      
      {/* Header minimalista */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigate('/')}
              className="gap-2 text-[#21366B] hover:bg-[#21366B] hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar ao início
            </Button>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600 font-medium">
                Olá, {user?.email?.split('@')[0]}
              </span>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={async () => {
                  await supabase.auth.signOut();
                  navigate('/');
                }}
                className="border-[#21366B] text-[#21366B] hover:bg-[#21366B] hover:text-white"
              >
                Sair
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo principal */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header da página */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-[#21366B] mb-3">
            Dashboard
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Gerencie sua empresa e acompanhe seu desempenho no Guia Comercial de Barcarena
          </p>
        </div>

        {userBusiness ? (
          <div className="space-y-8">
            {!isEditing ? (
              <>
                {/* Card principal da empresa */}
                <Card className="border-0 shadow-lg bg-white rounded-2xl overflow-hidden">
                  <div className="bg-gradient-to-r from-[#21366B] to-[#1a2a5a] p-8 text-white">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                          <Building2 className="h-8 w-8" />
                        </div>
                        <div>
                          <h2 className="text-2xl font-bold">{userBusiness.name}</h2>
                          <p className="text-white/80">Empresa cadastrada</p>
                        </div>
                      </div>
                      <Badge className={`px-4 py-2 text-sm font-medium ${
                        isPremium 
                          ? 'bg-[#47B354] text-white' 
                          : 'bg-white/20 text-white'
                      }`}>
                        {isPremium ? (
                          <>
                            <Crown className="h-4 w-4 mr-2" />
                            Premium
                          </>
                        ) : (
                          'Gratuito'
                        )}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardContent className="p-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      {/* Informações principais */}
                      <div className="space-y-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#21366B]/10 rounded-lg flex items-center justify-center">
                            <Phone className="h-5 w-5 text-[#21366B]" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500 font-medium">Telefone</p>
                            <p className="text-lg font-semibold text-gray-900">{userBusiness.phone}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#21366B]/10 rounded-lg flex items-center justify-center">
                            <MapPin className="h-5 w-5 text-[#21366B]" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500 font-medium">Endereço</p>
                            <p className="text-lg font-semibold text-gray-900">{userBusiness.address}</p>
                          </div>
                        </div>

                        {userBusiness.description && (
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 bg-[#21366B]/10 rounded-lg flex items-center justify-center mt-1">
                              <Building2 className="h-5 w-5 text-[#21366B]" />
                            </div>
                            <div>
                              <p className="text-sm text-gray-500 font-medium">Descrição</p>
                              <p className="text-gray-900 leading-relaxed">{userBusiness.description}</p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Status e ações */}
                      <div className="space-y-6">
                        {/* Tempo restante premium */}
                        <div className="bg-gradient-to-r from-[#47B354]/10 to-[#47B354]/5 p-6 rounded-xl border border-[#47B354]/20">
                          <PremiumTimeRemaining 
                            premiumPaidAt={userBusiness.premium_paid_at}
                            plan={userBusiness.plan}
                          />
                        </div>

                        {/* Ações rápidas */}
                        <div className="space-y-3">
                          <Button 
                            onClick={() => setIsEditing(true)}
                            className="w-full bg-[#21366B] hover:bg-[#1a2a5a] text-white h-12"
                          >
                            <Edit className="h-4 w-4 mr-2" />
                            Editar Empresa
                          </Button>
                          
                          <Button 
                            onClick={() => navigate(`/servico/${userBusiness.id}`)}
                            variant="outline"
                            className="w-full border-[#21366B] text-[#21366B] hover:bg-[#21366B] hover:text-white h-12"
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            Ver Página Pública
                          </Button>
                          
                          {!isPremium && (
                            <div className="pt-2">
                              <UpgradeButton businessId={userBusiness.id} />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Benefícios premium */}
                {!isPremium && (
                  <Card className="border-0 shadow-lg bg-gradient-to-r from-[#47B354]/5 to-[#47B354]/10 rounded-2xl">
                    <CardHeader className="pb-4">
                      <CardTitle className="flex items-center gap-3 text-[#21366B]">
                        <div className="w-10 h-10 bg-[#47B354] rounded-lg flex items-center justify-center">
                          <Crown className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold">Benefícios Premium</h3>
                          <p className="text-sm text-gray-600 font-normal">Destaque sua empresa e ganhe mais visibilidade</p>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 bg-[#47B354] rounded-full flex items-center justify-center">
                              <Star className="h-3 w-3 text-white" />
                            </div>
                            <span className="text-gray-700">Posição prioritária (top 3)</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 bg-[#47B354] rounded-full flex items-center justify-center">
                              <Star className="h-3 w-3 text-white" />
                            </div>
                            <span className="text-gray-700">Destaque visual azul</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 bg-[#47B354] rounded-full flex items-center justify-center">
                              <Star className="h-3 w-3 text-white" />
                            </div>
                            <span className="text-gray-700">Galeria de 3 fotos</span>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 bg-[#47B354] rounded-full flex items-center justify-center">
                              <Star className="h-3 w-3 text-white" />
                            </div>
                            <span className="text-gray-700">Links para redes sociais</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 bg-[#47B354] rounded-full flex items-center justify-center">
                              <Star className="h-3 w-3 text-white" />
                            </div>
                            <span className="text-gray-700">Link para website</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 bg-[#47B354] rounded-full flex items-center justify-center">
                              <Star className="h-3 w-3 text-white" />
                            </div>
                            <span className="text-gray-700">Mini mapa na página</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </>
            ) : (
              <Card className="border-0 shadow-lg bg-white rounded-2xl">
                <CardHeader className="bg-gradient-to-r from-[#21366B] to-[#1a2a5a] text-white rounded-t-2xl">
                  <CardTitle className="flex items-center justify-between">
                    <span className="text-xl">Editar Empresa</span>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setIsEditing(false)}
                      className="border-white/20 text-white hover:bg-white hover:text-[#21366B]"
                    >
                      Cancelar
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <BusinessForm 
                    business={userBusiness}
                    onSave={handleSaveBusiness}
                    onClose={() => setIsEditing(false)}
                    showSocialMedia={userBusiness.plan === 'premium'}
                    showWebsite={userBusiness.plan === 'premium'}
                    submitButtonText="Salvar Alterações"
                  />
                </CardContent>
              </Card>
            )}
          </div>
        ) : (
          <Card className="border-0 shadow-lg bg-white rounded-2xl text-center py-16">
            <CardContent className="p-8">
              <div className="w-20 h-20 bg-[#21366B]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Building2 className="h-10 w-10 text-[#21366B]" />
              </div>
              <h3 className="text-2xl font-bold text-[#21366B] mb-3">
                Nenhuma empresa cadastrada
              </h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Cadastre sua empresa no Guia Comercial de Barcarena e comece a receber mais clientes
              </p>
              <Button 
                onClick={() => navigate('/cadastro')}
                className="bg-[#21366B] hover:bg-[#1a2a5a] text-white px-8 py-3 h-12 text-lg"
              >
                Cadastrar Empresa
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
