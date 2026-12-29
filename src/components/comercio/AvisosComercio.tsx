import React from 'react';
import { Bell } from 'lucide-react';
import type { AvisoMuestra } from './datosMuestraComercio';

export const AvisosComercio: React.FC<{ avisos: AvisoMuestra[] }> = ({ avisos }) => (
  <section id="avisos" aria-labelledby="avisos-title" className="scroll-mt-20 rounded-2xl border border-gray-brand bg-[#111111] p-4 sm:p-5">
    <div className="mb-3 flex items-center gap-2">
      <Bell className="h-4 w-4 text-blue-brand" aria-hidden="true" />
      <h3 id="avisos-title" className="text-base font-extrabold text-white">Avisos</h3>
    </div>
    {avisos.length === 0 ? (
      <p className="text-sm text-gray-400">No tenés avisos nuevos.</p>
    ) : (
      <ul className="divide-y divide-gray-brand">
        {avisos.map((a) => (
          <li key={a.id} className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">{a.titulo}</p>
              <p className="text-sm text-gray-400">{a.detalle}</p>
            </div>
            <span className="shrink-0 text-xs text-gray-400">{a.hace}</span>
          </li>
        ))}
      </ul>
    )}
  </section>
);
