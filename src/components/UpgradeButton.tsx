
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Crown, CreditCard } from "lucide-react";
import { useCreateStripeCheckout } from "@/hooks/useStripe";
import { useToast } from "@/hooks/use-toast";

interface UpgradeButtonProps {
  businessId: string;
  disabled?: boolean;
}

const UpgradeButton = ({ businessId, disabled }: UpgradeButtonProps) => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const createCheckout = useCreateStripeCheckout();

  const handleUpgrade = async () => {
    setLoading(true);
    try {
      const result = await createCheckout.mutateAsync(businessId);
      if (result?.url) {
        // Abrir Stripe checkout em nova aba
        window.open(result.url, '_blank');
      }
    } catch (error: any) {
      toast({
        title: "Erro",
        description: error.message || "Erro ao criar checkout",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button 
      onClick={handleUpgrade}
      disabled={loading || disabled}
      className="w-full bg-gradient-to-r from-[#47B354] to-[#3da046] hover:from-[#3da046] hover:to-[#35903d] text-white gap-2 h-12 font-medium shadow-lg hover:shadow-xl transition-all duration-200"
    >
      {loading ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          Processando...
        </>
      ) : (
        <>
          <Crown className="h-4 w-4" />
          Upgrade Premium - R$ 29,90
        </>
      )}
    </Button>
  );
};

export default UpgradeButton;
