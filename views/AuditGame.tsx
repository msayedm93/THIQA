
import React, { useState } from 'react';
// Changed Scout to UserProfile to match types.ts
import { Language, UserProfile } from '../types';
import { TRANSLATIONS } from '../constants';

interface AuditGameProps {
  lang: Language;
  // Updated scout type to UserProfile
  scout: UserProfile;
}

export const AuditGame: React.FC<AuditGameProps> = ({ lang, scout }) => {
  const t = TRANSLATIONS[lang];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);

  const mockAudits = [
    { id: 1, user: 'Karim_88', business: 'Cairo Mechanics', vote: 'Reliable', proof: 'https://picsum.photos/seed/p1/400/600' },
    { id: 2, user: 'Yasmine_Z', business: 'QuickFix', vote: 'Risky', proof: 'https://picsum.photos/seed/p2/400/600' },
    { id: 3, user: 'Mido_Scout', business: 'Giza Tech', vote: 'Reliable', proof: 'https://picsum.photos/seed/p3/400/600' },
  ];

  const handleAction = (type: 'approve' | 'flag') => {
    setScore(s => s + 10);
    setCurrentIdx(i => i + 1);
  };

  if (currentIdx >= mockAudits.length) {
    return (
      <div className="p-4 flex flex-col items-center justify-center min-h-[calc(100vh-140px)] gap-6">
        <span className="text-6xl">🎉</span>
        <h2 className="text-2xl font-black">Audit Streak Complete!</h2>
        <div className="bg-zinc-900 p-6 rounded-3xl text-center border border-zinc-800">
           <p className="text-zinc-500 text-xs font-bold uppercase mb-1">XP Earned</p>
           <p className="text-4xl font-black text-green-500">+{score}</p>
        </div>
        <button onClick={() => setCurrentIdx(0)} className="text-green-500 font-bold underline">More Audits</button>
      </div>
    );
  }

  const audit = mockAudits[currentIdx];

  return (
    <div className="p-4 flex flex-col min-h-[calc(100vh-140px)]">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-black tracking-tight">{t.auditGame}</h2>
          <p className="text-xs text-zinc-500 font-bold uppercase">Consensus Mode • 3/5 Needed</p>
        </div>
        <div className="bg-green-500/10 text-green-500 px-3 py-1 rounded-full text-xs font-black border border-green-500/30">
          {score} XP
        </div>
      </div>

      <div className="flex-1 bg-zinc-900 rounded-[32px] overflow-hidden border border-zinc-800 relative shadow-2xl group">
        <img src={audit.proof} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        
        <div className="absolute bottom-0 w-full p-8 space-y-3">
           <div className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${audit.vote === 'Reliable' ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-red-500 shadow-[0_0_10px_#ef4444]'}`}></span>
              <span className="text-sm font-black uppercase tracking-widest">{audit.vote} Claim</span>
           </div>
           <h3 className="text-3xl font-black leading-none">{audit.business}</h3>
           <p className="text-zinc-400 text-sm">Submitted by @{audit.user}</p>
           
           <div className="pt-6 flex gap-4">
             <button 
               onClick={() => handleAction('flag')}
               className="flex-1 bg-red-500 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
             >
               🚩 FLAG
             </button>
             <button 
               onClick={() => handleAction('approve')}
               className="flex-1 bg-green-500 text-black font-black py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
             >
               ✅ VERIFY
             </button>
           </div>
        </div>
      </div>

      <p className="text-center text-[10px] text-zinc-500 mt-6 font-bold uppercase tracking-[0.2em]">Swipe Left to Flag • Swipe Right to Verify</p>
    </div>
  );
};
