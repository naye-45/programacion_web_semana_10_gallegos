// reto5.js · 🔒 Candado 5: "La espera infinita"
// Reclamo del cliente: "A veces la tienda se queda cargando minutos y nunca pasa nada".
// Si la API no responde en `ms` milisegundos, la solicitud debe cancelarse
// (fetch cancelado rechaza con un error de nombre "AbortError").
// Si responde a tiempo, devuelve el JSON.

export async function pedirConLimite(url, ms) {
  const respuesta = await fetch(url);
  return respuesta.json();
}
