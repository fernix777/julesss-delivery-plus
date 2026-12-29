import React from 'react';
import { MapContainer, Marker, TileLayer, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import type { RepartidorEnMapa } from './datosMuestraComercio';

const pin = (color: string, borde: string) =>
  new L.DivIcon({
    html: `<span style="display:block;width:18px;height:18px;border-radius:999px;background:${color};border:3px solid ${borde};box-shadow:0 1px 4px rgba(0,0,0,.6)"></span>`,
    className: 'dp-pin',
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });

const PIN_COMERCIO = pin('#276EF1', '#FFFFFF');
const PIN_ESTADO: Record<RepartidorEnMapa['estado'], L.DivIcon> = {
  en_progreso: pin('#FFC107', '#0A0A0A'),
  confirmado: pin('#93C5FD', '#0A0A0A'),
};

const ETIQUETA: Record<RepartidorEnMapa['estado'], string> = {
  en_progreso: 'En curso',
  confirmado: 'Repartidor asignado',
};

export interface ComercioMapaProps {
  comercioNombre: string;
  ubicacion: { lat: number; lng: number };
  repartidores: RepartidorEnMapa[];
}

export const ComercioMapa: React.FC<ComercioMapaProps> = ({ comercioNombre, ubicacion, repartidores }) => (
  <section id="mapa" aria-labelledby="mapa-title" className="scroll-mt-20 space-y-4 rounded-2xl border border-gray-brand bg-[#111111] p-4 sm:p-5">
    <div className="flex items-baseline justify-between gap-3">
      <h3 id="mapa-title" className="text-base font-extrabold text-white">Mapa de tu zona</h3>
      <span className="text-xs text-gray-400">{repartidores.length} repartidores vinculados</span>
    </div>

    <div className="relative z-0 h-64 overflow-hidden rounded-xl border border-gray-brand sm:h-80">
      <MapContainer
        bounds={L.latLngBounds([[ubicacion.lat, ubicacion.lng], ...repartidores.map((r) => [r.lat, r.lng] as [number, number])])}
        boundsOptions={{ padding: [32, 32], maxZoom: 16 }}
        scrollWheelZoom={false}
        className="h-full w-full"
        style={{ background: '#0A0A0A' }}
      >
        <TileLayer
          className="dp-tiles"
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        <Marker position={[ubicacion.lat, ubicacion.lng]} icon={PIN_COMERCIO} title={comercioNombre}>
          <Tooltip direction="top" offset={[0, -10]}>{comercioNombre}</Tooltip>
        </Marker>
        {repartidores.map((r) => (
          <Marker key={r.id} position={[r.lat, r.lng]} icon={PIN_ESTADO[r.estado]} title={r.nombre}>
            <Tooltip direction="top" offset={[0, -10]}>{r.nombre} · {ETIQUETA[r.estado]}</Tooltip>
          </Marker>
        ))}
      </MapContainer>
    </div>

    <ul className="space-y-2 text-sm" aria-label="Referencias del mapa">
      <li className="flex items-center gap-2.5 text-gray-300">
        <span className="h-3 w-3 shrink-0 rounded-full border-2 border-white bg-blue-brand" aria-hidden="true" />
        <span className="font-semibold text-white">{comercioNombre}</span>
        <span className="text-gray-400">· tu local</span>
      </li>
      {repartidores.map((r) => (
        <li key={r.id} className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-gray-300">
          <span className={`h-3 w-3 shrink-0 rounded-full ${r.estado === 'en_progreso' ? 'bg-yellow-alert' : 'bg-blue-300'}`} aria-hidden="true" />
          <span className="font-semibold text-white">{r.nombre}</span>
          <span className="basis-full pl-5.5 text-gray-400 sm:basis-auto sm:pl-0">{ETIQUETA[r.estado]} · {r.detalle}</span>
        </li>
      ))}
    </ul>

    <style>{`
      .dp-pin { background: transparent !important; border: none !important; }
      .dp-tiles { filter: invert(1) hue-rotate(180deg) brightness(1.1) contrast(0.85) saturate(0.6); }
      .leaflet-container .leaflet-control-attribution { background: rgba(10,10,10,.85); color: #D1D5DB; }
      .leaflet-container .leaflet-control-attribution a { color: #93C5FD; }
    `}</style>
  </section>
);
