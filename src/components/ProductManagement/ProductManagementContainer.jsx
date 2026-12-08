import { useEffect, useState, useRef } from "react";
import {
  eliminarProducto,
  obtenerProductos,
} from "../../services/productService";
import ProductManagementList from "./ProductManagementList";
import FormularioContainer from "../FormularioContainer/FormularioContainer";

export function ProductManagementContainer() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState("");
  const [errorAccion, setErrorAccion] = useState("");
  const [productoAEditar, setProductoAEditar] = useState(null);
  const formularioRef = useRef(null);

  useEffect(() => {
    async function cargarProductos() {
      try {
        const datos = await obtenerProductos();
        setProductos(datos);
      } catch (error) {
        console.error("Error al cargar productos:", error);
        setErrorCarga("No se pudieron cargar los productos.");
      } finally {
        setCargando(false);
      }
    }

    cargarProductos();
  }, []);

  useEffect(() => {
    if (!productoAEditar) return;

    formularioRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [productoAEditar]);

  const manejarProductoGuardado = (productoGuardado) => {
    setProductos((anteriores) => {
      const yaExiste = anteriores.some(
        (producto) => producto.id === productoGuardado.id,
      );

      if (yaExiste) {
        return anteriores.map((producto) =>
          producto.id === productoGuardado.id ? productoGuardado : producto,
        );
      }

      return [...anteriores, productoGuardado];
    });

    setProductoAEditar(null);
  };

  const manejarCancelarEdicion = () => {
    setProductoAEditar(null);
  };

  const manejarEliminar = async (id) => {
    const confirmar = window.confirm(
      "¿Seguro que querés eliminar este producto?",
    );

    if (!confirmar) return;

    setErrorAccion("");

    try {
      await eliminarProducto(id);
      if (productoAEditar?.id === id) {
        setProductoAEditar(null);
      }

      setProductos((anteriores) =>
        anteriores.filter((producto) => producto.id !== id),
      );
    } catch (error) {
      console.error("Error al eliminar producto:", error);
      setErrorAccion("No se pudo eliminar el producto.");
    }
  };

  if (cargando) {
    return <p role="status">Cargando productos…</p>;
  }

  if (errorCarga) {
    return <p role="alert">{errorCarga}</p>;
  }

  return (
    <main>
      {errorAccion && <p role="alert">{errorAccion}</p>}

      {productoAEditar && (
        <div ref={formularioRef}>
          <FormularioContainer
            key={productoAEditar.id}
            productoAEditar={productoAEditar}
            onProductoGuardado={manejarProductoGuardado}
            onCancelarEdicion={manejarCancelarEdicion}
          />
        </div>
      )}

      <ProductManagementList
        productos={productos}
        onEditar={setProductoAEditar}
        onEliminar={manejarEliminar}
        accionesDeshabilitadas={Boolean(productoAEditar)}
      />
    </main>
  );
}
