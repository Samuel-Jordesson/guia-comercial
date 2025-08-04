
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Settings } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import BusinessForm from "@/components/admin/BusinessForm";
import CategoryForm from "@/components/admin/CategoryForm";
import PremiumTab from "@/components/admin/PremiumTab";
import { useSystemSettings, useUpdateSystemSettings } from "@/hooks/useSystemSettings";
import { useBusinesses, useDeleteBusiness, useUpdateBusiness } from "@/hooks/useBusinesses";
import { useCategories } from "@/hooks/useCategories";

const AdminPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { data: settings, isLoading } = useSystemSettings();
  const updateSettings = useUpdateSystemSettings();
  const { data: businesses } = useBusinesses();
  const { data: categories } = useCategories();
  const deleteBusiness = useDeleteBusiness();
  const updateBusiness = useUpdateBusiness();
  const [editingBusiness, setEditingBusiness] = useState<Business | null>(null);

  const handleTogglePremiumPlans = async () => {
    if (!settings) return;
    
    try {
      await updateSettings.mutateAsync({
        premium_plans_enabled: !settings.premium_plans_enabled
      });
      
      toast({
        title: "Configuração atualizada",
        description: `Planos premium ${!settings.premium_plans_enabled ? 'ativados' : 'desativados'} com sucesso`,
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao atualizar configuração",
        variant: "destructive"
      });
    }
  };

  const handleEditBusiness = (business: Business) => {
    setEditingBusiness(business);
  };

  const handleDeleteBusiness = async (id: string) => {
    try {
      await deleteBusiness.mutateAsync(id);
      toast({
        title: "Empresa deletada",
        description: "Empresa removida com sucesso",
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao deletar empresa",
        variant: "destructive"
      });
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigate('/')}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar ao início
            </Button>
            <h1 className="text-2xl font-bold">Painel Administrativo</h1>
          </div>
        </div>
      </div>

      {/* Conteúdo principal */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Tabs defaultValue="businesses" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="businesses">Empresas</TabsTrigger>
            <TabsTrigger value="categories">Categorias</TabsTrigger>
            <TabsTrigger value="premium">Premium</TabsTrigger>
            <TabsTrigger value="settings">Configurações</TabsTrigger>
          </TabsList>

          <TabsContent value="businesses">
            <BusinessForm />
          </TabsContent>

          <TabsContent value="categories">
            <CategoryForm />
          </TabsContent>

          <TabsContent value="premium">
            <PremiumTab 
              businesses={businesses || []}
              categories={categories || []}
              onEditBusiness={handleEditBusiness}
              onDeleteBusiness={handleDeleteBusiness}
              formatDate={formatDate}
            />
          </TabsContent>

          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Configurações do Sistema
                </CardTitle>
                <CardDescription>
                  Gerencie as configurações gerais do sistema
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="premium-toggle" className="text-base">
                      Planos Premium
                    </Label>
                    <div className="text-sm text-gray-500">
                      {settings?.premium_plans_enabled 
                        ? "Os planos premium estão ativos. Usuários podem ver e contratar planos premium."
                        : "Os planos premium estão desativados. A página de planos ficará oculta."
                      }
                    </div>
                  </div>
                  <Switch
                    id="premium-toggle"
                    checked={settings?.premium_plans_enabled || false}
                    onCheckedChange={handleTogglePremiumPlans}
                    disabled={updateSettings.isPending}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminPage;
