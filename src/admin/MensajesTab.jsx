import { useEffect, useState } from "react";
import { adminGetMensajes, adminMarcarMensaje } from "../api";

export default function MensajesTab() {
  const [mensajes, setMensajes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargar = async () => {
    setCargando(true);
    try {
      setMensajes(await adminGetMensajes());
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => { cargar(); }, []);

  const marcar = async (m) => {
    try {
      await adminMarcarMensaje(m.id, !m.leido);
      cargar();
    } catch (err) {
      setError(err.message);
    }
  };

  if (cargando) return <p>Cargando mensajes...</p>;
  if (error) return <p className="admin-error">{error}</p>;
  if (mensajes.length === 0) return <p>Todavía no han llegado mensajes de contacto.</p>;

  return (
    <div>
      {mensajes.map((m) => (
        <div key={m.id} className={`admin-card admin-msg ${m.leido ? "" : "no-leido"}`}>
          <div className="admin-row">
            <div>
              <h3>{m.nombre} — {m.correo}</h3>
              <p style={{ margin: "4px 0" }}>{m.mensaje}</p>
              <p style={{ margin: 0, fontSize: ".78rem", color: "var(--texto-suave)" }}>
                {new Date(m.recibido).toLocaleString("es-CO")}
              </p>
            </div>
            <button className="admin-btn" onClick={() => marcar(m)}>
              {m.leido ? "Marcar como no leído" : "Marcar como leído"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
