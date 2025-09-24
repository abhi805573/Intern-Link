// src/layouts/MainLayout.jsx
import React from "react";
import { Outlet, useLocation } from "react-router-dom";

// Public Components
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MainLayout({ children }) {
  const location = useLocation();

  // ✅ If user is inside any dashboard route (/student, /company, /admin),
  // we don’t show Navbar + Footer
  const isDashboardRoute =
    location.pathname.startsWith("/student") ||
    location.pathname.startsWith("/company") ||
    location.pathname.startsWith("/admin");

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Show Navbar + Footer only on PUBLIC pages */}
      {!isDashboardRoute && <Navbar />}

      {/* Page Content */}
      <main className="flex-1 p-6">
        {children || <Outlet />}
      </main>

      {!isDashboardRoute && <Footer />}
    </div>
  );
}
