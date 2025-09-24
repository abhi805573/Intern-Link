import React, { useState, useContext } from "react";
import {
  DashboardOutlined,
  UserOutlined,
  FileTextOutlined,
  AppstoreOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api"; // 🔴 make sure this points to your backend axios instance

export default function StudentDrawer() {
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
    { key: "1", icon: <DashboardOutlined />, label: "Dashboard", path: "/student/dashboard" },
    { key: "2", icon: <UserOutlined />, label: "Profile", path: "/student/profile" },
    { key: "3", icon: <FileTextOutlined />, label: "Internships", path: "/student/internships" },
    { key: "4", icon: <AppstoreOutlined />, label: "Applications", path: "/student/applications" },
  ];

  return (
    <div
      className={`h-full w-64 bg-gray-900 text-white flex flex-col justify-between fixed left-0 top-0" 
        ${collapsed ? "w-10" : "w-62"}`}
      onMouseEnter={() => setCollapsed(false)}
      onMouseLeave={() => setCollapsed(true)}
    >
      <div>
        {/* Logo */}
        <div className="p-4 font-bold text-center border-b border-gray-700">
          {collapsed ? "IL" : "InternLink"}
        </div>

        {/* Navigation */}
        <nav className="mt-6">
          {menuItems.map((item) => (
            <Link
              key={item.key}
              to={item.path}
              className="flex items-center gap-3 p-3  fix-top0 left 0 transition-colors"
            >
              {item.icon}
              {!collapsed && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>
      </div>

      {/* 🔴 Logout Button (bottom) */}
      <div className="p-4 border-t border-gray-700">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full text-left p-2 bg-red-600 hover:bg-red-700 rounded"
        >
          <LogoutOutlined />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
}
