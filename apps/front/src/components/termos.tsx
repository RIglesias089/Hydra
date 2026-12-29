import { useMemo, useState } from 'react';
import '../style/termos.css';
import Demo from '../assets/images/Gemini_Generated_Image.jpeg';
import Notfound from './notfound.tsx';
import { Link } from 'react-router-dom';

interface Termo {
    id: number;
    marca: string;
    nombre: string;
    capacidadOz: number;
    color: string[];
    colorHex: string[];
    precio: number;
    edicionLimitada: boolean;
    imagen: string;
    alt: string;
}

const TERMOS_MOCK: Termo[] = [
    {
        id: 1,
        marca: 'Stanley',
        nombre: 'Stanley Quencher H2.0',
        capacidadOz: 40,
        color: ['Rosa cuarzo'],
        colorHex: ['#cfa5a8'],
        precio: 1450,
        edicionLimitada: true,
        imagen: Demo,
        alt: 'Stanley Quencher H2.0 Rosa cuarzo',
    },
    {
        id: 2,
        marca: 'Owala',
        nombre: 'Owala FreeSip',
        capacidadOz: 24,
        color: ['Crema'],
        colorHex: ['#d9ccb2'],
        precio: 1190,
        edicionLimitada: false,
        imagen: Demo,
        alt: 'Owala FreeSip Crema',
    },
    {
        id: 3,
        marca: 'Stanley',
        nombre: 'Stanley IceFlow Flip Straw',
        capacidadOz: 30,
        color: ['Azul glaciar'],
        colorHex: ['#9cb7c9'],
        precio: 1320,
        edicionLimitada: true,
        imagen: Demo,
        alt: 'Stanley IceFlow Azul glaciar',
    },
    {
        id: 4,
        marca: 'Owala',
        nombre: 'Owala IceNugget Chicken',
        capacidadOz: 20,
        color: ['Azul Bonito', 'Verde raroso'],
        colorHex: ['#0b456b', '#256b0b'],
        precio: 500,
        edicionLimitada: true,
        imagen: Demo,
        alt: 'Owala IceNugget Chicken',
    },
];

const normalizarTexto = (texto: string) =>
    texto
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();

function Termos() {
    const [busqueda, setBusqueda] = useState('');
    const [marca, setMarca] = useState('Todas');
    const [capacidad, setCapacidad] = useState('Todas');
    const [color, setColor] = useState('Todos');
    const [soloLimitados, setSoloLimitados] = useState(false);

    const marcas = useMemo(
        () => ['Todas', ...Array.from(new Set(TERMOS_MOCK.map((t) => t.marca)))],
        []
    );
    const capacidades = useMemo(
        () => [
            'Todas',
            ...Array.from(new Set(TERMOS_MOCK.map((t) => String(t.capacidadOz)))),
        ],
        []
    );
    const colores = useMemo(() => {
        const lista = TERMOS_MOCK.flatMap((t) => t.color)
            .map((c) => c.trim())
            .filter(Boolean);
        return ['Todos', ...Array.from(new Set(lista))];
    }, []);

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

        return TERMOS_MOCK.filter((item) => {
            const coloresLimpiados = item.color.map((c) => c.trim()).filter(Boolean);
            const textoProducto = normalizarTexto(
                `${item.nombre} ${item.marca} ${coloresLimpiados.join(' ')} ${item.capacidadOz} oz`
            );
            const okBusqueda = !termino || textoProducto.includes(termino);
            const okMarca = marca === 'Todas' || item.marca === marca;
            const okCapacidad =
                capacidad === 'Todas' || String(item.capacidadOz) === capacidad;
            const okColor = color === 'Todos' || coloresLimpiados.includes(color);
            const okLimitado = !soloLimitados || item.edicionLimitada;

            return okBusqueda && okMarca && okCapacidad && okColor && okLimitado;
        });
    }, [busqueda, marca, capacidad, color, soloLimitados]);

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
                        Hidrátate a tu ritmo. Explora colores de temporada y favoritos
                        permanentes.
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
                                placeholder="Buscar termo, color o oz..."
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
                        {filtrados.length}{' '}
                        {filtrados.length === 1 ? 'producto' : 'productos'}
                    </span>
                </div>

                {filtrados.length === 0 ? (
                    <Notfound limpiarFiltros={limpiarFiltros}/>
                ) : (
                    <div className="termos-grid">
                        {filtrados.map((item) => {
                            const etiquetasColor = item.color
                                .map((c) => c.trim())
                                .filter(Boolean);

                            return (
                                <article key={item.id} className="termo-card">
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
                                        <span className="termo-oz">{item.capacidadOz} OZ</span>
                                        <div className="termo-row">
                                            <h3 className="termo-name">{item.nombre}</h3>
                                            <span className="termo-price">
                                                {formatPrecio(item.precio)}
                                            </span>
                                        </div>
                                        <div className="termo-row termo-bottom-row">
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
                                                    {etiquetasColor.length > 0 ? etiquetasColor.join(' / ') : 'Multicolor'}
                                                </span>
                                            </div>
                                            <a href={`#termo-${item.id}`} className="termo-link">
                                                Ver producto <span aria-hidden="true">↗</span>
                                            </a>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </main>
        </div>
    );
}

export default Termos;
