import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const { user, rol, loading } = useAuth();

  if (loading) {
    return <p role="status">Verificando sesión...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(rol)) {
    return <p role="alert">No tenés permisos para acceder a esta sección.</p>;
  }

  return children;
}
