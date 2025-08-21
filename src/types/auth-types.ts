export interface User {
  id: string;
  name: string;
  email: string;
  token: string;
  avatar?: string;
  role: "User" | "Admin" | "Super Admin";
}

export interface AuthContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
  loading:boolean
}

export interface AuthProviderProps {
  children: React.ReactNode;
}
