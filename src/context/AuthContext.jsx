// src/context/AuthContext.jsx
import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // { role: "student", name: "Abhi", token: "..." }
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // ✅ Login without saving to localStorage
  const login = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  // ✅ Logout just clears React state
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
