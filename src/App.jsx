import { useEffect, useMemo, useState } from "react";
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
  // { fotos: string[], indice: number } | null — fotos son TODAS las del
  // evento que se abrió, no solo la que se tocó, para poder seguir pasando
  // fotos desde el visor de imagen completa sin cerrarlo.
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    Promise.all([getEntidad(), getEventos()])
      .then(([e, ev]) => {
        setEntidad(e);
        setEventos(ev);
      })
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, []);

  // Si alguien entra desde un link compartido de un evento puntual
  // (#evento-6), el navegador intenta saltar ahí apenas carga la página,
  // pero en ese momento esa tarjeta todavía no existe (se está mostrando
  // "Cargando..." mientras se piden los datos a la API), así que el salto
  // no pasa nada y se queda arriba. Por eso se repite a mano una vez que
  // los eventos ya están pintados en la página.
  useEffect(() => {
    if (cargando || eventos.length === 0) return;
    const hash = window.location.hash;
    if (!hash.startsWith("#evento-")) return;
    const el = document.getElementById(hash.slice(1));
    if (!el) return;
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      // Igual que con la clave secreta del panel: una vez que ya cumplió su
      // función (llevarnos hasta el evento), se borra de la barra de
      // direcciones para que no quede un "#evento-6" pegado ahí para
      // siempre — por ejemplo, al darle clic al logo para volver al inicio.
      window.history.replaceState({}, "", window.location.pathname + window.location.search);
    });
  }, [cargando, eventos]);

  // Una foto representativa (al azar) de cada uno de los eventos más
  // recientes con fotos, para que el carrusel de arriba se vaya actualizando
  // solo a medida que se suban eventos nuevos, sin tener que elegir las fotos
  // a mano. useMemo evita que se vuelva a sortear en cada render (por ejemplo
  // al abrir o cerrar el lightbox), para que las fotos del carrusel no
  // cambien de golpe mientras alguien lo está mirando.
  const fotosHero = useMemo(
    () =>
      eventos
        .filter((ev) => ev.fotos.length > 0)
        .slice(0, 10)
        .map((ev) => {
          const foto = ev.fotos[Math.floor(Math.random() * ev.fotos.length)];
          return { url: mediaUrl(foto.url), titulo: ev.titulo, fecha: ev.fecha };
        }),
    [eventos],
  );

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
      <Actividades eventos={eventos} onFotoClick={(fotos, indice) => setLightbox({ fotos, indice })} />
      <Contacto entidad={entidad} />
      <footer>
        <div className="wrap">
          {entidad?.nombre} ({entidad?.siglas}) · Sitio desarrollado como trabajo social universitario · {new Date().getFullYear()}
        </div>
      </footer>
      <Lightbox
        fotos={lightbox?.fotos}
        indice={lightbox?.indice}
        onNavegar={(i) => setLightbox((lb) => (lb ? { ...lb, indice: i } : lb))}
        onClose={() => setLightbox(null)}
      />
    </>
  );
}
