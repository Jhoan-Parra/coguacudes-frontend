import { useParalaje } from "../hooks/useParalaje";

// Enredadera decorativa inspirada en la selva del Guaviare: una línea orgánica
// con hojas, que se desplaza levemente (parallax) al hacer scroll por la página.
//
// El trazo se genera repitiendo una "onda" de ancho fijo (ONDA_PX) a lo largo
// de todo `alto`, en vez de usar 4 curvas fijas pensadas para una sección
// corta. Así, cuando `alto` crece (por ejemplo porque se agregan más eventos
// a Actividades), la enredadera sigue apareciendo de forma pareja hasta el
// final en lugar de detenerse a mitad de camino.
const ONDA_PX = 220;

export default function Enredadera({
  lado = "left",
  color = "#2fb673",
  alto = 480,
  factor = 0.07,
  grosor = 3.5,
  opacidadLinea = 0.5,
  opacidadHoja = 0.6,
}) {
  const ref = useParalaje(factor);

  const ondas = Math.max(2, Math.round(alto / ONDA_PX));
  const paso = alto / ondas;

  let d = "M55 -10";
  for (let i = 0; i < ondas; i++) {
    const signo = i % 2 === 0 ? -1 : 1;
    const yMedio = (i + 0.5) * paso;
    const yFin = (i + 1) * paso;
    const xCtrl = 55 + signo * 42;
    const xFin = 55 - signo * 12;
    d += i === 0
      ? ` C ${xCtrl} ${paso * 0.2}, ${xCtrl} ${yMedio}, ${xFin} ${yFin}`
      : ` S ${xCtrl} ${yMedio}, ${xFin} ${yFin}`;
  }

  const hojas = Math.max(4, Math.round(alto / 110));
  const puntos = Array.from({ length: hojas }, (_, i) => (i + 0.5) / hojas);

  return (
    <div ref={ref} className={`enredadera ${lado}`} aria-hidden="true" style={{ height: alto }}>
      <svg className="enredadera-svg" width="90" height={alto} viewBox={`0 0 110 ${alto}`} preserveAspectRatio="none">
        <path d={d} fill="none" stroke={color} strokeWidth={grosor} strokeLinecap="round" opacity={opacidadLinea} />
        {puntos.map((t, i) => {
          const y = alto * t;
          const x = 55 + Math.sin(t * ondas * Math.PI) * 26;
          const rot = (i % 2 === 0 ? -1 : 1) * (25 + (i % 5) * 7);
          return (
            <ellipse
              key={i}
              cx={x}
              cy={y}
              rx="10"
              ry="5.5"
              fill={color}
              opacity={opacidadHoja}
              transform={`rotate(${rot} ${x} ${y})`}
            />
          );
        })}
      </svg>
    </div>
  );
}
