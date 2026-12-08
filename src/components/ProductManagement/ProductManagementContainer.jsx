import { useEffect, useState, useRef } from "react";
import {
  eliminarProducto,
  obtenerProductos,
} from "../../services/productService";
import ProductManagementList from "./ProductManagementList";
import FormularioContainer from "../FormularioContainer/FormularioContainer";
import ConfirmationModal from "../ConfirmationModal/ConfirmationModal";
import styles from "./ProductManagementList.module.css";
import { useCart } from "../../context/useCart";

export function ProductManagementContainer() {
  const { removeProductFromCart } = useCart();
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState("");
  const [errorAccion, setErrorAccion] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");
  const [productoAEditar, setProductoAEditar] = useState(null);
  const [productoAEliminar, setProductoAEliminar] = useState(null);
  const [eliminandoProducto, setEliminandoProducto] = useState(false);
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
    setMensajeExito(
      `El producto “${productoGuardado.nombre}” se actualizó correctamente.`,
    );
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

  const manejarEliminar = (producto) => {
    setErrorAccion("");
    setMensajeExito("");
    setProductoAEliminar(producto);
  };

  const confirmarEliminacion = async () => {
    if (!productoAEliminar) return;

    try {
      setEliminandoProducto(true);
      await eliminarProducto(productoAEliminar.id);
      removeProductFromCart(productoAEliminar.id);
      if (productoAEditar?.id === productoAEliminar.id) {
        setProductoAEditar(null);
      }

      setProductos((anteriores) =>
        anteriores.filter((producto) => producto.id !== productoAEliminar.id),
      );
      setProductoAEliminar(null);
    } catch (error) {
      console.error("Error al eliminar producto:", error);
      setErrorAccion("No se pudo eliminar el producto.");
      setProductoAEliminar(null);
    } finally {
      setEliminandoProducto(false);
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
      {mensajeExito && (
        <p className={styles.successMessage} role="status" aria-live="polite">
          {mensajeExito}
        </p>
      )}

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
      <ConfirmationModal
        isOpen={Boolean(productoAEliminar)}
        title="¿Eliminar producto?"
        description={
          productoAEliminar
            ? `Se eliminará “${productoAEliminar.nombre}” del catálogo. Esta acción no se puede deshacer.`
            : "Esta acción no se puede deshacer."
        }
        isConfirming={eliminandoProducto}
        onConfirm={confirmarEliminacion}
        onCancel={() => setProductoAEliminar(null)}
      />
    </main>
  );
}
