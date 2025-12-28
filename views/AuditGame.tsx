
import React, { useState } from 'react';
import { Language, UserProfile } from '../types';
import { TRANSLATIONS } from '../constants';

interface AuditGameProps {
  lang: Language;
  scout: UserProfile;
}

export const AuditGame: React.FC<AuditGameProps> = ({ lang, scout }) => {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'AR';
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);

  const mockAudits = [
    { id: 1, user: 'Karim_88', business: 'Cairo Mechanics', vote: 'Reliable', proof: 'https://picsum.photos/seed/p1/400/400' },
    { id: 2, user: 'Yasmine_Z', business: 'QuickFix', vote: 'Risky', proof: 'https://picsum.photos/seed/p2/400/400' },
    { id: 3, user: 'Mido_Scout', business: 'Giza Tech', vote: 'Reliable', proof: 'https://picsum.photos/seed/p3/400/400' },
  ];

  const handleAction = (type: 'approve' | 'flag') => {
    setScore(s => s + 25);
    setCurrentIdx(i => i + 1);
  };

  if (currentIdx >= mockAudits.length) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8 animate-fade-in text-center">
        <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center shadow-glow">
          <span className="text-5xl">🏆</span>
        </div>
        <h2 className="text-4xl font-black italic tracking-tighter">
          {isRtl ? 'عاش يا بطل! خلصت التدقيق' : 'Streak Complete!'}
        </h2>
        <div className="bg-primary/10 p-10 rounded-[40px] border border-primary/20 shadow-glow">
           <p className="text-primary text-[11px] font-black uppercase tracking-widest mb-2">Total XP Earned</p>
           <p className="text-6xl font-black text-primary">+{score}</p>
        </div>
        <button onClick={() => { setCurrentIdx(0); setScore(0); }} className="bg-primary text-black font-black px-12 py-4 rounded-full shadow-glow transform hover:scale-105 active:scale-95 transition-all">
          {isRtl ? 'ابدأ جولة جديدة' : 'Play Again'}
        </button>
      </div>
    );
  }

  const audit = mockAudits[currentIdx];

  return (
    <div className="max-w-md mx-auto py-6 animate-fade-in space-y-8">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-3xl font-black tracking-tight italic uppercase">{t.auditGame}</h2>
          <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-[0.2em]">Neural Consensus Network</p>
        </div>
        <div className="bg-primary text-black px-6 py-2 rounded-full text-sm font-black shadow-glow">
          {score} XP
        </div>
      </div>

      <div className="bg-zinc-900 rounded-[40px] overflow-hidden border border-zinc-800 relative shadow-2xl group">
        <div className="h-[280px] overflow-hidden relative">
          <img src={audit.proof} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent"></div>
          <div className="absolute top-4 left-4 bg-black/60 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-widest border border-white/10">
            Proof Evidence
          </div>
        </div>
        
        <div className="p-8 space-y-6">
           <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${audit.vote === 'Reliable' ? 'bg-primary shadow-[0_0_10px_#22c55e]' : 'bg-red-500 shadow-[0_0_10px_#ef4444]'}`}></span>
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
                {isRtl ? (audit.vote === 'Reliable' ? 'زي الفل' : 'أي كلام') : audit.vote} • Scout Verified
              </span>
           </div>
           
           <div>
             <h3 className="text-3xl font-black leading-tight tracking-tighter text-white">{audit.business}</h3>
             <p className="text-zinc-500 text-sm mt-1 italic font-medium">Intel by @{audit.user}</p>
           </div>
           
           <div className="pt-2 flex gap-4">
             <button onClick={() => handleAction('flag')} className="flex-1 bg-red-500/10 text-red-500 border border-red-500/30 font-black py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-red-500 hover:text-white transition-all transform active:scale-95">
               🚩 FLAG
             </button>
             <button onClick={() => handleAction('approve')} className="flex-1 bg-primary text-black font-black py-4 rounded-2xl flex items-center justify-center gap-2 shadow-glow hover:bg-emerald-400 transition-all transform active:scale-95">
               ✅ APPROVE
             </button>
           </div>
        </div>
      </div>

      <div className="text-center p-6 glass-panel rounded-card border-dashed border-2 border-white/5 opacity-60">
        <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-[0.3em] leading-relaxed">
          {isRtl ? 'تدقيقك بيخلي المجتمع أضمن للكل' : 'Your audit secures the ecosystem for everyone'}
        </p>
      </div>
    </div>
  );
};
