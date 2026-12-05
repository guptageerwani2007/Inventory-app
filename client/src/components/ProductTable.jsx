import StatusBadge from "./StatusBadge";

function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
          <tr>
            <th className="px-5 py-3">Name</th>
            <th className="px-5 py-3">SKU</th>
            <th className="px-5 py-3">Category</th>
            <th className="px-5 py-3">Quantity</th>
            <th className="px-5 py-3">Price</th>
            <th className="px-5 py-3">Status</th>
            <th className="px-5 py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-t border-gray-100 hover:bg-gray-50">
              <td className="px-5 py-3 font-medium text-gray-800">{product.name}</td>
              <td className="px-5 py-3 text-gray-600">{product.sku}</td>
              <td className="px-5 py-3 text-gray-600">{product.category}</td>
              <td className="px-5 py-3 text-gray-600">{product.quantity}</td>
              <td className="px-5 py-3 text-gray-600">₹{product.price}</td>
              <td className="px-5 py-3">
                <StatusBadge quantity={product.quantity} minStock={product.minStock} />
              </td>
              <td className="px-5 py-3">
                <button
                  onClick={() => onEdit(product)}
                  className="text-indigo-600 hover:underline mr-3"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(product.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {products.length === 0 && (
            <tr>
              <td colSpan="7" className="px-5 py-8 text-center text-gray-500">
                No products found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;