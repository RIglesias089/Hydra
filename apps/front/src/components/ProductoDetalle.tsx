import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import '../style/producto-detalle.css';
import { TERMOS_MOCK } from '../data/termos';
import Notfound from './notfound.tsx';

function ProductoDetalle() {
  const { id } = useParams<{ id: string }>();

  const producto = TERMOS_MOCK.find((item) => item.id === Number(id));

  const [colorIndex, setColorIndex] = useState(0);
  const [vistaActiva, setVistaActiva] = useState<'principal' | 'detalle'>(
    'principal'
  );

  useEffect(() => {
    setColorIndex(0);
    setVistaActiva('principal');
  }, [id]);

  if (!producto) {
    return (
      <div className="pd-page">
        <div className="pd-container">
          <Notfound limpiarFiltros={() => window.history.back()} />
        </div>
      </div>
    );
  }

  const coloresLimpiados = producto.color.map((c) => c.trim());
  const colorSeleccionado =
    coloresLimpiados[colorIndex] ||
    coloresLimpiados.find(Boolean) ||
    'Color único';
  const hexSeleccionado =
    producto.colorHex[colorIndex] || producto.colorHex[0] || '#d8c5c8';

  const imagenDetalle = producto.imagenDetalle ?? producto.imagen;
  const imagenMostrada =
    vistaActiva === 'detalle' ? imagenDetalle : producto.imagen;

  const metaLinea = `${producto.marca.toUpperCase()} / ${producto.capacidadOz} OZ`;

  const handleReservar = () => {
    console.log('Reserva:', {
      productoId: producto.id,
      nombre: producto.nombre,
      color: colorSeleccionado,
      colorHex: hexSeleccionado,
    });
  };

  return (
    <section className="pd-page" aria-label={`Detalle de ${producto.nombre}`}>
      <div className="pd-container">
        <nav className="pd-breadcrumb" aria-label="Ruta de navegación">
          <Link to="/">Inicio</Link>
          <span aria-hidden="true">/</span>
          <Link to="/termos">Termos</Link>
          <span aria-hidden="true">/</span>
          <span className="pd-crumb-current" aria-current="page">
            {producto.nombre}
          </span>
        </nav>

        <div className="pd-layout">
          <div className="pd-gallery">
            <div className="pd-hero-frame">
              <img
                src={imagenMostrada}
                alt={producto.alt}
                className={`pd-hero-img ${
                  vistaActiva === 'detalle' ? 'pd-hero-img--zoom' : ''
                }`}
              />
            </div>

            <button
              type="button"
              className={`pd-detail-thumb ${
                vistaActiva === 'detalle' ? 'is-selected' : ''
              }`}
              onClick={() =>
                setVistaActiva((prev) =>
                  prev === 'detalle' ? 'principal' : 'detalle'
                )
              }
              aria-pressed={vistaActiva === 'detalle'}
            >
              <img
                src={imagenDetalle}
                alt={`Detalle de ${producto.nombre}`}
                className="pd-thumb-img"
              />
              <span className="pd-thumb-meta">
                <span className="pd-thumb-code">02 / DETALLE</span>
                <span className="pd-thumb-title">
                  {producto.detalleTitulo ?? 'Acabado y materiales'}
                </span>
              </span>
            </button>
          </div>

          <aside className="pd-summary-card" aria-label="Información del producto">
            <div className="pd-summary-top">
              <span className="pd-meta">{metaLinea}</span>
              {producto.edicionLimitada && (
                <span className="termo-badge termo-badge--limited">Edición limitada</span>
              )}
            </div>

            <h1 className="pd-title">{producto.nombre}</h1>
            <p className="pd-price">
              ${producto.precio.toLocaleString('es-MX')}
            </p>

            <p className="pd-description">
              {producto.descripcion ??
                `Termo ${producto.marca} de ${producto.capacidadOz} oz.`}
            </p>

            <hr className="pd-divider" />

            <div className="pd-variants">
              <p className="pd-variants-label">
                Color: <strong>{colorSeleccionado}</strong>
              </p>

              <div className="pd-color-options" role="radiogroup" aria-label="Color">
                {producto.colorHex.map((hex, idx) => {
                  const label = coloresLimpiados[idx] || `Variante ${idx + 1}`;
                  const active = idx === colorIndex;

                  return (
                    <button
                      key={`${producto.id}-${hex}-${idx}`}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={`pd-color-chip ${active ? 'is-active' : ''}`}
                      onClick={() => setColorIndex(idx)}
                    >
                      <span
                        className="pd-color-swatch"
                        style={{ backgroundColor: hex }}
                      />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              className="pd-reserve-btn"
              onClick={handleReservar}
            >
              Reservar
            </button>

            <div className="pd-footer-note">
              <span>Sin pago en línea</span>
              <span aria-hidden="true">·</span>
              <Link to="/#como-reservar" className="pd-inline-link">
                Cómo funciona la reserva ↗
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default ProductoDetalle;
