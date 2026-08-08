import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Persist session
  useEffect(() => {
    const stored = localStorage.getItem("authUser");
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Fake authentication – in real apps call an API
    if (email && password.length >= 6) {
      const userData = { email, name: email.split("@")[0] };
      setUser(userData);
      localStorage.setItem("authUser", JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, message: "Invalid credentials" };
  };

  const signup = (email, password) => {
    if (email && password.length >= 6) {
      const userData = { email, name: email.split("@")[0] };
      setUser(userData);
      localStorage.setItem("authUser", JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, message: "Signup failed" };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("authUser");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
};