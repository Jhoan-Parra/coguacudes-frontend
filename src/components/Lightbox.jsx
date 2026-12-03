import { useCallback, useEffect } from "react";

// Visor de imagen completa. Recibe TODAS las fotos del evento (fotos) y el
// índice de la que se abrió (indice), para poder seguir pasando fotos desde
// aquí mismo (flechas, flechas del teclado) sin tener que cerrar y volver a
// abrir desde la galería chiquita.
export default function Lightbox({ fotos, indice, onNavegar, onClose }) {
  const abierto = Array.isArray(fotos) && fotos.length > 0 && indice != null;
  const total = fotos?.length ?? 0;

  const anterior = useCallback(() => {
    onNavegar(((indice - 1) % total + total) % total);
  }, [indice, total, onNavegar]);

  const siguiente = useCallback(() => {
    onNavegar((indice + 1) % total);
  }, [indice, total, onNavegar]);

  useEffect(() => {
    if (!abierto) return;
    const alTeclado = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") anterior();
      else if (e.key === "ArrowRight") siguiente();
    };
    window.addEventListener("keydown", alTeclado);
    return () => window.removeEventListener("keydown", alTeclado);
  }, [abierto, onClose, anterior, siguiente]);

  if (!abierto) return null;

  return (
    <div className="lightbox" onClick={onClose}>
      <button className="close" onClick={onClose} aria-label="Cerrar">&times;</button>

      {total > 1 && (
        <button
          className="hero-nav prev lightbox-nav"
          onClick={(e) => { e.stopPropagation(); anterior(); }}
          aria-label="Foto anterior"
        >
          ‹
        </button>
      )}

      <img src={fotos[indice]} alt="" onClick={(e) => e.stopPropagation()} />

      {total > 1 && (
        <button
          className="hero-nav next lightbox-nav"
          onClick={(e) => { e.stopPropagation(); siguiente(); }}
          aria-label="Foto siguiente"
        >
          ›
        </button>
      )}

      {total > 1 && (
        <div className="lightbox-contador" onClick={(e) => e.stopPropagation()}>
          {indice + 1} / {total}
        </div>
      )}
    </div>
  );
}
