import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const PrivateRoute = ({ children, roles }) => {
  const { auth, loading } = useAuth();

  if (loading) return <p>Loading...</p>;
  if (!auth.token) return <Navigate to="/login" />;
  if (roles && !roles.includes(auth.role)) return <Navigate to="/login" />;

  return children;
};
