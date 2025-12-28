
import React, { useState } from 'react';
import { Language, Business } from '../types';
import { TRANSLATIONS } from '../constants';
import { DB } from '../storage';

interface RegistrationProps {
  lang: Language;
  onComplete: () => void;
}

export const Registration: React.FC<RegistrationProps> = ({ lang, onComplete }) => {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'AR';
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '',
    category: 'Automotive',
    address: ''
  });

  const handleFinalize = () => {
    const newBiz: Business = {
        id: `merchant-${Date.now()}`,
        name: form.name,
        nameAr: form.name, // In a real app we'd ask for both
        category: form.category,
        categoryAr: form.category,
        status: 'PENDING',
        onboardingType: 'PARTNER', // Merchants get Partner status
        trustScore: 85,
        reliability: 0,
        resolutionRate: 0,
        scoutConfidence: 0,
        responseTime: 'Pending',
        avgPrice: 0,
        location: { lat: 30.0444, lng: 31.2357, address: form.address },
        hasVerifiedShield: false,
        recentComplaints: [],
        addedBy: 'Self'
      };
      DB.saveBusiness(newBiz);
      setStep(3);
  };

  return (
    <div className="max-w-2xl mx-auto py-10 animate-fade-in">
      <div className="text-center space-y-6 mb-12">
        <h2 className="text-4xl font-bold tracking-tight">{t.registerBiz}</h2>
        <p className="text-gray-400">Join the trust network and grow your business with verified reviews.</p>
        <div className="flex gap-2 justify-center">
          {[1, 2, 3].map(s => (
            <div key={s} className={`h-1.5 w-12 rounded-full ${step >= s ? 'bg-primary shadow-glow' : 'bg-white/10'}`}></div>
          ))}
        </div>
      </div>

      <div className="glass-panel p-8 rounded-card space-y-8">
        {step === 1 && (
          <div className="space-y-6 animate-in slide-in-from-right-4">
             <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Business Name</label>
                <input 
                    type="text" 
                    value={form.name}
                    onChange={e => setForm({...form, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-0 outline-none" 
                    placeholder="e.g. Cairo Tech Solutions" 
                />
             </div>
             <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Category</label>
                <select 
                    value={form.category}
                    onChange={e => setForm({...form, category: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-0 outline-none"
                >
                   <option>Automotive</option>
                   <option>Health</option>
                   <option>Retail</option>
                   <option>Restaurant</option>
                </select>
             </div>
             <button onClick={() => setStep(2)} className="w-full bg-primary text-[#050a09] font-bold py-4 rounded-xl shadow-glow">Next Step</button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in slide-in-from-right-4">
             <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Physical Address</label>
                <input 
                    type="text" 
                    value={form.address}
                    onChange={e => setForm({...form, address: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-0 outline-none" 
                    placeholder="Building, Street, District" 
                />
             </div>
             <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl flex items-center gap-4">
                <span className="material-symbols-outlined text-primary">location_on</span>
                <p className="text-xs text-gray-400">Location will be verified using GPS during setup.</p>
             </div>
             <button onClick={handleFinalize} className="w-full bg-primary text-[#050a09] font-bold py-4 rounded-xl shadow-glow">Finalize</button>
          </div>
        )}

        {step === 3 && (
          <div className="text-center space-y-8 py-10 animate-in zoom-in-95">
             <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto text-primary text-4xl shadow-glow">
               <span className="material-symbols-outlined text-4xl">verified</span>
             </div>
             <div className="space-y-2">
                <h3 className="text-2xl font-bold">Registration Pending</h3>
                <p className="text-gray-500">A Thiqa Scout will visit your location within 48 hours for final verification.</p>
                <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-yellow-500 text-xs">
                    {t.partnerDesc}
                </div>
             </div>
             <button onClick={onComplete} className="bg-white text-black font-bold px-10 py-3 rounded-full">Enter Portal</button>
          </div>
        )}
      </div>
    </div>
  );
};
