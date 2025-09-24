import React, { useState } from "react";
import {
  DashboardOutlined,
  TeamOutlined,
  BankOutlined,
  BarChartOutlined,
} from "@ant-design/icons";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api"; 

export default function AdminDrawer() {
  const [collapsed, setCollapsed] = useState(true);
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      // 🔴 backend call to logout (if implemented)
      await api.post("/auth/logout");

      // clear frontend auth
      logout();

      // redirect to login
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
      // fallback logout (frontend only)
      logout();
      navigate("/login");
    }
  };


  const menuItems = [
    { key: "1", icon: <DashboardOutlined />, label: "Dashboard", path: "/admin/dashboard" },
    { key: "2", icon: <TeamOutlined />, label: "Manage Students", path: "/admin/manage-students" },
    { key: "3", icon: <BankOutlined />, label: "Manage Companies", path: "/admin/manage-companies" },
    { key: "4", icon: <BarChartOutlined />, label: "Reports", path: "/admin/reports" },
  ];

  return (
    <div
      className={`h-screen bg-gray-900 text-white transition-all duration-300 
        ${collapsed ? "w-16" : "w-64"}`}
      onMouseEnter={() => setCollapsed(false)}
      onMouseLeave={() => setCollapsed(true)}
    >
      <div className="p-4 font-bold text-center border-b border-gray-700">
        {collapsed ? "IL" : "InternLink"}
      </div>

      <nav className="mt-6">
        {menuItems.map((item) => (
          <Link
            key={item.key}
            to={item.path}
            className="flex items-center gap-3 p-3 hover:bg-gray-700 transition-colors"
          >
            {item.icon}
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </nav>
    </div>
  );
}
