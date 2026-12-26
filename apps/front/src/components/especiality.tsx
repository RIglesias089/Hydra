import '../style/especiality.css';
import Demo from '../assets/images/Gemini_Generated_Image.jpeg';


//ESTOS ARREGLOS SOLO SON DE APOYO VISUAL
const especialidades = [
  {
    numero: '01',
    subtitulo: 'Stanley y Owala',
    titulo: 'Termos',
    imagen: Demo,
    alt: 'Termo Stanley rosa',
    href: '#termos',
  },
  {
    numero: '02',
    subtitulo: 'Prendas FIGS',
    titulo: 'Uniformes',
    imagen: Demo,
    alt: 'Uniformes médicos FIGS',
    href: '#uniformes',
  },
  {
    numero: '03',
    subtitulo: 'Modelos Littmann',
    titulo: 'Estetoscopios',
    imagen: Demo,
    alt: 'Estetoscopio Littmann',
    href: '#estetoscopios',
  },
];

function Especiality() {
  return (
    <section className="especiality-section" aria-labelledby="especiality-heading">
      <div className="especiality-header">
        <h2 id="especiality-heading" className="especiality-heading">
          Especialidades del turno
        </h2>
        <a href="#catalogos" className="especiality-catalog-link">
          Nuestros catálogos
        </a>
      </div>

      <div className="especiality-container">
        {especialidades.map((item) => (
          <a key={item.numero} href={item.href} className="especiality-card">
            <div className="especiality-media">
              <img
                src={item.imagen}
                alt={item.alt}
                className="especiality-image"
              />
            </div>

            <div className="especiality-body">
              <span className="especiality-meta">
                {item.numero} / {item.subtitulo}
              </span>
              <div className="especiality-title-row">
                <h3 className="especiality-title">{item.titulo}</h3>
                <span className="especiality-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Especiality;
