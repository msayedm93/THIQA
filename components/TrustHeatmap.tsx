
import React from 'react';
import { Business } from '../types';

interface TrustHeatmapProps {
  businesses: Business[];
  onSelect: (b: Business) => void;
}

export const TrustHeatmap: React.FC<TrustHeatmapProps> = ({ businesses, onSelect }) => {
  return (
    <div className="relative w-full h-80 bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 group shadow-inner">
      {/* Mock Map Background */}
      <div className="absolute inset-0 opacity-20 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/31.2357,30.0444,12,0/800x600?access_token=pk.dummy')] bg-cover bg-center"></div>
      
      {/* Heatmap Gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-40 h-40 bg-green-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-32 h-32 bg-red-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      {/* Pins */}
      {businesses.map((biz) => {
        const isGood = biz.trustScore > 80;
        return (
          <button
            key={biz.id}
            onClick={() => onSelect(biz)}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 hover:scale-125 transition-transform"
            style={{ 
              left: `${((biz.location.lng - 31.2) * 200) + 50}%`,
              top: `${((biz.location.lat - 30.0) * 200) + 50}%` 
            }}
          >
            <div className={`flex flex-col items-center group/pin`}>
              <div className={`w-4 h-4 rounded-full border-2 border-white shadow-lg ${isGood ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <div className="hidden group-hover/pin:block absolute bottom-6 bg-black text-white text-[10px] px-2 py-1 rounded whitespace-nowrap border border-zinc-700 z-10">
                {biz.name} ({biz.trustScore}%)
              </div>
            </div>
          </button>
        );
      })}

      <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur px-3 py-1 rounded-full text-[10px] border border-white/10 flex gap-4">
        <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Trust Zone</div>
        <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span> Risk Alert</div>
      </div>
    </div>
  );
};
