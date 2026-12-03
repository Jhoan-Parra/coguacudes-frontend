import { useState } from "react";
import { enviarMensaje } from "../api";

// Ícono de WhatsApp (basado en el ícono de marca de Font Awesome Free,
// usado únicamente para identificar el enlace que lleva a WhatsApp).
function IconoWhatsApp() {
  return (
    <svg viewBox="0 0 448 512" width="18" height="18" aria-hidden="true" fill="currentColor">
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
    </svg>
  );
}

// "3118514045" -> "+57 311 8514045"
function formatearCelular(celular) {
  if (!celular) return "";
  return `+57 ${celular.slice(0, 3)} ${celular.slice(3)}`;
}

function IconoFacebook() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path
        d="M13.4 8.4h1.4V6.1h-1.7c-1.7 0-2.7 1-2.7 2.7v1.4H8.9v2.3h1.5V18h2.3v-5.5h1.6l.3-2.3h-1.9V9c0-.4.1-.6.7-.6z"
        fill="#fff"
      />
    </svg>
  );
}

function IconoInstagram() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <defs>
        <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#fdc468" />
          <stop offset="45%" stopColor="#e1306c" />
          <stop offset="100%" stopColor="#833ab4" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#ig-grad)" />
      <rect x="6" y="6" width="12" height="12" rx="4" fill="none" stroke="#fff" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3.2" fill="none" stroke="#fff" strokeWidth="1.6" />
      <circle cx="16.1" cy="7.9" r="0.9" fill="#fff" />
    </svg>
  );
}

function IconoLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#0A66C2" />
      <rect x="5" y="9.5" width="2.6" height="9" fill="#fff" />
      <circle cx="6.3" cy="6" r="1.6" fill="#fff" />
      <path
        d="M10.2 9.5h2.5v1.3c.6-.9 1.6-1.5 3-1.5 2.3 0 3.6 1.5 3.6 4.1v5.1h-2.6v-4.6c0-1.3-.5-2.1-1.6-2.1-1 0-1.7.7-1.9 1.4-.1.2-.1.5-.1.8v4.5h-2.6V9.5z"
        fill="#fff"
      />
    </svg>
  );
}

export default function Contacto({ entidad }) {
  const [form, setForm] = useState({ nombre: "", correo: "", mensaje: "", pagina_web: "" });
  const [estado, setEstado] = useState(null); // null | "enviando" | "ok" | "error"
  const [errorMsg, setErrorMsg] = useState(null);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setEstado("enviando");
    try {
      await enviarMensaje(form);
      setEstado("ok");
      setForm({ nombre: "", correo: "", mensaje: "", pagina_web: "" });
    } catch (err) {
      setErrorMsg(err.message);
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
            <h4>WhatsApp</h4>
            <a
              className="whatsapp-link"
              href={`https://wa.me/57${entidad?.celular || ""}?text=${encodeURIComponent(
                "Hola, quiero conocer más sobre COGUACUDES.",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconoWhatsApp />
              {formatearCelular(entidad?.celular)}
            </a>
          </div>
          <div className="contact-item">
            <h4>Ubicación</h4>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                entidad?.ubicacion || "San José del Guaviare, Guaviare, Colombia",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {entidad?.ubicacion}
            </a>
          </div>
        </div>

        <div className="redes-sociales">
          <span>Síguenos:</span>
          <a href="https://www.facebook.com/Corgcudes1" target="_blank" rel="noopener noreferrer" aria-label="Facebook de COGUACUDES">
            <IconoFacebook />
          </a>
          <a
            href="https://www.instagram.com/corporacionguaviareculturadepo"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de COGUACUDES"
          >
            <IconoInstagram />
          </a>
          <a
            href="https://www.linkedin.com/company/corporacion-guaviare-cultura-deporte-y-sociedad/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn de COGUACUDES"
          >
            <IconoLinkedIn />
          </a>
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          <label htmlFor="cf-name">Nombre</label>
          <input id="cf-name" name="nombre" value={form.nombre} onChange={onChange} required />
          <label htmlFor="cf-email">Correo</label>
          <input id="cf-email" type="email" name="correo" value={form.correo} onChange={onChange} required />
          <label htmlFor="cf-message">Mensaje</label>
          <textarea id="cf-message" name="mensaje" value={form.mensaje} onChange={onChange} required />

          {/* Campo trampa para bots: para una persona queda fuera de la
              pantalla y el lector de pantalla lo ignora, pero muchos bots
              de spam llenan automáticamente cualquier campo que se vea
              como "sitio web". Si llega con algo escrito, el backend
              descarta el mensaje sin guardarlo. */}
          <div className="campo-trampa" aria-hidden="true">
            <label htmlFor="cf-web">Sitio web</label>
            <input
              id="cf-web"
              name="pagina_web"
              value={form.pagina_web}
              onChange={onChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <button className="btn btn-primary" type="submit" disabled={estado === "enviando"}>
            {estado === "enviando" ? "Enviando..." : "Enviar mensaje"}
          </button>
          {estado === "ok" && <p className="form-note ok">¡Mensaje enviado! Te responderemos pronto.</p>}
          {estado === "error" && (
            <p className="form-note err">
              {errorMsg || "No se pudo enviar el mensaje. Intenta de nuevo o escríbenos por correo."}
            </p>
          )}
          <p className="aviso-datos">
            Tus datos (nombre, correo y mensaje) se usan únicamente para responder tu mensaje, conforme a la Ley
            1581 de 2012 de protección de datos personales. No se comparten con terceros ni se usan para otro fin.
          </p>
        </form>
      </div>
    </section>
  );
}
