import '../style/especiality.css';
import Demo from '../assets/images/Gemini_Generated_Image.jpeg';

//Este arreglo es unicamente de prueba, puede que sea cambiado por datos
//que esten en la bd, o que se manejen de forma estatica

const items = [
  { label: 'Termos', alt: 'Termo Stanley rosa' },
  { label: 'Uniformes', alt: 'Uniformes médicos' },
  { label: 'Estetoscopios', alt: 'Estetoscopio' },
];

function Especiality() {
  return (
    <section>
      <div className="especiality-container">
        {items.map((item) => (
          <button key={item.label} type="button" className="especiality-card">
            <span className="especiality-media">
              <img src={Demo} alt={item.alt} className="especiality-image" />
            </span>
            <span className="especiality-title">{item.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default Especiality;
