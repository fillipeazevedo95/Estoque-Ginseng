# 📦 Estoque TI - Sistema de Controle de Inventário

Um sistema web moderno para controle de estoque de itens de TI com funcionalidades de pedidos e entregas.

## 🚀 Funcionalidades

### 📋 Gestão de Estoque
- ✅ Adicionar novos itens ao estoque
- ✅ Editar informações dos itens
- ✅ Remover itens do estoque
- ✅ Buscar itens por nome ou descrição
- ✅ Visualização em cards modernos
- ✅ Indicadores visuais de quantidade (baixo estoque, sem estoque)

### 🛒 Gestão de Pedidos
- ✅ Cadastrar pedidos das lojas
- ✅ Marcar pedidos como entregues
- ✅ Buscar pedidos por loja ou item
- ✅ Indicadores de urgência (pedidos antigos)
- ✅ Contador de pedidos pendentes

### 🎨 Interface Moderna
- ✅ Design responsivo (mobile e desktop)
- ✅ Sidebar com navegação intuitiva
- ✅ Notificações toast para feedback
- ✅ Estados de loading
- ✅ Validação de formulários
- ✅ Tema profissional com cores teal

## 🛠️ Tecnologias Utilizadas

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Ícones**: Lucide React
- **Roteamento**: React Router DOM
- **Backend**: Supabase
- **Banco de Dados**: PostgreSQL (via Supabase)
- **Notificações**: React Hot Toast

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Layout.jsx      # Layout principal com sidebar
│   ├── EstoqueForm.jsx # Formulário de estoque
│   ├── ItemCard.jsx    # Card de item do estoque
│   ├── PedidoForm.jsx  # Formulário de pedidos
│   ├── PedidoItem.jsx  # Item de pedido
│   ├── QuantityModal.jsx # Modal para ajuste de quantidade
│   └── Toast.jsx       # Configuração de notificações
├── pages/              # Páginas principais
│   ├── EstoquePage.jsx # Página de estoque
│   └── PedidosPage.jsx # Página de pedidos
├── lib/                # Configurações
│   └── supabaseClient.js # Cliente Supabase
├── App.jsx             # Componente principal
├── main.jsx            # Ponto de entrada
└── index.css           # Estilos globais
```

## ⚙️ Configuração Rápida

### 1. Instalar Dependências
```bash
npm install
```

### 2. Configurar Supabase
1. Crie um projeto no [Supabase](https://supabase.com)
2. Execute o script `database.sql` no SQL Editor do Supabase
3. Configure as variáveis de ambiente:

**Opção A - Script Automático:**
```bash
node setup-env.js
```

**Opção B - Manual:**
Crie um arquivo `.env` com:
```env
VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_anonima
```

### 3. Executar o Projeto
```bash
npm run dev
```

## 🚀 Deploy em Produção

Para fazer deploy da aplicação, consulte o arquivo [`DEPLOY.md`](./DEPLOY.md) que contém instruções detalhadas para:
- Configurar Supabase
- Deploy no Vercel
- Configurar domínio personalizado

## 🎯 Como Usar

### Gestão de Estoque
1. Acesse a página "Estoque"
2. Use o formulário para adicionar novos itens
3. Clique no ícone de edição para modificar itens existentes
4. Use a barra de busca para encontrar itens específicos
5. Clique no ícone de lixeira para remover itens

### Gestão de Pedidos
1. Acesse a página "Pedidos"
2. Cadastre novos pedidos informando loja, item e data
3. Use o botão "Entregue" para marcar pedidos como concluídos
4. Pedidos antigos são destacados com cores de urgência

## 🎨 Personalização

O projeto usa Tailwind CSS com uma paleta de cores teal. Para personalizar:

1. **Cores**: Modifique as classes `teal-*` nos componentes
2. **Logo**: Substitua o SVG no componente `Layout.jsx`
3. **Favicon**: Substitua o arquivo `public/favicon.svg`

## 📱 Responsividade

O sistema é totalmente responsivo:
- **Desktop**: Sidebar fixa com navegação completa
- **Mobile**: Menu hambúrguer com sidebar deslizante
- **Tablet**: Layout adaptativo

## 🔒 Segurança

- Validação de formulários no frontend
- Integração segura com Supabase
- Tratamento de erros robusto
- Feedback visual para todas as ações

## 📈 Melhorias Futuras

- [ ] Relatórios e dashboards
- [ ] Histórico de movimentações
- [ ] Notificações por email
- [ ] Integração com código de barras
- [ ] Exportação de dados
- [ ] Múltiplos usuários e permissões

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.
