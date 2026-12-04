import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config";

export async function obtenerPerfilUsuario(uid) {
  const referenciaUsuario = doc(db, "usuarios", uid);
  const documentoUsuario = await getDoc(referenciaUsuario);

  if (!documentoUsuario.exists()) {
    return { rol: "user" };
  }

  const perfil = documentoUsuario.data();

  return {
    ...perfil,
    rol: perfil.rol === "admin" ? "admin" : "user",
  };
}
