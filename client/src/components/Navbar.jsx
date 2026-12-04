function Navbar() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <h1 className="text-lg font-semibold text-gray-800">Inventory Management</h1>
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-600">Admin</span>
        <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm">
          A
        </div>
      </div>
    </header>
  );
}

export default Navbar;