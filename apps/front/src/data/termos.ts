import Demo from '../assets/images/Gemini_Generated_Image.jpeg';

export interface Termo {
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
  descripcion?: string;
  imagenDetalle?: string;
  detalleTitulo?: string;
}

export const TERMOS_MOCK: Termo[] = [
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
    descripcion:
      'Termo de acero inoxidable con asa y popote. Un formato de 40 oz para acompañarte durante el turno.',
    imagenDetalle: Demo,
    detalleTitulo: 'Acabado y materiales',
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
    descripcion:
      'Botella térmica con boquilla dual para beber con popote o sorbo directo sin derrames.',
    imagenDetalle: Demo,
    detalleTitulo: 'Acabado y materiales',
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
    descripcion:
      'Tapa abatible con popote plegable y aislamiento al vacío para mantener el frío por horas.',
    imagenDetalle: Demo,
    detalleTitulo: 'Acabado y materiales',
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
    descripcion:
      'Edición compacta de 20 oz pensada para llevar en mochila o cangurera sin peso extra.',
    imagenDetalle: Demo,
    detalleTitulo: 'Acabado y materiales',
  },
  {
    id: 5,
    marca: 'Silvia',
    nombre: 'Silvia Fooster Edition',
    capacidadOz: 20,
    color: ['Rojo amoroso', 'Verde pastoso', 'Morado', 'Naranja Calabaza'],
    colorHex: ['#c71c13', '#87c571','#741c76', '#d7a819'],
    precio: 500,
    edicionLimitada: true,
    imagen: Demo,
    alt: 'Silvia Fooster Edition',
    descripcion:
      'Edición compacta de 20 oz con muchisisisisisisiisismo amor.',
    imagenDetalle: Demo,
    detalleTitulo: 'Acabado y materiales',
  },
];
