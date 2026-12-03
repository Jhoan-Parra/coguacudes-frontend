import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AdminApp from './admin/AdminApp.jsx'
import App from './App.jsx'
import { LLAVE_SESION_PANEL } from './api.js'

// Acceso al panel: no hay ninguna ruta como "/admin" que delate que existe
// un panel de administración. El sitio se ve exactamente igual para
// cualquiera, sin importar qué dirección prueben. Solo entrando con esta
// clave secreta en el link (?k=...) aparece la pantalla de inicio de
// sesión; sin ella, siempre se ve la página pública normal. Esto es además
// del usuario/contraseña: la clave solo destraba el formulario de login,
// no el panel en sí.
const CLAVE_ACCESO_PANEL = '1z2QaPkf4rlmD4018-sOKoty'

let esAdmin = new URLSearchParams(window.location.search).get('k') === CLAVE_ACCESO_PANEL
if (esAdmin) {
  // Ya se validó la clave: se guarda solo para esta pestaña (sessionStorage,
  // se borra al cerrarla o al cerrar sesión) y se quita "?k=..." de la barra
  // de direcciones para que no quede visible ni guardado en el historial.
  sessionStorage.setItem(LLAVE_SESION_PANEL, '1')
  const url = new URL(window.location.href)
  url.searchParams.delete('k')
  window.history.replaceState({}, '', url)
} else if (sessionStorage.getItem(LLAVE_SESION_PANEL) === '1') {
  esAdmin = true
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {esAdmin ? <AdminApp /> : <App />}
  </StrictMode>,
)
