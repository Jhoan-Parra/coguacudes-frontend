const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export async function getEntidad() {
  const res = await fetch(`${API_URL}/entidad/`);
  if (!res.ok) throw new Error("No se pudo cargar la entidad");
  return res.json();
}

export async function getEventos() {
  const res = await fetch(`${API_URL}/eventos/`);
  if (!res.ok) throw new Error("No se pudo cargar los eventos");
  return res.json();
}

export async function enviarMensaje({ nombre, correo, mensaje }) {
  const res = await fetch(`${API_URL}/contacto/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre, correo, mensaje }),
  });
  if (!res.ok) throw new Error("No se pudo enviar el mensaje");
  return res.json();
}
