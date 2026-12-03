import { useCallback, useEffect, useRef, useState } from "react";
import fotoFondo from "../assets/foto-fondo.jpg";
import { irA } from "../scrollTo";

export default function Hero({ fotos = [] }) {
  const slides = [{ url: fotoFondo, titulo: null, fecha: null }, ...fotos];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);
  const total = slides.length;

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ir = useCallback((i) => setIndex(((i % total) + total) % total), [total]);
  const siguiente = useCallback(() => ir(index + 1), [ir, index]);
  const anterior = useCallback(() => ir(index - 1), [ir, index]);

  useEffect(() => {
    if (reducedMotion || paused || total <= 1) return;
    timerRef.current = setInterval(() => setIndex((i) => (i + 1) % total), 5000);
    return () => clearInterval(timerRef.current);
  }, [paused, total, reducedMotion]);

  const actual = slides[index];

  return (
    <section
      className="hero"
      id="inicio"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-carrusel">
        {slides.map((s, i) => {
          let offset = i - index;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;
          const lejos = Math.abs(offset) > 1;
          const clamp = Math.max(-1, Math.min(1, offset));
          return (
            <div
              key={i}
              className={`hero-slide${offset === 0 ? " activa" : ""}`}
              style={{
                backgroundImage: `url(${s.url})`,
                transform: `translateX(${clamp * 58}%) scale(${1 - Math.abs(clamp) * 0.22})`,
                filter: `blur(${Math.abs(clamp) * 3}px)`,
                opacity: lejos ? 0 : offset === 0 ? 1 : 0.45,
                pointerEvents: lejos ? "none" : undefined,
                zIndex: offset === 0 ? 3 : 2,
              }}
            />
          );
        })}
        <div className="hero-niebla" />
      </div>
      <div className="hero-overlay" />

      <div className="hero-inner">
        <div className="eyebrow">
          <a
            className="eyebrow-link"
            href="https://www.google.com/maps/search/?api=1&query=San+Jos%C3%A9+del+Guaviare%2C+Guaviare%2C+Colombia"
            target="_blank"
            rel="noopener noreferrer"
          >
            San José del Guaviare
          </a>{" "}
          · Colombia
        </div>
        <h1>Somos Guardianes de la Amazonía</h1>
        <p>
          La Corporación Guaviare Cultura Deporte y Sociedad (COGUACUDES) promueve la inclusión, el arte, la
          danza y la participación comunitaria en el Guaviare, trabajando por niños, niñas, personas con
          discapacidad, adultos mayores y población vulnerable.
        </p>
        <div className="hero-ctas">
          <a className="btn btn-primary" href="#actividades" onClick={irA("actividades")}>Ver actividades</a>
          <a className="btn btn-outline" href="#contacto" onClick={irA("contacto")}>Contáctanos</a>
        </div>
      </div>

      {total > 1 && (
        <>
          <button className="hero-nav prev" onClick={anterior} aria-label="Foto anterior">‹</button>
          <button className="hero-nav next" onClick={siguiente} aria-label="Foto siguiente">›</button>

          <div className="hero-footer-row">
            {(actual.titulo || actual.fecha) && (
              <div className="hero-caption">
                {actual.fecha && <span className="hero-caption-fecha">{actual.fecha}</span>}
                {actual.titulo && <span className="hero-caption-titulo">{actual.titulo}</span>}
              </div>
            )}
            <div className="hero-dots">
              {slides.map((_, i) => (
                <button
                  key={i}
                  className={`hero-dot${i === index ? " activo" : ""}`}
                  onClick={() => ir(i)}
                  aria-label={`Ir a la foto ${i + 1}`}
                />
              ))}
              <button
                className="hero-pause"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Reanudar carrusel" : "Pausar carrusel"}
                title={paused ? "Reanudar" : "Pausar"}
              >
                {paused ? "▶" : "❚❚"}
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
