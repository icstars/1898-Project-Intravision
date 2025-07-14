import React, { useState } from "react";

const Dashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // toggle state

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      {isSidebarOpen && (
        <aside className="w-64 bg-white border-r hidden md:block">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-blue-600">Dashboard</h2>
          </div>
          <nav className="px-6 space-y-2">
            <a href="#" className="block py-2 px-3 rounded hover:bg-blue-100 text-gray-700">🏠 Overview</a>
            <a href="#" className="block py-2 px-3 rounded hover:bg-blue-100 text-gray-700">📊 Analytics</a>
            <a href="#" className="block py-2 px-3 rounded hover:bg-blue-100 text-gray-700">📁 Projects</a>
          </nav>
        </aside>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">

        {/* Topbar */}
        <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            {/* Toggle Button */}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="md:hidden text-gray-600 hover:text-blue-600 text-2xl"
            >
              ☰
            </button>
            <h1 className="text-xl font-semibold text-gray-800">Overview</h1>
          </div>
          <div className="flex items-center gap-4">
            <input type="text" placeholder="Search..." className="border rounded px-3 py-1 text-sm" />
            <div className="w-10 h-10 bg-gray-300 rounded-full" />
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-lg font-semibold mb-2">Total Users</h3>
            <p className="text-3xl font-bold text-blue-600">1,248</p>
          </div>
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-lg font-semibold mb-2">Revenue</h3>
            <p className="text-3xl font-bold text-green-600">$12,830</p>
          </div>
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-lg font-semibold mb-2">Projects</h3>
            <p className="text-3xl font-bold text-purple-600">23</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;