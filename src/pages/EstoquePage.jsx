
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseClient";
import EstoqueForm from "../components/EstoqueForm";
import ItemCard from "../components/ItemCard";
import QuantityModal from "../components/QuantityModal";
import { Package, Search } from "lucide-react";
import toast from 'react-hot-toast';

export default function EstoquePage() {
  const [itens, setItens] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [quantityModalItem, setQuantityModalItem] = useState(null);

  async function fetchItens() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("estoque")
        .select("*")
        .order("nome", { ascending: true }); // Ordenar por nome alfabeticamente

      if (error) throw error;
      setItens(data || []);
    } catch (error) {
      toast.error("Erro ao carregar itens do estoque");
      console.error("Erro:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(itemData) {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("estoque")
        .insert([itemData])
        .select();

      if (error) throw error;

      // Adicionar novo item à lista local (mantendo ordem alfabética)
      if (data && data[0]) {
        setItens(prevItens => {
          const newList = [...prevItens, data[0]];
          return newList.sort((a, b) => a.nome.localeCompare(b.nome));
        });
      }

      toast.success("Item adicionado com sucesso!");
    } catch (error) {
      toast.error("Erro ao adicionar item");
      console.error("Erro:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Tem certeza que deseja remover este item?")) return;

    try {
      setLoading(true);
      const { error } = await supabase
        .from("estoque")
        .delete()
        .eq("id", id);

      if (error) throw error;

      // Remover item da lista local
      setItens(prevItens => prevItens.filter(item => item.id !== id));

      toast.success("Item removido com sucesso!");
    } catch (error) {
      toast.error("Erro ao remover item");
      console.error("Erro:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdateQuantity(id, newQuantity, reason = "") {
    if (newQuantity < 0) {
      toast.error("Quantidade não pode ser negativa");
      return;
    }

    try {
      setLoading(true);

      // Buscar quantidade atual
      const currentItem = itens.find(item => item.id === id);
      if (!currentItem) {
        toast.error("Item não encontrado");
        return;
      }

      const quantidadeAnterior = currentItem.quantidade;

      // Atualizar quantidade
      const { error: updateError } = await supabase
        .from("estoque")
        .update({ quantidade: newQuantity })
        .eq("id", id);

      if (updateError) throw updateError;

      // Atualizar apenas o item específico na lista local (sem reordenar)
      setItens(prevItens =>
        prevItens.map(item =>
          item.id === id
            ? { ...item, quantidade: newQuantity }
            : item
        )
      );

      // Registrar movimentação (opcional - só se a tabela existir)
      try {
        const tipo = newQuantity > quantidadeAnterior ? 'entrada' :
                     newQuantity < quantidadeAnterior ? 'saida' : 'ajuste';

        await supabase
          .from("movimentacoes")
          .insert([{
            item_id: id,
            quantidade_anterior: quantidadeAnterior,
            quantidade_nova: newQuantity,
            tipo: tipo,
            motivo: reason || `${tipo === 'entrada' ? 'Adição' : tipo === 'saida' ? 'Remoção' : 'Ajuste'} manual`
          }]);
      } catch (movError) {
        // Ignorar erro de movimentação se a tabela não existir
        console.log("Tabela de movimentações não encontrada (opcional)");
      }

      if (newQuantity === 0) {
        toast.success("Item zerado no estoque");
      } else {
        const message = reason
          ? `Quantidade atualizada: ${reason}`
          : "Quantidade atualizada com sucesso!";
        toast.success(message);
      }

    } catch (error) {
      toast.error("Erro ao atualizar quantidade");
      console.error("Erro:", error);
    } finally {
      setLoading(false);
    }
  }

  const filteredItens = itens.filter(item =>
    item.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.descricao?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    fetchItens();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Estoque de Itens</h1>
          <p className="text-gray-600">Gerencie o inventário de equipamentos de TI</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Package className="h-4 w-4" />
          <span>{itens.length} {itens.length === 1 ? 'item' : 'itens'} no estoque</span>
        </div>
      </div>

      <EstoqueForm
        onSubmit={handleSubmit}
        loading={loading}
      />

      {itens.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar itens..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </div>
        </div>
      )}

      <div className="space-y-4">
        {loading && itens.length === 0 ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600 mx-auto"></div>
            <p className="text-gray-500 mt-2">Carregando itens...</p>
          </div>
        ) : filteredItens.length === 0 ? (
          <div className="text-center py-8">
            <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">
              {searchTerm ? "Nenhum item encontrado" : "Nenhum item no estoque"}
            </p>
          </div>
        ) : (
          filteredItens.map(item => (
            <ItemCard
              key={item.id}
              item={item}
              onDelete={handleDelete}
              onUpdateQuantity={handleUpdateQuantity}
              onOpenQuantityModal={setQuantityModalItem}
              loading={loading}
            />
          ))
        )}
      </div>

      {/* Modal de ajuste de quantidade */}
      <QuantityModal
        item={quantityModalItem}
        isOpen={!!quantityModalItem}
        onClose={() => setQuantityModalItem(null)}
        onUpdateQuantity={handleUpdateQuantity}
        loading={loading}
      />
    </div>
  );
}
