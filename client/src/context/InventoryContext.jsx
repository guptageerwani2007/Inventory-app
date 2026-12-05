import { createContext, useContext, useState } from "react";
import { products as productData } from "../data/products";

const InventoryContext = createContext();

export function InventoryProvider({ children }) {
  const [products, setProducts] = useState(productData);
  const [transactions, setTransactions] = useState([]);

  const addTransaction = ({ productId, type, quantity, note }) => {
    const qty = Number(quantity);
    const product = products.find((p) => p.id === Number(productId));

    if (!product) {
      return { ok: false, message: "Please select a product" };
    }
    if (!qty || qty <= 0) {
      return { ok: false, message: "Enter a quantity greater than 0" };
    }
    if (type === "out" && qty > product.quantity) {
      return { ok: false, message: `Only ${product.quantity} units in stock` };
    }

    setProducts(
      products.map((p) =>
        p.id === product.id
          ? { ...p, quantity: type === "in" ? p.quantity + qty : p.quantity - qty }
          : p
      )
    );

    setTransactions([
      {
        id: Date.now(),
        productId: product.id,
        productName: product.name,
        type,
        quantity: qty,
        note,
        date: new Date().toISOString(),
      },
      ...transactions,
    ]);

    return { ok: true, message: `Stock ${type === "in" ? "added to" : "removed from"} ${product.name}` };
  };

  return (
    <InventoryContext.Provider value={{ products, setProducts, transactions, addTransaction }}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  return useContext(InventoryContext);
}