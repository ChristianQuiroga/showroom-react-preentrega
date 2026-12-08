import styles from "./CartPage.module.css";
import { useCart } from "../../context/useCart";
import { formatearPrecio } from "../../utils/formatearPrecio";
import { Helmet } from "react-helmet-async";
import CartTotal from "../../components/Cart/CartTotal";
import { useState } from "react";
import { getCouponByCode } from "../../services/couponService";
import { FaCreditCard } from "react-icons/fa";

function CartPage() {
  const { carrito, removeFromCart, getCartTotal, clearCart, updateQuantity } =
    useCart();

  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponMessage, setCouponMessage] = useState("");
  const [applyingCoupon, setApplyingCoupon] = useState(false);

  const subtotal = getCartTotal();
  const discountAmount = appliedCoupon
    ? (subtotal * appliedCoupon.porcentaje) / 100
    : 0;
  const total = subtotal - discountAmount;

  const applyCoupon = async (event) => {
    event.preventDefault();

    const code = couponCode.trim();

    if (!code) {
      setCouponMessage("Ingresá un código de cupón.");
      return;
    }

    setApplyingCoupon(true);
    setCouponMessage("");
    setAppliedCoupon(null);

    try {
      const coupon = await getCouponByCode(code);

      if (!coupon) {
        setCouponMessage("No encontramos ese cupón.");
        return;
      }

      const percentage = Number(coupon.porcentaje);

      if (!Number.isFinite(percentage) || percentage <= 0 || percentage > 100) {
        setCouponMessage("El porcentaje del cupón no es válido.");
        return;
      }

      setAppliedCoupon({ ...coupon, porcentaje: percentage });
      setCouponMessage(
        `Cupón ${coupon.codigo} aplicado: ${percentage}% de descuento.`,
      );
    } catch (error) {
      console.error("Error al validar el cupón:", error);
      setCouponMessage("No se pudo validar el cupón. Intentá nuevamente.");
    } finally {
      setApplyingCoupon(false);
    }
  };

  if (carrito.length === 0) {
    return (
      <div className={styles.cartContainer}>
        <h1>El carrito está vacío.</h1>
        <p>Agrega productos para continuar la compra.</p>
      </div>
    );
  }

  // Si hay productos, los mostramos.
  return (
    <div className={styles.cartContainer}>
      <Helmet>
        <title>Carrito de compras | Casa Cuero</title>
        <meta
          name="description"
          content="Revisá los productos de tu carrito y el total de tu compra en Casa Cuero."
        />
      </Helmet>

      <h1 className={styles.title}>Carrito de Compras</h1>

      {carrito.map((item) => (
        <div key={`${item.id}-${item.talle}`} className={styles.cartItem}>
          <img
            src={item.imagen}
            alt={item.nombre}
            className={styles.productImage}
          />

          <div className={styles.productInfo}>
            <h4>{item.nombre}</h4>
            <p>Talle: {item.talle}</p>
            <p>Cantidad: {item.cantidad}</p>
            <p>Precio unitario: {formatearPrecio(item.precio)}</p>

            <div className={styles.quantityControls}>
              <button
                className={styles.quantityButton}
                disabled={item.cantidad <= 1}
                onClick={() =>
                  updateQuantity(item.id, item.talle, item.cantidad - 1)
                }
              >
                -
              </button>

              <span className={styles.quantityValue}>{item.cantidad}</span>

              <button
                className={styles.quantityButton}
                disabled={item.cantidad >= item.stock}
                onClick={() =>
                  updateQuantity(item.id, item.talle, item.cantidad + 1)
                }
              >
                +
              </button>
            </div>
          </div>

          <div className={styles.productActions}>
            <p>Subtotal</p>
            <strong>{formatearPrecio(item.precio * item.cantidad)}</strong>

            <button
              className={styles.removeButton}
              onClick={() => removeFromCart(item.id, item.talle)}
            >
              Eliminar
            </button>
          </div>
        </div>
      ))}

      <form className={styles.couponForm} onSubmit={applyCoupon}>
        <label htmlFor="couponCode">Código del cupón</label>

        <div className={styles.couponControls}>
          <input
            id="couponCode"
            type="text"
            value={couponCode}
            onChange={(event) => {
              setCouponCode(event.target.value);
              setCouponMessage("");
            }}
            placeholder="Ej.: VERANO20"
            autoComplete="off"
          />

          <button type="submit" disabled={applyingCoupon}>
            {applyingCoupon ? "Validando..." : "Aplicar cupón"}
          </button>
        </div>

        {couponMessage && (
          <p className={styles.couponMessage} role="status">
            {couponMessage}
          </p>
        )}
      </form>

      <div className={styles.cartSummary}>
        <CartTotal
          subtotal={subtotal}
          discount={discountAmount}
          discountPercentage={appliedCoupon?.porcentaje ?? 0}
          total={total}
        />

        <div className={styles.summaryActions}>
          <button
            type="button"
            className={styles.confirmButton}
            onClick={() =>
              window.alert(
                "¡Gracias por tu compra! La confirmación estará disponible próximamente.",
              )
            }
          >
            <FaCreditCard aria-hidden="true" />
            Confirmar compra
          </button>

          <button
            type="button"
            className={styles.clearButton}
            onClick={clearCart}
          >
            Vaciar carrito
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
