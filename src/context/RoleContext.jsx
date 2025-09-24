import React, { createContext, useState } from "react";

// Create Context
export const RoleContext = createContext();

// Provider Component
export const RoleProvider = ({ children }) => {
  const [role, setRole] = useState(null); // 'student', 'company', 'admin'

  return (
    <RoleContext.Provider value={{ role, setRole }}>
      {children}
    </RoleContext.Provider>
  );
};
