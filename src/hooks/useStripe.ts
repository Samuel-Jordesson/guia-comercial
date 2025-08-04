
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

// Hook para criar sessão de checkout do Stripe
export const useCreateStripeCheckout = () => {
  return useMutation({
    mutationFn: async (businessId: string) => {
      const { data, error } = await supabase.functions.invoke('create-stripe-checkout', {
        body: { businessId }
      });
      
      if (error) throw error;
      return data;
    }
  });
};

// Hook para verificar status de pagamento
export const useCheckPaymentStatus = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (sessionId: string) => {
      const { data, error } = await supabase.functions.invoke('check-payment-status', {
        body: { sessionId }
      });
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      // Invalidar cache para atualizar dados
      queryClient.invalidateQueries({ queryKey: ['businesses'] });
      queryClient.invalidateQueries({ queryKey: ['user-business'] });
    }
  });
};
