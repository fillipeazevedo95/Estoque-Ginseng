
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseClient";
import PedidoForm from "../components/PedidoForm";
import PedidoItem from "../components/PedidoItem";
import { ShoppingCart, Search, Clock } from "lucide-react";
import toast from 'react-hot-toast';

export default function PedidosPage() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  async function fetchPedidos() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("pedidos")
        .select("*")
        .eq("entregue", false)
        .order("criado_em", { ascending: false });

      if (error) throw error;
      setPedidos(data || []);
    } catch (error) {
      toast.error("Erro ao carregar pedidos");
      console.error("Erro:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(pedidoData) {
    try {
      setLoading(true);
      const { error } = await supabase
        .from("pedidos")
        .insert([pedidoData]);

      if (error) throw error;
      toast.success("Pedido adicionado com sucesso!");
      fetchPedidos();
    } catch (error) {
      toast.error("Erro ao adicionar pedido");
      console.error("Erro:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleMarkDelivered(id) {
    try {
      setLoading(true);
      const { error } = await supabase
        .from("pedidos")
        .update({ entregue: true })
        .eq("id", id);

      if (error) throw error;
      toast.success("Pedido marcado como entregue!");
      fetchPedidos();
    } catch (error) {
      toast.error("Erro ao marcar pedido como entregue");
      console.error("Erro:", error);
    } finally {
      setLoading(false);
    }
  }

  const filteredPedidos = pedidos.filter(pedido =>
    pedido.loja.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pedido.item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getPendingCount = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return pedidos.filter(pedido => {
      // Criar a data com fuso horário local
      const pedidoDate = new Date(pedido.data_pedido + 'T00:00:00');
      pedidoDate.setHours(0, 0, 0, 0);

      const diffTime = today - pedidoDate;
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      return diffDays >= 3;
    }).length;
  };

  useEffect(() => {
    fetchPedidos();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pedidos Pendentes</h1>
          <p className="text-gray-600">Gerencie os pedidos das lojas</p>
        </div>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-2 text-gray-500">
            <ShoppingCart className="h-4 w-4" />
            <span>{pedidos.length} {pedidos.length === 1 ? 'pedido' : 'pedidos'} pendentes</span>
          </div>
          {getPendingCount() > 0 && (
            <div className="flex items-center space-x-2 text-red-600 bg-red-50 px-2 py-1 rounded-full">
              <Clock className="h-4 w-4" />
              <span>{getPendingCount()} urgentes</span>
            </div>
          )}
        </div>
      </div>

      <PedidoForm onSubmit={handleSubmit} loading={loading} />

      {pedidos.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar pedidos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </div>
        </div>
      )}

      <div className="space-y-4">
        {loading && pedidos.length === 0 ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600 mx-auto"></div>
            <p className="text-gray-500 mt-2">Carregando pedidos...</p>
          </div>
        ) : filteredPedidos.length === 0 ? (
          <div className="text-center py-8">
            <ShoppingCart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">
              {searchTerm ? "Nenhum pedido encontrado" : "Nenhum pedido pendente"}
            </p>
          </div>
        ) : (
          filteredPedidos.map(pedido => (
            <PedidoItem
              key={pedido.id}
              pedido={pedido}
              onMarkDelivered={handleMarkDelivered}
              loading={loading}
            />
          ))
        )}
      </div>
    </div>
  );
}
