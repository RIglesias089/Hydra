import { useRef } from 'react';
import '../style/reviews.css';

interface Resena {
  id: number;
  producto: string;
  comentario: string;
}

const RESENAS_MOCK: Resena[] = [
  {
    id: 1,
    producto: 'Stanley Quencher H2.0',
    comentario:
      '“Lo llevo al trabajo y el hielo me dura todo el día. El asa hace que sea fácil de cargar.”',
  },
  {
    id: 2,
    producto: 'FIGS Catarina',
    comentario:
      '“La tela es suave y cómoda durante todo el turno. Si estás entre dos tallas, revisa la guía.”',
  },
  {
    id: 3,
    producto: 'Littmann Classic III',
    comentario:
      '“El sonido es claro y las olivas son cómodas. Me ha funcionado muy bien en consulta.”',
  },
  {
    id: 4,
    producto: 'Owala FreeSip',
    comentario:
      '“No se derrama en la mochila y la boquilla es súper práctica entre pacientes.”',
  },
    {
    id: 5,
    producto: 'hjbuhvhu FreeSip',
    comentario:
      '“No se derrama en la mochila y la boquilla es súper práctica entre pacientes.”',
  },
];

function Reviews() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollByCard = (direction: number) => {
    if (!trackRef.current) return;
    const width = trackRef.current.clientWidth * 0.8;
    trackRef.current.scrollBy({
      left: direction * width,
      behavior: 'smooth',
    });
  };

  return (
    <section className="reviews-section" aria-labelledby="reviews-heading">
      <div className="reviews-header">
        <h2 id="reviews-heading" className="reviews-heading">
          Reseñas de productos
        </h2>
        <div className="reviews-header-right">
          <p className="reviews-subtitle">
            En Hydra nos tomamos en serio la confianza de nuestros clientes.
          </p>
          <div className="reviews-controls">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Reseña anterior"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Siguiente reseña"
            >
              →
            </button>
          </div>
        </div>
      </div>

      <div className="reviews-track" ref={trackRef}>
        {RESENAS_MOCK.map((item) => (
          <article key={item.id} className="review-card">
            <h3 className="review-product">{item.producto}</h3>
            <p className="review-text">{item.comentario}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Reviews;
