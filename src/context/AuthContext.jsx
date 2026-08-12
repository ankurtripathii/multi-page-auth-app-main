import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AuthContext = createContext(null);

const STORAGE_KEY = "authUser";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem(STORAGE_KEY);

      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to restore session:", error);
      localStorage.removeItem(STORAGE_KEY);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (email, password) => {
    if (!email || !password) {
      return {
        success: false,
        message: "Email and password are required.",
      };
    }

    if (password.length < 6) {
      return {
        success: false,
        message: "Password must be at least 6 characters.",
      };
    }

    const userData = {
      id: email.toLowerCase().replace(/[^a-z0-9]/g, "-"),
      name: email.split("@")[0],
      email: email.toLowerCase(),
    };

    setUser(userData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));

    return {
      success: true,
      user: userData,
    };
  };

  const signup = (email, password) => {
    if (!email || !password) {
      return {
        success: false,
        message: "Email and password are required.",
      };
    }

    if (password.length < 6) {
      return {
        success: false,
        message: "Password must be at least 6 characters.",
      };
    }

    const userData = {
      id: email.toLowerCase().replace(/[^a-z0-9]/g, "-"),
      name: email.split("@")[0],
      email: email.toLowerCase(),
    };

    setUser(userData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));

    return {
      success: true,
      user: userData,
    };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
        isAuthenticated: Boolean(user),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside an AuthProvider"
    );
  }

  return context;
}