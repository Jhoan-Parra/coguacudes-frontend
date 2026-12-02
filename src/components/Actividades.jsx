export default function Actividades({ eventos, onFotoClick }) {
  return (
    <section className="quienes" id="actividades">
      <div className="wrap">
        <h2 className="section-title">Actividades</h2>
        <p className="section-sub">
          Registro fotográfico y audiovisual de nuestras actividades culturales y de danza inclusiva.
          Esta sección crece con cada evento en el que participamos.
        </p>

        {eventos.length === 0 && <p className="section-sub">Aún no hay actividades publicadas.</p>}

        {eventos.map((ev) => (
          <article className="evento-card" key={ev.id}>
            <div className="evento-head">
              {ev.fecha && <div className="evento-fecha">{ev.fecha}</div>}
              <h3>{ev.titulo}</h3>
              {ev.descripcion && <p>{ev.descripcion}</p>}
            </div>

            <div className="galeria-grid">
              {ev.fotos.map((foto) => (
                <figure key={foto.id} onClick={() => onFotoClick(foto.imagen)}>
                  <img loading="lazy" src={foto.imagen} alt={foto.descripcion || ev.titulo} />
                </figure>
              ))}
            </div>

            {(ev.video_destacado || ev.video_secundario) && (
              <div className="videos">
                {ev.video_destacado && (
                  <div className="video-card">
                    <video controls preload="metadata">
                      <source src={ev.video_destacado} type="video/mp4" />
                    </video>
                    <div className="vc-body">
                      <h4>Momento destacado</h4>
                      {ev.video_completo && (
                        <a className="download" href={ev.video_completo} download>
                          Descargar video completo
                        </a>
                      )}
                    </div>
                  </div>
                )}
                {ev.video_secundario && (
                  <div className="video-card">
                    <video controls preload="metadata">
                      <source src={ev.video_secundario} type="video/mp4" />
                    </video>
                    <div className="vc-body"><h4>Más de la actividad</h4></div>
                  </div>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
