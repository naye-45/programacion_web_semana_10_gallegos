// reto2.js · 🔒 Candado 2: "El 404 silencioso"
// Reclamo del cliente: "Abro un producto que no existe y la página muestra 'undefined' en todo".
// Si la respuesta NO es correcta, debe lanzar un Error cuyo mensaje incluya el código de estado.
// Si es correcta, devuelve los datos.

export async function obtenerProducto(url) {
  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    throw new Error(`No se pudo obtener el producto (estado HTTP ${respuesta.status})`);
  }
  const datos = await respuesta.json();
  return datos;
}
