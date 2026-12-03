import { useParalaje } from "../hooks/useParalaje";

// Enredadera decorativa inspirada en la selva del Guaviare: una línea orgánica
// con hojas, que se desplaza levemente (parallax) al hacer scroll por la página.
export default function Enredadera({ lado = "left", color = "#2fb673", alto = 480, factor = 0.07 }) {
  const ref = useParalaje(factor);

  const puntos = [0.1, 0.24, 0.38, 0.52, 0.66, 0.8, 0.92];

  return (
    <div ref={ref} className={`enredadera ${lado}`} aria-hidden="true">
      <svg className="enredadera-svg" width="90" height={alto} viewBox={`0 0 110 ${alto}`}>
        <path
          d={`M55 -10 C 15 ${alto * 0.08}, 95 ${alto * 0.18}, 45 ${alto * 0.3} S 5 ${alto * 0.46}, 60 ${alto * 0.56} S 95 ${alto * 0.72}, 40 ${alto * 0.84} S 15 ${alto + 10}, 55 ${alto + 10}`}
          fill="none"
          stroke={color}
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.5"
        />
        {puntos.map((t, i) => {
          const y = alto * t;
          const x = 55 + Math.sin(t * 10) * 26;
          const rot = (i % 2 === 0 ? -1 : 1) * (25 + i * 7);
          return (
            <ellipse
              key={i}
              cx={x}
              cy={y}
              rx="10"
              ry="5.5"
              fill={color}
              opacity="0.6"
              transform={`rotate(${rot} ${x} ${y})`}
            />
          );
        })}
      </svg>
    </div>
  );
}
