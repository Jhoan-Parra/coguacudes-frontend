import { useEffect, useRef, useState } from "react";
import { mediaUrl } from "../api";
import Enredadera from "./Enredadera";

const URL_SITIO = "https://coguacudes-frontend.vercel.app";

function IconoCompartir() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="10.51" x2="15.42" y2="6.49" />
      <line x1="8.59" y1="13.49" x2="15.42" y2="17.51" />
    </svg>
  );
}

// Comparte un evento puntual: usa el panel nativo para compartir del
// celular/navegador si está disponible (ahí la persona elige WhatsApp,
// Facebook, lo que sea); si no existe (la mayoría de navegadores de
// escritorio), abre WhatsApp directamente con el mensaje ya armado.
async function compartirEvento(ev) {
  const url = `${URL_SITIO}/#evento-${ev.id}`;
  const texto = [ev.titulo, ev.fecha, ev.descripcion].filter(Boolean).join("\n");

  if (navigator.share) {
    try {
      await navigator.share({ title: ev.titulo, text: texto, url });
    } catch {
      // La persona cerró el panel de compartir sin elegir nada: no hay nada que hacer.
    }
    return;
  }

  const mensaje = `${texto}\n${url}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(mensaje)}`, "_blank", "noopener,noreferrer");
}

function useEnVista() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "-40px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [visible]);
  return [ref, visible];
}

// Estilo 1: mosaico tipo "bento" — algunas fotos más grandes que otras,
// con aparición en cascada y una lupa de ampliar al pasar el mouse.
function GaleriaMosaico({ fotos, titulo, onFotoClick }) {
  const [ref, visible] = useEnVista();
  const urls = fotos.map((f) => mediaUrl(f.url));
  return (
    <div className={`galeria-mosaico reveal${visible ? " in-view" : ""}`} ref={ref}>
      {fotos.map((foto, i) => {
        const grande = i % 5 === 0;
        return (
          <figure
            key={foto.id}
            className={`gm-item${grande ? " gm-grande" : ""}`}
            style={{ "--i": Math.min(i, 10) }}
            onClick={() => onFotoClick(urls, i)}
          >
            <img
              loading="lazy"
              src={mediaUrl(grande ? foto.url : foto.miniatura_url)}
              alt={foto.descripcion || titulo}
            />
            <span className="gm-lupa" />
          </figure>
        );
      })}
    </div>
  );
}

// Estilo 2: carrusel deslizante, una foto a la vez.
function GaleriaCarrusel({ fotos, titulo, onFotoClick }) {
  const [ref, visible] = useEnVista();
  const [idx, setIdx] = useState(0);
  const total = fotos.length;
  const urls = fotos.map((f) => mediaUrl(f.url));
  const ir = (i) => setIdx(((i % total) + total) % total);

  return (
    <div className={`galeria-carrusel reveal${visible ? " in-view" : ""}`} ref={ref}>
      <div className="gc-marco">
        {total > 1 && (
          <>
            <button className="gc-nav prev" onClick={() => ir(idx - 1)} aria-label="Anterior">‹</button>
            <button className="gc-nav next" onClick={() => ir(idx + 1)} aria-label="Siguiente">›</button>
          </>
        )}
        {fotos.map((foto, i) => {
          let offset = i - idx;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;
          const lejos = Math.abs(offset) > 1;
          const clamp = Math.max(-1, Math.min(1, offset));
          return (
            <img
              key={foto.id}
              loading="lazy"
              src={mediaUrl(foto.miniatura_url)}
              alt={foto.descripcion || titulo}
              className={`gc-foto${offset === 0 ? " activa" : ""}`}
              style={{
                transform: `translateX(${clamp * 104}%) scale(${1 - Math.abs(clamp) * 0.14})`,
                opacity: lejos ? 0 : offset === 0 ? 1 : 0.5,
                pointerEvents: lejos ? "none" : undefined,
                zIndex: offset === 0 ? 2 : 1,
              }}
              onClick={() => (offset === 0 ? onFotoClick(urls, i) : ir(i))}
            />
          );
        })}
      </div>
      {total > 1 && (
        <div className="gc-dots">
          {fotos.map((_, i) => (
            <button key={i} className={`gc-dot${i === idx ? " activo" : ""}`} onClick={() => ir(i)} aria-label={`Foto ${i + 1}`} />
          ))}
        </div>
      )}
    </div>
  );
}

