
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useCheckPaymentStatus } from "@/hooks/useStripe";
import { useToast } from "@/hooks/use-toast";

const PaymentSuccessHandler = () => {
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const checkPayment = useCheckPaymentStatus();

  useEffect(() => {
    const sessionId = searchParams.get('session_id');
    const paymentStatus = searchParams.get('payment');

    if (sessionId && paymentStatus === 'success') {
      // Verificar o status do pagamento no Stripe
      checkPayment.mutate(sessionId, {
        onSuccess: (data) => {
          if (data.status === 'paid') {
            toast({
              title: "Pagamento aprovado!",
              description: "Sua empresa foi atualizada para Premium. Aguarde alguns minutos para ver as mudanças.",
            });
          }
        },
        onError: (error: any) => {
          console.error('Erro ao verificar pagamento:', error);
        }
      });

      // Limpar parâmetros da URL
      const newUrl = window.location.pathname;
      window.history.replaceState({}, '', newUrl);
    }

    if (paymentStatus === 'canceled') {
      toast({
        title: "Pagamento cancelado",
        description: "O processo de upgrade foi cancelado.",
        variant: "destructive"
      });

      // Limpar parâmetros da URL
      const newUrl = window.location.pathname;
      window.history.replaceState({}, '', newUrl);
    }
  }, [searchParams, checkPayment, toast]);

  return null;
};

export default PaymentSuccessHandler;
