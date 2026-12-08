import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

export default function ProfilePage() {
  const { user, rol, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  const manejarCierreSesion = async () => {
    try {
      await cerrarSesion();
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  return (
    <main className="container py-5">
      <section className="card shadow-sm mx-auto" style={{ maxWidth: "540px" }}>
        <div className="card-body p-4">
          <h1 className="card-title h3 mb-4">Mi perfil</h1>

          <p>
            <strong>Correo electrónico:</strong> {user?.email}
          </p>

          <p>
            <strong>Rol:</strong> {rol}
          </p>

          <button
            type="button"
            className="btn btn-outline-danger mt-3"
            onClick={manejarCierreSesion}
          >
            Cerrar sesión
          </button>
        </div>
      </section>
    </main>
  );
}
