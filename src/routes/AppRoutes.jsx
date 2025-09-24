// src/routes/AppRoutes.jsx
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";

// Layouts
import MainLayout from "../layouts/MainLayout";
import RoleLayout from "../layouts/RoleLayout";

// Auth Pages
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

// Common Pages
import Home from "../pages/Common/Home";
import About from "../pages/Common/About";
import Contact from "../pages/Common/Contact";
import Internships from "../pages/Common/Internships";
import Companies from "../pages/Common/Companies";
import FAQ from "../pages/Common/FAQ";

// Student Pages
import StudentDashboard from "../pages/Student/Dashboard";
import Application from "../pages/Student/Applications";
import Internship from "../pages/Student/InternshipList";
import Profile from "../pages/Student/Profile";

// Company Pages
import CompanyDashboard from "../pages/Company/Dashboard";
import PostJob from "../pages/Company/PostInternship";
import Applicants from "../pages/Company/Applicants";
import profile from "../pages/Company/Profile"

// Admin Pages
import AdminDashboard from "../pages/Admin/Dashboard";
import ManageUsers from "../pages/Admin/ManageStudents";
import ManageCompanies from "../pages/Admin/ManageCompanies";

// Shared
import Notifications from "../pages/Common/Notifications";
import Settings from "../pages/Common/Settings";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Public Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/internships" element={<Internships />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/faq" element={<FAQ />} />
      </Route>

      {/* Protected Role Routes */}
      <Route
        element={
          <ProtectedRoute allowedRoles={["student", "company", "admin"]}>
            <RoleLayout />
          </ProtectedRoute>
        }
      >
        {/* Student */}
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/applications" element={<Application />} />
        <Route path="/student/internships" element={<Internship />} />
        <Route path="/student/profile" element={<Profile />} />

        {/* Company */}
        <Route path="/company/dashboard" element={<CompanyDashboard />} />
        <Route path="/company/post-internship" element={<PostJob />} />
        <Route path="/company/applicants" element={<Applicants />} />
        <Route path="/company/profile" element={<Profile />} />
       

        {/* Admin */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<ManageUsers />} />
        <Route path="/admin/companies" element={<ManageCompanies />} />

        {/* Shared */}
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      {/* 404 Fallback */}
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    </Routes>
  );
};

export default AppRoutes;
