
-- Permitir que qualquer um possa inserir e atualizar categorias (para admin)
CREATE POLICY "Admins podem inserir categorias" 
  ON public.categories 
  FOR INSERT 
  WITH CHECK (true);

CREATE POLICY "Admins podem atualizar categorias" 
  ON public.categories 
  FOR UPDATE 
  USING (true);

CREATE POLICY "Admins podem deletar categorias" 
  ON public.categories 
  FOR DELETE 
  USING (true);

-- Permitir que empresas sejam atualizadas e deletadas (para admin)
CREATE POLICY "Admins podem atualizar empresas" 
  ON public.businesses 
  FOR UPDATE 
  USING (true);

CREATE POLICY "Admins podem deletar empresas" 
  ON public.businesses 
  FOR DELETE 
  USING (true);

-- Atualizar a política de visualização de empresas para incluir todas as empresas no admin
DROP POLICY IF EXISTS "Empresas aprovadas são públicas" ON public.businesses;
CREATE POLICY "Empresas são visíveis" 
  ON public.businesses 
  FOR SELECT 
  USING (true);
