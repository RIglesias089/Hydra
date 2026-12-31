import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import '../style/producto-detalle.css';
import { crearReserva, listarProductos, type ApiProducto } from '../api';
import { adaptarTermo, type Termo } from '../data/termos';
import Notfound from './notfound.tsx';

function mensajeError(error: unknown) {
  return error instanceof Error ? error.message : 'Ocurrió un error inesperado';
}

function ProductoDetalle() {
  const { id = '' } = useParams<{ id: string }>();
  const [producto, setProducto] = useState<Termo | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [colorIndex, setColorIndex] = useState(0);
  const [vistaActiva, setVistaActiva] = useState<'principal' | 'detalle'>('principal');
  const [reservaAbierta, setReservaAbierta] = useState(false);
  const [enviandoReserva, setEnviandoReserva] = useState(false);
  const [reservaError, setReservaError] = useState('');
  const [reservaConfirmada, setReservaConfirmada] = useState('');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [opcionesCapacidad, setOpcionesCapacidad] = useState<ApiProducto[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    setCargando(true);
    setError('');
    setProducto(null);
    setColorIndex(0);
    setVistaActiva('principal');
    setReservaConfirmada('');

    listarProductos('tipo=termo', controller.signal)
  .then((productos) => {
    const actual = productos.find((p) => String(p.id) === id);
    if (!actual) throw new Error('No se encontró el producto');

    const ordenados = productos
      .filter((p) => p.capacidad_ml != null)
      .sort(
        (a, b) =>
          Number(b.en_existencia) - Number(a.en_existencia) ||
          Number(b.stock) - Number(a.stock)
      );

    const porOnzas = new Map<number, ApiProducto>();
    for (const opcion of ordenados) {
      const onzas = Math.round(Number(opcion.capacidad_ml) / 29.5735);
      if (!porOnzas.has(onzas)) porOnzas.set(onzas, opcion);
    }

    setOpcionesCapacidad([...porOnzas.values()]);
    setProducto(adaptarTermo(actual));
  })
  .catch((cause: unknown) => {
    if (!controller.signal.aborted) setError(mensajeError(cause));
  })
  .finally(() => {
    if (!controller.signal.aborted) setCargando(false);
  });
  }, [id]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (reservaAbierta && !dialog.open) dialog.showModal();
    if (!reservaAbierta && dialog.open) dialog.close();
  }, [reservaAbierta]);

  const handleReservar = () => {
    setReservaError('');
    setReservaAbierta(true);
  };

  const enviarReserva = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!producto) return;

    const datos = new FormData(event.currentTarget);
    const cantidad = Number(datos.get('cantidad'));
    setEnviandoReserva(true);
    setReservaError('');

    try {
      const reserva = await crearReserva({
        cliente_nombre: String(datos.get('nombre') ?? ''),
        cliente_apellido: String(datos.get('apellido') ?? ''),
        cliente_correo: String(datos.get('correo') ?? ''),
        cliente_telefono: String(datos.get('telefono') ?? ''),
        items: [
          {
            producto_id: producto.id,
            origen_tabla: producto.origenTabla,
            cantidad,
          },
        ],
      });
      setReservaAbierta(false);
      setProducto((actual) =>
        actual
          ? {
              ...actual,
              stock: actual.stock - cantidad,
              enExistencia: actual.stock - cantidad > 0,
            }
          : actual
      );
      setReservaConfirmada(
        `Reserva ${reserva.codigo_reserva} creada. Total: $${Number(reserva.subtotal).toLocaleString('es-MX')}.`
      );
    } catch (cause: unknown) {
      setReservaError(mensajeError(cause));
    } finally {
      setEnviandoReserva(false);
    }
  };

  if (cargando) {
    return <main className="empty" role="status">Cargando producto...</main>;
  }

  if (error) {
    return (
      <main className="pd-page" role="alert">
        <p>No se pudo cargar el producto: {error}</p>
        <Link to="/termos">Volver al catálogo</Link>
      </main>
    );
  }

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
    coloresLimpiados[colorIndex] || coloresLimpiados.find(Boolean) || 'Color único';
  const hexSeleccionado =
    producto.colorHex[colorIndex] || producto.colorHex[0] || '#d8c5c8';
  const imagenMostrada = producto.imagen;
  const metaLinea = `${producto.marca.toUpperCase()}${producto.capacidadOz ? ` / ${producto.capacidadOz} OZ` : ''}`;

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
                src={imagenMostrada}
                alt={`Detalle de ${producto.nombre}`}
                className="pd-thumb-img"
              />
              <span className="pd-thumb-meta">
                <span className="pd-thumb-code">02 / DETALLE</span>
                <span className="pd-thumb-title">
                  {producto.material ?? 'Acabado y materiales'}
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
              {producto.descripcion ?? `Termo ${producto.marca}.`}
              <div className="pd-variants">
  <p className="pd-variants-label">
    Capacidad: <strong>{producto.capacidadOz ?? '—'} oz</strong>
  </p>

  <div className="pd-color-options" role="radiogroup" aria-label="Capacidad">
    {opcionesCapacidad.map((opcion) => {
      const onzas = Math.round(Number(opcion.capacidad_ml) / 29.5735);
      const seleccionado = producto.capacidadOz === onzas;

      return (
        <button
          key={`${opcion.id}-${onzas}`}
          type="button"
          role="radio"
          aria-checked={seleccionado}
          disabled={!opcion.en_existencia || Number(opcion.stock) < 1}
          className={`pd-color-chip ${seleccionado ? 'is-active' : ''}`}
          onClick={() => setProducto(adaptarTermo(opcion))}
        >
          {onzas} oz
        </button>
      );
    })}
  </div>
