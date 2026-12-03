// Hace scroll suave a una sección por id, sin agregar "#id" a la URL visible.
export function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function irA(id) {
  return (e) => {
    e.preventDefault();
    scrollToId(id);
  };
}
