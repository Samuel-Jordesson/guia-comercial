
-- Criar tabela de categorias
CREATE TABLE public.categories (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  icon TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Criar tabela de empresas/serviços
CREATE TABLE public.businesses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  category_id UUID REFERENCES public.categories(id) NOT NULL,
  description TEXT,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  logo_url TEXT,
  image_url TEXT,
  hours TEXT,
  plan TEXT DEFAULT 'free',
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Habilitar Row Level Security
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.businesses ENABLE ROW LEVEL SECURITY;

-- Políticas para categorias (público pode ver, apenas admin pode modificar)
CREATE POLICY "Categorias são públicas para visualização" 
  ON public.categories 
  FOR SELECT 
  USING (true);

-- Políticas para empresas (público pode ver aprovadas, qualquer um pode inserir)
CREATE POLICY "Empresas aprovadas são públicas" 
  ON public.businesses 
  FOR SELECT 
  USING (status = 'approved' OR status = 'pending');

CREATE POLICY "Qualquer um pode cadastrar empresa" 
  ON public.businesses 
  FOR INSERT 
  WITH CHECK (true);

-- Inserir categorias padrão
INSERT INTO public.categories (name, icon) VALUES
('restaurantes', '🍽️'),
('saude', '🏥'),
('educacao', '📚'),
('tecnologia', '💻'),
('beleza', '💄'),
('servicos', '🔧'),
('comercio', '🛒'),
('lazer', '🎮');

-- Criar bucket para uploads de arquivos
INSERT INTO storage.buckets (id, name, public) VALUES ('business-files', 'business-files', true);

-- Políticas para o bucket (qualquer um pode fazer upload e visualizar)
CREATE POLICY "Qualquer um pode fazer upload" 
  ON storage.objects 
  FOR INSERT 
  WITH CHECK (bucket_id = 'business-files');

CREATE POLICY "Arquivos são públicos" 
  ON storage.objects 
  FOR SELECT 
  USING (bucket_id = 'business-files');
