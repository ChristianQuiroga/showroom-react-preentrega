import { formatearPrecio } from "../../utils/formatearPrecio";

export default function ProductManagementList({
  productos,
  onEditar,
  onEliminar,
}) {
  if (productos.length === 0) {
    return <p>Todavía no hay productos para gestionar.</p>;
  }

  return (
    <section>
      <h2>Gestión de productos</h2>

      <table>
        <thead>
          <tr>
            <th scope="col">Producto</th>
            <th scope="col">Precio</th>
            <th scope="col">Stock total</th>
            <th scope="col">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {productos.map((producto) => {
            const stockTotal = (producto.talles ?? []).reduce(
              (total, item) => total + Number(item.cantidad || 0),
              0,
            );

            return (
              <tr key={producto.id}>
                <td>{producto.nombre}</td>
                <td>{formatearPrecio(producto.precio)}</td>
                <td>{stockTotal}</td>
                <td>
                  <button
                    type="button"
                    onClick={() => onEditar(producto)}
                    aria-label={`Editar ${producto.nombre}`}
                  >
                    Editar
                  </button>

                  <button
                    type="button"
                    onClick={() => onEliminar(producto.id)}
                    aria-label={`Eliminar ${producto.nombre}`}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}
