import { Navigate } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import LoadingSpinner from "../../components/LoadingSpinner";

const ProtectedRoute = ({ children }) => {
  const { data, loading, error } = useFetch("/auth/verify-token");

  if (loading) return <LoadingSpinner />;
  if (error || !data) return <Navigate to="/admin/login" replace />;

  return children;
};

export default ProtectedRoute;
