import { useState } from "react";
import { products as productData } from "../data/products";
import ProductTable from "../components/ProductTable";

function Products() {
  const [search, setSearch] = useState("");

  const filteredProducts = productData.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Products</h2>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700">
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

      <ProductTable products={filteredProducts} />
    </div>
  );
}

export default Products;