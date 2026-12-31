import { useEffect, useMemo, useState } from 'react';
import '../style/termos.css';
import Notfound from './notfound.tsx';
import { Link } from 'react-router-dom';
import { listarProductos } from '../api';
import { adaptarTermo, type Termo } from '../data/termos';

const normalizarTexto = (texto: string) =>
    texto
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();

function mensajeError(error: unknown) {
    return error instanceof Error ? error.message : 'Error desconocido al cargar los termos';
}

function Termos() {
    const [productos, setProductos] = useState<Termo[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const [intento, setIntento] = useState(0);
    const [busqueda, setBusqueda] = useState('');
    const [marca, setMarca] = useState('Todas');
    const [capacidad, setCapacidad] = useState('Todas');
    const [color, setColor] = useState('Todos');
    const [soloLimitados, setSoloLimitados] = useState(false);

    useEffect(() => {
        const controller = new AbortController();
        setCargando(true);
        setError('');

        listarProductos('tipo=termo&en_existencia=true', controller.signal)
            .then((data) => setProductos(data.map(adaptarTermo)))
            .catch((cause: unknown) => {
                if (!controller.signal.aborted) setError(mensajeError(cause));
            })
            .finally(() => {
                if (!controller.signal.aborted) setCargando(false);
            });

        return () => controller.abort();
    }, [intento]);

    const marcas = useMemo(
        () => ['Todas', ...Array.from(new Set(productos.map((t) => t.marca)))],
        [productos]
    );
    const capacidades = useMemo(
        () => [
            'Todas',
            ...Array.from(
                new Set(
                    productos
                        .map((t) => t.capacidadOz)
                        .filter((value): value is number => value !== null)
                        .map(String)
                )
            ),
        ],
        [productos]
    );
    const colores = useMemo(() => {
        const lista = productos.flatMap((t) => t.color)
            .map((c) => c.trim())
            .filter(Boolean);
        return ['Todos', ...Array.from(new Set(lista))];
    }, [productos]);

    const hayFiltrosActivos =
        busqueda.trim() !== '' ||
        marca !== 'Todas' ||
        capacidad !== 'Todas' ||
        color !== 'Todos' ||
        soloLimitados;

    const limpiarFiltros = () => {
        setBusqueda('');
        setMarca('Todas');
        setCapacidad('Todas');
        setColor('Todos');
        setSoloLimitados(false);
    };

    const filtrados = useMemo(() => {
        const termino = normalizarTexto(busqueda);

        return productos.filter((item) => {
            const coloresLimpiados = item.color.map((c) => c.trim()).filter(Boolean);
            const textoProducto = normalizarTexto(
                `${item.nombre} ${item.marca} ${item.material ?? ''} ${coloresLimpiados.join(' ')} ${item.capacidadOz ?? ''} oz`
            );
            const okBusqueda = !termino || textoProducto.includes(termino);
            const okMarca = marca === 'Todas' || item.marca === marca;
            const okCapacidad =
                capacidad === 'Todas' || String(item.capacidadOz) === capacidad;
            const okColor = color === 'Todos' || coloresLimpiados.includes(color);
            const okLimitado = !soloLimitados || item.edicionLimitada;

            return okBusqueda && okMarca && okCapacidad && okColor && okLimitado;
        });
    }, [productos, busqueda, marca, capacidad, color, soloLimitados]);

    const formatPrecio = (precio: number) =>
        `$${precio.toLocaleString('es-MX')}`;

    return (
        <div className="termos-page" id="termos">
            <header className="termos-hero">
                <div className="termos-hero-inner">
                    <nav className="termos-breadcrumb" aria-label="Ruta de navegación">
                        <Link to="/">Inicio</Link>
                        <span aria-hidden="true">/</span>
                        <span>Catálogos</span>
                        <span aria-hidden="true">/</span>
                        <span aria-current="page">Termos</span>
                    </nav>

                    <div className="termos-hero-top">
                        <h1 className="termos-title">Termos</h1>
                        <span className="termos-index">01 / STANLEY Y OWALA</span>
                    </div>
                    <p className="termos-subtitle">
                        Hidrátate a tu ritmo. Explora modelos y materiales disponibles.
                    </p>
                </div>
            </header>

            <main className="termos-main">
                <div className="termos-filters-bar">
                    <div className="termos-filters-left">
                        <div className="termos-search-box">
                            <input
                                type="search"
                                className="termos-search-input"
                                value={busqueda}
                                onChange={(e) => setBusqueda(e.target.value)}
                                placeholder="Buscar termo, marca o capacidad..."
                                aria-label="Buscar termos por texto"
                            />
                            {busqueda && (
                                <button
                                    type="button"
                                    className="termos-search-clear"
                                    onClick={() => setBusqueda('')}
                                    aria-label="Borrar búsqueda"
                                >
                                    ×
                                </button>
                            )}
                        </div>

                        <span className="termos-filter-label">Filtrar por</span>

                        <select
                            className="termos-select"
                            value={marca}
                            onChange={(e) => setMarca(e.target.value)}
                            aria-label="Filtrar por marca"
                        >
                            {marcas.map((m) => (
                                <option key={m} value={m}>
                                    {m === 'Todas' ? 'Marca' : m}
                                </option>
                            ))}
                        </select>

                        <select
                            className="termos-select"
                            value={capacidad}
                            onChange={(e) => setCapacidad(e.target.value)}
                            aria-label="Filtrar por capacidad"
                        >
                            {capacidades.map((c) => (
                                <option key={c} value={c}>
                                    {c === 'Todas' ? 'Capacidad (oz)' : `${c} oz`}
                                </option>
                            ))}
                        </select>

                        <select
                            className="termos-select"
                            value={color}
                            onChange={(e) => setColor(e.target.value)}
                            aria-label="Filtrar por color"
                            disabled={colores.length === 1}
                        >
                            {colores.map((col) => (
                                <option key={col} value={col}>
                                    {col === 'Todos' ? 'Color' : col}
                                </option>
                            ))}
                        </select>

                        <button
                            type="button"
                            className={`termos-chip-btn ${soloLimitados ? 'is-active' : ''}`}
                            onClick={() => setSoloLimitados((prev) => !prev)}
                        >
                            Solo limitados
                        </button>

                        {hayFiltrosActivos && (
                            <button
                                type="button"
                                className="termos-clear-btn"
                                onClick={limpiarFiltros}
                            >
                                Limpiar filtros
                            </button>
                        )}
                    </div>

                    <span className="termos-count">
                        {cargando ? 'Cargando...' : `${filtrados.length} ${filtrados.length === 1 ? 'producto' : 'productos'}`}
                    </span>
                </div>

                {error ? (
                    <div role="alert" className='empty'>
                        <p>No se pudo cargar el catálogo: {error}</p>
                        <button type="button" className='termos-clear-btn' onClick={() => setIntento((value) => value + 1)}>
                            Reintentar
                        </button>
                    </div>
                ) : cargando ? (
                    <p role="status" className='empty'>Cargando termos disponibles...</p>
                ) : filtrados.length === 0 ? (
                    <Notfound limpiarFiltros={limpiarFiltros} />
                ) : (
                    <div className="termos-grid">
                        {filtrados.map((item) => {
                            const etiquetasColor = item.color
                                .map((c) => c.trim())
                                .filter(Boolean);

                            return (
                                <Link key={item.id} to={`/products/${item.id}`} className="termo-card">
                                    <div className="termo-media">
                                        {item.edicionLimitada && (
                                            <span className="termo-badge termo-badge--limited">
                                                Limitado
                                            </span>
                                        )}
                                        <img
                                            src={item.imagen}
                                            alt={item.alt}
                                            className="termo-image"
                                        />
                                    </div>

                                    <div className="termo-body">
                                        <span className="termo-oz">
                                            {item.capacidadOz ? `${item.capacidadOz} OZ` : 'CAPACIDAD NO INDICADA'}
                                        </span>
                                        <div className="termo-row">
                                            <h3 className="termo-name">{item.nombre}</h3>
                                            <span className="termo-price">
                                                {formatPrecio(item.precio)}
                                            </span>
                                        </div>
                                        <div className="termo-row termo-bottom-row">
                                            {etiquetasColor.length > 0 ? (
                                                <div className="termo-color-wrapper">
                                                    <span className="termo-color-dots">
                                                        {item.colorHex.map((hex, index) => (
                                                            <span
                                                                key={`${item.id}-${hex}-${index}`}
                                                                className="termo-color-dot"
                                                                style={{ backgroundColor: hex }}
                                                            />
                                                        ))}
                                                    </span>
                                                    <span className="termo-color-tooltip" role="tooltip">
                                                        {etiquetasColor.join(' / ')}
                                                    </span>
                                                </div>
                                            ) : (
                                                <span className="termo-color">
                                                    {item.material ?? 'Material no indicado'}
                                                </span>
                                            )}

                                            <span className="termo-link">
                                                Ver producto <span aria-hidden="true">↗</span>
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                )}
            </main>
        </div>
    );
}

export default Termos;
