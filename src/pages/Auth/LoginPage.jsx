import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import styles from "./AuthPage.module.css";
import { Helmet } from "react-helmet-async";

const MAX_INTENTOS_FALLIDOS = 3;
const SEGUNDOS_BLOQUEO = 30;
const ERRORES_CREDENCIALES = [
  "auth/invalid-credential",
  "auth/invalid-login-credentials",
  "auth/wrong-password",
  "auth/user-not-found",
];

export default function LoginPage() {
  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [intentosFallidos, setIntentosFallidos] = useState(0);
  const [segundosRestantes, setSegundosRestantes] = useState(0);

  const bloqueado = segundosRestantes > 0;

  useEffect(() => {
    if (!bloqueado) return undefined;

    const temporizador = window.setTimeout(() => {
      setSegundosRestantes((segundos) => Math.max(segundos - 1, 0));
    }, 1000);

    return () => window.clearTimeout(temporizador);
  }, [bloqueado, segundosRestantes]);

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    if (bloqueado || enviando) return;

    setError("");
    setEnviando(true);

    try {
      await iniciarSesion(email.trim(), password);
      setIntentosFallidos(0);
      navigate("/productos", { replace: true });
    } catch (error) {
      console.error("Error al iniciar sesión:", error.code);

      if (ERRORES_CREDENCIALES.includes(error.code)) {
        const nuevosIntentos = intentosFallidos + 1;

        if (nuevosIntentos >= MAX_INTENTOS_FALLIDOS) {
          setIntentosFallidos(0);
          setSegundosRestantes(SEGUNDOS_BLOQUEO);
          setError("");
        } else {
          setIntentosFallidos(nuevosIntentos);
          const restantes = MAX_INTENTOS_FALLIDOS - nuevosIntentos;
          setError(
            `Correo o contraseña incorrectos. Te quedan ${restantes} ${restantes === 1 ? "intento" : "intentos"}.`,
          );
        }
      } else if (error.code === "auth/too-many-requests") {
        setError(
          "Firebase limitó temporalmente los intentos. Esperá un momento y volvé a probar.",
        );
      } else {
        setError(
          "No se pudo iniciar sesión. Revisá tu conexión e intentá de nuevo.",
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
          <title>Iniciar sesión | Casa Cuero</title>
          <meta
            name="description"
            content="Ingresá a tu cuenta de Casa Cuero para acceder a tu perfil."
          />
        </Helmet>

        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-7 col-lg-5">
            <section className={`card shadow-sm ${styles.card}`}>
              <div className="card-body p-4 p-md-5">
                <header className={styles.cardHeader}>
                  <span className={styles.eyebrow}>Casa Cuero</span>
                  <h1 className="h2 fw-bold mb-2">Iniciar sesión</h1>
                  <p className="text-secondary mb-0">
                    Ingresá a tu cuenta para continuar.
                  </p>
                </header>

                <form
                  onSubmit={manejarEnvio}
                  className={styles.form}
                  aria-busy={enviando}
                >
                  <div className="mb-3">
                    <label className="form-label" htmlFor="email">
                      Correo electrónico
                    </label>
                    <input
                      className="form-control form-control-lg"
                      id="email"
                      type="email"
                      value={email}
                      onChange={(evento) => setEmail(evento.target.value)}
                      autoComplete="email"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label" htmlFor="password">
                      Contraseña
                    </label>
                    <input
                      className="form-control form-control-lg"
                      id="password"
                      type="password"
                      value={password}
                      onChange={(evento) => setPassword(evento.target.value)}
                      autoComplete="current-password"
                      required
                    />
                  </div>

                  {bloqueado && (
                    <div className="alert alert-warning py-2" role="status">
                      Se alcanzaron 3 intentos fallidos. Podés volver a probar
                      en <span aria-hidden="true">{segundosRestantes}s</span>.
                    </div>
                  )}

                  {!bloqueado && error && (
                    <div className="alert alert-danger py-2" role="alert">
                      {error}
                    </div>
                  )}

                  <button
                    className={`btn btn-lg w-100 ${styles.submitButton}`}
                    type="submit"
                    disabled={enviando || bloqueado}
                  >
                    {(enviando || bloqueado) && (
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        aria-hidden="true"
                      />
                    )}
                    {enviando
                      ? "Ingresando..."
                      : bloqueado
                        ? `Esperá ${segundosRestantes}s`
                        : "Ingresar"}
                  </button>
                </form>

                <p className={styles.switchPrompt}>
                  ¿Todavía no tenés cuenta?{" "}
                  <Link to="/registro" className={styles.switchLink}>
                    Registrate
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
