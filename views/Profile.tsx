
import React from 'react';
import { Language, UserProfile } from '../types';
import { TRANSLATIONS } from '../constants';

interface ProfileProps {
  lang: Language;
  user: UserProfile;
  onLogout: () => void;
}

export const Profile: React.FC<ProfileProps> = ({ lang, user, onLogout }) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="max-w-4xl mx-auto py-10 animate-fade-in space-y-12">
      <div className="flex flex-col md:flex-row gap-10 items-center md:items-start text-center md:text-left">
        <div className="relative">
          <img src={user.avatar} className="w-40 h-40 rounded-full border-4 border-primary shadow-glow" />
          <div className="absolute -bottom-2 right-4 bg-primary text-[#050a09] px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
            {user.level}
          </div>
        </div>
        <div className="flex-1 space-y-4">
          <div>
            <h2 className="text-4xl font-bold tracking-tight">{user.name}</h2>
            <p className="text-gray-400">{user.email}</p>
          </div>
          <p className="text-gray-300 max-w-lg">{user.bio}</p>
          <div className="flex gap-4 justify-center md:justify-start">
             {user.badges.map(badge => (
               <span key={badge} className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-[10px] font-bold uppercase text-gray-400">
                 {badge}
               </span>
             ))}
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="bg-red-500/10 text-red-500 border border-red-500/20 px-6 py-2 rounded-full text-xs font-bold hover:bg-red-500 hover:text-white transition-all"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="glass-panel p-6 rounded-card text-center space-y-2">
            <p className="text-3xl font-bold text-primary">{user.xp}</p>
            <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Total XP</p>
         </div>
         <div className="glass-panel p-6 rounded-card text-center space-y-2">
            <p className="text-3xl font-bold text-primary">{user.verifications}</p>
            <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Verifications</p>
         </div>
         <div className="glass-panel p-6 rounded-card text-center space-y-2">
            <p className="text-3xl font-bold text-primary">89%</p>
            <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Truth Score</p>
         </div>
      </div>

      <section className="space-y-6">
        <h3 className="text-2xl font-bold">Activity Log</h3>
        <div className="space-y-4">
           {[1, 2, 3].map(i => (
             <div key={i} className="glass-panel p-6 rounded-card flex justify-between items-center group cursor-pointer hover:border-primary/20 transition-all">
                <div className="flex gap-4 items-center">
                   <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                     <span className="material-symbols-outlined">verified</span>
                   </div>
                   <div>
                     <h4 className="font-bold">Verification Approved</h4>
                     <p className="text-xs text-gray-500">You verified Cairo Elite Mechanics receipt.</p>
                   </div>
                </div>
                <span className="text-sm font-bold text-primary">+50 XP</span>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
};
