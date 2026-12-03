import Enredadera from "./Enredadera";

const GRUPOS = [
  "Niños y niñas",
  "Adolescentes",
  "Personas con discapacidad",
  "Adultos mayores",
  "Población vulnerable",
  "Familias de San José del Guaviare",
  "Grupo de Danza Inclusiva",
  "Comunidad en general",
];

export default function Poblacion() {
  return (
    <section id="poblacion">
      <div className="wrap">
        <Enredadera lado="right" color="#15b8ac" alto={480} factor={-0.05} />
        <h2 className="section-title">A quién servimos</h2>
        <p className="section-sub">Nuestras actividades culturales, de danza y comunitarias están pensadas para:</p>
        <div className="poblacion">
          {GRUPOS.map((g) => (
            <div className="pill" key={g}>{g}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
