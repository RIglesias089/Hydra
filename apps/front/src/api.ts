const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:4000/api')
  .replace(/\/+$/, '');

interface ApiResponse<T> {
  ok: boolean;
  data: T;
  error?: string;
  mensaje?: string;
}

export interface ApiProducto {
  id: number | string;
  nombre: string;
  descripcion: string | null;
  stock: number;
  imagen_url: string | null;
  edicion_limitada: boolean;
  precio: number | string;
  en_existencia: boolean;
  origen_tabla: string;
  capacidad_ml?: number | string | null;
  material?: string | null;
  marca?: string | null;
  color?: string | null;
}

export interface ApiResena {
  id: number | string;
  calificacion: number;
  objetivo_nombre: string;
  comentario: string;
}

export interface CrearReserva {
  cliente_nombre: string;
  cliente_apellido: string;
  cliente_correo: string;
  cliente_telefono?: string;
  items: Array<{
    producto_id: number;
    origen_tabla: string;
    cantidad: number;
  }>;
}

export interface ReservaCreada {
  codigo_reserva: string;
  estado: string;
  subtotal: string;
}

async function request<T>(
  path: string,
  init?: RequestInit,
): Promise<ApiResponse<T>> {
  const headers = new Headers(init?.headers);
  headers.set('Accept', 'application/json');
  if (init?.body) headers.set('Content-Type', 'application/json');

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
  });

  const result = (await response.json()) as ApiResponse<T>;
  if (!response.ok || !result.ok) {
    throw new Error(result.error || `La API respondió con estado ${response.status}`);
  }

  return result;
}

export async function listarProductos(
  query: string,
  signal?: AbortSignal,
): Promise<ApiProducto[]> {
  const result = await request<ApiProducto[]>(`/productos?${query}`, { signal });
  return result.data;
}

export async function obtenerProducto(
  id: string,
  signal?: AbortSignal,
): Promise<ApiProducto> {
  const result = await request<ApiProducto>(`/productos/${encodeURIComponent(id)}`, {
    signal,
  });
  return result.data;
}

export async function listarResenas(signal?: AbortSignal): Promise<ApiResena[]> {
  const result = await request<ApiResena[]>('/resenas?limite=10', { signal });
  return result.data;
}

export async function crearReserva(
  reserva: CrearReserva,
): Promise<ReservaCreada> {
  const result = await request<ReservaCreada>('/reservas', {
    method: 'POST',
    body: JSON.stringify(reserva),
  });
  return result.data;
}
