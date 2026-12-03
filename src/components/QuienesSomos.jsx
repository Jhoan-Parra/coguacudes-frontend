import Enredadera from "./Enredadera";

export default function QuienesSomos({ entidad }) {
  if (!entidad) return null;
  return (
    <section className="quienes" id="quienes-somos">
      <div className="wrap">
        <Enredadera lado="left" color="#2fb673" alto={520} factor={0.06} />
        <h2 className="section-title">Quiénes somos</h2>
        <p className="section-sub">
          Una entidad sin ánimo de lucro de San José del Guaviare, dedicada a la formación cultural,
          la danza inclusiva y la organización de eventos comunitarios.
        </p>
        <div className="grid-2">
          <div>
            <p>
              La {entidad.nombre} (conocida públicamente como <strong>{entidad.siglas}</strong>) trabaja por
              el bienestar de niños, niñas, adolescentes, personas con discapacidad, adultos mayores y
              población vulnerable del departamento del Guaviare, a través de actividades lúdicas,
              culturales y de danza.
            </p>
            {entidad.mision && <p>{entidad.mision}</p>}
          </div>
          <dl className="card-info">
            <dt>Entidad</dt>
            <dd>{entidad.nombre} ({entidad.siglas})</dd>
            <dt>NIT</dt>
            <dd>{entidad.nit}</dd>
            <dt>Ubicación</dt>
            <dd>{entidad.ubicacion}</dd>
            <dt>Representante legal</dt>
            <dd>{entidad.representante_legal}</dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
