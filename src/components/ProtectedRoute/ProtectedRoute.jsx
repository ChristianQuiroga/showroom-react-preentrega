import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import LogoutButton from "../LogoutButton/LogoutButton";

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const { user, rol, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return <p role="status">Verificando sesión...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(rol)) {
    return (
      <section className="container my-5 text-center" role="alert">
        <div
          className="card shadow-sm mx-auto p-4"
          style={{ maxWidth: "540px" }}
        >
          <h1 className="h3 mb-3">Acceso restringido</h1>

          <p>
            Tu sesión está activa, pero esta cuenta no tiene permisos de
            administrador para ver esta sección.
          </p>

          <div className="d-flex flex-wrap justify-content-center gap-2 mt-3">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate("/")}
            >
              Volver al inicio
            </button>

            <LogoutButton className="btn btn-outline-secondary" />
          </div>
        </div>
      </section>
    );
  }

  return children;
}
