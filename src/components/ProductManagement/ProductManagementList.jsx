import { formatearPrecio } from "../../utils/formatearPrecio";
import styles from "./ProductManagementList.module.css";

export default function ProductManagementList({
  productos,
  onEditar,
  onEliminar,
  accionesDeshabilitadas = false,
}) {
  return (
    <section className={styles.section} aria-labelledby="gestion-productos">
      <h2 className={styles.title} id="gestion-productos">
        Gestión de productos
      </h2>

      {productos.length === 0 ? (
        <p className={styles.emptyMessage}>
          Todavía no hay productos para gestionar.
        </p>
      ) : (
        <>
          <div className={styles.header} aria-hidden="true">
            <span>Producto</span>
            <span>Precio</span>
            <span>Stock total</span>
            <span>Acciones</span>
          </div>

          <ul className={styles.list}>
            {productos.map((producto) => {
              const stockTotal = (producto.talles ?? []).reduce(
                (total, item) => total + Number(item.cantidad || 0),
                0,
              );

              return (
                <li className={styles.listItem} key={producto.id}>
                  <article className={styles.row}>
                    <h3 className={styles.productName}>{producto.nombre}</h3>

                    <p className={styles.price}>
                      <span className={styles.fieldLabel}>Precio</span>
                      {formatearPrecio(producto.precio)}
                    </p>

                    <p className={styles.stock}>
                      <span className={styles.fieldLabel}>Stock total</span>
                      {stockTotal}
                    </p>

                    <div className={styles.actions}>
                      <button
                        className={styles.editButton}
                        type="button"
                        onClick={() => onEditar(producto)}
                        disabled={accionesDeshabilitadas}
                        aria-label={`Editar ${producto.nombre}`}
                      >
                        Editar
                      </button>

                      <button
                        className={styles.deleteButton}
                        type="button"
                        onClick={() => onEliminar(producto.id)}
                        disabled={accionesDeshabilitadas}
                        aria-label={`Eliminar ${producto.nombre}`}
                      >
                        Eliminar
                      </button>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}
