import { useState } from "react";
import { enviarMensaje } from "../api";

export default function Contacto({ entidad }) {
  const [form, setForm] = useState({ nombre: "", correo: "", mensaje: "" });
  const [estado, setEstado] = useState(null); // null | "enviando" | "ok" | "error"

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setEstado("enviando");
    try {
      await enviarMensaje(form);
      setEstado("ok");
      setForm({ nombre: "", correo: "", mensaje: "" });
    } catch (err) {
      setEstado("error");
    }
  };

  return (
    <section className="contacto" id="contacto">
      <div className="wrap">
        <h2 className="section-title">Contacto</h2>
        <p className="section-sub">Escríbenos si quieres apoyar, participar o conocer más sobre nuestro trabajo.</p>

        <div className="contact-grid">
          <div className="contact-item">
            <h4>Correo</h4>
            <a href={`mailto:${entidad?.correo || ""}`}>{entidad?.correo}</a>
          </div>
          <div className="contact-item">
            <h4>Celular</h4>
            <a href={`tel:+57${entidad?.celular || ""}`}>{entidad?.celular}</a>
          </div>
          <div className="contact-item">
            <h4>Ubicación</h4>
            <p>{entidad?.ubicacion}</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          <label htmlFor="cf-name">Nombre</label>
          <input id="cf-name" name="nombre" value={form.nombre} onChange={onChange} required />
          <label htmlFor="cf-email">Correo</label>
          <input id="cf-email" type="email" name="correo" value={form.correo} onChange={onChange} required />
          <label htmlFor="cf-message">Mensaje</label>
          <textarea id="cf-message" name="mensaje" value={form.mensaje} onChange={onChange} required />
          <button className="btn btn-primary" type="submit" disabled={estado === "enviando"}>
            {estado === "enviando" ? "Enviando..." : "Enviar mensaje"}
          </button>
          {estado === "ok" && <p className="form-note ok">¡Mensaje enviado! Te responderemos pronto.</p>}
          {estado === "error" && (
            <p className="form-note err">No se pudo enviar el mensaje. Intenta de nuevo o escríbenos por correo.</p>
          )}
        </form>
      </div>
    </section>
  );
}
