import { useState } from "react";
import { getToken, logout } from "../api";
import EventosTab from "./EventosTab";
import Login from "./Login";
import MensajesTab from "./MensajesTab";

export default function AdminApp() {
  const [sesionActiva, setSesionActiva] = useState(!!getToken());
  const [tab, setTab] = useState("eventos");

  if (!sesionActiva) {
    return <Login onEntrar={() => setSesionActiva(true)} />;
  }

  const salir = () => {
    logout();
    setSesionActiva(false);
  };

  return (
    <div className="admin-shell">
      <div className="admin-topbar">
        <div className="wrap">
          <h1>Panel COGUACUDES</h1>
          <button onClick={salir}>Cerrar sesión</button>
        </div>
      </div>
      <div className="wrap admin-content">
        <div className="admin-tabs">
          <button className={tab === "eventos" ? "activo" : ""} onClick={() => setTab("eventos")}>Eventos</button>
          <button className={tab === "mensajes" ? "activo" : ""} onClick={() => setTab("mensajes")}>Mensajes de contacto</button>
        </div>
        {tab === "eventos" ? <EventosTab /> : <MensajesTab />}
      </div>
    </div>
  );
}
