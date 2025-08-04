
// Hook para gerenciar operações de negócios no Supabase
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

// Hook para buscar negócios com ordenação premium
export const useBusinesses = (categoryId?: string) => {
  return useQuery({
    queryKey: ['businesses', categoryId],
    queryFn: async () => {
      let query = supabase
        .from('businesses')
        .select(`
          *,
          categories (
            id,
            name,
            icon
          )
        `);
      
      // Filtrar por categoria se fornecida
      if (categoryId) {
        query = query.eq('category_id', categoryId);
      }
      
      // Ordenar: premium primeiro (por premium_order), depois por data de criação
      const { data, error } = await query.order('plan', { ascending: false })
        .order('premium_order', { ascending: true })
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    }
  });
};

// Hook para criar novo negócio
export const useCreateBusiness = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (businessData: any) => {
      const { data, error } = await supabase
        .from('businesses')
        .insert(businessData)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      // Invalidar cache para atualizar lista
      queryClient.invalidateQueries({ queryKey: ['businesses'] });
    }
  });
};

// Hook para atualizar negócio existente
export const useUpdateBusiness = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updateData }: { id: string; [key: string]: any }) => {
      const { data, error } = await supabase
        .from('businesses')
        .update(updateData)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      // Invalidar cache para atualizar lista
      queryClient.invalidateQueries({ queryKey: ['businesses'] });
    }
  });
};

// Hook para deletar negócio
export const useDeleteBusiness = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('businesses')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
    },
    onSuccess: () => {
      // Invalidar cache para atualizar lista
      queryClient.invalidateQueries({ queryKey: ['businesses'] });
    }
  });
};

// Hook para verificar limite premium por categoria
export const useCheckPremiumLimit = () => {
  return useMutation({
    mutationFn: async (categoryId: string) => {
      const { data, error } = await supabase
        .from('businesses')
        .select('id')
        .eq('category_id', categoryId)
        .eq('plan', 'premium');
      
      if (error) throw error;
      
      // Retorna se ainda há vagas premium (máximo 3)
      return (data?.length || 0) < 3;
    }
  });
};

// Hook para upgrade para premium
export const useUpgradeToPremium = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (businessId: string) => {
      const { data, error } = await supabase
        .from('businesses')
        .update({ plan: 'premium' })
        .eq('id', businessId)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      // Invalidar cache para atualizar lista
      queryClient.invalidateQueries({ queryKey: ['businesses'] });
    }
  });
};
