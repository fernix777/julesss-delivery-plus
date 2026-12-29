import React, { useState } from 'react';
import { FlaskConical, Store } from 'lucide-react';
import { BrandLogo } from '../BrandLogo';
import { ComercioHome } from './ComercioHome';
import { ClimaPanel } from './ClimaPanel';
import { ComercioMapa } from './ComercioMapa';
import { AvisosComercio } from './AvisosComercio';
import {
  AVISOS_MUESTRA,
  CLIMAS_MUESTRA,
  COMERCIO_MUESTRA,
  REPARTIDORES_MUESTRA,
  TURNOS_MUESTRA,
  UBICACION_COMERCIO_MUESTRA,
  type CondicionClima,
} from './datosMuestraComercio';
import type { Turno } from '../../types';

const CONDICIONES: { id: CondicionClima; label: string }[] = [
  { id: 'despejado', label: 'Despejado' },
  { id: 'nublado', label: 'Nublado' },
  { id: 'lluvia', label: 'Lluvia' },
  { id: 'tormenta', label: 'Tormenta' },
];

const SECCIONES = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#mis-guardias', label: 'Mis guardias' },
  { href: '#mapa', label: 'Mapa' },
  { href: '#avisos', label: 'Avisos' },
];

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-brand focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]';

// Vista previa aislada (solo modo desarrollo) con DATOS DE MUESTRA. No usa autenticación, API ni base de datos.
export default function ComercioPreview() {
  const [turnos, setTurnos] = useState<Turno[]>(TURNOS_MUESTRA);
  const [shiftHours, setShiftHours] = useState('20:00 - 00:00');
  const [shiftPriceInput, setShiftPriceInput] = useState('15000');
  const [condicion, setCondicion] = useState<CondicionClima>('despejado');
  const clima = CLIMAS_MUESTRA[condicion];
  const multiplier = clima.multiplicador;

  const publicarMuestra = () => {
    const total = Math.round(parseFloat(shiftPriceInput) * multiplier);
    setTurnos((prev) => [
      {
        id: Date.now(),
        comercio_nombre: COMERCIO_MUESTRA.nombre,
        direccion: 'Honduras 5600, Palermo',
        fecha: 'Hoy',
        horario: shiftHours,
        monto_total: total,
        monto_repartidor: Math.round(total * 0.8),
        monto_plataforma: Math.round(total * 0.2),
        estado: 'disponible',
      },
      ...prev,
    ]);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] font-sans text-white">
      <div className="sticky top-0 z-[1100] border-b border-yellow-alert/30 bg-[#1A1500] px-4 py-2 text-xs font-semibold text-yellow-alert sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <p role="note" className="flex items-center gap-2">
            <FlaskConical className="h-4 w-4 shrink-0" aria-hidden="true" />
            Vista previa — datos de muestra. Nada de lo que hagas acá se guarda.
          </p>
          <label className="flex items-center gap-2">
            Clima de muestra
            <select
              value={condicion}
              onChange={(e) => setCondicion(e.target.value as CondicionClima)}
              className={`min-h-8 rounded-md border border-yellow-alert/40 bg-black px-2 text-xs text-yellow-alert ${focusRing}`}
            >
              {CONDICIONES.map((c) => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <header className="border-b border-gray-brand px-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3 lg:flex-nowrap lg:py-0">
          <a href="#inicio" className={`flex min-h-11 items-center gap-3 rounded-lg ${focusRing}`}>
            <BrandLogo variant="main" size="sm" />
            <span className="font-display text-base font-bold">
              Delivery<span className="text-blue-brand">Plus</span>
            </span>
            <span className="hidden border-l border-gray-brand pl-3 text-sm font-semibold text-gray-300 sm:inline">Comercio</span>
          </a>

          <div className="hidden items-center gap-2 rounded-lg border border-gray-brand px-3 py-1.5 text-sm text-gray-200 sm:flex lg:order-last">
            <Store className="h-4 w-4 text-blue-brand" aria-hidden="true" />
            {COMERCIO_MUESTRA.nombre}
          </div>

          <nav aria-label="Secciones del comercio" className="-mx-4 w-[calc(100%+2rem)] overflow-x-auto px-4 [scrollbar-width:none] sm:-mx-6 sm:w-[calc(100%+3rem)] sm:px-6 lg:mx-0 lg:w-auto lg:flex-1 lg:px-0">
            <ul className="flex gap-1">
              {SECCIONES.map((sec, i) => (
                <li key={sec.href}>
                  <a
                    href={sec.href}
                    aria-current={i === 0 ? 'page' : undefined}
                    className={`flex min-h-11 items-center whitespace-nowrap border-b-2 px-3 text-sm font-semibold transition-colors ${focusRing} ${
                      i === 0 ? 'border-blue-brand text-white' : 'border-transparent text-gray-300 hover:text-white'
                    }`}
                  >
                    {sec.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="inicio" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-6 sm:px-6 sm:py-8">
        <ComercioHome
          comercioNombre={COMERCIO_MUESTRA.nombre}
          comercioZona={COMERCIO_MUESTRA.zona}
          turnos={turnos}
          shiftHours={shiftHours}
          onShiftHoursChange={setShiftHours}
          shiftPriceInput={shiftPriceInput}
          onShiftPriceChange={setShiftPriceInput}
          multiplier={multiplier}
          onPublish={publicarMuestra}
          resumen={<ClimaPanel clima={clima} zona={COMERCIO_MUESTRA.zona} />}
          mapa={
            <ComercioMapa
              comercioNombre={COMERCIO_MUESTRA.nombre}
              ubicacion={UBICACION_COMERCIO_MUESTRA}
              repartidores={REPARTIDORES_MUESTRA}
            />
          }
          lateral={<AvisosComercio avisos={AVISOS_MUESTRA} />}
        />
      </main>
    </div>
  );
}
