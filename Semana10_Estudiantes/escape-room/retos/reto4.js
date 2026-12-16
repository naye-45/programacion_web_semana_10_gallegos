// reto4.js · 🔒 Candado 4: "El cargando eterno"
// Reclamo del cliente: "Si se cae el internet, el mensaje 'Cargando…' se queda para siempre".
// ui.cargando debe quedar en false cuando la tarea termina, salga bien o salga mal.
// Si la tarea falla, el error debe seguir saliendo (no lo escondas).

export async function conIndicador(tarea, ui) {
  ui.cargando = true;
  const resultado = await tarea();
  ui.cargando = false;
  return resultado;
}
