import { Link } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { useInventory } from "../context/InventoryContext";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";

function Dashboard() {
  const { products } = useInventory();

  const totalProducts = products.length;
  const totalUnits = products.reduce((sum, p) => sum + p.quantity, 0);
  const totalValue = products.reduce((sum, p) => sum + p.quantity * p.price, 0);
  const lowStockItems = products.filter((p) => p.quantity < p.minStock);

  const categoryData = Object.values(
    products.reduce((acc, p) => {
      if (!acc[p.category]) {
        acc[p.category] = { category: p.category, units: 0 };
      }
      acc[p.category].units += p.quantity;
      return acc;
    }, {})
  );

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Products" value={totalProducts} tone="indigo" />
        <StatCard title="Total Units in Stock" value={totalUnits} tone="green" />
        <StatCard
          title="Inventory Value"
          value={`₹${totalValue.toLocaleString("en-IN")}`}
          tone="amber"
        />
        <StatCard title="Low Stock Items" value={lowStockItems.length} tone="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Stock by Category</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="category" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="units" fill="#4f46e5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Low Stock Alerts</h3>
            <Link to="/stock" className="text-sm text-indigo-600 hover:underline">
              Add stock
            </Link>
          </div>

          {lowStockItems.length === 0 ? (
            <p className="text-sm text-gray-500">All products are well stocked</p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {lowStockItems.map((p) => (
                <li key={p.id} className="py-3 flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium text-gray-800">{p.name}</p>
                    <p className="text-gray-500">
                      {p.quantity} left (minimum {p.minStock})
                    </p>
                  </div>
                  <StatusBadge quantity={p.quantity} minStock={p.minStock} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;