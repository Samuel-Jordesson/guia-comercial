
-- Adicionar coluna para controlar ordem de exibição dos negócios premium
ALTER TABLE public.businesses 
ADD COLUMN premium_order INTEGER DEFAULT NULL;

-- Adicionar coluna para data de pagamento premium
ALTER TABLE public.businesses 
ADD COLUMN premium_paid_at TIMESTAMP WITH TIME ZONE DEFAULT NULL;

-- Criar índice para otimizar consultas por categoria e ordem premium
CREATE INDEX idx_businesses_category_premium ON public.businesses(category_id, plan, premium_order) 
WHERE plan = 'premium';

-- Criar função para verificar limite de premium por categoria
CREATE OR REPLACE FUNCTION check_premium_limit()
RETURNS TRIGGER AS $$
BEGIN
  -- Se está tentando definir como premium
  IF NEW.plan = 'premium' AND (OLD.plan IS NULL OR OLD.plan != 'premium') THEN
    -- Verificar se já existem 3 premiums nesta categoria
    IF (SELECT COUNT(*) FROM businesses WHERE category_id = NEW.category_id AND plan = 'premium') >= 3 THEN
      RAISE EXCEPTION 'Limite de 3 empresas premium por categoria já atingido';
    END IF;
    
    -- Definir ordem premium (1, 2 ou 3)
    NEW.premium_order := COALESCE(
      (SELECT MAX(premium_order) + 1 FROM businesses WHERE category_id = NEW.category_id AND plan = 'premium'),
      1
    );
    
    -- Definir data de pagamento
    NEW.premium_paid_at := NOW();
  END IF;
  
  -- Se está removendo premium
  IF OLD.plan = 'premium' AND NEW.plan != 'premium' THEN
    NEW.premium_order := NULL;
    NEW.premium_paid_at := NULL;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Criar trigger para verificar limite premium
CREATE TRIGGER check_premium_limit_trigger
  BEFORE UPDATE ON public.businesses
  FOR EACH ROW
  EXECUTE FUNCTION check_premium_limit();

-- Criar tabela para controlar pagamentos
CREATE TABLE public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID REFERENCES public.businesses(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'BRL',
  payment_method VARCHAR(50) DEFAULT 'mercadopago',
  payment_id VARCHAR(255), -- ID do pagamento no Mercado Pago
  status VARCHAR(50) DEFAULT 'pending', -- pending, approved, rejected, cancelled
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar RLS na tabela de pagamentos
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

-- Políticas RLS para pagamentos
CREATE POLICY "Users can view own payments" ON public.payments
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can insert own payments" ON public.payments
  FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can view all payments" ON public.payments
  FOR ALL USING (true);
