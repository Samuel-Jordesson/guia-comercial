# 🏢 Guia Comercial Digital - Portal Barcarena

[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3-purple.svg)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-2.0-green.svg)](https://supabase.com/)
[![Vite](https://img.shields.io/badge/Vite-4.4-orange.svg)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> **Sistema completo de guia comercial digital integrado ao Portal Barcarena** - Uma plataforma moderna para cadastro, gerenciamento e busca de empresas em Barcarena, Pará.

## 📋 Índice

- [🎯 Sobre o Projeto](#-sobre-o-projeto)
- [🚀 Funcionalidades](#-funcionalidades)
- [🛠️ Tecnologias](#️-tecnologias)
- [📱 Interface](#-interface)
- [🏗️ Arquitetura](#️-arquitetura)
- [⚙️ Configuração](#️-configuração)
- [📦 Instalação](#-instalação)
- [🔧 Desenvolvimento](#-desenvolvimento)
- [🚀 Deploy](#-deploy)
- [📊 Estrutura do Projeto](#-estrutura-do-projeto)
- [🤝 Contribuição](#-contribuição)
- [📄 Licença](#-licença)

## 🎯 Sobre o Projeto

O **Guia Comercial Digital** é uma solução completa desenvolvida para o [Portal Barcarena](https://portalbarcarena.com.br/guia-comercial/), oferecendo uma plataforma moderna e responsiva para cadastro, gerenciamento e busca de empresas na região de Barcarena, Pará.

### 🎨 Design & UX

- **Interface moderna** com design system consistente
- **Responsividade total** (mobile-first approach)
- **Identidade visual** alinhada ao Portal Barcarena
- **Animações suaves** e feedback visual
- **Acessibilidade** completa (WCAG 2.1)

### 🎯 Objetivos

- ✅ Facilitar o cadastro de empresas locais
- ✅ Oferecer busca inteligente por categorias
- ✅ Proporcionar visibilidade premium para empresas
- ✅ Integrar com o ecossistema Portal Barcarena
- ✅ Garantir experiência mobile otimizada

## 🚀 Funcionalidades

### 👥 Para Usuários Finais

- **🔍 Busca Inteligente**
  - Pesquisa por nome, categoria ou localização
  - Filtros avançados por tipo de serviço
  - Resultados em tempo real

- **📱 Interface Responsiva**
  - Design mobile-first
  - Header responsivo com menu hambúrguer
  - Otimizado para todos os dispositivos

- **🏢 Visualização de Empresas**
  - Cards informativos com fotos
  - Informações de contato
  - Destaque para empresas premium

- **📞 Contato Direto**
  - Telefones clicáveis
  - Endereços com integração de mapas
  - Links para redes sociais

### 👨‍💼 Para Proprietários de Empresas

- **📝 Cadastro Simplificado**
  - Formulário intuitivo
  - Upload de fotos
  - Categorização automática

- **🔧 Painel de Gerenciamento**
  - Edição de informações
  - Upload de novas fotos
  - Atualização de dados

- **⭐ Planos Premium**
  - Destaque na busca
  - Posicionamento prioritário
  - Recursos exclusivos

### 🔐 Para Administradores

- **⚙️ Painel Administrativo**
  - Gerenciamento de empresas
  - Controle de categorias
  - Configurações do sistema

- **📊 Relatórios**
  - Estatísticas de cadastros
  - Análise de uso
  - Métricas de performance

- **🔒 Controle de Acesso**
  - Autenticação segura
  - Níveis de permissão
  - Auditoria de ações

## 🛠️ Tecnologias

### Frontend
- **[React 18](https://reactjs.org/)** - Biblioteca JavaScript para interfaces
- **[TypeScript](https://www.typescriptlang.org/)** - Tipagem estática
- **[Vite](https://vitejs.dev/)** - Build tool e dev server
- **[Tailwind CSS](https://tailwindcss.com/)** - Framework CSS utility-first
- **[shadcn/ui](https://ui.shadcn.com/)** - Componentes React acessíveis
- **[Lucide React](https://lucide.dev/)** - Ícones modernos
- **[React Router DOM](https://reactrouter.com/)** - Roteamento client-side

### Backend & Infraestrutura
- **[Supabase](https://supabase.com/)** - Backend-as-a-Service
  - **PostgreSQL** - Banco de dados relacional
  - **Supabase Auth** - Autenticação e autorização
  - **Supabase Storage** - Armazenamento de arquivos
  - **Supabase Functions** - Serverless functions
  - **Row Level Security (RLS)** - Segurança em nível de linha

### Estado & Dados
- **[TanStack Query](https://tanstack.com/query)** - Gerenciamento de estado e cache
- **[React Hook Form](https://react-hook-form.com/)** - Formulários performáticos
- **[Zod](https://zod.dev/)** - Validação de schemas

### Pagamentos
- **[Stripe](https://stripe.com/)** - Processamento de pagamentos
- **Webhooks** - Integração em tempo real

### Deploy & Hosting
- **WordPress Integration** - Subdiretório `/guia-comercial/`
- **Vite Build** - Otimização para produção
- **CDN** - Distribuição de conteúdo

## 📱 Interface

### 🎨 Design System

**Cores Principais:**
- `#21366B` - Azul principal (Portal Barcarena)
- `#1a2a56` - Azul secundário
- `#47B354` - Verde destaque
- `#FFFFFF` - Branco

**Tipografia:**
- **Inter** - Fonte principal
- **Lucide** - Ícones consistentes

### 📱 Responsividade

- **Mobile First** - Design otimizado para dispositivos móveis
- **Breakpoints** - 768px (md), 1024px (lg), 1280px (xl)
- **Touch Friendly** - Elementos otimizados para toque

### 🎭 Componentes

- **Header Responsivo** - Menu hambúrguer mobile
- **Cards Interativos** - Hover effects e animações
- **Modais Acessíveis** - LGPD e confirmações
- **Formulários Intuitivos** - Validação em tempo real

## 🏗️ Arquitetura

### 📊 Estrutura de Dados

```sql
-- Tabelas principais
businesses (empresas)
├── id, name, description, phone, address
├── category_id, photos, premium_order
└── created_at, updated_at

categories (categorias)
├── id, name, icon, description
└── business_count

payments (pagamentos)
├── id, business_id, stripe_session_id
├── amount, status, premium_plan
└── created_at, paid_at

admin_users (administradores)
├── id, email, role
└── created_at

system_settings (configurações)
├── key, value
└── updated_at
```

### 🔐 Segurança

- **Row Level Security (RLS)** - Controle granular de acesso
- **JWT Authentication** - Tokens seguros
- **CORS Configuration** - Proteção contra ataques
- **Input Validation** - Validação em múltiplas camadas
- **File Upload Security** - Verificação de tipos e tamanhos

### 🚀 Performance

- **Code Splitting** - Carregamento sob demanda
- **Image Optimization** - Compressão automática
- **Caching Strategy** - TanStack Query cache
- **Lazy Loading** - Componentes carregados quando necessário

## ⚙️ Configuração

### 📋 Pré-requisitos

- **Node.js** 18+ 
- **npm** ou **yarn**
- **Git**
- **Conta Supabase**

### 🔧 Variáveis de Ambiente

```env
# Supabase
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Stripe
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key

# App
VITE_APP_URL=http://localhost:8080
VITE_BASE_PATH=/guia-comercial
```

## 📦 Instalação

### 1️⃣ Clone o Repositório

```bash
git clone https://github.com/seu-usuario/barcarena-guia-digital.git
cd barcarena-guia-digital
```

### 2️⃣ Instale as Dependências

```bash
npm install
# ou
yarn install
```

### 3️⃣ Configure as Variáveis de Ambiente

```bash
cp .env.example .env.local
# Edite o arquivo .env.local com suas credenciais
```

### 4️⃣ Execute o Projeto

```bash
npm run dev
# ou
yarn dev
```

### 5️⃣ Acesse a Aplicação

```
http://localhost:8080/guia-comercial
```

## 🔧 Desenvolvimento

### 📝 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia servidor de desenvolvimento
npm run build        # Build para produção
npm run preview      # Preview do build

# Qualidade de Código
npm run lint         # Executa ESLint
npm run type-check   # Verifica tipos TypeScript

# Banco de Dados
npm run db:generate  # Gera tipos do Supabase
npm run db:push      # Envia migrations
```

### 🎯 Estrutura de Desenvolvimento

```
src/
├── components/          # Componentes React
│   ├── ui/            # Componentes base (shadcn/ui)
│   ├── admin/         # Componentes administrativos
│   └── ...            # Componentes específicos
├── pages/             # Páginas da aplicação
├── hooks/             # Custom hooks
├── data/              # Dados estáticos
├── integrations/      # Integrações externas
├── lib/               # Utilitários
└── App.css           # Estilos globais
```

### 🔄 Workflow de Desenvolvimento

1. **Feature Branch** - Crie branches para novas funcionalidades
2. **TypeScript** - Mantenha tipagem consistente
3. **Componentes** - Reutilize componentes existentes
4. **Testes** - Adicione testes para novas funcionalidades
5. **Documentação** - Atualize docs quando necessário

## 🚀 Deploy

### 📦 Build de Produção

```bash
npm run build
```

### 🌐 Integração WordPress

O projeto está configurado para ser integrado como subdiretório do WordPress:

```javascript
// vite.config.ts
export default defineConfig({
  base: '/guia-comercial/',
  // ...
})
```

### 🔧 Configuração do Servidor

1. **Upload** dos arquivos build para `/guia-comercial/`
2. **Configuração** das variáveis de ambiente
3. **Teste** de todas as funcionalidades
4. **Monitoramento** de performance

## 📊 Estrutura do Projeto

```
barcarena-guia-digital/
├── 📁 src/
│   ├── 📁 components/          # Componentes React
│   │   ├── 📁 admin/          # Painel administrativo
│   │   ├── 📁 ui/             # Componentes base
│   │   └── 📄 *.tsx           # Componentes específicos
│   ├── 📁 pages/              # Páginas da aplicação
│   ├── 📁 hooks/              # Custom hooks
│   ├── 📁 data/               # Dados estáticos
│   ├── 📁 integrations/       # Integrações (Supabase)
│   ├── 📁 lib/                # Utilitários
│   └── 📄 App.css            # Estilos globais
├── 📁 supabase/               # Configuração Supabase
│   ├── 📁 functions/          # Edge Functions
│   ├── 📁 migrations/         # Migrations SQL
│   └── 📄 config.toml        # Configuração
├── 📁 public/                 # Arquivos estáticos
├── 📄 package.json           # Dependências
├── 📄 vite.config.ts         # Configuração Vite
├── 📄 tailwind.config.ts     # Configuração Tailwind
└── 📄 README.md              # Documentação
```

## 🤝 Contribuição

### 📋 Como Contribuir

1. **Fork** o projeto
2. **Crie** uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. **Abra** um Pull Request

### 📝 Padrões de Código

- **TypeScript** - Use tipagem sempre que possível
- **ESLint** - Siga as regras de linting
- **Prettier** - Formatação consistente
- **Conventional Commits** - Padrão de commits

### 🧪 Testes

```bash
# Executar testes
npm run test

# Cobertura de código
npm run test:coverage
```

## 📄 Licença

Este projeto está licenciado sob a **MIT License** - veja o arquivo [LICENSE](LICENSE) para detalhes.

---

## 🏆 Status do Projeto

[![Deploy Status](https://img.shields.io/badge/Status-Produção-green.svg)](https://portalbarcarena.com.br/guia-comercial/)
[![Version](https://img.shields.io/badge/Version-1.0.0-blue.svg)](https://github.com/seu-usuario/barcarena-guia-digital/releases)
[![Maintenance](https://img.shields.io/badge/Maintenance-Active-green.svg)](https://github.com/seu-usuario/barcarena-guia-digital)

## 📞 Suporte

- **Email**: suporte@portalbarcarena.com.br
- **Website**: [Portal Barcarena](https://portalbarcarena.com.br)
- **Documentação**: [Wiki do Projeto](https://github.com/seu-usuario/barcarena-guia-digital/wiki)

---

**Desenvolvido com ❤️ para a comunidade de Barcarena, Pará**