// Estilo 3: pila de fotos — al presionar, la de encima "vuela" y aparece la siguiente.
function GaleriaStack({ fotos, titulo, onFotoClick }) {
  const [ref, visible] = useEnVista();
  const urls = fotos.map((f) => mediaUrl(f.url));
  const [orden, setOrden] = useState(() => fotos.map((_, i) => i));
  const [volando, setVolando] = useState(null); // { dir } mientras la tarjeta de arriba sale

  const ANGULOS = [-6, 4, -3, 5, -4, 3];

  const siguiente = () => {
    if (volando) return;
    const dir = Math.random() > 0.5 ? 1 : -1;
    setVolando({ dir });
    setTimeout(() => {
      setOrden((o) => [...o.slice(1), o[0]]);
      setVolando(null);
    }, 420);
  };

  const visibles = orden.slice(0, 4);

  return (
    <div className={`galeria-stack reveal${visible ? " in-view" : ""}`} ref={ref}>
      <div className="gs-pila">
        {visibles
          .map((fotoIdx, pos) => ({ fotoIdx, pos }))
          .reverse()
          .map(({ fotoIdx, pos }) => {
            const foto = fotos[fotoIdx];
            const esTopa = pos === 0;
            const angulo = ANGULOS[pos % ANGULOS.length];
            const saliendo = esTopa && volando;
            return (
              <figure
                key={fotoIdx}
                className={`gs-carta${esTopa ? " top" : ""}${saliendo ? " sale" : ""}`}
                style={{
                  "--angulo": `${angulo}deg`,
                  "--pos": pos,
                  "--dir": saliendo ? volando.dir : 0,
                }}
                onClick={esTopa ? siguiente : undefined}
              >
                <img loading="lazy" src={mediaUrl(foto.miniatura_url)} alt={foto.descripcion || titulo} />
              </figure>
            );
          })}
      </div>
      <div className="gs-ayuda">
        <button
          className="gs-ver"
          onClick={() => onFotoClick(urls, orden[0])}
          aria-label="Ver foto completa"
        >
          Ver completa ↗
        </button>
        <span>Toca la foto para pasar a la siguiente</span>
      </div>
    </div>
  );
}

// Estilo 4: cinta de polaroids desplazable, inclinadas como fotos recién
// reveladas — se enderezan y levantan un poco al pasar el mouse.
function GaleriaPolaroids({ fotos, titulo, onFotoClick }) {
  const [ref, visible] = useEnVista();
  const ANGULOS = [-5, 4, -3, 6, -6, 3, -4, 5, -3.5, 4.5];
  const urls = fotos.map((f) => mediaUrl(f.url));

  return (
    <div className={`galeria-polaroids reveal${visible ? " in-view" : ""}`} ref={ref}>
      <div className="gp-cinta">
        {fotos.map((foto, i) => (
          <figure
            key={foto.id}
            className="gp-foto"
            style={{ "--angulo": `${ANGULOS[i % ANGULOS.length]}deg` }}
            onClick={() => onFotoClick(urls, i)}
          >
            <img loading="lazy" src={mediaUrl(foto.miniatura_url)} alt={foto.descripcion || titulo} />
          </figure>
        ))}
      </div>
      {fotos.length > 1 && <span className="gp-ayuda">← Desliza para ver más →</span>}
    </div>
  );
}

const ESTILOS = [GaleriaMosaico, GaleriaCarrusel, GaleriaStack, GaleriaPolaroids];

export default function Actividades({ eventos, onFotoClick }) {
  const wrapRef = useRef(null);
  const [altoSeccion, setAltoSeccion] = useState(560);

  // La enredadera decorativa debe cubrir toda la sección, sin importar
  // cuántos eventos haya (esto crece con cada evento nuevo que se publique).
  // Medimos el alto real del contenido y se lo pasamos a <Enredadera>, en vez
  // de usar un valor fijo que solo alcanzaba para el primer evento.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const medir = () => setAltoSeccion(el.scrollHeight);
    medir();
    const obs = new ResizeObserver(medir);
    obs.observe(el);
    return () => obs.disconnect();
  }, [eventos]);

  return (
    <section className="quienes" id="actividades">
      <div className="wrap" ref={wrapRef}>
        <Enredadera lado="left" color="#e8a13c" alto={altoSeccion} factor={0.05} />
        <h2 className="section-title">Actividades</h2>
        <p className="section-sub">
          Registro fotográfico y audiovisual de nuestras actividades culturales y de danza inclusiva.
          Esta sección crece con cada evento en el que participamos.
        </p>

        {eventos.length === 0 && <p className="section-sub">Aún no hay actividades publicadas.</p>}

        {eventos.map((ev, i) => {
          const Galeria = ESTILOS[i % ESTILOS.length];
          return (
            <article className="evento-card" id={`evento-${ev.id}`} key={ev.id}>
              <div className="evento-head">
                <div className="evento-head-top">
                  {ev.fecha && <div className="evento-fecha">{ev.fecha}</div>}
                  <button className="evento-compartir" onClick={() => compartirEvento(ev)}>
                    <IconoCompartir /> Compartir
                  </button>
                </div>
                <h3>{ev.titulo}</h3>
                {ev.descripcion && <p>{ev.descripcion}</p>}
              </div>

              <Galeria fotos={ev.fotos} titulo={ev.titulo} onFotoClick={onFotoClick} />

              {(ev.video_destacado || ev.video_secundario) && (
                <div className="videos">
                  {ev.video_destacado && (
                    <div className="video-card">
                      <video controls preload="metadata">
                        <source src={mediaUrl(ev.video_destacado)} type="video/mp4" />
                      </video>
                      <div className="vc-body">
                        <h4>Momento destacado</h4>
                        {ev.video_completo && (
                          <a className="download" href={mediaUrl(ev.video_completo)} download>
                            Descargar video completo
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                  {ev.video_secundario && (
                    <div className="video-card">
                      <video controls preload="metadata">
                        <source src={mediaUrl(ev.video_secundario)} type="video/mp4" />
                      </video>
                      <div className="vc-body"><h4>Más de la actividad</h4></div>
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
