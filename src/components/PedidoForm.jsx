import { useState } from "react";
import { Plus } from "lucide-react";

export default function PedidoForm({ onSubmit, loading }) {
  const [loja, setLoja] = useState("");
  const [item, setItem] = useState("");
  const [dataPedido, setDataPedido] = useState("");
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!loja.trim()) {
      newErrors.loja = "Nome da loja é obrigatório";
    }
    
    if (!item.trim()) {
      newErrors.item = "Item é obrigatório";
    }
    
    if (!dataPedido) {
      newErrors.dataPedido = "Data do pedido é obrigatória";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    onSubmit({
      loja: loja.trim(),
      item: item.trim(),
      data_pedido: dataPedido,
    });
    
    setLoja("");
    setItem("");
    setDataPedido("");
    setErrors({});
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Novo Pedido
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="loja" className="block text-sm font-medium text-gray-700 mb-1">
            Nome da Loja *
          </label>
          <input
            id="loja"
            type="text"
            value={loja}
            onChange={(e) => setLoja(e.target.value)}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${
              errors.loja ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder="Ex: Loja Centro, Filial Norte..."
            disabled={loading}
          />
          {errors.loja && (
            <p className="mt-1 text-sm text-red-600">{errors.loja}</p>
          )}
        </div>

        <div>
          <label htmlFor="item" className="block text-sm font-medium text-gray-700 mb-1">
            Item Pedido *
          </label>
          <input
            id="item"
            type="text"
            value={item}
            onChange={(e) => setItem(e.target.value)}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${
              errors.item ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder="Ex: Mouse sem fio, Teclado mecânico..."
            disabled={loading}
          />
          {errors.item && (
            <p className="mt-1 text-sm text-red-600">{errors.item}</p>
          )}
        </div>

        <div>
          <label htmlFor="dataPedido" className="block text-sm font-medium text-gray-700 mb-1">
            Data do Pedido *
          </label>
          <input
            id="dataPedido"
            type="date"
            value={dataPedido}
            onChange={(e) => setDataPedido(e.target.value)}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${
              errors.dataPedido ? 'border-red-300' : 'border-gray-300'
            }`}
            disabled={loading}
          />
          {errors.dataPedido && (
            <p className="mt-1 text-sm text-red-600">{errors.dataPedido}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex items-center px-4 py-2 bg-teal-600 text-white text-sm font-medium rounded-md hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus className="h-4 w-4 mr-2" />
          {loading ? "Adicionando..." : "Adicionar Pedido"}
        </button>
      </form>
    </div>
  );
}
