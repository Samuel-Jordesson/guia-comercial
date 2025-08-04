# Configuração do Usuário Administrador

## Passos para configurar o acesso administrativo:

### 1. Criar usuário no Supabase Auth
1. Acesse o painel do Supabase
2. Vá para Authentication > Users
3. Clique em "Add User"
4. Crie um usuário com:
   - Email: `admin@barcarena.com`
   - Password: (senha segura de sua escolha)

### 2. Executar a migração
```bash
supabase db push
```

### 3. Inserir o usuário na tabela admin_users
Execute no SQL Editor do Supabase:

```sql
-- Substitua 'USER_ID_HERE' pelo ID do usuário criado no passo 1
INSERT INTO public.admin_users (user_id, email, role) 
VALUES ('USER_ID_HERE', 'admin@barcarena.com', 'admin');
```

### 4. Testar o acesso
1. Acesse: `http://localhost:8081/guia-comercial/admin`
2. Você será redirecionado para `/admin/login`
3. Faça login com as credenciais criadas
4. Após o login, será redirecionado para `/admin`

## Como funciona:

- **Rota `/admin`**: Protegida, requer autenticação de admin
- **Rota `/admin/login`**: Página de login para administradores
- **Redirecionamento automático**: Se não estiver logado, vai para login
- **Verificação dupla**: Email + verificação na tabela admin_users

## Segurança:

- Apenas usuários na tabela `admin_users` podem acessar o painel
- Email deve ser `admin@barcarena.com`
- Senha deve ser forte e segura
- Sessão é mantida até logout ou expiração 