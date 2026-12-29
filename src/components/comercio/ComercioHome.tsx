import React, { useMemo, useRef, useState } from 'react';
import { CalendarClock, MapPin, Plus, Store, X } from 'lucide-react';
import type { Turno } from '../../types';

type EstadoTurno = Turno['estado'];
type Filtro = 'todas' | EstadoTurno;

const ESTADOS: Record<EstadoTurno, { label: string; chip: string; dot: string }> = {
  disponible: {
    label: 'Buscando repartidor',
    chip: 'bg-white/5 text-gray-300 border-white/10',
    dot: 'bg-gray-400',
  },
  confirmado: {
    label: 'Repartidor asignado',
    chip: 'bg-blue-brand/10 text-blue-300 border-blue-brand/30',
    dot: 'bg-blue-brand',
  },
  en_progreso: {
    label: 'En curso',
    chip: 'bg-yellow-alert/10 text-yellow-alert border-yellow-alert/30',
    dot: 'bg-yellow-alert',
  },
  completado: {
    label: 'Completada',
    chip: 'bg-green-success/10 text-green-success border-green-success/30',
    dot: 'bg-green-success',
  },
};

const ORDEN_ESTADOS: EstadoTurno[] = ['disponible', 'confirmado', 'en_progreso', 'completado'];

const HORARIOS = [
  { value: '12:00 - 16:00', label: 'Almuerzo · 12:00 a 16:00' },
  { value: '20:00 - 00:00', label: 'Cena · 20:00 a 00:00' },
];

const pesos = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
});

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-brand focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]';

export interface ComercioHomeProps {
  comercioNombre: string;
  comercioZona: string;
  turnos: Turno[];
  shiftHours: string;
  onShiftHoursChange: (value: string) => void;
  shiftPriceInput: string;
  onShiftPriceChange: (value: string) => void;
  multiplier: number;
  onPublish: () => void;
  resumen?: React.ReactNode;
  mapa?: React.ReactNode;
  lateral?: React.ReactNode;
}

