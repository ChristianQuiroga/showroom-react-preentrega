export function convertirPrecio(valor) {
  const texto = String(valor).trim();

  const formatoArgentino = /^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/;
  const formatoDecimalConPunto = /^\d+\.\d{1,2}$/;
  const formatoEntero = /^\d+$/;

  if (formatoArgentino.test(texto)) {
    return Number(texto.replace(/\./g, "").replace(",", "."));
  }

  if (formatoDecimalConPunto.test(texto) || formatoEntero.test(texto)) {
    return Number(texto);
  }

  return NaN;
}
