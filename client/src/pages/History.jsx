import { useState } from 'react';
import { useInventory } from '../context/InventoryContext';

function History() {
  const { transactions } = useInventory();
  const [filter, setFilter] = useState('all');

  const filteredTransactions = transactions.filter(
    (t) => filter === 'all' || t.type === filter
  );

  const tabs = [
    { value: 'all', label: 'All' },
    { value: 'in', label: 'Stock In' },
    { value: 'out', label: 'Stock Out' },
  ];

  const formatDate = (isoDate) =>
    new Date(isoDate).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">History</h2>

      <div className="flex gap-2 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              filter === tab.value
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
            <tr>
              <th className="px-5 py-3">Date</th>
              <th className="px-5 py-3">Product</th>
              <th className="px-5 py-3">Type</th>
              <th className="px-5 py-3">Quantity</th>
              <th className="px-5 py-3">Note</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((t) => (
              <tr key={t.id} className="border-t border-gray-100 hover:bg-gray-50">
                <td className="px-5 py-3 text-gray-600">{formatDate(t.date)}</td>
                <td className="px-5 py-3 font-medium text-gray-800">{t.productName}</td>
                <td className="px-5 py-3">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      t.type === 'in'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {t.type === 'in' ? 'Stock In' : 'Stock Out'}
                  </span>
                </td>
                <td className="px-5 py-3 text-gray-600">
                  {t.type === 'in' ? '+' : '-'}
                  {t.quantity}
                </td>
                <td className="px-5 py-3 text-gray-500">{t.note || '-'}</td>
              </tr>
            ))}
            {filteredTransactions.length === 0 && (
              <tr>
                <td colSpan="5" className="px-5 py-8 text-center text-gray-500">
                  No entries yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default History;