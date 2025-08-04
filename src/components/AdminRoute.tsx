import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";

interface AdminRouteProps {
  children: React.ReactNode;
}

const AdminRoute = ({ children }: AdminRouteProps) => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingAdmin, setCheckingAdmin] = useState(true);

  useEffect(() => {
    const checkAdminStatus = async () => {
      if (!loading) {
        if (!user) {
          // Se não há usuário, redireciona para login
          navigate('/admin/login');
          return;
        }

        try {
          // Verificar se o usuário é admin
          const { data: adminUser, error } = await supabase
            .from('admin_users')
            .select('*')
            .eq('user_id', user.id)
            .single();

          if (error || !adminUser) {
            // Se não é admin, redireciona para login
            navigate('/admin/login');
            return;
          }

          setIsAdmin(true);
        } catch (error) {
          console.error('Erro ao verificar admin:', error);
          navigate('/admin/login');
        } finally {
          setCheckingAdmin(false);
        }
      }
    };

    checkAdminStatus();
  }, [user, loading, navigate]);

  // Mostrar loading enquanto verifica
  if (loading || checkingAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#21366B] to-[#1a2a5a]">
        <div className="text-center text-white">
          <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4" />
          <p className="text-lg font-medium">Verificando permissões...</p>
        </div>
      </div>
    );
  }

  // Se não é admin, não renderiza nada (já redirecionou)
  if (!isAdmin) {
    return null;
  }

  // Se é admin, renderiza o conteúdo
  return <>{children}</>;
};

export default AdminRoute; 