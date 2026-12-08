import { useEffect, useState } from "react";
import TeamList from "../TeamList/TeamList";

import styles from "./TeamListContainer.module.css";
import { obtenerEquipo } from "../../../services/teamService";
import { Helmet } from "react-helmet-async";

function TeamListContainer() {
  const [team, setTeam] = useState([]);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarTeam = async () => {
      try {
        const datos = await obtenerEquipo();
        setTeam(datos);
      } catch (error) {
        setError(error.message);
      } finally {
        setCargando(false);
      }
    };

    cargarTeam();
  }, []);

  if (cargando) {
    return <p>Cargando Equipo, por favor espere...</p>;
  }
  if (error) {
    return <p>Error al cargar el equipo: {error}</p>;
  }

  return (
    <div className={styles.container}>
      <Helmet>
        <title>Nuestro equipo | Casa Cuero</title>
        <meta
          name="description"
          content="Conocé al equipo de Casa Cuero y a las personas detrás de nuestras prendas."
        />
      </Helmet>

      <TeamList teams={team} mensaje={"Nuestro Equipo"} />
    </div>
  );
}

export default TeamListContainer;
