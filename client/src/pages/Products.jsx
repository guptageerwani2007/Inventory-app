import { useState } from "react";
import { products as productData } from "../data/products";
import ProductTable from "../components/ProductTable";
import ProductForm from "../components/ProductForm";

function Products() {
  const [products, setProducts] = useState(productData);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.sku.toLowerCase().includes(search.toLowerCase())
  );

  const openAddForm = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const openEditForm = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  const handleSave = (data) => {
    if (editingProduct) {
      setProducts(products.map((p) => (p.id === editingProduct.id ? { ...p, ...data } : p)));
    } else {
      setProducts([...products, { ...data, id: Date.now() }]);
    }
    closeForm();
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this product?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Products</h2>
        <button
          onClick={openAddForm}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700"
        >
          + Add Product
        </button>
      </div>

      <input
        type="text"
        placeholder="Search by name or SKU"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full md:w-80 mb-4 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <ProductTable
        products={filteredProducts}
        onEdit={openEditForm}
        onDelete={handleDelete}
      />

      {showForm && (
        <ProductForm product={editingProduct} onSave={handleSave} onClose={closeForm} />
      )}
    </div>
  );
}

export default Products;