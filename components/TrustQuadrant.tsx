
import React from 'react';
import { Business, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface TrustQuadrantProps {
  business: Business;
  lang: Language;
}

export const TrustQuadrant: React.FC<TrustQuadrantProps> = ({ business, lang }) => {
  const t = TRANSLATIONS[lang];
  
  const metrics = [
    { label: t.reliability, value: `${business.reliability}%`, color: 'text-green-400', bg: 'bg-green-500/10' },
    { label: t.resolution, value: `${business.resolutionRate}%`, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { label: t.confidence, value: `${business.scoutConfidence}%`, color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { label: t.response, value: business.responseTime, color: 'text-orange-400', bg: 'bg-orange-500/10' },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {metrics.map((m, idx) => (
        <div key={idx} className={`p-4 rounded-xl border border-zinc-800 ${m.bg}`}>
          <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider mb-1">{m.label}</p>
          <p className={`text-2xl font-bold ${m.color}`}>{m.value}</p>
        </div>
      ))}
    </div>
  );
};
