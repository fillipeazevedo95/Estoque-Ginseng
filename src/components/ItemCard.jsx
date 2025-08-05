import { Trash2, Package, Plus, Minus, Calculator } from "lucide-react";

export default function ItemCard({ item, onDelete, onUpdateQuantity, onOpenQuantityModal, loading }) {

  const getQuantityColor = (quantidade) => {
    if (quantidade === 0) return 'text-red-600 bg-red-50';
    if (quantidade <= 5) return 'text-yellow-600 bg-yellow-50';
    return 'text-green-600 bg-green-50';
  };

  const truncateName = (name, maxLength = 30) => {
    if (name.length <= maxLength) return name;
    return name.substring(0, maxLength) + '...';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 flex-1 min-w-0">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
              <Package className="h-5 w-5 text-teal-600" />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 truncate" title={item.nome}>
              {truncateName(item.nome)}
            </h3>

            <div className="mt-1 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getQuantityColor(item.quantidade)}`}>
                  {item.quantidade} {item.quantidade === 1 ? 'unidade' : 'unidades'}
                </span>
              </div>

              {/* Contadores de quantidade - fixos à direita */}
              <div className="flex items-center space-x-1 flex-shrink-0">
                <button
                  onClick={() => onUpdateQuantity(item.id, item.quantidade - 1)}
                  disabled={loading || item.quantidade <= 0}
                  className="btn-fixed text-gray-400 hover:text-red-600 hover:bg-red-50 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Diminuir quantidade"
                >
                  <Minus className="h-3 w-3" />
                </button>

                <button
                  onClick={() => onOpenQuantityModal(item)}
                  disabled={loading}
                  className="btn-fixed text-gray-400 hover:text-teal-600 hover:bg-teal-50 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Ajustar quantidade"
                >
                  <Calculator className="h-3 w-3" />
                </button>

                <button
                  onClick={() => onUpdateQuantity(item.id, item.quantidade + 1)}
                  disabled={loading}
                  className="btn-fixed text-gray-400 hover:text-green-600 hover:bg-green-50 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Aumentar quantidade"
                >
                  <Plus className="h-3 w-3" />
                </button>

                <div className="w-px h-4 bg-gray-300 mx-1"></div>

                <button
                  onClick={() => onDelete(item.id)}
                  disabled={loading}
                  className="btn-fixed text-gray-400 hover:text-red-600 hover:bg-red-50 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Remover item"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            </div>

            {item.descricao && (
              <p className="mt-2 text-sm text-gray-600 line-clamp-2" title={item.descricao}>
                {item.descricao.length > 100 ? item.descricao.substring(0, 100) + '...' : item.descricao}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
