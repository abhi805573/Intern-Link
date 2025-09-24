// src/App.jsx
import React from "react";
import AppRoutes from "./routes/AppRoutes";
import { RoleProvider } from "./context/RoleContext";
import { AuthProvider } from "./context/AuthContext";
import "./styles/globals.css";

function App() {
  return (
    <AuthProvider>
      <RoleProvider>
        <AppRoutes />
      </RoleProvider>
    </AuthProvider>
  );
}

export default App;
