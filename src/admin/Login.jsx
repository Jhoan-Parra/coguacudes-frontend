import { useState } from "react";
import { login } from "../api";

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
      <form onSubmit={onSubmit}>
        <h2>Panel COGUACUDES</h2>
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
