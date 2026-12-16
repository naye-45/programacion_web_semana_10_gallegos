// reto3.js · 🔒 Candado 3: "El catch mudo"
// Reclamo del cliente: "Cuando falla, la página no dice nada: ni error, ni mensaje, nada".
// Si la tarea sale bien devuelve { ok: true, datos }.
// Si falla debe devolver { ok: false, mensaje } con el mensaje del error.

export async function cargarSeguro(tarea) {
  try {
    const datos = await tarea();
    return { ok: true, datos };
  } catch (error) {
    const mensaje =
      error instanceof Error
        ? error.message
        : typeof error === "string"
          ? error
          : "Ocurrió un error inesperado";

    return { ok: false, mensaje };
  }
}
