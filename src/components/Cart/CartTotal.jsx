import { formatearPrecio } from "../../utils/formatearPrecio";

export default function CartTotal({
  subtotal,
  discount,
  discountPercentage,
  total,
}) {
  return (
    <div>
      <p>
        <span>Subtotal</span>
        <span>{formatearPrecio(subtotal)}</span>
      </p>

      {discount > 0 && (
        <p>
          <span>Descuento del cupón ({discountPercentage}%)</span>
          <span>- {formatearPrecio(discount)}</span>
        </p>
      )}

      <h3>
        <span>Total a pagar</span>
        <span>{formatearPrecio(total)}</span>
      </h3>
    </div>
  );
}
