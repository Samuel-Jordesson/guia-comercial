# 🔧 Solução para Erro 403 - Forbidden

## 🚨 Problema Identificado
Erro 403 (Forbidden) ao acessar `https://portalbarcarena.com.br/guia-comercial/`

## 🔍 Possíveis Causas e Soluções

### 1. **Permissões de Arquivos (Mais Comum)**

#### ✅ Solução:
1. **Acesse o cPanel** ou **File Manager** da sua hospedagem
2. **Navegue até a pasta** `guia-comercial/`
3. **Selecione TODOS os arquivos** e pastas
4. **Clique com botão direito** → **Change Permissions**
5. **Configure as permissões**:
   - **Arquivos**: `644`
   - **Pastas**: `755`
   - **index.html**: `644` (especialmente importante)

#### 📋 Comando via SSH (se disponível):
```bash
chmod 644 guia-comercial/*
chmod 755 guia-comercial/assets/
chmod 644 guia-comercial/index.html
```

### 2. **Arquivo .htaccess Problema**

#### ✅ Solução:
1. **Renomeie o arquivo** `.htaccess` para `.htaccess_backup`
2. **Teste o acesso** novamente
3. **Se funcionar**, o problema é o .htaccess

#### 🔧 .htaccess Alternativo (mais simples):
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ index.html [L]
```

### 3. **Estrutura de Pastas Incorreta**

#### ✅ Verifique se a estrutura está assim:
```
public_html/
├── guia-comercial/
│   ├── assets/
│   │   ├── index-BRgqIjMd.js
│   │   └── index-Cpbh8LmB.css
│   ├── index.html
│   ├── .htaccess
│   ├── robots.txt
│   ├── placeholder.svg
│   └── favicon.ico
└── index.php (WordPress)
```

### 4. **Configuração do Servidor**

#### ✅ Solução via cPanel:
1. **Acesse cPanel** → **MultiPHP Manager**
2. **Selecione o domínio** `portalbarcarena.com.br`
3. **Configure PHP** para versão 7.4 ou superior
4. **Salve as configurações**

### 5. **Teste Direto do index.html**

#### ✅ Passo a passo:
1. **Acesse diretamente**: `https://portalbarcarena.com.br/guia-comercial/index.html`
2. **Se funcionar**: problema é o .htaccess
3. **Se não funcionar**: problema é permissão

## 🧪 Testes de Diagnóstico

### Teste 1: Arquivo Simples
Crie um arquivo `teste.html` na pasta `guia-comercial/`:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Teste</title>
</head>
<body>
    <h1>Teste funcionando!</h1>
</body>
</html>
```

**Acesse**: `https://portalbarcarena.com.br/guia-comercial/teste.html`

### Teste 2: Verificar Assets
Tente acessar diretamente:
- `https://portalbarcarena.com.br/guia-comercial/assets/index-BRgqIjMd.js`
- `https://portalbarcarena.com.br/guia-comercial/assets/index-Cpbh8LmB.css`

## 🚀 Solução Rápida (Tente Primeiro)

### Opção 1: Reupload com Permissões Corretas
1. **Delete a pasta** `guia-comercial/` atual
2. **Crie nova pasta** `guia-comercial/`
3. **Upload os arquivos** novamente
4. **Configure permissões** imediatamente:
   - Arquivos: 644
   - Pastas: 755

### Opção 2: Sem .htaccess
1. **Remova o arquivo** `.htaccess`
2. **Teste o acesso**
3. **Se funcionar**, adicione .htaccess simples depois

### Opção 3: Pasta Temporária
1. **Crie pasta** `guia-teste/`
2. **Upload arquivos** para `guia-teste/`
3. **Teste**: `https://portalbarcarena.com.br/guia-teste/`
4. **Se funcionar**, renomeie para `guia-comercial/`

## 📞 Suporte da Hospedagem

Se nada funcionar, contate o suporte da sua hospedagem com:

**Assunto**: "Erro 403 na pasta guia-comercial"

**Mensagem**:
```
Olá,

Estou tentando acessar a pasta guia-comercial no meu site WordPress, mas está dando erro 403.

URL: https://portalbarcarena.com.br/guia-comercial/

Já tentei:
- Configurar permissões 644/755
- Remover .htaccess
- Reupload dos arquivos

Pode verificar se há alguma restrição no servidor?

Obrigado!
```

## 🎯 Próximos Passos

1. **Tente a solução rápida** (Opção 1)
2. **Se não funcionar**, teste sem .htaccess
3. **Se ainda não funcionar**, contate o suporte
4. **Me informe o resultado** para ajustarmos

---

**💡 Dica**: O erro 403 geralmente é resolvido ajustando as permissões dos arquivos! 