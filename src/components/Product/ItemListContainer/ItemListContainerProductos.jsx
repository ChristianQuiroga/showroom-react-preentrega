import ItemList from "../ItemList/ItemList";
import styles from "./ItemListContainer.module.css";
import { useState, useEffect } from "react";
import { FaSearch, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Helmet } from "react-helmet-async";

import { obtenerProductos } from "../../../services/productService";

const PRODUCTOS_POR_PAGINA = 6;

function normalizarTexto(texto) {
  return String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function ItemListContainerProductos({ mensaje, soloEnOfertas = false }) {
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState("");
  const [paginaActual, setPaginaActual] = useState(1);

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const datos = await obtenerProductos();
        setProductos(datos);
      } catch (error) {
        setError(error.message);
      } finally {
        setCargando(false);
      }
    };

    cargarProductos();
  }, []);

  if (cargando) {
    return <p>Cargando productos, por favor espere...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  const productosAMostrar = soloEnOfertas
    ? productos.filter((producto) => producto.oferta === true)
    : productos;

  const terminoBusqueda = normalizarTexto(busqueda.trim());
  const productosFiltrados = productosAMostrar.filter((producto) => {
    const camposBusqueda = [
      producto.nombre,
      producto.categoria,
      producto.descripcion,
    ];

    return camposBusqueda.some((campo) =>
      normalizarTexto(campo).includes(terminoBusqueda),
    );
  });

  const totalPaginas = Math.max(
    1,
    Math.ceil(productosFiltrados.length / PRODUCTOS_POR_PAGINA),
  );
  const indiceInicial = (paginaActual - 1) * PRODUCTOS_POR_PAGINA;
  const productosDeLaPagina = soloEnOfertas
    ? productosFiltrados
    : productosFiltrados.slice(
        indiceInicial,
        indiceInicial + PRODUCTOS_POR_PAGINA,
      );

  const manejarBusqueda = (evento) => {
    setBusqueda(evento.target.value);
    setPaginaActual(1);
  };

  const cambiarPagina = (nuevaPagina) => {
    setPaginaActual(nuevaPagina);
  };

  const tituloCatalogo =
    mensaje || (soloEnOfertas ? "" : "Catálogo de productos");

  return (
    <div className={styles.container}>
      {!soloEnOfertas && (
        <Helmet>
          <title>Productos | Casa Cuero</title>
          <meta
            name="description"
            content="Explorá el catálogo completo de prendas de cuero de Casa Cuero."
          />
        </Helmet>
      )}

      {!soloEnOfertas && tituloCatalogo && (
        <h1 className={styles.catalogTitle}>{tituloCatalogo}</h1>
      )}

      {!soloEnOfertas && (
        <section
          className={styles.catalogControls}
          aria-label="Buscar productos"
        >
          <label className={styles.searchLabel} htmlFor="busqueda-productos">
            Buscar productos
          </label>
          <div className={styles.searchField}>
            <FaSearch
              className={styles.searchIcon}
              aria-hidden="true"
              focusable="false"
            />

            <input
              className={`form-control ${styles.searchInput}`}
              id="busqueda-productos"
              type="search"
              value={busqueda}
              onChange={manejarBusqueda}
              placeholder="Nombre, categoría o descripción"
            />
          </div>
          <p className={styles.resultCount} role="status" aria-live="polite">
            {productosFiltrados.length}{" "}
            {productosFiltrados.length === 1
              ? "producto encontrado"
              : "productos encontrados"}
          </p>
        </section>
      )}

      {productosDeLaPagina.length > 0 ? (
        <ItemList products={productosDeLaPagina} />
      ) : (
        <div className={styles.emptyState}>
          <p role="status">
            {soloEnOfertas
              ? "Todavía no hay productos en oferta."
              : `No encontramos productos para “${busqueda.trim()}”.`}
          </p>
        </div>
      )}

      {!soloEnOfertas && totalPaginas > 1 && (
        <nav className={styles.pagination} aria-label="Paginación de productos">
          <button
            className={styles.paginationButton}
            type="button"
            onClick={() => cambiarPagina(paginaActual - 1)}
            disabled={paginaActual === 1}
          >
            <FaChevronLeft aria-hidden="true" />
            <span>Anterior</span>
          </button>
          <span aria-live="polite">
            Página {paginaActual} de {totalPaginas}
          </span>
          <button
            className={styles.paginationButton}
            type="button"
            onClick={() => cambiarPagina(paginaActual + 1)}
            disabled={paginaActual === totalPaginas}
          >
            <FaChevronRight aria-hidden="true" />
            <span>Siguiente</span>
          </button>
        </nav>
      )}
    </div>
  );
}

export default ItemListContainerProductos;
