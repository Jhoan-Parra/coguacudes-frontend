// Input de archivo con una apariencia más visual e intuitiva que el botón
// gris por defecto del navegador: una tarjeta con ícono, título y ayuda,
// que internamente sigue siendo un <input type="file"> normal (oculto).
export default function ArchivoInput({
  id,
  accept,
  multiple = false,
  onChange,
  disabled = false,
  etiqueta,
  ayuda,
  cargandoTexto = "Subiendo...",
}) {
  return (
    <label htmlFor={id} className={`archivo-input${disabled ? " disabled" : ""}`}>
      <span className="archivo-input-icono">
        {disabled ? (
          <span className="archivo-input-spinner" aria-hidden="true" />
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 16V4M12 4 7 9M12 4l5 5" />
            <path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
          </svg>
        )}
      </span>
      <span className="archivo-input-texto">
        <strong>{disabled ? cargandoTexto : etiqueta}</strong>
        {!disabled && ayuda && <small>{ayuda}</small>}
      </span>
      <input
        id={id}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={onChange}
        disabled={disabled}
        hidden
      />
    </label>
  );
}
