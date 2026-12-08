import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";

export async function obtenerEquipo() {
  const equipoRef = collection(db, "equipo");
  const snapshot = await getDocs(equipoRef);

  return snapshot.docs.map((documento) => ({
    ...documento.data(),
    id: Number(documento.id),
  }));
}
