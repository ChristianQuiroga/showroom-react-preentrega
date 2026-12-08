// En src/contenedores/FormularioContainer/FormularioContainer.jsx
import { useState } from "react";
import { FormularioProducto } from "../FormularioProducto/FormularioProducto";
import { convertirPrecio } from "../../utils/convertirPrecio";
import { subirImagen } from "../../services/imageService";
import {
  actualizarProducto,
  crearProductoConsecutivo,
} from "../../services/productService";

// Función para crear un producto en Firestore
export default function FormularioContainer({
  productoAEditar = null,
  onProductoGuardado,
  onCancelarEdicion,
}) {
  const [datosForm, setDatosForm] = useState(() => ({
    nombre: productoAEditar?.nombre ?? "",
    precio: productoAEditar ? String(productoAEditar.precio ?? "") : "",
    categoria: String(productoAEditar?.categoria ?? "")
      .trim()
      .toLowerCase(),
    descripcion: productoAEditar?.descripcion ?? "",
    imagen: productoAEditar?.imagen ?? "",
    oferta: productoAEditar?.oferta ?? false,
    talles: ["S", "M", "L", "XL"].map((talle) => ({
      talle,
      cantidad:
        productoAEditar?.talles?.find((item) => item.talle === talle)
          ?.cantidad ?? 0,
    })),
  }));

  // 1. Nuevo estado para el archivo de imagen
  const [imagenFile, setImagenFile] = useState(null);
  const [vistaPreviaArchivo, setVistaPreviaArchivo] = useState("");
  const [estadoCarga, setEstadoCarga] = useState("");
  const [errorOperacion, setErrorOperacion] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");
  const [imagenKey, setImagenKey] = useState(0);

  // Manejar cambios en los inputs del formulario
  const manejarCambio = (evento) => {
    const { name, value, type, checked } = evento.target;
    setErrorOperacion("");
    setMensajeExito("");
    setDatosForm((anteriores) => ({
      ...anteriores,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Actualizar la cantidad de talles en el estado del formulario
  const manejarCambioTalle = (talle, valor) => {
    setErrorOperacion("");
    setMensajeExito("");
    setDatosForm((anteriores) => ({
      ...anteriores,
      talles: anteriores.talles.map((item) =>
        item.talle === talle ? { ...item, cantidad: valor } : item,
      ),
    }));
  };

  const stockTotal = datosForm.talles.reduce(
    (total, item) => total + Number(item.cantidad),
    0,
  );

  // Función para manejar el evento onBlur del input de precio
  const manejarBlurPrecio = () => {
    if (datosForm.precio.trim() === "") return;

    const precio = convertirPrecio(datosForm.precio);

    if (!Number.isFinite(precio) || precio < 0) return;

    const precioFormateado = precio.toLocaleString("es-AR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

    setDatosForm((anteriores) => ({
      ...anteriores,
      precio: precioFormateado,
    }));
  };

  // 2. Nueva función para manejar el cambio del input de archivo "file"
  const manejarCambioImagen = (evento) => {
    const file = evento.target.files?.[0] ?? null;
    setErrorOperacion("");
    setMensajeExito("");
    setImagenFile(file);

    if (!file) {
      setVistaPreviaArchivo("");
      return;
    }

    const lector = new FileReader();
    lector.onload = () => setVistaPreviaArchivo(lector.result);
    lector.readAsDataURL(file);
  };

  // Enviar los datos del formulario a la API
  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setErrorOperacion("");
    setMensajeExito("");

    // Validamos los datos del formulario antes de enviarlos
    const nombre = datosForm.nombre.trim();
    const precio = convertirPrecio(datosForm.precio);

    // Validamos que todas las cantidades de talles sean números enteros iguales o mayores a cero
    const tallesValidos = datosForm.talles.every((item) => {
      const cantidad = Number(item.cantidad);

      return (
        item.cantidad !== "" && Number.isSafeInteger(cantidad) && cantidad >= 0
      );
    });

    if (!tallesValidos) {
      setErrorOperacion("Ingresá cantidades enteras, iguales o mayores a cero.");
      return;
    }

    // Validaciones
    if (nombre.length < 3) {
      setErrorOperacion("El nombre debe tener al menos 3 caracteres.");
      return;
    }

    if (!Number.isFinite(precio) || precio <= 0) {
      setErrorOperacion("Ingresá un precio válido mayor a 0.");
      return;
    }

    // Validamos que el usuario haya seleccionado un archivo de imagen
    if (!imagenFile && !datosForm.imagen.trim() && !productoAEditar?.imagen) {
      setErrorOperacion("Seleccioná un archivo o ingresá la URL de una imagen.");
      return;
    }

    if (imagenFile && !imagenFile.type.startsWith("image/")) {
      setErrorOperacion("El archivo seleccionado debe ser una imagen.");
      return;
    }

    setEstadoCarga(imagenFile ? "subiendo-imagen" : "validando-imagen");
    //await new Promise((resolve) => setTimeout(resolve, 3000)); //

    try {
      const urlImagen = imagenFile
        ? await subirImagen(imagenFile)
        : datosForm.imagen.trim() || productoAEditar?.imagen;

      setEstadoCarga("validando-imagen");

      const imagenCargada = await new Promise((resolver) => {
        const imagen = new Image();

        imagen.onload = () => resolver(imagen.naturalWidth > 0);
        imagen.onerror = () => resolver(false);
        imagen.src = urlImagen;
      });

      if (!imagenCargada) {
        setErrorOperacion(
          "No se pudo cargar la imagen. Revisá que el enlace sea directo y volvé a intentarlo.",
        );
        return;
      }

      setEstadoCarga("guardando-producto");

      const productoCompleto = {
        nombre,
        precio,
        categoria: datosForm.categoria.trim(),
        descripcion: datosForm.descripcion.trim(),
        oferta: datosForm.oferta,
        imagen: urlImagen,
        talles: datosForm.talles.map((item) => ({
          talle: item.talle,
          cantidad: Number(item.cantidad),
        })),
      };

      let productoGuardado;
      let nuevoId;

      if (productoAEditar) {
        await actualizarProducto(productoAEditar.id, productoCompleto);

        productoGuardado = {
          ...productoCompleto,
          id: productoAEditar.id,
        };

      } else {
        nuevoId = await crearProductoConsecutivo(productoCompleto);

        productoGuardado = {
          ...productoCompleto,
          id: Number(nuevoId),
        };

      }

      setMensajeExito(
        productoAEditar
          ? "Producto actualizado correctamente."
          : `Producto creado correctamente con ID: ${nuevoId}.`,
      );

      setDatosForm({
        nombre: "",
        precio: "",
        categoria: "",
        descripcion: "",
        imagen: "",
        oferta: false,
        talles: [
          { talle: "S", cantidad: 0 },
          { talle: "M", cantidad: 0 },
          { talle: "L", cantidad: 0 },
          { talle: "XL", cantidad: 0 },
        ],
      });

      setImagenFile(null);
      setVistaPreviaArchivo("");
      setImagenKey((anterior) => anterior + 1);
      onProductoGuardado?.(productoGuardado);
    } catch (error) {
      console.error("Error al preparar el producto:", error);
      setErrorOperacion(
        error.message || "No se pudo guardar el producto. Intentá de nuevo.",
      );
    } finally {
      setEstadoCarga("");
    }
  };

  return (
    <FormularioProducto
      datosForm={datosForm}
      manejarCambio={manejarCambio}
      manejarCambioTalle={manejarCambioTalle}
      manejarEnvio={manejarEnvio}
      manejarCambioImagen={manejarCambioImagen}
      estadoCarga={estadoCarga}
      errorOperacion={errorOperacion}
      mensajeExito={mensajeExito}
      stockTotal={stockTotal}
      manejarBlurPrecio={manejarBlurPrecio}
      imagenKey={imagenKey}
      imagenVistaPrevia={imagenFile ? vistaPreviaArchivo : datosForm.imagen}
      modoEdicion={Boolean(productoAEditar)}
      onCancelarEdicion={onCancelarEdicion}
    />
  );
}
