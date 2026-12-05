function StatCard({ title, value, tone = "indigo" }) {
  const tones = {
    indigo: "bg-indigo-50 text-indigo-600",
    green: "bg-green-50 text-green-600",
    amber: "bg-amber-50 text-amber-600",
    red: "bg-red-50 text-red-600",
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
      <p className="text-sm text-gray-500">{title}</p>
      <p className={`mt-2 inline-block px-3 py-1 rounded-lg text-2xl font-bold ${tones[tone]}`}>
        {value}
      </p>
    </div>
  );
}

export default StatCard;