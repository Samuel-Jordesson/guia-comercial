
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, Shield, Settings, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";

const AdminAuthPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, loading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loadingLogin, setLoadingLogin] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  // Verificar se já está logado como admin
  useEffect(() => {
    const checkAdminStatus = async () => {
      if (!loading && user) {
        try {
          // Verificar se o usuário é admin
          const { data: adminUser, error } = await supabase
            .from('admin_users' as any)
            .select('*')
            .eq('user_id', user.id)
            .single();

          if (!error && adminUser) {
            // Se já é admin, redireciona para o painel
            navigate('/admin');
            return;
          }
        } catch (error) {
          console.error('Erro ao verificar admin:', error);
        }
      }
    };

    checkAdminStatus();
  }, [user, loading, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingLogin(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password
      });

      if (error) throw error;

      // Verificar se é admin
      if (formData.email !== 'admin@barcarena.com') {
        toast({
          title: "Acesso negado",
          description: "Apenas administradores podem acessar esta área",
          variant: "destructive"
        });
        await supabase.auth.signOut();
        setLoadingLogin(false);
        return;
      }

      // Verificar se existe na tabela de admin_users
      const { data: adminUser, error: adminError } = await supabase
        .from('admin_users' as any)
        .select('*')
        .eq('user_id', data.user.id)
        .single();

      if (adminError || !adminUser) {
        toast({
          title: "Acesso negado",
          description: "Usuário não possui permissões de administrador",
          variant: "destructive"
        });
        await supabase.auth.signOut();
        setLoadingLogin(false);
        return;
      }

      toast({
        title: "Sucesso!",
        description: "Login de administrador realizado com sucesso"
      });

      navigate('/admin');
    } catch (error: any) {
      toast({
        title: "Erro",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setLoadingLogin(false);
    }
  };

  // Mostrar loading enquanto verifica autenticação
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#21366B] via-[#1a2a56] to-[#21366B] flex items-center justify-center">
        <div className="text-center text-white">
          <div className="spinner-portal mx-auto mb-4"></div>
          <p className="text-lg">Verificando autenticação...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#21366B] via-[#1a2a56] to-[#21366B] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Botão voltar */}
        <div className="mb-6">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate('/')}
            className="gap-2 mb-4 text-white hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar ao início
          </Button>
        </div>

        {/* Card principal */}
        <Card className="p-8 bg-white/95 backdrop-blur-sm shadow-2xl border-0">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-[#21366B] to-[#1a2a56] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-[#21366B] mb-2">
              Painel Administrativo
            </h1>
            <p className="text-gray-600">
              Acesso restrito para administradores do sistema
            </p>
          </div>

          {/* Formulário */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="email" className="text-gray-700 font-medium">Email do Administrador</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="admin@barcarena.com"
                required
                className="mt-2 input-portal"
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-gray-700 font-medium">Senha</Label>
              <div className="relative mt-2">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="Sua senha de administrador"
                  required
                  className="input-portal pr-12"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 h-auto text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-[#21366B] to-[#1a2a56] hover:from-[#1a2a56] hover:to-[#21366B] text-white font-semibold py-3 text-lg btn-portal"
              disabled={loadingLogin}
            >
              {loadingLogin ? (
                <div className="flex items-center gap-2">
                  <div className="spinner-portal w-5 h-5"></div>
                  Entrando...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Entrar no Painel
                </div>
              )}
            </Button>
          </form>

          {/* Aviso de segurança */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-3 text-sm text-gray-600 mb-4">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                <Lock className="h-4 w-4 text-red-600" />
              </div>
              <span className="font-medium">Acesso Restrito</span>
            </div>
            <p className="text-sm text-gray-500 text-center">
              Apenas administradores autorizados podem acessar esta área.
            </p>
          </div>

          {/* Recursos do painel */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-4 text-center">
              Recursos do Painel
            </h3>
            <div className="grid grid-cols-1 gap-3">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Settings className="h-4 w-4 text-blue-600" />
                </div>
                <span>Gerenciar empresas</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Shield className="h-4 w-4 text-green-600" />
                </div>
                <span>Controle de acesso</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <Settings className="h-4 w-4 text-purple-600" />
                </div>
                <span>Configurações do sistema</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminAuthPage;
