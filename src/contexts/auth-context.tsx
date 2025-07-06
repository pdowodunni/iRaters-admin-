import { createContext, useEffect, useState } from "react";
import { demoUser } from "../configs/user";
import type {
  User,
  AuthContextType,
  AuthProviderProps,
} from "../types/auth-types";

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(demoUser);

  useEffect(() => {
    const storedUser = localStorage.getItem("irater-user");
    if (storedUser) setUser(JSON.parse(storedUser));
  });

  const login = (userData: User) => {
    localStorage.setItem("irater-user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("irater-user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
