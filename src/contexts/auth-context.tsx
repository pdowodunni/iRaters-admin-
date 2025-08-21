import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type {
  User,
  AuthContextType,
  AuthProviderProps,
} from "../types/auth-types";
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true); // 👈 Add loading
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = sessionStorage.getItem("irater-user");
    if (storedUser) setUser(JSON.parse(storedUser));
    setLoading(false); 
  }, []);

  const login = (userData: User) => {
    sessionStorage.setItem("irater-user", JSON.stringify(userData));
    setUser(userData);
    navigate("/");
  };

  const logout = () => {
    sessionStorage.removeItem("irater-user");
    setUser(null);
    navigate("/auth/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
