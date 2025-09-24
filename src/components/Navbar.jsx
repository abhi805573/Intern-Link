import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { Button } from "antd";
import { RoleContext } from "../context/RoleContext";
import logo from "../assets/react.svg";

export default function Navbar({ onToggleDrawer }) {
  const { role } = useContext(RoleContext); // role check
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (onToggleDrawer) onToggleDrawer(!isOpen); // parent component ko notify kare
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <img src={logo} alt="InternLink Logo" className="w-10 h-10" />
          <span className="font-bold text-lg">InternLink</span>
        </Link>

        {/* Desktop Menu */}
        <div className="space-x-6 hidden md:flex font-medium">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/about" className="hover:text-blue-600">About</Link>
          <Link to="/internships" className="hover:text-blue-600">Internships</Link>
          <Link to="/companies" className="hover:text-blue-600">Companies</Link>
          <Link to="/contact" className="hover:text-blue-600">Contact</Link>
          <Link to="/faq" className="hover:text-blue-600">FAQ</Link>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center space-x-2">
          <Link to="/login">
            <Button type="default">Login</Button>
          </Link>
          <Link to="/register">
            <Button type="primary">Register</Button>
          </Link>

          {/* Mobile Hamburger Button */}
          {role && (
            <button
              className="ml-2 md:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              onClick={handleToggle}
            >
              <svg
                className="w-6 h-6 text-gray-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
