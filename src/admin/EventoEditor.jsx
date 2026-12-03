import { useState } from "react";
import {
  adminBorrarFoto, adminEditarEvento, adminSubirFotos, adminSubirVideo, mediaUrl,
} from "../api";
import ArchivoInput from "./ArchivoInput";
import { formatearFechaEs } from "../fechas";

const CAMPOS_VIDEO = [
  { tipo: "destacado", campo: "video_destacado", etiqueta: "Video destacado (resumen corto)" },
  { tipo: "completo", campo: "video_completo", etiqueta: "Video completo" },
  { tipo: "secundario", campo: "video_secundario", etiqueta: "Video secundario" },
];

export default function EventoEditor({ evento, onCambio, onCerrar }) {
  const [form, setForm] = useState({
    titulo: evento.titulo, fecha_valor: evento.fecha_valor || "", descripcion: evento.descripcion,
  });
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState(null);
  const [subiendo, setSubiendo] = useState(false);

  const guardarTexto = async (e) => {
    e.preventDefault();
    setGuardando(true);
    setError(null);
    try {
      await adminEditarEvento(evento.id, form);
      onCambio();
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  };

  const alCambiarFotos = async (e) => {
    const archivos = Array.from(e.target.files || []);
    if (archivos.length === 0) return;
    setSubiendo(true);
    setError(null);
    try {
      await adminSubirFotos(evento.id, archivos);
      onCambio();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubiendo(false);
      e.target.value = "";
    }
  };

  const borrarFoto = async (fotoId) => {
    try {
      await adminBorrarFoto(evento.id, fotoId);
      onCambio();
    } catch (err) {
      setError(err.message);
    }
  };

  const subirVideo = async (tipo, e) => {
    const archivo = e.target.files?.[0];
    if (!archivo) return;
    setSubiendo(true);
    setError(null);
    try {
      await adminSubirVideo(evento.id, tipo, archivo);
      onCambio();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubiendo(false);
      e.target.value = "";
    }
  };

  return (
    <div className="admin-card">
      <div className="admin-row">
        <h3>Editando: {evento.titulo}</h3>
        <button className="admin-btn" onClick={onCerrar}>Cerrar</button>
      </div>

      <form onSubmit={guardarTexto} className="admin-form-grid" style={{ marginTop: 14 }}>
        <div>
          <label>Título</label>
          <input value={form.titulo} onChange={(e) => setForm({ ...form, titulo: e.target.value })} required />
        </div>
        <div>
          <label htmlFor={`fecha-${evento.id}`}>Fecha</label>
          <input
            id={`fecha-${evento.id}`}
            type="date"
            value={form.fecha_valor}
            onChange={(e) => setForm({ ...form, fecha_valor: e.target.value })}
            required
          />
          {form.fecha_valor && (
            <small style={{ display: "block", marginTop: 4, color: "var(--texto-suave)" }}>
              Se mostrará como: "{formatearFechaEs(form.fecha_valor)}"
            </small>
          )}
        </div>
        <div>
          <label>Descripción</label>
          <textarea value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />
        </div>
        <button className="btn btn-primary" type="submit" disabled={guardando}>
          {guardando ? "Guardando..." : "Guardar cambios"}
        </button>
      </form>

      <div style={{ marginTop: 22 }}>
        <label style={{ fontWeight: 700, color: "var(--verde-selva)", fontSize: ".85rem" }}>
          Fotos ({evento.fotos.length})
        </label>
        <div className="admin-fotos-grid">
          {evento.fotos.map((f) => (
            <figure key={f.id}>
              <img src={mediaUrl(f.miniatura_url)} alt="" />
              <button onClick={() => borrarFoto(f.id)} title="Borrar">×</button>
            </figure>
          ))}
        </div>
        <ArchivoInput
          id={`fotos-${evento.id}`}
          accept="image/*"
          multiple
          onChange={alCambiarFotos}
          disabled={subiendo}
          etiqueta="Subir fotos"
          ayuda="Elige una o varias imágenes (JPG o PNG)"
          cargandoTexto="Subiendo fotos..."
        />
      </div>

      <div style={{ marginTop: 22 }}>
        {CAMPOS_VIDEO.map(({ tipo, campo, etiqueta }) => (
          <div key={tipo} style={{ marginBottom: 14 }}>
            <label style={{ display: "block", fontWeight: 700, color: "var(--verde-selva)", fontSize: ".85rem", marginBottom: 6 }}>
              {etiqueta} {evento[campo] ? "(cargado)" : "(sin cargar)"}
            </label>
            {evento[campo] && (
              <video src={mediaUrl(evento[campo])} controls style={{ maxWidth: 260, display: "block", marginBottom: 6, borderRadius: 8 }} />
            )}
            <ArchivoInput
              id={`video-${tipo}-${evento.id}`}
              accept="video/*"
              onChange={(e) => subirVideo(tipo, e)}
              disabled={subiendo}
              etiqueta={evento[campo] ? "Reemplazar video" : "Subir video"}
              ayuda="Formato MP4 recomendado"
              cargandoTexto="Subiendo video..."
            />
          </div>
        ))}
      </div>

      {error && <p className="admin-error">{error}</p>}
    </div>
  );
}
