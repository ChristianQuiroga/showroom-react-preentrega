import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";


export default function LogoutButton({ className }) {
  const { cerrarSesion } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [cerrando, setCerrando] = useState(false);

  const manejarCierreSesion = async () => {
    setError("");
    setCerrando(true);

    try {
      await cerrarSesion();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
      setError("No se pudo cerrar la sesión.");
    } finally {
      setCerrando(false);
    }
  };

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={manejarCierreSesion}
        disabled={cerrando}
      >
        {cerrando ? "Cerrando..." : "Cerrar sesión"}
      </button>

      {error && <span role="alert">{error}</span>}
    </>
  );
}
