import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles/globals.css";
import { RoleProvider } from "./context/RoleContext";
import { AuthProvider } from "./context/AuthContext";  // ✅ import

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <RoleProvider>
        <AuthProvider>   {/* ✅ RoleProvider ke andar AuthProvider */}
          <App />
        </AuthProvider>
      </RoleProvider>
    </BrowserRouter>
  </React.StrictMode>
);
