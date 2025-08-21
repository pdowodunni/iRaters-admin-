import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import type { ReactNode } from "react";
import Spinner from "../components/shared/Spinner";

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <Spinner />;
  }

  return user ? children : <Navigate to="/auth/login" />;
};

export default ProtectedRoute;
