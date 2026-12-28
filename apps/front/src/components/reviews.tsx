import { useRef } from 'react';
import '../style/reviews.css';

function Reviews() {
  // 1. Tipar el ref como HTMLDivElement | null
  const trackRef = useRef<HTMLDivElement | null>(null);

  // 2. Tipar direction como number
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
      {/* ...tu header... */}
      <div className="reviews-track" ref={trackRef}>
        {/* ...tus tarjetas... */}
      </div>
    </section>
  );
}
