import { Link, Routes, Route } from "react-router-dom";
import { useState } from "react";
import ManageUsers from "./ManageUsers";
import ManageClasses from "./ManageClasses";
import ManageMemberships from "./ManageMemberships";

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`fixed md:static z-20 w-64 bg-blue-700 text-white p-6 transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition-transform duration-300`}
      >
        <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
        <nav className="space-y-4">
          <Link to="users" className="block hover:text-gray-200">
            Manage Users
          </Link>
          <Link to="classes" className="block hover:text-gray-200">
            Manage Classes
          </Link>
          <Link to="memberships" className="block hover:text-gray-200">
            Manage Memberships
          </Link>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="flex items-center justify-between bg-white shadow px-6 py-4">
          <button
            className="md:hidden text-gray-600"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>
          <h1 className="text-xl font-bold">Admin Dashboard</h1>
          <button
            onClick={() => {
              localStorage.clear();
              window.location.href = "/login";
            }}
            className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
          >
            Logout
          </button>
        </header>

        {/* Dashboard Stats */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded shadow text-center">
            <h3 className="text-lg font-semibold">Total Users</h3>
            <p className="text-2xl font-bold text-blue-600">120</p>
          </div>
          <div className="bg-white p-6 rounded shadow text-center">
            <h3 className="text-lg font-semibold">Active Memberships</h3>
            <p className="text-2xl font-bold text-green-600">45</p>
          </div>
          <div className="bg-white p-6 rounded shadow text-center">
            <h3 className="text-lg font-semibold">Classes Scheduled</h3>
            <p className="text-2xl font-bold text-purple-600">8</p>
          </div>
        </div>

        {/* Nested Routes for Admin Pages */}
        <div className="p-6 flex-1 overflow-y-auto">
          <Routes>
            <Route path="users" element={<ManageUsers />} />
            <Route path="classes" element={<ManageClasses />} />
            <Route path="memberships" element={<ManageMemberships />} />
            <Route
              path="/"
              element={
                <div className="text-center mt-20">
                  <h2 className="text-2xl font-bold">Welcome, Admin 👋</h2>
                  <p className="text-gray-600 mt-2">
                    Use the sidebar to manage users, classes, and memberships.
                  </p>
                </div>
              }
            />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
