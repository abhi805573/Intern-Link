// src/layouts/RoleLayout.jsx
import React, { useContext } from "react";
import { Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

// Role-based Drawers
import StudentDrawer from "../Drawer/StudentDrawer";
import CompanyDrawer from "../Drawer/CompanyDrawer";
import AdminDrawer from "../Drawer/AdminDrawer";

const RoleLayout = ({ children }) => {
  const { user } = useContext(AuthContext);

  // If no user or no role → ProtectedRoute will already redirect, 
  // so just return null here to avoid flicker
  if (!user || !user.role) return null;

  // ✅ Choose the drawer based on logged-in role
  const renderDrawer = () => {
    switch (user.role) {
      case "student":
        return <StudentDrawer />;
      case "company":
        return <CompanyDrawer />;
      case "admin":
        return <AdminDrawer />;
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar (fixed) */}
      <aside className="h-screen w-64 bg-gray-900 text-white shadow-lg">
        {renderDrawer()}
      </aside>

      {/* Dashboard Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        {children || <Outlet />}
      </main>
    </div>
  );
};

export default RoleLayout;
