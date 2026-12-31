import { useEffect, useRef, useState } from 'react';
import '../style/reviews.css';
import { listarResenas, type ApiResena } from '../api';

function Reviews() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [resenas, setResenas] = useState<ApiResena[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    listarResenas(controller.signal)
      .then(setResenas)
      .catch((cause: unknown) => {
        if (!controller.signal.aborted) {
          setError(cause instanceof Error ? cause.message : 'Error desconocido');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setCargando(false);
      });

    return () => controller.abort();
  }, []);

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
        {error ? (
          <p role="alert">No se pudieron cargar las reseñas: {error}</p>
        ) : cargando ? (
          <p role="status">Cargando reseñas...</p>
        ) : resenas.length === 0 ? (
          <p>Aún no hay reseñas aprobadas.</p>
        ) : (
          resenas.map((item) => (
            <article key={item.id} className="review-card">
              <h3 className="review-product">{item.objetivo_nombre}</h3>
              <p className="review-text">{item.comentario}</p>
              <div
                className="review-rating"
                role="img"
                aria-label={`${item.calificacion} de 5 estrellas`}
              >
                {[1, 2, 3, 4, 5].map((estrella) => (
                  <span
                    key={estrella}
                    className={estrella <= item.calificacion ? 'star filled' : 'star'}
                    aria-hidden="true"
                  >
                    ★
                  </span>
                ))}
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default Reviews;
