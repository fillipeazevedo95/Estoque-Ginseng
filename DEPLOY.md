# 🚀 Guia de Deploy - Estoque TI

Este guia te ajudará a fazer o deploy da aplicação no Vercel com Supabase.

## 📋 Pré-requisitos

- Conta no [Supabase](https://supabase.com)
- Conta no [Vercel](https://vercel.com)
- Conta no [GitHub](https://github.com) (para conectar com Vercel)

## 🗄️ Passo 1: Configurar Supabase

### 1.1 Criar Projeto no Supabase
1. Acesse [supabase.com](https://supabase.com)
2. Clique em "Start your project"
3. Faça login ou crie uma conta
4. Clique em "New Project"
5. Escolha sua organização
6. Preencha:
   - **Name**: `estoque-ti`
   - **Database Password**: Crie uma senha forte
   - **Region**: Escolha a região mais próxima (ex: South America)
7. Clique em "Create new project"

### 1.2 Configurar Banco de Dados
1. Aguarde o projeto ser criado (pode levar alguns minutos)
2. No painel do Supabase, vá em **SQL Editor**
3. Clique em "New query"
4. Copie e cole o conteúdo do arquivo `database.sql`
5. Clique em "Run" para executar o script

### 1.3 Obter Credenciais
1. Vá em **Settings** > **API**
2. Copie:
   - **Project URL** (algo como: `https://xxx.supabase.co`)
   - **anon public** key (chave longa que começa com `eyJ...`)

## 🌐 Passo 2: Preparar Código para Deploy

### 2.1 Subir Código para GitHub
1. Crie um repositório no GitHub
2. No terminal do projeto, execute:
```bash
git init
git add .
git commit -m "Initial commit - Estoque TI"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/estoque-ti.git
git push -u origin main
```

## 🚀 Passo 3: Deploy no Vercel

### 3.1 Conectar Repositório
1. Acesse [vercel.com](https://vercel.com)
2. Faça login com sua conta GitHub
3. Clique em "New Project"
4. Selecione o repositório `estoque-ti`
5. Clique em "Import"

### 3.2 Configurar Variáveis de Ambiente
1. Na tela de configuração do projeto, vá em **Environment Variables**
2. Adicione as seguintes variáveis:

| Name | Value |
|------|-------|
| `VITE_SUPABASE_URL` | Cole a Project URL do Supabase |
| `VITE_SUPABASE_ANON_KEY` | Cole a anon public key do Supabase |

### 3.3 Configurações de Build
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

### 3.4 Fazer Deploy
1. Clique em "Deploy"
2. Aguarde o build completar (2-3 minutos)
3. Sua aplicação estará disponível em uma URL como: `https://estoque-ti-xxx.vercel.app`

## ✅ Passo 4: Verificar Deploy

### 4.1 Testar Aplicação
1. Acesse a URL fornecida pelo Vercel
2. Teste as funcionalidades:
   - Adicionar item ao estoque
   - Editar item
   - Remover item
   - Adicionar pedido
   - Marcar pedido como entregue

### 4.2 Verificar Banco de Dados
1. No Supabase, vá em **Table Editor**
2. Verifique se as tabelas `estoque` e `pedidos` foram criadas
3. Teste adicionando dados pela aplicação e veja se aparecem no Supabase

## 🔧 Configurações Adicionais

### Domínio Personalizado (Opcional)
1. No Vercel, vá em **Settings** > **Domains**
2. Adicione seu domínio personalizado
3. Configure os DNS conforme instruções

### Monitoramento
1. No Vercel, vá em **Analytics** para ver estatísticas
2. No Supabase, vá em **Reports** para monitorar o banco

## 🆘 Solução de Problemas

### Erro de Build
- Verifique se todas as dependências estão no `package.json`
- Certifique-se que não há erros de sintaxe

### Erro de Conexão com Banco
- Verifique se as variáveis de ambiente estão corretas
- Confirme se o script SQL foi executado corretamente

### Página em Branco
- Verifique o console do navegador para erros
- Confirme se o `vercel.json` está configurado corretamente

## 📞 Suporte

Se encontrar problemas:
1. Verifique os logs no Vercel Dashboard
2. Consulte a documentação do [Supabase](https://supabase.com/docs)
3. Consulte a documentação do [Vercel](https://vercel.com/docs)

---

🎉 **Parabéns!** Sua aplicação Estoque TI está no ar!
