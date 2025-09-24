import React, { useState, useContext } from "react";
import {
  DashboardOutlined,
  PlusCircleOutlined,
  UsergroupAddOutlined,
  UserOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext"; // ✅ import AuthContext
// import api from "../api"; // Uncomment if you have an api.js file

export default function CompanyDrawer() {
  const [collapsed, setCollapsed] = useState(true);
  const { logout } = useContext(AuthContext); // ✅ works now
  const navigate = useNavigate(); // ✅ works now

  const handleLogout = async () => {
    try {
      // 🔴 If backend API exists
      // await api.post("/auth/logout");

      // clear frontend auth
      logout();

      // redirect to login
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
      logout();
      navigate("/login");
    }
  };

  const menuItems = [
    { key: "1", icon: <DashboardOutlined />, label: "Dashboard", path: "/company/dashboard" },
    { key: "2", icon: <PlusCircleOutlined />, label: "Post Internship", path: "/company/post-internship" },
    { key: "3", icon: <UsergroupAddOutlined />, label: "Applicants", path: "/company/applicants" },
    { key: "4", icon: <UserOutlined />, label: "Profile", path: "/company/profile" },
  ];

  return (
    <div
      className={`h-full w-64 bg-gray-900 text-white flex flex-col justify-between fixed left-0 top-0
        ${collapsed ? "w-16" : "w-64"}`}
      onMouseEnter={() => setCollapsed(false)}
      onMouseLeave={() => setCollapsed(true)}
    >
      {/* Logo */}
      <div className="p-4 font-bold text-center border-b border-gray-700">
        {collapsed ? "IL" : "InternLink"}
      </div>

      {/* Menu */}
      <nav className="mt-6 flex flex-col flex-1">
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

        {/* Logout button */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full text-left p-2 bg-red-600 hover:bg-red-700 rounded"
        >
          <LogoutOutlined />
          {!collapsed && <span>Logout</span>}
        </button>
      </nav>
    </div>
  );
}
