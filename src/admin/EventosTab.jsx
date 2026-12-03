import { useEffect, useState } from "react";
import { adminBorrarEvento, adminCrearEvento, adminEditarEvento, adminGetEventos } from "../api";
import EventoEditor from "./EventoEditor";

export default function EventosTab() {
  const [eventos, setEventos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [editandoId, setEditandoId] = useState(null);
  const [creando, setCreando] = useState(false);
  const [nuevoTitulo, setNuevoTitulo] = useState("");

  const cargar = async () => {
    setCargando(true);
    try {
      setEventos(await adminGetEventos());
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => { cargar(); }, []);

  const crear = async (e) => {
    e.preventDefault();
    if (!nuevoTitulo.trim()) return;
    try {
      const evento = await adminCrearEvento({ titulo: nuevoTitulo, orden: eventos.length + 1 });
      setNuevoTitulo("");
      setCreando(false);
      await cargar();
      setEditandoId(evento.id);
    } catch (err) {
      setError(err.message);
    }
  };

  const alternarPublicado = async (evento) => {
    try {
      await adminEditarEvento(evento.id, { publicado: !evento.publicado });
      cargar();
    } catch (err) {
      setError(err.message);
    }
  };

  const borrar = async (evento) => {
    if (!window.confirm(`¿Borrar "${evento.titulo}" y todas sus fotos/videos? Esto no se puede deshacer.`)) return;
    try {
      await adminBorrarEvento(evento.id);
      cargar();
    } catch (err) {
      setError(err.message);
    }
  };

  // Solo mostramos la pantalla de "Cargando..." en la carga inicial. Si ya
  // había eventos en pantalla (por ejemplo, se está editando uno y se sube
  // una foto, lo que dispara un refresco en segundo plano), seguimos
  // mostrando el contenido actual para no desmontar el editor: eso era lo
  // que hacía que el título/fecha/descripción que se estaban escribiendo
  // (y aún no se habían guardado) parecieran "desaparecer".
  if (cargando && eventos.length === 0) return <p>Cargando eventos...</p>;

  const editando = eventos.find((e) => e.id === editandoId);

  return (
    <div>
      {error && <p className="admin-error">{error}</p>}

      {editando ? (
        <EventoEditor evento={editando} onCambio={cargar} onCerrar={() => setEditandoId(null)} />
      ) : (
        <>
          {eventos.map((evento) => (
            <div key={evento.id} className={`admin-card ${evento.publicado ? "" : "borrador"}`}>
              <div className="admin-row">
                <div>
                  <h3>
                    {evento.titulo}{" "}
                    <span className={`admin-badge ${evento.publicado ? "pub" : "borrador"}`}>
                      {evento.publicado ? "Publicado" : "Borrador"}
                    </span>
                  </h3>
                  <p style={{ margin: 0, color: "var(--texto-suave)" }}>
                    {evento.fotos.length} foto(s) · {evento.fecha || "sin fecha"}
                  </p>
                </div>
                <div className="admin-btn-row">
                  <button className="admin-btn" onClick={() => setEditandoId(evento.id)}>Editar / Fotos</button>
                  <button className="admin-btn primario" onClick={() => alternarPublicado(evento)}>
                    {evento.publicado ? "Despublicar" : "Publicar"}
                  </button>
                  <button className="admin-btn peligro" onClick={() => borrar(evento)}>Borrar</button>
                </div>
              </div>
            </div>
          ))}

          {creando ? (
            <form onSubmit={crear} className="admin-card admin-row">
              <input
                autoFocus
                placeholder="Título del nuevo evento"
                value={nuevoTitulo}
                onChange={(e) => setNuevoTitulo(e.target.value)}
                style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
              />
              <button className="admin-btn primario" type="submit">Crear</button>
              <button className="admin-btn" type="button" onClick={() => setCreando(false)}>Cancelar</button>
            </form>
          ) : (
            <button className="btn btn-primary" onClick={() => setCreando(true)}>+ Nuevo evento</button>
          )}
        </>
      )}
    </div>
  );
}
