// Convierte una fecha "YYYY-MM-DD" (la que da <input type="date">) al texto
// en español que se le mostrará a la gente, ej. "16 de agosto de 2025".
// Se arma la fecha a partir de año/mes/día por separado (en vez de
// `new Date("YYYY-MM-DD")`) para evitar que, por la zona horaria del
// navegador, el día se corra uno hacia atrás.
export function formatearFechaEs(iso) {
  if (!iso) return "";
  const [anio, mes, dia] = iso.split("-").map(Number);
  const fecha = new Date(anio, mes - 1, dia);
  return fecha.toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric" });
}
