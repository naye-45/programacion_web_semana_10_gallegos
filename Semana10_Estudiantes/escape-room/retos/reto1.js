// reto1.js · 🔒 Candado 1: "La promesa olvidada"
// Reclamo del cliente: "El catálogo sale vacío y en la consola dice que algo no es una función".
// Debe devolver un arreglo con los nombres (title) de los productos.

export async function obtenerNombres(url) {
  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error(`Error al obtener el catálogo (${respuesta.status})`);
  }

  const datos = await respuesta.json();

  if (!Array.isArray(datos?.products)) {
    return [];
  }

  return datos.products
    .map((p) => p?.title)
    .filter((title) => typeof title === "string");
}
