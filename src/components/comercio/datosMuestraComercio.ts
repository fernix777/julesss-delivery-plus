// DATOS DE MUESTRA — solo para la vista previa /preview/comercio (modo desarrollo).
// No representan información real ni deben usarse en flujos de producción.
import type { Turno } from '../../types';

export const COMERCIO_MUESTRA = {
  nombre: 'Comercio de muestra',
  zona: 'Palermo, CABA',
};

export const TURNOS_MUESTRA: Turno[] = [
  {
    id: 9001,
    comercio_nombre: COMERCIO_MUESTRA.nombre,
    direccion: 'Honduras 5600, Palermo',
    fecha: 'Hoy',
    horario: '20:00 - 00:00',
    monto_total: 18000,
    monto_repartidor: 14400,
    monto_plataforma: 3600,
    estado: 'disponible',
  },
  {
    id: 9002,
    comercio_nombre: COMERCIO_MUESTRA.nombre,
    direccion: 'Honduras 5600, Palermo',
    fecha: 'Hoy',
    horario: '12:00 - 16:00',
    monto_total: 15000,
    monto_repartidor: 12000,
    monto_plataforma: 3000,
    estado: 'en_progreso',
  },
  {
    id: 9003,
    comercio_nombre: COMERCIO_MUESTRA.nombre,
    direccion: 'Honduras 5600, Palermo',
    fecha: 'Mañana',
    horario: '20:00 - 00:00',
    monto_total: 18000,
    monto_repartidor: 14400,
    monto_plataforma: 3600,
    estado: 'confirmado',
  },
  {
    id: 9004,
    comercio_nombre: COMERCIO_MUESTRA.nombre,
    direccion: 'Honduras 5600, Palermo',
    fecha: 'Mañana',
    horario: '12:00 - 16:00',
    monto_total: 15000,
    monto_repartidor: 12000,
    monto_plataforma: 3000,
    estado: 'disponible',
  },
  {
    id: 9005,
    comercio_nombre: COMERCIO_MUESTRA.nombre,
    direccion: 'Honduras 5600, Palermo',
    fecha: 'Ayer',
    horario: '20:00 - 00:00',
    monto_total: 16000,
    monto_repartidor: 12800,
    monto_plataforma: 3200,
    estado: 'completado',
  },
];

export const UBICACION_COMERCIO_MUESTRA = { lat: -34.5807, lng: -58.4329 };

export type CondicionClima = 'despejado' | 'nublado' | 'lluvia' | 'tormenta';

export interface ClimaMuestra {
  condicion: CondicionClima;
  temperatura: number;
  lluvia: string;
  viento: string;
  impactoEta: string;
  multiplicador: number;
}

// Valores de muestra tomados de los multiplicadores que usa hoy la app (App.tsx → handleWeatherChange).
export const CLIMAS_MUESTRA: Record<CondicionClima, ClimaMuestra> = {
  despejado: { condicion: 'despejado', temperatura: 22, lluvia: '5%', viento: '12 km/h', impactoEta: 'Sin demoras', multiplicador: 1 },
  nublado: { condicion: 'nublado', temperatura: 18, lluvia: '30%', viento: '18 km/h', impactoEta: 'Sin demoras', multiplicador: 1.05 },
  lluvia: { condicion: 'lluvia', temperatura: 14, lluvia: '85%', viento: '25 km/h', impactoEta: '+6 min por entrega', multiplicador: 1.25 },
  tormenta: { condicion: 'tormenta', temperatura: 11, lluvia: '95%', viento: '45 km/h', impactoEta: '+12 min por entrega', multiplicador: 1.4 },
};

export interface RepartidorEnMapa {
  id: string;
  nombre: string;
  lat: number;
  lng: number;
  estado: 'confirmado' | 'en_progreso';
  detalle: string;
}

export const REPARTIDORES_MUESTRA: RepartidorEnMapa[] = [
  { id: 'r-muestra-1', nombre: 'Repartidor de muestra A', lat: -34.5852, lng: -58.4268, estado: 'en_progreso', detalle: 'Guardia 12:00 - 16:00 · en camino' },
  { id: 'r-muestra-2', nombre: 'Repartidor de muestra B', lat: -34.5768, lng: -58.4401, estado: 'confirmado', detalle: 'Guardia de mañana 20:00 - 00:00' },
];

export interface AvisoMuestra {
  id: number;
  titulo: string;
  detalle: string;
  hace: string;
}

export const AVISOS_MUESTRA: AvisoMuestra[] = [
  { id: 1, titulo: 'Guardia en curso', detalle: 'El repartidor de muestra A inició la guardia de 12:00 a 16:00.', hace: 'Hace 5 min' },
  { id: 2, titulo: 'Repartidor asignado', detalle: 'La guardia de mañana 20:00 a 00:00 ya tiene repartidor.', hace: 'Hace 40 min' },
  { id: 3, titulo: 'Guardia completada', detalle: 'Se cerró la guardia de ayer 20:00 a 00:00.', hace: 'Ayer' },
];
