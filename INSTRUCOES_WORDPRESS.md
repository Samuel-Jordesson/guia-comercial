# 📋 Instruções para Instalação no WordPress

## 🎯 Objetivo
Este guia explica como integrar o Guia Comercial Digital na pasta `guia-comercial` do seu site WordPress.

## 📁 Estrutura de Arquivos

Após o build, você terá os seguintes arquivos na pasta `dist/`:

```
dist/
├── assets/
│   ├── index-BRgqIjMd.js    # JavaScript principal
│   └── index-Cpbh8LmB.css   # CSS principal
├── index.html               # Página principal
├── robots.txt              # Configuração para SEO
├── placeholder.svg         # Imagem placeholder
└── favicon.ico            # Ícone do site
```

## 🚀 Passos para Instalação

### 1. Upload dos Arquivos

1. **Acesse seu painel de hospedagem** (cPanel, File Manager, etc.)
2. **Navegue até a pasta do WordPress** (geralmente `public_html/`)
3. **Crie uma pasta chamada `guia-comercial`**
4. **Faça upload de TODOS os arquivos da pasta `dist/`** para dentro da pasta `guia-comercial/`

### 2. Estrutura Final no Servidor

```
public_html/
├── wp-content/           # WordPress
├── wp-admin/            # WordPress
├── wp-includes/         # WordPress
├── guia-comercial/      # ✅ NOVA PASTA
│   ├── assets/
│   │   ├── index-BRgqIjMd.js
│   │   └── index-Cpbh8LmB.css
│   ├── index.html
│   ├── robots.txt
│   ├── placeholder.svg
│   └── favicon.ico
└── index.php            # WordPress
```

### 3. Configuração do .htaccess (Opcional)

Se você quiser URLs mais limpas, adicione estas regras ao arquivo `.htaccess` na raiz do WordPress:

```apache
# Regras para o Guia Comercial
RewriteEngine On
RewriteRule ^guia-comercial/?$ /guia-comercial/index.html [L]
RewriteRule ^guia-comercial/(.*)$ /guia-comercial/index.html [L]
```

## 🌐 URLs de Acesso

Após a instalação, o sistema estará disponível em:

- **Página Principal**: `https://portalbarcarena.com/guia-comercial/`
- **Categorias**: `https://portalbarcarena.com/guia-comercial/categoria/[id]`
- **Serviços**: `https://portalbarcarena.com/guia-comercial/servico/[id]`
- **Planos**: `https://portalbarcarena.com/guia-comercial/planos`
- **Cadastro**: `https://portalbarcarena.com/guia-comercial/cadastro`
- **Dashboard**: `https://portalbarcarena.com/guia-comercial/dashboard`
- **Admin**: `https://portalbarcarena.com/guia-comercial/admin`

## 🔧 Configurações Importantes

### 1. Permissões de Arquivos
Certifique-se de que os arquivos tenham as permissões corretas:
- **Arquivos**: 644
- **Pastas**: 755

### 2. Configuração do Supabase
O sistema já está configurado para funcionar com o Supabase. As configurações estão em:
- `src/integrations/supabase/client.ts`

### 3. Integração com WordPress (Opcional)

Se quiser integrar com o menu do WordPress, adicione este código ao `functions.php` do seu tema:

```php
// Adicionar link do Guia Comercial ao menu
function add_guia_comercial_menu_item($items, $args) {
    if ($args->theme_location == 'primary') {
        $items .= '<li><a href="' . home_url('/guia-comercial/') . '">Guia Comercial</a></li>';
    }
    return $items;
}
add_filter('wp_nav_menu_items', 'add_guia_comercial_menu_item', 10, 2);
```

## 🧪 Teste de Funcionamento

Após a instalação, teste:

1. **Acesse**: `https://portalbarcarena.com/guia-comercial/`
2. **Verifique se a página carrega corretamente**
3. **Teste a navegação entre páginas**
4. **Teste o cadastro de uma empresa**
5. **Teste o sistema de pagamento**

## ⚠️ Problemas Comuns

### 1. Página não carrega
- Verifique se todos os arquivos foram uploadados
- Verifique as permissões dos arquivos
- Verifique se a pasta `guia-comercial` está na raiz do WordPress

### 2. Erro 404 nas rotas
- Configure o `.htaccess` conforme instruções acima
- Ou configure o servidor para redirecionar todas as rotas para `index.html`

### 3. Problemas de CSS/JS
- Verifique se os arquivos na pasta `assets/` foram uploadados
- Verifique se as URLs no `index.html` estão corretas

## 📞 Suporte

Se encontrar problemas:
1. Verifique os logs de erro do servidor
2. Teste em modo incógnito do navegador
3. Verifique se o Supabase está funcionando
4. Entre em contato com o suporte técnico

## 🎉 Conclusão

Após seguir estes passos, o Guia Comercial Digital estará funcionando perfeitamente em:
**`https://portalbarcarena.com/guia-comercial/`**

O sistema é totalmente independente do WordPress e funcionará como uma aplicação SPA (Single Page Application). 