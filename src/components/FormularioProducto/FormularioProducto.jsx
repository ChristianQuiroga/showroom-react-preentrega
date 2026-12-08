import styles from "./Formulario.module.css";
import { FaCircleCheck } from "react-icons/fa6";

export function FormularioProducto({
  datosForm,
  manejarCambio,
  manejarCambioTalle,
  manejarEnvio,
  manejarCambioImagen,
  estadoCarga,
  errorOperacion,
  mensajeExito,
  stockTotal,
  manejarBlurPrecio,
  imagenKey,
  modoEdicion,
  imagenVistaPrevia,
  onCancelarEdicion,
}) {
  const ocupado = Boolean(estadoCarga);
  const mensajeCarga = {
    "subiendo-imagen": "Subiendo imagen a ImgBB…",
    "validando-imagen": "Verificando la imagen…",
    "guardando-producto": "Guardando producto…",
  }[estadoCarga];

  return (
    <form
      className={styles.formStyle}
      onSubmit={manejarEnvio}
      aria-busy={ocupado}
    >
      <header className={styles.header}>
        <span className={styles.eyebrow}>Catálogo</span>
        <h2>{modoEdicion ? "Editar producto" : "Agregar producto"}</h2>
        <p>Completá los datos para sumar una prenda al showroom.</p>
      </header>

      {errorOperacion && (
        <p className={styles.errorMessage} role="alert">
          {errorOperacion}
        </p>
      )}

      {mensajeExito && (
        <p className={styles.successMessage} role="status" aria-live="polite">
          <FaCircleCheck aria-hidden="true" />
          <span>{mensajeExito}</span>
        </p>
      )}

      <fieldset className={styles.fields} disabled={ocupado}>
        <div className={styles.field}>
          <label htmlFor="nombre">Nombre del producto</label>
          <input
            id="nombre"
            type="text"
            placeholder="Ej.: Campera de cuero"
            name="nombre"
            value={datosForm.nombre}
            onChange={manejarCambio}
            required
            minLength={3}
            maxLength={60}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="categoria">Categoría</label>
          <select
            id="categoria"
            name="categoria"
            value={datosForm.categoria}
            onChange={manejarCambio}
            required
          >
            <option value="">Seleccionar categoría</option>
            <option value="camperas">Camperas</option>
            <option value="conjuntos">Conjuntos</option>
            <option value="tops">Tops</option>
            <option value="pantalones">Pantalones</option>
            <option value="accesorios">Accesorios</option>
          </select>
        </div>

        <div className={`${styles.field} ${styles.fullWidth}`}>
          <label htmlFor="descripcion">Descripción</label>
          <textarea
            id="descripcion"
            placeholder="Ej.: Campera de cuero de marca X"
            name="descripcion"
            value={datosForm.descripcion}
            onChange={manejarCambio}
            required
            minLength={10}
            maxLength={200}
            rows={4}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="precio">Precio</label>
          <input
            id="precio"
            type="text"
            inputMode="decimal"
            name="precio"
            placeholder="Ej.: 158999,99"
            value={datosForm.precio}
            onChange={manejarCambio}
            onBlur={manejarBlurPrecio}
            required
          />
        </div>

        <label className={styles.featured} htmlFor="oferta">
          <input
            id="oferta"
            type="checkbox"
            name="oferta"
            checked={datosForm.oferta}
            onChange={manejarCambio}
          />
          <span>Marcar como producto en oferta</span>
        </label>

        <fieldset className={`${styles.sizesSection} ${styles.fullWidth}`}>
          <legend>Stock por talle</legend>
          <div className={styles.sizesGrid}>
            {datosForm.talles.map((item) => (
              <label
                className={styles.sizeField}
                key={item.talle}
                htmlFor={`stock-${item.talle}`}
              >
                <span>{item.talle}</span>
                <input
                  id={`stock-${item.talle}`}
                  type="number"
                  min="0"
                  step="1"
                  value={item.cantidad}
                  onChange={(evento) =>
                    manejarCambioTalle(item.talle, evento.target.value)
                  }
                  required
                />
              </label>
            ))}
          </div>
          <p className={styles.stockTotal}>
            Stock total <strong>{stockTotal}</strong>
          </p>
        </fieldset>

        <div className={`${styles.field} ${styles.fullWidth}`}>
          <label htmlFor="imagen">Imagen del producto</label>
          <input
            id="imagen"
            type="file"
            key={imagenKey}
            name="Imagen"
            accept="image/*"
            onChange={manejarCambioImagen}
            required={!modoEdicion && !datosForm.imagen.trim()}
          />
        </div>

        <div className={`${styles.field} ${styles.fullWidth}`}>
          <label htmlFor="imagen-url">URL o ruta local de la imagen</label>
          <input
            id="imagen-url"
            name="imagen"
            type="text"
            value={datosForm.imagen}
            onChange={manejarCambio}
            placeholder="https://... o /images/producto.webp"
          />
        </div>

        {imagenVistaPrevia && (
          <div className={`${styles.imagePreview} ${styles.fullWidth}`}>
            <span>Vista previa</span>
            <img
              src={imagenVistaPrevia}
              alt="Vista previa de la imagen del producto"
            />
          </div>
        )}
      </fieldset>

      {mensajeCarga && (
        <p className={styles.loadingMessage} role="status" aria-live="polite">
          <span className={styles.spinner} aria-hidden="true" />
          {mensajeCarga}
        </p>
      )}

      {modoEdicion && (
        <button
          className={styles.cancelButton}
          type="button"
          onClick={onCancelarEdicion}
          disabled={ocupado}
        >
          Cancelar edición
        </button>
      )}

      <button className={styles.submitButton} type="submit" disabled={ocupado}>
        {ocupado
          ? "Procesando…"
          : modoEdicion
            ? "Guardar cambios"
            : "Guardar producto"}{" "}
      </button>
    </form>
  );
}
