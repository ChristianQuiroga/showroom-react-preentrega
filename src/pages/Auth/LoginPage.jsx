import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

export default function LoginPage() {
  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setError("");
    setEnviando(true);

    try {
      await iniciarSesion(email.trim(), password);
      navigate("/productos", { replace: true });
    } catch (error) {
      console.error("Error al iniciar sesión:", error.code);
      setError("No se pudo iniciar sesión. Revisá el correo y la contraseña.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main>
      <h1>Iniciar sesión</h1>

      <form onSubmit={manejarEnvio}>
        <div>
          <label htmlFor="email">Correo electrónico</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(evento) => setEmail(evento.target.value)}
            autoComplete="email"
            required
          />
        </div>

        <div>
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(evento) => setPassword(evento.target.value)}
            autoComplete="current-password"
            required
          />
        </div>

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={enviando}>
          {enviando ? "Ingresando..." : "Ingresar"}
        </button>
      </form>

      <p>
        ¿Todavía no tenés cuenta? <Link to="/registro">Registrate</Link>
      </p>
    </main>
  );
}
