import { useState } from "react";

const emptyForm = {
  name: "",
  sku: "",
  category: "",
  quantity: "",
  price: "",
  minStock: "",
  supplier: "",
};

function ProductForm({ product, onSave, onClose }) {
  const [form, setForm] = useState(product || emptyForm);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.sku.trim() || !form.category.trim()) {
      setError("Name, SKU and category are required");
      return;
    }
    if (form.quantity === "" || form.price === "" || form.minStock === "") {
      setError("Quantity, price and minimum stock are required");
      return;
    }
    if (Number(form.quantity) < 0 || Number(form.price) < 0 || Number(form.minStock) < 0) {
      setError("Numbers cannot be negative");
      return;
    }

    onSave({
      ...form,
      quantity: Number(form.quantity),
      price: Number(form.price),
      minStock: Number(form.minStock),
    });
  };

  const inputClass =
    "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto"
      >
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          {product ? "Edit Product" : "Add Product"}
        </h3>

        {error && (
          <p className="mb-4 text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="block text-sm text-gray-600 mb-1">Name</label>
            <input name="name" value={form.name} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">SKU</label>
            <input name="sku" value={form.sku} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Category</label>
            <input name="category" value={form.category} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Quantity</label>
            <input name="quantity" type="number" value={form.quantity} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Price (₹)</label>
            <input name="price" type="number" value={form.price} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Minimum Stock</label>
            <input name="minStock" type="number" value={form.minStock} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Supplier</label>
            <input name="supplier" value={form.supplier} onChange={handleChange} className={inputClass} />
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm text-white bg-indigo-600 rounded-lg hover:bg-indigo-700"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProductForm;