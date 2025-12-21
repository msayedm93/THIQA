
import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

export const Leaderboard: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const leaders = [
    { rank: 2, name: 'Layla_S', xp: 12400, avatar: 'https://picsum.photos/seed/u2/100' },
    { rank: 1, name: 'Ziad_Dev', xp: 15800, avatar: 'https://picsum.photos/seed/u1/100' },
    { rank: 3, name: 'Omar_23', xp: 10200, avatar: 'https://picsum.photos/seed/u3/100' },
  ];

  return (
    <div className="p-4 space-y-12">
      <div className="text-center space-y-2 pt-6">
        <h2 className="text-4xl font-black italic tracking-tighter text-zinc-100">{t.leaderboard}</h2>
        <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">Monthly Cycle • Ends in 4 Days</p>
      </div>

      {/* Podium */}
      <div className="flex items-end justify-center gap-2 px-2 pt-10">
        {/* Silver */}
        <div className="flex flex-col items-center gap-4 group">
          <img src={leaders[0].avatar} className="w-14 h-14 rounded-full border-2 border-zinc-400 shadow-xl group-hover:scale-110 transition-transform" />
          <div className="w-20 h-28 bg-zinc-800 rounded-t-xl border-t border-zinc-700 flex flex-col items-center justify-start pt-4">
             <span className="text-2xl font-black text-zinc-400">2</span>
             <p className="text-[10px] font-bold text-zinc-500 mt-2">@{leaders[0].name}</p>
          </div>
        </div>
        {/* Gold */}
        <div className="flex flex-col items-center gap-4 group -mt-10">
          <div className="relative">
             <div className="absolute -top-4 -left-2 text-2xl rotate-12">👑</div>
             <img src={leaders[1].avatar} className="w-20 h-20 rounded-full border-4 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.4)] group-hover:scale-110 transition-transform" />
          </div>
          <div className="w-24 h-40 bg-green-500/10 rounded-t-2xl border-t border-green-500/30 flex flex-col items-center justify-start pt-4 shadow-inner">
             <span className="text-4xl font-black text-green-500">1</span>
             <p className="text-[10px] font-bold text-zinc-200 mt-2">@{leaders[1].name}</p>
             <p className="text-xs font-black text-green-500 mt-1">{leaders[1].xp} XP</p>
          </div>
        </div>
        {/* Bronze */}
        <div className="flex flex-col items-center gap-4 group">
          <img src={leaders[2].avatar} className="w-14 h-14 rounded-full border-2 border-orange-800 shadow-xl group-hover:scale-110 transition-transform" />
          <div className="w-20 h-20 bg-zinc-800 rounded-t-xl border-t border-zinc-700 flex flex-col items-center justify-start pt-4">
             <span className="text-2xl font-black text-orange-800">3</span>
             <p className="text-[10px] font-bold text-zinc-500 mt-2">@{leaders[2].name}</p>
          </div>
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {[4, 5, 6, 7].map(r => (
           <div key={r} className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-4">
                 <span className="w-6 text-sm font-bold text-zinc-600">{r}</span>
                 <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700"></div>
                 <span className="font-bold">Scout_User_{r}</span>
              </div>
              <span className="text-sm font-bold text-zinc-500">{(10-r)*1000} XP</span>
           </div>
        ))}
      </div>
    </div>
  );
};
