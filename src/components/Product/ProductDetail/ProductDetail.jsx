import styles from "./ProductDetail.module.css";
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { formatearPrecio } from "../../../utils/formatearPrecio";
import { useCart } from "../../../context/useCart";
import { Helmet } from "react-helmet-async";
import { obtenerProductoPorId } from "../../../services/productService";

function ProductDetail() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [talleSeleccionado, setTalleSeleccionado] = useState(null);
  const [cantidad, setCantidad] = useState(1);

  const { addToCart, mostrarAvisoCarrito } = useCart();

  useEffect(() => {
    let activo = true;

    const cargarProducto = async () => {
      setCargando(true);
      setError(null);
      setProducto(null);
      setTalleSeleccionado(null);
      setCantidad(1);

      try {
        const productoEncontrado = await obtenerProductoPorId(id);

        if (activo) {
          setProducto(productoEncontrado);
        }
        setCantidad;
      } catch (error) {
        if (activo) {
          setError(error.message);
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    };

    cargarProducto();

    return () => {
      activo = false;
    };
  }, [id]);

  if (cargando) {
    return <p>Cargando detalles del producto...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (!producto) {
    return <h2>Producto no encontrado.</h2>;
  }

  // obtener el stock seleccionado
  const stockTalle =
    producto.talles?.find((item) => item.talle === talleSeleccionado)
      ?.cantidad ?? 0;

  // agregar el producto
  const agregarAlCarrito = () => {
    if (!talleSeleccionado || cantidad < 1) {
      return;
    }
    const resultado = addToCart(
      {
        id: producto.id,
        nombre: producto.nombre,
        categoria: producto.categoria,
        precio: producto.precio,
        imagen: producto.imagen,
        stock: stockTalle,
      },
      talleSeleccionado,
      cantidad,
      stockTalle,
    );

    mostrarAvisoCarrito({
      type: resultado.ok ? "success" : "error",
      message: resultado.ok
        ? `${producto.nombre} se agregó al carrito.`
        : resultado.mensaje,
    });
  };

  return (
    <section className={styles.productDetail}>
      <Helmet>
        <title>{producto.nombre} | Casa Cuero</title>
        <meta
          name="description"
          content={
            producto.descripcion ||
            `Conocé ${producto.nombre} y sus talles disponibles en Casa Cuero.`
          }
        />
      </Helmet>

      <Link to="/productos" className={styles.backLink}>
        ← Volver a productos
      </Link>

      <div className={styles.productLayout}>
        <div className={styles.imageContainer}>
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className={styles.productImage}
          />
        </div>

        <div className={styles.productInfo}>
          {producto.oferta && (
            <span className={styles.featured}>En Oferta</span>
          )}

          {producto.categoria && (
            <p className={styles.featured}>Categoría: {producto.categoria}</p>
          )}

          <h1>{producto.nombre}</h1>

          <p className={styles.price}>{formatearPrecio(producto.precio)}</p>

          <h3>Talles disponibles</h3>

          <div className={styles.sizes}>
            {producto.talles?.map((item) => (
              <button
                key={item.talle}
                type="button"
                disabled={item.cantidad === 0}
                onClick={() => {
                  setTalleSeleccionado(item.talle);
                  setCantidad(1);
                }}
                className={`${styles.size} ${
                  talleSeleccionado === item.talle ? styles.selectedSize : ""
                }`}
              >
                {item.talle}
                <small>Stock: {item.cantidad}</small>
              </button>
            ))}
          </div>

          <div className={styles.quantityControls}>
            <button
              type="button"
              className={styles.quantityButton}
              disabled={!talleSeleccionado || cantidad <= 1}
              onClick={() => setCantidad(cantidad - 1)}
            >
              −
            </button>

            <span className={styles.quantity}>{cantidad}</span>

            <button
              type="button"
              className={styles.quantityButton}
              disabled={!talleSeleccionado || cantidad >= stockTalle}
              onClick={() => setCantidad(cantidad + 1)}
            >
              +
            </button>
          </div>

          {producto.descripcion && (
            <div className={styles.description}>
              <h3>Descripción</h3>
              <p>{producto.descripcion}</p>
            </div>
          )}

          <button
            type="button"
            onClick={agregarAlCarrito}
            disabled={!talleSeleccionado || stockTalle === 0}
            className={styles.addToCartButton}
          >
            Agregar al carrito
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;
