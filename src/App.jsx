import { useEffect, useState } from "react";
import { getEntidad, getEventos, mediaUrl } from "./api";
import Header from "./components/Header";
import Hero from "./components/Hero";
import QuienesSomos from "./components/QuienesSomos";
import Poblacion from "./components/Poblacion";
import Actividades from "./components/Actividades";
import Contacto from "./components/Contacto";
import Lightbox from "./components/Lightbox";

export default function App() {
  const [entidad, setEntidad] = useState(null);
  const [eventos, setEventos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [lightboxSrc, setLightboxSrc] = useState(null);

  useEffect(() => {
    Promise.all([getEntidad(), getEventos()])
      .then(([e, ev]) => {
        setEntidad(e);
        setEventos(ev);
      })
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, []);

  const fotosHero = eventos
    .flatMap((ev) => ev.fotos.slice(0, 2).map((f) => ({ url: mediaUrl(f.url), titulo: ev.titulo, fecha: ev.fecha })))
    .slice(0, 6);

  if (cargando) {
    return <div className="estado">Cargando información de COGUACUDES...</div>;
  }

  if (error) {
    return (
      <div className="estado">
        No se pudo conectar con el servidor ({error}). Verifica que el backend esté corriendo.
      </div>
    );
  }

  return (
    <>
      <Header entidad={entidad} />
      <Hero fotos={fotosHero} />
      <QuienesSomos entidad={entidad} />
      <Poblacion />
      <Actividades eventos={eventos} onFotoClick={setLightboxSrc} />
      <Contacto entidad={entidad} />
      <footer>
        <div className="wrap">
          {entidad?.nombre} ({entidad?.siglas}) · Sitio desarrollado como trabajo social universitario · {new Date().getFullYear()}
        </div>
      </footer>
      <Lightbox src={lightboxSrc} onClose={() => setLightboxSrc(null)} />
    </>
  );
}
