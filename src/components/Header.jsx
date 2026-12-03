import { useState } from "react";
import logo from "../assets/logo-coguacudes.jpg";

const LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#quienes-somos", label: "Quiénes somos" },
  { href: "#poblacion", label: "A quién servimos" },
  { href: "#actividades", label: "Actividades" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header({ entidad }) {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <nav className="wrap">
        <a className="logo" href="#inicio">
          <img src={logo} alt="COGUACUDES" className="logo-img" />
          <span className="logo-text">
            <strong>{entidad?.siglas || "COGUACUDES"}</strong>
            <small>{entidad?.nombre || "Corporación Guaviare Cultura Deporte y Sociedad"}</small>
          </span>
        </a>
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
