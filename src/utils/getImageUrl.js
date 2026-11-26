/**
 * utils/getImageUrl.js
 *
 * Devuelve la URL de la primera imagen de un producto.
 * Si no hay imagen, devuelve la URL de respaldo.
 */
export function getImageUrl(images, fallback) {
  const url = Array.isArray(images)
    ? images[0]?.replace(/["\[\]]/g, '')
    : images
  return url || fallback
}