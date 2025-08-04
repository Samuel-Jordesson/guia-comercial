
import { useState, useEffect } from 'react';
import { Clock, Crown } from 'lucide-react';

interface PremiumTimeRemainingProps {
  premiumPaidAt: string | null;
  plan: string;
}

const PremiumTimeRemaining = ({ premiumPaidAt, plan }: PremiumTimeRemainingProps) => {
  // Estado para controlar tempo restante
  const [timeRemaining, setTimeRemaining] = useState<string>('');

  // Calcular tempo restante do premium (30 dias de duração)
  useEffect(() => {
    if (!premiumPaidAt || plan !== 'premium') {
      setTimeRemaining('');
      return;
    }

    const calculateTimeRemaining = () => {
      const paidDate = new Date(premiumPaidAt);
      const expiryDate = new Date(paidDate.getTime() + (30 * 24 * 60 * 60 * 1000)); // 30 dias
      const now = new Date();
      const timeDiff = expiryDate.getTime() - now.getTime();

      if (timeDiff <= 0) {
        setTimeRemaining('Expirado');
        return;
      }

      const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

      if (days > 0) {
        setTimeRemaining(`${days} dias restantes`);
      } else {
        setTimeRemaining(`${hours} horas restantes`);
      }
    };

    calculateTimeRemaining();
    // Atualizar a cada hora
    const interval = setInterval(calculateTimeRemaining, 60 * 60 * 1000);

    return () => clearInterval(interval);
  }, [premiumPaidAt, plan]);

  // Não mostrar se não for premium
  if (plan !== 'premium' || !premiumPaidAt) {
    return (
      <div className="text-center p-4">
        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <Crown className="h-6 w-6 text-gray-400" />
        </div>
        <h4 className="font-medium text-gray-600 mb-1">Plano Gratuito</h4>
        <p className="text-sm text-gray-500">Faça upgrade para Premium</p>
      </div>
    );
  }

  return (
    <div className="text-center">
      <div className="w-12 h-12 bg-[#47B354] rounded-full flex items-center justify-center mx-auto mb-3">
        <Crown className="h-6 w-6 text-white" />
      </div>
      <h4 className="font-bold text-[#21366B] mb-2">Plano Premium Ativo</h4>
      <div className="flex items-center justify-center gap-2 text-[#47B354] font-medium">
        <Clock className="h-4 w-4" />
        <span>{timeRemaining}</span>
      </div>
    </div>
  );
};

export default PremiumTimeRemaining;
