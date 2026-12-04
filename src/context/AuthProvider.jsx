import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";

import { auth } from "../firebase/config";
import {
  registrar,
  iniciarSesion,
  cerrarSesion,
} from "../services/authService";
import { obtenerPerfilUsuario } from "../services/userService";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [rol, setRol] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let activo = true;

    const cancelarEscucha = onAuthStateChanged(auth, async (usuarioActual) => {
      if (!activo) return;

      setLoading(true);
      setUser(usuarioActual);

      if (!usuarioActual) {
        setRol(null);
        setLoading(false);
        return;
      }

      try {
        const perfil = await obtenerPerfilUsuario(usuarioActual.uid);

        if (!activo || auth.currentUser?.uid !== usuarioActual.uid) {
          return;
        }

        setRol(perfil.rol);
      } catch (error) {
        console.error("Error al cargar el perfil del usuario:", error);

        if (activo && auth.currentUser?.uid === usuarioActual.uid) {
          setRol(null);
        }
      } finally {
        if (activo && auth.currentUser?.uid === usuarioActual.uid) {
          setLoading(false);
        }
      }
    });

    return () => {
      activo = false;
      cancelarEscucha();
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, rol, loading, registrar, iniciarSesion, cerrarSesion }}
    >
      {children}
    </AuthContext.Provider>
  );
}
