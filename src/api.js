const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8010";
const TOKEN_KEY = "coguacudes_admin_token";

// Las fotos/videos vienen del backend como rutas relativas (/media/...);
// aquí se completan con el dominio real del backend (distinto al del
// frontend tanto en desarrollo como en producción).
export function mediaUrl(ruta) {
  if (!ruta) return ruta;
  return ruta.startsWith("http") ? ruta : `${API_URL}${ruta}`;
}

// -------- Público (sin sesión) --------

export async function getEntidad() {
  const res = await fetch(`${API_URL}/api/publico/entidad`);
  if (!res.ok) throw new Error("No se pudo cargar la entidad");
  return res.json();
}

export async function getEventos() {
  const res = await fetch(`${API_URL}/api/publico/eventos`);
  if (!res.ok) throw new Error("No se pudo cargar los eventos");
  return res.json();
}

export async function enviarMensaje({ nombre, correo, mensaje, pagina_web }) {
  const res = await fetch(`${API_URL}/api/publico/contacto`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre, correo, mensaje, pagina_web }),
  });
  if (res.status === 429) {
    throw new Error("Ya enviaste varios mensajes seguidos. Espera un momento e intenta de nuevo.");
  }
  if (!res.ok) throw new Error("No se pudo enviar el mensaje");
  return res.json();
}

// -------- Autenticación del panel --------

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

// Misma llave que usa src/main.jsx para recordar, solo durante esta pestaña,
// que ya se entró al panel con la clave secreta del link.
export const LLAVE_SESION_PANEL = "coguacudes_acceso_panel";

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(LLAVE_SESION_PANEL);
}

export async function login(username, password) {
  const body = new URLSearchParams({ username, password });
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!res.ok) throw new Error("Usuario o contraseña incorrectos.");
  const datos = await res.json();
  localStorage.setItem(TOKEN_KEY, datos.access_token);
  return datos;
}

function authHeaders(extra = {}) {
  return { Authorization: `Bearer ${getToken()}`, ...extra };
}

async function manejarRespuesta(res) {
  if (res.status === 401) {
    logout();
    throw new Error("Tu sesión expiró, inicia sesión de nuevo.");
  }
  if (!res.ok) {
    const texto = await res.text();
    throw new Error(texto || "Ocurrió un error.");
  }
  if (res.status === 204) return null;
  return res.json();
}

// -------- Admin: entidad --------

export async function adminGetEntidad() {
  return manejarRespuesta(await fetch(`${API_URL}/api/admin/entidad`, { headers: authHeaders() }));
}

export async function adminEditarEntidad(datos) {
  return manejarRespuesta(
    await fetch(`${API_URL}/api/admin/entidad`, {
      method: "PUT",
      headers: authHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify(datos),
    })
  );
}

// -------- Admin: eventos --------

export async function adminGetEventos() {
  return manejarRespuesta(await fetch(`${API_URL}/api/admin/eventos`, { headers: authHeaders() }));
}

export async function adminCrearEvento(datos) {
  return manejarRespuesta(
    await fetch(`${API_URL}/api/admin/eventos`, {
      method: "POST",
      headers: authHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify(datos),
    })
  );
}

export async function adminEditarEvento(id, datos) {
  return manejarRespuesta(
    await fetch(`${API_URL}/api/admin/eventos/${id}`, {
      method: "PUT",
      headers: authHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify(datos),
    })
  );
}

export async function adminBorrarEvento(id) {
  return manejarRespuesta(await fetch(`${API_URL}/api/admin/eventos/${id}`, { method: "DELETE", headers: authHeaders() }));
}

export async function adminSubirFotos(eventoId, archivos) {
  const formData = new FormData();
  for (const archivo of archivos) formData.append("archivos", archivo);
  return manejarRespuesta(
    await fetch(`${API_URL}/api/admin/eventos/${eventoId}/fotos`, {
      method: "POST",
      headers: authHeaders(),
      body: formData,
    })
  );
}

export async function adminBorrarFoto(eventoId, fotoId) {
  return manejarRespuesta(
    await fetch(`${API_URL}/api/admin/eventos/${eventoId}/fotos/${fotoId}`, { method: "DELETE", headers: authHeaders() })
  );
}

export async function adminReordenarFotos(eventoId, ordenIds) {
  return manejarRespuesta(
    await fetch(`${API_URL}/api/admin/eventos/${eventoId}/fotos/orden`, {
      method: "PUT",
      headers: authHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ orden_ids: ordenIds }),
    })
  );
}

export async function adminSubirVideo(eventoId, tipo, archivo) {
  const formData = new FormData();
  formData.append("archivo", archivo);
  return manejarRespuesta(
    await fetch(`${API_URL}/api/admin/eventos/${eventoId}/videos/${tipo}`, {
      method: "POST",
      headers: authHeaders(),
      body: formData,
    })
  );
}

// -------- Admin: mensajes de contacto --------

export async function adminGetMensajes() {
  return manejarRespuesta(await fetch(`${API_URL}/api/admin/contacto`, { headers: authHeaders() }));
}

export async function adminMarcarMensaje(id, leido) {
  return manejarRespuesta(
    await fetch(`${API_URL}/api/admin/contacto/${id}`, {
      method: "PUT",
      headers: authHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ leido }),
    })
  );
}

// -------- Admin: respaldo --------

// Descarga un archivo .json con toda la información del panel (entidad,
// eventos y mensajes de contacto), como copia de seguridad.
export async function adminDescargarRespaldo() {
  const res = await fetch(`${API_URL}/api/admin/respaldo`, { headers: authHeaders() });
  if (res.status === 401) {
    logout();
    throw new Error("Tu sesión expiró, inicia sesión de nuevo.");
  }
  if (!res.ok) throw new Error("No se pudo generar el respaldo.");

  const blob = await res.blob();
  const encabezado = res.headers.get("Content-Disposition") || "";
  const coincidencia = encabezado.match(/filename="?([^"]+)"?/);
  const nombreArchivo = coincidencia ? coincidencia[1] : "respaldo_coguacudes.json";

  const url = URL.createObjectURL(blob);
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = nombreArchivo;
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  URL.revokeObjectURL(url);
}
