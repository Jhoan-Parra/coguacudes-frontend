import { useState } from "react";
import { adminDescargarRespaldo, getToken, logout } from "../api";
import EventosTab from "./EventosTab";
import Login from "./Login";
import MensajesTab from "./MensajesTab";

export default function AdminApp() {
  const [sesionActiva, setSesionActiva] = useState(!!getToken());
  const [tab, setTab] = useState("eventos");
  const [descargando, setDescargando] = useState(false);
  const [errorRespaldo, setErrorRespaldo] = useState(null);

  if (!sesionActiva) {
    return <Login onEntrar={() => setSesionActiva(true)} />;
  }

  const salir = () => {
    logout();
    setSesionActiva(false);
  };

  const descargarRespaldo = async () => {
    setDescargando(true);
    setErrorRespaldo(null);
    try {
      await adminDescargarRespaldo();
    } catch (err) {
      if (err.message.includes("sesión")) {
        setSesionActiva(false);
        return;
      }
      setErrorRespaldo(err.message);
    } finally {
      setDescargando(false);
    }
  };

  return (
    <div className="admin-shell">
      <div className="admin-topbar">
        <div className="wrap">
          <h1>Panel COGUACUDES</h1>
          <div className="admin-topbar-acciones">
            <button onClick={descargarRespaldo} disabled={descargando}>
              {descargando ? "Generando..." : "Descargar respaldo"}
            </button>
            <button onClick={salir}>Cerrar sesión</button>
          </div>
        </div>
      </div>
      {errorRespaldo && (
        <div className="wrap">
          <p className="admin-error">{errorRespaldo}</p>
        </div>
      )}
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
