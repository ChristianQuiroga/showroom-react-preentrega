import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import styles from "./AuthPage.module.css";
import { Helmet } from "react-helmet-async";

export default function RegisterPage() {
  const { registrar } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setError("");

    if (password !== confirmarPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    setEnviando(true);

    try {
      await registrar(email.trim(), password);
      navigate("/productos", { replace: true });
    } catch (error) {
      console.error("Error al registrarse:", error.code);

      if (error.code === "auth/email-already-in-use") {
        setError("Ese correo ya tiene una cuenta.");
      } else if (error.code === "auth/weak-password") {
        setError("La contraseña es demasiado débil.");
      } else if (error.code === "auth/too-many-requests") {
        setError(
          "Firebase limitó temporalmente los intentos. Esperá un momento y volvé a probar.",
        );
      } else {
        setError(
          "No se pudo crear la cuenta. Revisá los datos e intentá otra vez.",
        );
      }
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main
      className={`${styles.page} container-fluid d-flex align-items-center py-5`}
    >
      <div className="container">
        <Helmet>
          <title>Crear cuenta | Casa Cuero</title>
          <meta
            name="description"
            content="Creá una cuenta en Casa Cuero para acceder a tu perfil."
          />
        </Helmet>
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-7 col-lg-5">
            <section className={`card shadow-sm ${styles.card}`}>
              <div className="card-body p-4 p-md-5">
                <header className={styles.cardHeader}>
                  <span className={styles.eyebrow}>Casa Cuero</span>
                  <h1 className="h2 fw-bold mb-2">Crear cuenta</h1>
                  <p className="text-secondary mb-0">
                    Registrate para continuar y descubrir nuestra colección.
                  </p>
                </header>

                <form onSubmit={manejarEnvio} className={styles.form}>
                  <div className="mb-3">
                    <label className="form-label" htmlFor="register-email">
                      Correo electrónico
                    </label>
                    <input
                      className="form-control form-control-lg"
                      id="register-email"
                      type="email"
                      value={email}
                      onChange={(evento) => setEmail(evento.target.value)}
                      autoComplete="email"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label" htmlFor="register-password">
                      Contraseña
                    </label>
                    <input
                      className="form-control form-control-lg"
                      id="register-password"
                      type="password"
                      value={password}
                      onChange={(evento) => setPassword(evento.target.value)}
                      autoComplete="new-password"
                      minLength={6}
                      required
                    />
                    <div className="form-text">Usá al menos 6 caracteres.</div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label" htmlFor="confirm-password">
                      Confirmar contraseña
                    </label>
                    <input
                      className="form-control form-control-lg"
                      id="confirm-password"
                      type="password"
                      value={confirmarPassword}
                      onChange={(evento) =>
                        setConfirmarPassword(evento.target.value)
                      }
                      autoComplete="new-password"
                      minLength={6}
                      required
                    />
                  </div>

                  {error && (
                    <div className="alert alert-danger py-2" role="alert">
                      {error}
                    </div>
                  )}

                  <button
                    className={`btn btn-lg w-100 ${styles.submitButton}`}
                    type="submit"
                    disabled={enviando}
                  >
                    {enviando && (
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        aria-hidden="true"
                      />
                    )}
                    {enviando ? "Creando cuenta..." : "Registrarme"}
                  </button>
                </form>

                <p className={styles.switchPrompt}>
                  ¿Ya tenés una cuenta?{" "}
                  <Link to="/login" className={styles.switchLink}>
                    Iniciá sesión
                  </Link>
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
