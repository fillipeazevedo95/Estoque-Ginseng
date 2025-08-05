# ✅ Checklist de Deploy - Estoque TI

Use este checklist para garantir que todos os passos sejam seguidos corretamente.

## 📋 Pré-Deploy

- [ ] Código limpo e testado localmente
- [ ] Dados fictícios removidos
- [ ] Arquivos de configuração criados (`vercel.json`, `DEPLOY.md`)
- [ ] Dependências atualizadas no `package.json`

## 🗄️ Supabase

### Configuração do Projeto
- [ ] Conta criada no Supabase
- [ ] Novo projeto criado
- [ ] Nome do projeto: `estoque-ti`
- [ ] Região selecionada (South America recomendada)
- [ ] Senha do banco definida

### Configuração do Banco
- [ ] SQL Editor acessado
- [ ] Script `database.sql` executado
- [ ] Tabelas `estoque` e `pedidos` criadas
- [ ] Políticas RLS configuradas

### Credenciais
- [ ] Project URL copiada (Settings > API)
- [ ] Anon public key copiada (Settings > API)
- [ ] Credenciais salvas em local seguro

## 📁 GitHub

- [ ] Repositório criado no GitHub
- [ ] Nome sugerido: `estoque-ti`
- [ ] Código enviado para o repositório:
  ```bash
  git init
  git add .
  git commit -m "Initial commit - Estoque TI"
  git branch -M main
  git remote add origin https://github.com/SEU_USUARIO/estoque-ti.git
  git push -u origin main
  ```

## 🚀 Vercel

### Configuração do Projeto
- [ ] Conta criada/logada no Vercel
- [ ] GitHub conectado ao Vercel
- [ ] Novo projeto criado
- [ ] Repositório `estoque-ti` importado

### Configurações de Build
- [ ] Framework: Vite
- [ ] Build Command: `npm run build`
- [ ] Output Directory: `dist`
- [ ] Install Command: `npm install`

### Variáveis de Ambiente
- [ ] `VITE_SUPABASE_URL` configurada
- [ ] `VITE_SUPABASE_ANON_KEY` configurada
- [ ] Valores corretos (sem espaços extras)

### Deploy
- [ ] Deploy iniciado
- [ ] Build completado sem erros
- [ ] URL de produção gerada
- [ ] Aplicação acessível

## 🧪 Testes Pós-Deploy

### Funcionalidades Básicas
- [ ] Página inicial carrega corretamente
- [ ] Navegação entre páginas funciona
- [ ] Layout responsivo (teste mobile)

### Estoque
- [ ] Adicionar item funciona
- [ ] Editar item funciona
- [ ] Remover item funciona
- [ ] Busca funciona
- [ ] Dados aparecem no Supabase

### Pedidos
- [ ] Adicionar pedido funciona
- [ ] Marcar como entregue funciona
- [ ] Busca funciona
- [ ] Dados aparecem no Supabase

### Performance
- [ ] Página carrega rapidamente
- [ ] Imagens/ícones carregam
- [ ] Notificações funcionam
- [ ] Estados de loading aparecem

## 🔧 Configurações Opcionais

- [ ] Domínio personalizado configurado
- [ ] Analytics do Vercel habilitado
- [ ] Monitoramento do Supabase configurado
- [ ] Backup do banco configurado

## 📞 Suporte

Se algum item falhar:
1. ✅ Verifique os logs no Vercel Dashboard
2. ✅ Confirme as variáveis de ambiente
3. ✅ Teste localmente primeiro
4. ✅ Consulte `DEPLOY.md` para detalhes

---

🎉 **Deploy Completo!** Sua aplicação está online e funcionando!
