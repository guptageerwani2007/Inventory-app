function StatusBadge({ quantity, minStock }) {
  let label = "In Stock";
  let style = "bg-green-100 text-green-700";

  if (quantity === 0) {
    label = "Out of Stock";
    style = "bg-red-100 text-red-700";
  } else if (quantity < minStock) {
    label = "Low Stock";
    style = "bg-amber-100 text-amber-700";
  }

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${style}`}>
      {label}
    </span>
  );
}

export default StatusBadge;