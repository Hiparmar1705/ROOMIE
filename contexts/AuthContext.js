import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // { identifier, role }

  const login = (identifier, role) => {
    setUser({ identifier, role });
  };

  // This function clears the global user state
  const logout = () => {
    setUser(null);
  };

  return (
    // Crucial: 'logout' must be in this value object
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);