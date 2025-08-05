-- =====================================================
-- Script SQL para configuração do banco de dados no Supabase
-- Sistema de Controle de Estoque TI
-- =====================================================
-- Execute estes comandos no SQL Editor do Supabase

-- =====================================================
-- 1. CRIAÇÃO DAS TABELAS
-- =====================================================

-- Tabela principal de estoque
CREATE TABLE IF NOT EXISTS estoque (
  id BIGSERIAL PRIMARY KEY,
  nome TEXT NOT NULL CHECK (length(trim(nome)) > 0),
  quantidade INTEGER NOT NULL DEFAULT 0 CHECK (quantidade >= 0),
  descricao TEXT,
  criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  atualizado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de pedidos das lojas
CREATE TABLE IF NOT EXISTS pedidos (
  id BIGSERIAL PRIMARY KEY,
  loja TEXT NOT NULL CHECK (length(trim(loja)) > 0),
  item TEXT NOT NULL CHECK (length(trim(item)) > 0),
  data_pedido DATE NOT NULL,
  entregue BOOLEAN DEFAULT FALSE,
  criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  entregue_em TIMESTAMP WITH TIME ZONE
);

-- Tabela de histórico de movimentações (opcional - para auditoria)
CREATE TABLE IF NOT EXISTS movimentacoes (
  id BIGSERIAL PRIMARY KEY,
  item_id BIGINT NOT NULL REFERENCES estoque(id) ON DELETE CASCADE,
  quantidade_anterior INTEGER NOT NULL CHECK (quantidade_anterior >= 0),
  quantidade_nova INTEGER NOT NULL CHECK (quantidade_nova >= 0),
  tipo TEXT NOT NULL CHECK (tipo IN ('entrada', 'saida', 'ajuste')),
  motivo TEXT,
  criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- 2. TRIGGERS PARA ATUALIZAÇÃO AUTOMÁTICA
-- =====================================================

-- Função para atualizar timestamp de atualização
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.atualizado_em = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger para atualizar atualizado_em na tabela estoque
CREATE TRIGGER update_estoque_updated_at
    BEFORE UPDATE ON estoque
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger para atualizar entregue_em quando pedido é marcado como entregue
CREATE OR REPLACE FUNCTION update_entregue_em()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.entregue = true AND OLD.entregue = false THEN
        NEW.entregue_em = NOW();
    ELSIF NEW.entregue = false THEN
        NEW.entregue_em = NULL;
    END IF;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_pedidos_entregue_em
    BEFORE UPDATE ON pedidos
    FOR EACH ROW
    EXECUTE FUNCTION update_entregue_em();

-- =====================================================
-- 3. ÍNDICES PARA PERFORMANCE
-- =====================================================

-- Índices para tabela estoque
CREATE INDEX IF NOT EXISTS idx_estoque_nome ON estoque(nome);
CREATE INDEX IF NOT EXISTS idx_estoque_quantidade ON estoque(quantidade);
CREATE INDEX IF NOT EXISTS idx_estoque_criado_em ON estoque(criado_em);

-- Índices para tabela pedidos
CREATE INDEX IF NOT EXISTS idx_pedidos_entregue ON pedidos(entregue);
CREATE INDEX IF NOT EXISTS idx_pedidos_data ON pedidos(data_pedido);
CREATE INDEX IF NOT EXISTS idx_pedidos_loja ON pedidos(loja);
CREATE INDEX IF NOT EXISTS idx_pedidos_criado_em ON pedidos(criado_em);

-- Índices para tabela movimentações
CREATE INDEX IF NOT EXISTS idx_movimentacoes_item ON movimentacoes(item_id);
CREATE INDEX IF NOT EXISTS idx_movimentacoes_tipo ON movimentacoes(tipo);
CREATE INDEX IF NOT EXISTS idx_movimentacoes_data ON movimentacoes(criado_em);

-- =====================================================
-- 4. CONFIGURAÇÕES DE SEGURANÇA (RLS)
-- =====================================================

-- Habilitar Row Level Security (recomendado para produção)
ALTER TABLE estoque ENABLE ROW LEVEL SECURITY;
ALTER TABLE pedidos ENABLE ROW LEVEL SECURITY;
ALTER TABLE movimentacoes ENABLE ROW LEVEL SECURITY;

-- Políticas de acesso público (ajuste conforme necessário)
-- ATENÇÃO: Em produção, considere políticas mais restritivas

CREATE POLICY "Permitir acesso público ao estoque" ON estoque
  FOR ALL USING (true);

CREATE POLICY "Permitir acesso público aos pedidos" ON pedidos
  FOR ALL USING (true);

CREATE POLICY "Permitir acesso público às movimentações" ON movimentacoes
  FOR ALL USING (true);

-- =====================================================
-- 5. VIEWS ÚTEIS (OPCIONAL)
-- =====================================================

-- View para itens com baixo estoque
CREATE OR REPLACE VIEW baixo_estoque AS
SELECT
    id,
    nome,
    quantidade,
    descricao,
    criado_em,
    atualizado_em
FROM estoque
WHERE quantidade <= 5
ORDER BY quantidade ASC, nome ASC;

-- View para pedidos urgentes (mais de 3 dias)
CREATE OR REPLACE VIEW pedidos_urgentes AS
SELECT
    id,
    loja,
    item,
    data_pedido,
    criado_em,
    CURRENT_DATE - data_pedido as dias_pendente
FROM pedidos
WHERE entregue = false
  AND CURRENT_DATE - data_pedido >= 3
ORDER BY data_pedido ASC;

-- =====================================================
-- 6. CONFIGURAÇÃO CONCLUÍDA
-- =====================================================

-- Comentário final
COMMENT ON TABLE estoque IS 'Tabela principal para controle de itens de TI em estoque';
COMMENT ON TABLE pedidos IS 'Tabela para gerenciar pedidos das lojas';
COMMENT ON TABLE movimentacoes IS 'Tabela de auditoria para rastrear mudanças no estoque';

-- ✅ Configuração do banco de dados concluída!
-- 📋 Próximos passos:
--   1. Configure as variáveis de ambiente na aplicação
--   2. Teste a conexão através da interface
--   3. Comece a adicionar seus itens e pedidos
