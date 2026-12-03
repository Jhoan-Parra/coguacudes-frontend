import { useEffect, useRef } from "react";

// Pequeño desplazamiento vertical atado al scroll (efecto parallax),
// respeta prefers-reduced-motion y usa requestAnimationFrame para no saturar el hilo principal.
export function useParalaje(factor = 0.08) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = null;
    const aplicar = () => {
      el.style.transform = `translateY(${window.scrollY * factor}px)`;
      raf = null;
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(aplicar);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    aplicar();
    return () => window.removeEventListener("scroll", onScroll);
  }, [factor]);

  return ref;
}
