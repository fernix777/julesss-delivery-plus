import React from 'react';
import { Cloud, CloudLightning, CloudRain, Sun } from 'lucide-react';
import type { ClimaMuestra, CondicionClima } from './datosMuestraComercio';

const ICONOS: Record<CondicionClima, React.ReactNode> = {
  despejado: <Sun className="h-4 w-4 text-orange-400" aria-hidden="true" />,
  nublado: <Cloud className="h-4 w-4 text-gray-300" aria-hidden="true" />,
  lluvia: <CloudRain className="h-4 w-4 text-blue-300" aria-hidden="true" />,
  tormenta: <CloudLightning className="h-4 w-4 text-yellow-alert" aria-hidden="true" />,
};

const NOMBRES: Record<CondicionClima, string> = {
  despejado: 'Despejado',
  nublado: 'Nublado',
  lluvia: 'Lluvia',
  tormenta: 'Tormenta',
};

export interface ClimaPanelProps {
  clima: ClimaMuestra;
  zona: string;
}

export const ClimaPanel: React.FC<ClimaPanelProps> = ({ clima, zona }) => {
  const conAjuste = clima.multiplicador !== 1;
  const porcentaje = Math.round((clima.multiplicador - 1) * 100);

  return (
    <section
      aria-label={`Clima en ${zona}`}
      className="flex flex-col gap-2 rounded-xl border border-gray-brand bg-[#111111] px-4 py-3 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6"
    >
      <p className="flex items-center gap-2 font-semibold text-white">
        {ICONOS[clima.condicion]}
        <span>
          {NOMBRES[clima.condicion]} · <span className="tabular-nums">{clima.temperatura}°C</span>
        </span>
        <span className="font-normal text-gray-400">en {zona}</span>
      </p>
      <dl className="flex flex-wrap gap-x-6 gap-y-1 text-gray-300">
        <div className="flex gap-1.5">
          <dt className="text-gray-400">Lluvia</dt>
          <dd className="tabular-nums">{clima.lluvia} · viento {clima.viento}</dd>
        </div>
        <div className="flex gap-1.5">
          <dt className="text-gray-400">Demora</dt>
          <dd className={conAjuste && clima.multiplicador >= 1.25 ? 'text-yellow-alert' : ''}>{clima.impactoEta}</dd>
        </div>
        <div className="flex gap-1.5">
          <dt className="text-gray-400">Guardias</dt>
          <dd className={`font-semibold ${conAjuste ? 'text-yellow-alert' : 'text-green-success'}`}>
            {conAjuste ? `+${porcentaje}% por clima` : 'sin recargo por clima'}
          </dd>
        </div>
      </dl>
    </section>
  );
};
