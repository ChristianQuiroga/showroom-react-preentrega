import { useCallback, useEffect, useRef, useState } from "react";
import { CartContext } from "./CartContext";
import { useAuth } from "./useAuth";
import CartFeedbackToast from "../components/Toast/CartFeedbackToast";

export function CartProvider({ children }) {
  const [carrito, setCarrito] = useState([]);
  const [avisoCarrito, setAvisoCarrito] = useState(null);
  const { user } = useAuth();
  const usuarioAnterior = useRef(user?.uid ?? null);

  useEffect(() => {
    const usuarioActual = user?.uid ?? null;

    if (usuarioAnterior.current && usuarioAnterior.current !== usuarioActual) {
      setCarrito([]);
    }

    usuarioAnterior.current = usuarioActual;
  }, [user?.uid]);

  // funcion agregar a carrito
  const addToCart = (producto, talle, cantidad, stockTalle) => {
    const existente = carrito.find(
      (item) => item.id === producto.id && item.talle === talle,
    );

    const cantidadCarrito = existente?.cantidad ?? 0;

    if (cantidadCarrito + cantidad > stockTalle) {
      return {
        ok: false,
        mensaje: "La cantidad solicitada supera el stock disponible.",
      };
    }

    setCarrito((carritoActual) => {
      const productoExistente = carritoActual.find(
        (item) => item.id === producto.id && item.talle === talle,
      );

      if (productoExistente) {
        return carritoActual.map((item) =>
          item.id === producto.id && item.talle === talle
            ? { ...item, cantidad: item.cantidad + cantidad }
            : item,
        );
      }

      return [...carritoActual, { ...producto, talle, cantidad }];
    });

    return {
      ok: true,
      mensaje: "Producto agregado correctamente.",
    };
  };

  // función remover del carrito
  const removeFromCart = (id, talle) => {
    setCarrito((carritoActual) =>
      carritoActual.filter((item) => !(item.id === id && item.talle === talle)),
    );
  };

  const removeProductFromCart = (id) => {
    setCarrito((carritoActual) =>
      carritoActual.filter((item) => String(item.id) !== String(id)),
    );
  };

  // función limpiar carrito
  const clearCart = () => {
    setCarrito([]);
  };

  const mostrarAvisoCarrito = useCallback((aviso) => {
    setAvisoCarrito(aviso);
  }, []);

  const cerrarAvisoCarrito = useCallback(() => {
    setAvisoCarrito(null);
  }, []);

  // función que suma las unidades de todos los productos. usa reduce() método de arrays que permite reccorrer todos sus elementos y obtner un único resultad. Ese resultado puede ser una suma, una resta, un prometio, un objeto, etc.
  const getCartQuantity = () => {
    return carrito.reduce((acc, item) => acc + item.cantidad, 0);
  };

  // función obtener el total del carrito.
  const getCartTotal = () => {
    return carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  };

  //
  const updateQuantity = (id, talle, nuevaCantidad) => {
    setCarrito((carritoActual) =>
      carritoActual.map((item) => {
        if (item.id !== id || item.talle !== talle) {
          return item;
        }

        console.log("Producto encontrado:", item);
        console.log("Stock:", item.stock);
        console.log("Nueva cantidad:", nuevaCantidad);

        if (nuevaCantidad < 1 || nuevaCantidad > item.stock) {
          return item;
        }

        return {
          ...item,
          cantidad: nuevaCantidad,
        };
      }),
    );
  };

  return (
    <CartContext.Provider
      value={{
        carrito,
        addToCart,
        removeFromCart,
        removeProductFromCart,
        clearCart,
        mostrarAvisoCarrito,
        getCartQuantity,
        getCartTotal,
        updateQuantity,
      }}
    >
      {children}
      {avisoCarrito && (
        <CartFeedbackToast
          type={avisoCarrito.type}
          message={avisoCarrito.message}
          onDismiss={cerrarAvisoCarrito}
        />
      )}
    </CartContext.Provider>
  );
}
