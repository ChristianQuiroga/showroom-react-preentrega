/* function subirImagen(imagenFile) {
 Lógica para subir la imagen a un servicio de almacenamiento (por ejemplo, Cloudinary, Imgbb, etc.) y obtener la URL de la imagen)
*/

export async function subirImagen(imagenFile) {
  const apiKey = import.meta.env.VITE_IMGBB_API_KEY;

  if (!apiKey) {
    throw new Error("No está configurada la API Key de ImgBB.");
  }

  if (!imagenFile || !imagenFile.type.startsWith("image/")) {
    throw new Error("Debés seleccionar un archivo de imagen válido.");
  }

  const formData = new FormData();
  formData.append("image", imagenFile);

  let respuesta;

  try {
    respuesta = await fetch(
      `https://api.imgbb.com/1/upload?key=${apiKey}`,
      {
        method: "POST",
        body: formData,
      },
    );
  } catch (error) {
    console.error("No se pudo conectar con ImgBB:", error);
    throw new Error(
      "No se pudo conectar con ImgBB. Revisá tu conexión e intentá de nuevo.",
    );
  }

  let datos;

  try {
    datos = await respuesta.json();
  } catch (error) {
    console.error("ImgBB devolvió una respuesta inválida:", error);
    throw new Error("ImgBB respondió de forma inesperada. Intentá de nuevo.");
  }

  if (!respuesta.ok || !datos.success || !datos.data?.url) {
    console.error("ImgBB rechazó la carga:", datos.error ?? datos);
    throw new Error(
      "ImgBB no pudo recibir la imagen. Revisá el archivo e intentá de nuevo.",
    );
  }

  return datos.data.url;
}
