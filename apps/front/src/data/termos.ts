import Demo from '../assets/images/Gemini_Generated_Image.jpeg';
import type { ApiProducto } from '../api';

export interface Termo {
  id: number;
  marca: string;
  nombre: string;
  capacidadOz: number | null;
  color: string[];
  colorHex: string[];
  precio: number;
  edicionLimitada: boolean;
  imagen: string;
  alt: string;
  descripcion?: string;
  material: string | null;
  stock: number;
  enExistencia: boolean;
  origenTabla: string;
}

export function adaptarTermo(producto: ApiProducto): Termo {
  const capacidadMl = producto.capacidad_ml === null || producto.capacidad_ml === undefined
    ? null
    : Number(producto.capacidad_ml);
  const capacidadOz = capacidadMl && capacidadMl > 0
    ? Math.round(capacidadMl / 29.5735)
    : null;
  const marca = producto.marca?.trim() || producto.nombre.trim().split(/\s+/, 1)[0];
  const color = producto.color?.trim() ? [producto.color.trim()] : [];

  return {
    id: Number(producto.id),
    marca,
    nombre: producto.nombre,
    capacidadOz,
    color,
    colorHex: [],
    precio: Number(producto.precio),
    edicionLimitada: producto.edicion_limitada,
    imagen: producto.imagen_url?.trim() || Demo,
    alt: producto.nombre,
    descripcion: producto.descripcion ?? undefined,
    material: producto.material?.trim() || null,
    stock: Number(producto.stock),
    enExistencia: producto.en_existencia,
    origenTabla: producto.origen_tabla,
  };
}
