import { useState } from "react";
import { login } from "../api";
import logo from "../assets/logo-coguacudes.jpg";
import Enredadera from "../components/Enredadera";

export default function Login({ onEntrar }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setCargando(true);
    try {
      await login(username, password);
      onEntrar();
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="admin-login">
      <Enredadera
        lado="left"
        color="#e8a13c"
        alto={640}
        factor={0.04}
        grosor={4.5}
        opacidadLinea={0.9}
        opacidadHoja={0.95}
      />
      <Enredadera
        lado="right"
        color="#2fb673"
        alto={640}
        factor={-0.04}
        grosor={4.5}
        opacidadLinea={0.9}
        opacidadHoja={0.95}
      />
      <form onSubmit={onSubmit}>
        <div className="admin-login-brand">
          <img src={logo} alt="COGUACUDES" className="admin-login-logo" />
          <h2>Panel COGUACUDES</h2>
        </div>
        <div className="admin-form-grid">
          <div>
            <label htmlFor="u">Usuario</label>
            <input id="u" value={username} onChange={(e) => setUsername(e.target.value)} required autoFocus />
          </div>
          <div>
            <label htmlFor="p">Contraseña</label>
            <input id="p" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button className="btn btn-primary" type="submit" disabled={cargando}>
            {cargando ? "Entrando..." : "Entrar"}
          </button>
          {error && <p className="admin-error">{error}</p>}
        </div>
      </form>
    </div>
  );
}