</div>
            </p>

            <hr className="pd-divider" />

            {producto.color.length > 0 ? (
              <div className="pd-variants">
                <p className="pd-variants-label">
                  Color: <strong>{colorSeleccionado}</strong>
                </p>

                <div className="pd-color-options" role="radiogroup" aria-label="Color">
                  {producto.color.map((color, idx) => {
                    const label = color.trim() || `Variante ${idx + 1}`;
                    const active = idx === colorIndex;
                    const hex = producto.colorHex[idx] || hexSeleccionado;

                    return (
                      <button
                        key={`${producto.id}-${label}-${idx}`}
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
            ) : producto.material ? (
              <p className="pd-variants-label">
                Material: <strong>{producto.material}</strong>
              </p>
            ) : null}

            <button
              type="button"
              className="pd-reserve-btn"
              onClick={handleReservar}
              disabled={!producto.enExistencia || producto.stock < 1}
            >
              {producto.enExistencia && producto.stock > 0 ? 'Reservar' : 'Agotado'}
            </button>
            {reservaConfirmada && <p role="status">{reservaConfirmada}</p>}

            <dialog
              ref={dialogRef}
              aria-labelledby="reserva-heading"
              onClose={() => setReservaAbierta(false)}
            >
              <form onSubmit={enviarReserva}>
                <h2 id="reserva-heading">Reservar {producto.nombre}</h2>
                <label>
                  Nombre
                  <input name="nombre" type="text" maxLength={100} required />
                </label>
                <label>
                  Apellido
                  <input name="apellido" type="text" maxLength={100} required />
                </label>
                <label>
                  Correo
                  <input name="correo" type="email" maxLength={150} required />
                </label>
                <label>
                  Teléfono (opcional)
                  <input name="telefono" type="tel" maxLength={40} />
                </label>
                <label>
                  Cantidad
                  <input
                    name="cantidad"
                    type="number"
                    min={1}
                    max={producto.stock}
                    defaultValue={1}
                    required
                  />
                </label>
                {reservaError && <p role="alert">{reservaError}</p>}
                <button type="submit" disabled={enviandoReserva}>
                  {enviandoReserva ? 'Enviando...' : 'Confirmar reserva'}
                </button>
                <button
                  type="button"
                  onClick={() => setReservaAbierta(false)}
                  disabled={enviandoReserva}
                >
                  Cancelar
                </button>
              </form>
            </dialog>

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
