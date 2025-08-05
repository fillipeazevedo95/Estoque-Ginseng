import { Check, Clock, Store } from "lucide-react";

export default function PedidoItem({ pedido, onMarkDelivered, loading }) {
  const formatDate = (dateString) => {
    // Criar a data adicionando o fuso horário local para evitar problemas de UTC
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getDaysAgo = (dateString) => {
    // Criar a data com fuso horário local
    const pedidoDate = new Date(dateString + 'T00:00:00');
    const today = new Date();

    // Zerar as horas para comparar apenas as datas
    pedidoDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const diffTime = today - pedidoDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Hoje";
    if (diffDays === 1) return "1 dia atrás";
    return `${diffDays} dias atrás`;
  };

  const getUrgencyColor = (dateString) => {
    // Criar a data com fuso horário local
    const pedidoDate = new Date(dateString + 'T00:00:00');
    const today = new Date();

    // Zerar as horas para comparar apenas as datas
    pedidoDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const diffTime = today - pedidoDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays >= 7) return 'border-red-200 bg-red-50';
    if (diffDays >= 3) return 'border-yellow-200 bg-yellow-50';
    return 'border-gray-200 bg-white';
  };

  return (
    <div className={`rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow ${getUrgencyColor(pedido.data_pedido)}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
              <Store className="h-5 w-5 text-teal-600" />
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900">
              {pedido.loja}
            </h3>
            
            <p className="text-sm text-gray-600 mt-1">
              <span className="font-medium">Item:</span> {pedido.item}
            </p>
            
            <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                {formatDate(pedido.data_pedido)}
              </div>
              
              <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                {getDaysAgo(pedido.data_pedido)}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center ml-4">
          <button
            onClick={() => onMarkDelivered(pedido.id)}
            disabled={loading}
            className="flex items-center px-3 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="Marcar como entregue"
          >
            <Check className="h-4 w-4 mr-1" />
            {loading ? "Marcando..." : "Entregue"}
          </button>
        </div>
      </div>
    </div>
  );
}
