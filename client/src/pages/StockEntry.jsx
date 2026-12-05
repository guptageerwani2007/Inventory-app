import { useState } from "react";
import { useInventory } from "../context/InventoryContext";

function StockEntry() {
  const { products, transactions, addTransaction } = useInventory();
  const [form, setForm] = useState({ productId: "", type: "in", quantity: "", note: "" });
  const [message, setMessage] = useState(null);

  const selectedProduct = products.find((p) => p.id === Number(form.productId));

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = addTransaction(form);
    setMessage(result);
    if (result.ok) {
      setForm({ ...form, quantity: "", note: "" });
    }
  };

  const inputClass =
    "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Stock In/Out</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex gap-2 mb-5">
            <button
              type="button"
              onClick={() => setForm({ ...form, type: "in" })}
              className={`flex-1 py-2 rounded-lg text-sm font-medium ${
                form.type === "in"
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              Stock In
            </button>
            <button
              type="button"
              onClick={() => setForm({ ...form, type: "out" })}
              className={`flex-1 py-2 rounded-lg text-sm font-medium ${
                form.type === "out"
                  ? "bg-red-600 text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              Stock Out
            </button>
          </div>

          {message && (
            <p
              className={`mb-4 text-sm px-3 py-2 rounded-lg ${
                message.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
              }`}
            >
              {message.message}
            </p>
          )}

          <div className="mb-4">
            <label className="block text-sm text-gray-600 mb-1">Product</label>
            <select name="productId" value={form.productId} onChange={handleChange} className={inputClass}>
              <option value="">Select a product</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.sku})
                </option>
              ))}
            </select>
            {selectedProduct && (
              <p className="text-xs text-gray-500 mt-1">
                Current stock: {selectedProduct.quantity}
              </p>
            )}
          </div>

          <div className="mb-4">
            <label className="block text-sm text-gray-600 mb-1">Quantity</label>
            <input
              name="quantity"
              type="number"
              min="1"
              value={form.quantity}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div className="mb-5">
            <label className="block text-sm text-gray-600 mb-1">Note (optional)</label>
            <input name="note" value={form.note} onChange={handleChange} className={inputClass} />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700"
          >
            Submit
          </button>
        </form>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Entries</h3>
          {transactions.length === 0 ? (
            <p className="text-sm text-gray-500">No entries yet</p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {transactions.slice(0, 6).map((t) => (
                <li key={t.id} className="py-3 flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium text-gray-800">{t.productName}</p>
                    <p className="text-gray-500">{t.note || "No note"}</p>
                  </div>
                  <span className={t.type === "in" ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                    {t.type === "in" ? "+" : "-"}
                    {t.quantity}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default StockEntry;