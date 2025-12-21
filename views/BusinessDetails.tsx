
import React from 'react';
import { Business, Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { TrustQuadrant } from '../components/TrustQuadrant';

interface BusinessDetailsProps {
  business: Business;
  lang: Language;
  onBack: () => void;
}

export const BusinessDetails: React.FC<BusinessDetailsProps> = ({ business, lang, onBack }) => {
  const isRtl = lang === 'AR';

  return (
    <div className="animate-fade-in space-y-10 pb-10">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack} 
            className="w-12 h-12 glass-panel rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-outlined">{isRtl ? 'arrow_forward' : 'arrow_back'}</span>
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-4xl font-bold tracking-tight">{isRtl ? business.nameAr : business.name}</h2>
              {business.hasVerifiedShield && (
                <span className="material-symbols-outlined text-blue-400 text-[28px]">verified</span>
              )}
            </div>
            <p className="text-gray-400 text-lg mt-1">{isRtl ? business.categoryAr : business.category} • {business.location.address}</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="glass-panel px-6 py-3 rounded-2xl flex flex-col items-center">
            <span className="text-3xl font-bold text-primary">{business.trustScore}%</span>
            <span className="text-[10px] uppercase font-bold text-primary/60 tracking-[0.2em]">Overall Trust</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Stats */}
        <div className="lg:col-span-2 space-y-8">
          <section className="space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">analytics</span>
              Trust Quadrant Analytics
            </h3>
            <TrustQuadrant business={business} lang={lang} />
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">history</span>
              Resolution & Complaint Log
            </h3>
            <div className="space-y-4">
              {business.recentComplaints.length > 0 ? business.recentComplaints.map(complaint => (
                <div key={complaint.id} className="glass-panel p-6 rounded-card border-l-4 border-l-primary/50">
                   <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center gap-2">
                         <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[10px] font-bold">
                            {complaint.scoutName[0]}
                         </div>
                         <span className="text-sm font-bold text-gray-300">@{complaint.scoutName}</span>
                      </div>
                      <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${complaint.status === 'Resolved' ? 'bg-primary/20 text-primary' : 'bg-orange-500/20 text-orange-500'}`}>
                        {complaint.status}
                      </span>
                   </div>
                   <p className="text-gray-300 italic mb-4">"{complaint.issue}"</p>
                   <div className="flex items-center gap-2 text-[11px] text-gray-500">
                      <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                      {complaint.date}
                   </div>
                </div>
              )) : (
                <div className="glass-panel p-10 text-center rounded-card border-dashed border-2 border-white/5">
                  <p className="text-gray-500">No recent incidents recorded. This business maintain high standards.</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-card space-y-6">
            <h4 className="text-lg font-bold">Business Intelligence</h4>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Average Response</span>
                <span className="text-white font-bold">{business.responseTime}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Scout Confidence</span>
                <span className="text-white font-bold">{business.scoutConfidence}%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Price Transparency</span>
                <span className="text-primary font-bold">Verified Low</span>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5">
              <p className="text-xs text-gray-500 italic mb-4">"Cheaper than 75% of similar businesses in Central Cairo based on community audit data."</p>
              <button className="w-full bg-primary hover:bg-emerald-400 text-[#050a09] font-bold py-4 rounded-xl transition-all shadow-glow">
                Book Verified Visit
              </button>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-card">
            <div className="flex items-center gap-3 mb-4">
              <span className="material-symbols-outlined text-primary">map</span>
              <h4 className="text-lg font-bold">Location</h4>
            </div>
            <div className="h-40 bg-white/5 rounded-xl border border-white/5 mb-4 relative overflow-hidden">
               <div className="absolute inset-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-4xl animate-bounce">location_on</span>
               </div>
            </div>
            <p className="text-sm text-gray-400">{business.location.address}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
