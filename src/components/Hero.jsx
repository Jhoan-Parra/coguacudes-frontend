export default function Hero({ fotoFondo }) {
  return (
    <section
      className="hero"
      id="inicio"
      style={{ backgroundImage: fotoFondo ? `url(${fotoFondo})` : "none" }}
    >
      <div className="hero-overlay" />
      <div className="hero-inner">
        <div className="eyebrow">San José del Guaviare · Colombia</div>
        <h1>Somos Guardianes de la Amazonía</h1>
        <p>
          La Corporación Guaviare Cultura Deporte y Sociedad (COGUACUDES) promueve la inclusión, el arte, la
          danza y la participación comunitaria en el Guaviare, trabajando por niños, niñas, personas con
          discapacidad, adultos mayores y población vulnerable.
        </p>
        <div className="hero-ctas">
          <a className="btn btn-primary" href="#actividades">Ver actividades</a>
          <a className="btn btn-outline" href="#contacto">Contáctanos</a>
        </div>
      </div>
    </section>
  );
}