export const ComercioHome: React.FC<ComercioHomeProps> = ({
  comercioNombre,
  comercioZona,
  turnos,
  shiftHours,
  onShiftHoursChange,
  shiftPriceInput,
  onShiftPriceChange,
  multiplier,
  onPublish,
  resumen,
  mapa,
  lateral,
}) => {
  const [filtro, setFiltro] = useState<Filtro>('todas');
  const [formAbierto, setFormAbierto] = useState(false);
  const horarioRef = useRef<HTMLSelectElement>(null);

  const conteo = useMemo(() => {
    const base: Record<EstadoTurno, number> = { disponible: 0, confirmado: 0, en_progreso: 0, completado: 0 };
    turnos.forEach((t) => { base[t.estado] += 1; });
    return base;
  }, [turnos]);

  const visibles = filtro === 'todas' ? turnos : turnos.filter((t) => t.estado === filtro);

  const base = parseFloat(shiftPriceInput || '0');
  const total = Number.isFinite(base) && base > 0 ? Math.round(base * multiplier) : 0;
  const baseRedondeada = Number.isFinite(base) && base > 0 ? Math.round(base) : 0;
  const ajusteClima = total - baseRedondeada;
  const porcentajeClima = Math.round((multiplier - 1) * 100);
  const parteRepartidor = Math.round(total * 0.8);
  const partePlataforma = Math.round(total * 0.2);

  const abrirFormulario = () => {
    setFormAbierto(true);
    requestAnimationFrame(() => horarioRef.current?.focus());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (total <= 0) return;
    onPublish();
    setFormAbierto(false);
    setFiltro('todas');
  };

  return (
    <section aria-labelledby="comercio-home-title" className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-brand bg-[#141414] text-blue-brand">
            <Store className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 id="comercio-home-title" className="text-xl font-extrabold text-white">{comercioNombre}</h2>
            <p className="text-sm text-gray-400">{comercioZona} · Guardias de 4 horas</p>
          </div>
        </div>
        {!formAbierto && (
          <button
            type="button"
            onClick={abrirFormulario}
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-brand px-4 text-sm font-bold text-white hover:bg-blue-600 lg:hidden ${focusRing}`}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Publicar guardia
          </button>
        )}
      </header>

      {resumen}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <div className="space-y-6 lg:col-start-1 lg:row-start-1">
        {mapa}
        <section id="mis-guardias" aria-labelledby="mis-guardias-title" className="scroll-mt-20 space-y-4 rounded-2xl border border-gray-brand bg-[#111111] p-4 sm:p-5">
          <div>
            <div className="flex items-baseline justify-between gap-3">
              <h3 id="mis-guardias-title" className="text-base font-extrabold text-white">Mis guardias</h3>
              <span className="text-xs text-gray-400">{turnos.length} en total</span>
            </div>
            <p className="mt-1 text-xs text-gray-400">Los importes son el total de cada guardia, con el ajuste por clima incluido.</p>
          </div>

          {turnos.length > 0 && (
            <div role="group" aria-label="Filtrar guardias por estado" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
              {(['todas', ...ORDEN_ESTADOS] as Filtro[]).map((f) => {
                const activo = filtro === f;
                const label = f === 'todas' ? 'Todas' : ESTADOS[f].label;
                const n = f === 'todas' ? turnos.length : conteo[f];
                return (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={activo}
                    onClick={() => setFiltro(f)}
                    className={`inline-flex min-h-9 shrink-0 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition-colors ${focusRing} ${
                      activo
                        ? 'border-blue-brand/50 bg-blue-brand/15 text-white'
                        : 'border-gray-brand bg-transparent text-gray-400 hover:text-white'
                    }`}
                  >
                    {label}
                    <span className={`tabular-nums ${activo ? 'text-blue-300' : 'text-gray-400'}`}>{n}</span>
                  </button>
                );
              })}
            </div>
          )}

          {turnos.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-gray-brand px-6 py-10 text-center">
              <CalendarClock className="h-6 w-6 text-gray-400" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-white">Todavía no publicaste guardias</p>
                <p className="mt-1 text-sm text-gray-400">Publicá un bloque de 4 horas y lo vas a ver acá con su estado.</p>
              </div>
              <button
                type="button"
                onClick={abrirFormulario}
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-blue-brand px-4 text-sm font-bold text-white hover:bg-blue-600 ${focusRing}`}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Publicar la primera
              </button>
            </div>
          ) : visibles.length === 0 ? (
            <p className="rounded-xl border border-dashed border-gray-brand px-4 py-8 text-center text-sm text-gray-400">
              No hay guardias en este estado.
            </p>
          ) : (
            <ul className="divide-y divide-gray-brand overflow-hidden rounded-xl border border-gray-brand">
              {visibles.map((t) => {
                const estado = ESTADOS[t.estado];
                return (
                  <li key={t.id} className="flex flex-col gap-3 bg-[#141414] p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 space-y-1">
                      <p className="text-sm font-bold text-white">
                        <span className="tabular-nums">{t.horario}</span>
                        <span className="font-medium text-gray-400"> · {t.fecha}</span>
                      </p>
                      <p className="flex items-center gap-1.5 truncate text-xs text-gray-400">
                        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {t.direccion}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${estado.chip}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${estado.dot}`} aria-hidden="true" />
                        {estado.label}
                      </span>
                      <span className="text-right">
                        <span className="block text-[11px] text-gray-400">Total</span>
                        <span className="text-sm font-bold tabular-nums text-white">{pesos.format(t.monto_total)}</span>
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
        </div>

        <div className="contents lg:col-start-2 lg:row-start-1 lg:block lg:space-y-6">
        <aside
          id="publicar"
          aria-labelledby="publicar-guardia-title"
          className={`${formAbierto ? 'block' : 'hidden'} order-first rounded-2xl border border-gray-brand bg-[#111111] p-4 sm:p-5 lg:block`}
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 id="publicar-guardia-title" className="text-base font-extrabold text-white">Publicar guardia</h3>
            <button
              type="button"
              onClick={() => setFormAbierto(false)}
              aria-label="Cerrar formulario"
              className={`flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 hover:text-white lg:hidden ${focusRing}`}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="guardia-horario" className="mb-1.5 block text-xs font-semibold text-gray-300">Horario (4 horas)</label>
              <select
                id="guardia-horario"
                ref={horarioRef}
                value={shiftHours}
                onChange={(e) => onShiftHoursChange(e.target.value)}
                className={`min-h-11 w-full rounded-xl border border-gray-800 bg-black px-3 text-sm text-white ${focusRing}`}
              >
                {HORARIOS.map((h) => (
                  <option key={h.value} value={h.value}>{h.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="guardia-presupuesto" className="mb-1.5 block text-xs font-semibold text-gray-300">Presupuesto base (ARS)</label>
              <input
                id="guardia-presupuesto"
                type="number"
                inputMode="numeric"
                min={0}
                step={500}
                value={shiftPriceInput}
                onChange={(e) => onShiftPriceChange(e.target.value)}
                className={`min-h-11 w-full rounded-xl border border-gray-800 bg-black px-3 text-sm tabular-nums text-white ${focusRing}`}
              />
            </div>

            <dl className="space-y-2 rounded-xl border border-gray-brand bg-black/40 p-3 text-sm">
              <div className="flex justify-between text-gray-300">
                <dt>Presupuesto base</dt>
                <dd className="tabular-nums">{pesos.format(baseRedondeada)}</dd>
              </div>
              {multiplier !== 1 && (
                <div className="flex justify-between text-yellow-alert">
                  <dt>Ajuste por clima (+{porcentajeClima}%)</dt>
                  <dd className="tabular-nums">+ {pesos.format(ajusteClima)}</dd>
                </div>
              )}
              <div className="flex justify-between border-t border-gray-brand pt-2 font-bold text-white">
                <dt>Total a pagar</dt>
                <dd className="tabular-nums">{pesos.format(total)}</dd>
              </div>
              <div className="flex justify-between pt-1 text-xs text-gray-400">
                <dt>Recibe el repartidor (80%)</dt>
                <dd className="tabular-nums">{pesos.format(parteRepartidor)}</dd>
              </div>
              <div className="flex justify-between text-xs text-gray-400">
                <dt>Comisión de la plataforma (20%)</dt>
                <dd className="tabular-nums">{pesos.format(partePlataforma)}</dd>
              </div>
            </dl>

            <button
              type="submit"
              disabled={total <= 0}
              className={`min-h-11 w-full rounded-xl bg-blue-brand px-4 text-sm font-bold text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`}
            >
              Publicar guardia
            </button>
          </form>
        </aside>

        {lateral && <div className="space-y-6">{lateral}</div>}
        </div>
      </div>
    </section>
  );
};
