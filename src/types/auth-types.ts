export interface User {
  id: string;
  name: string;
  email: string;
  token: string;
  avatar?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
}

export interface AuthProviderProps {
  children: React.ReactNode;
}
