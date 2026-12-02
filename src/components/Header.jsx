import { useState } from "react";

const LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#quienes-somos", label: "Quiénes somos" },
  { href: "#poblacion", label: "A quién servimos" },
  { href: "#actividades", label: "Actividades" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <nav className="wrap">
        <div className="logo">
          <span className="logo-mark">CG</span> COGUACUDES
        </div>
        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Abrir menú">☰</button>
        <ul className={open ? "open" : ""}>
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
