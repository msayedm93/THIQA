
import React from 'react';
import { Business, Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { TrustQuadrant } from '../components/TrustQuadrant';

interface BusinessDetailsProps {
  business: Business;
  lang: Language;
  onBack: () => void;
  onVerifyClick: (business: Business) => void;
}

export const BusinessDetails: React.FC<BusinessDetailsProps> = ({ business, lang, onBack, onVerifyClick }) => {
  const isRtl = lang === 'AR';
  const t = TRANSLATIONS[lang];

  return (
    <div className="animate-fade-in space-y-12 pb-20 max-w-6xl mx-auto">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="flex items-center gap-6">
          <button 
            onClick={onBack} 
            className="w-14 h-14 glass-panel rounded-full flex items-center justify-center hover:bg-primary hover:text-black transition-all transform active:scale-90"
          >
            <span className="material-symbols-outlined text-[28px]">{isRtl ? 'arrow_forward' : 'arrow_back'}</span>
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-5xl font-black tracking-tighter text-gray-900 dark:text-white uppercase italic">{isRtl ? business.nameAr : business.name}</h2>
              {business.hasVerifiedShield && (
                <span className="material-symbols-outlined text-blue-400 text-[32px] animate-pulse">verified</span>
              )}
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-xl mt-2 font-medium">{isRtl ? business.categoryAr : business.category} • {business.location.address}</p>
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="glass-panel px-10 py-6 rounded-[32px] flex flex-col items-center border-primary/30 shadow-glow">
            <span className="text-5xl font-black text-primary">{business.trustScore}%</span>
            <span className="text-[11px] uppercase font-black text-primary/60 tracking-[0.3em] mt-1">{isRtl ? 'درجة الثقة' : 'Trust Grade'}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-12">
          {/* Action Card */}
          <div className="relative group overflow-hidden rounded-[40px] p-1 bg-gradient-to-r from-primary/30 to-blue-500/30">
            <div className="relative bg-white dark:bg-[#050a09] rounded-[39px] p-10 flex flex-col md:flex-row items-center justify-between gap-8 border border-white/5">
              <div className="space-y-3">
                <h3 className="text-3xl font-black text-gray-900 dark:text-white italic">{isRtl ? 'عندك وصل؟' : 'Got a receipt?'}</h3>
                <p className="text-gray-500 dark:text-gray-400 max-w-sm">{isRtl ? 'ارفع صورة الوصل بتاعك وساعد الكشافة التانيين يعرفوا الحقيقة.' : 'Upload your receipt and help other scouts know the real deal.'}</p>
              </div>
              <button 
                onClick={() => onVerifyClick(business)}
                className="bg-primary text-black font-black px-12 py-5 rounded-[24px] shadow-glow text-lg transform hover:scale-105 active:scale-95 transition-all whitespace-nowrap"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined">add_a_photo</span>
                  {isRtl ? 'ارفع وصلي دلوقتي' : 'Upload My Receipt'}
                </div>
              </button>
            </div>
          </div>

          <section className="space-y-6">
            <h3 className="text-2xl font-black flex items-center gap-3 uppercase tracking-tight">
              <span className="material-symbols-outlined text-primary text-[32px]">analytics</span>
              {isRtl ? 'تحليل الثقة' : 'Trust Analytics'}
            </h3>
            <TrustQuadrant business={business} lang={lang} />
          </section>

          <section className="space-y-6">
            <h3 className="text-2xl font-black flex items-center gap-3 uppercase tracking-tight">
              <span className="material-symbols-outlined text-primary text-[32px]">history</span>
              {isRtl ? 'سجل المواقف' : 'Incident History'}
            </h3>
            <div className="space-y-6">
              {business.recentComplaints.length > 0 ? business.recentComplaints.map(complaint => (
                <div key={complaint.id} className="glass-panel p-8 rounded-[32px] border-l-4 border-l-primary/50 hover:bg-white/5 transition-all">
                   <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-black text-primary border border-white/10">
                            {complaint.scoutName[0]}
                         </div>
                         <span className="font-bold text-gray-300">@{complaint.scoutName}</span>
                      </div>
                      <span className={`text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest shadow-sm ${complaint.status === 'Resolved' ? 'bg-primary/20 text-primary border border-primary/30' : 'bg-orange-500/20 text-orange-500 border border-orange-500/30'}`}>
                        {complaint.status}
                      </span>
                   </div>
                   <p className="text-gray-700 dark:text-gray-300 text-lg italic leading-relaxed">"{complaint.issue}"</p>
                </div>
              )) : (
                <div className="glass-panel p-20 text-center rounded-[40px] border-dashed border-2 border-white/5">
                  <span className="material-symbols-outlined text-5xl text-gray-300 dark:text-zinc-700 mb-4">stars</span>
                  <p className="text-gray-500 font-bold">{isRtl ? 'المكان ده سجله نضيف وسمعته زي الفل.' : 'This business has a clean record and top-tier reputation.'}</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-8">
          <div className="glass-panel p-10 rounded-[40px] space-y-8 border-white/10 shadow-xl">
            <h4 className="text-xl font-black uppercase tracking-tighter italic">{isRtl ? 'معلومات أكتر' : 'Intelligence'}</h4>
            
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">{t.response}</span>
                <span className="text-gray-900 dark:text-white font-black">{business.responseTime}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">{t.confidence}</span>
                <span className="text-primary font-black">{business.scoutConfidence}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">{t.avgPrice}</span>
                <span className="text-gray-900 dark:text-white font-black">~{business.avgPrice} EGP</span>
              </div>
            </div>

            <div className="pt-8 border-t border-white/5">
              <p className="text-xs text-gray-500 italic leading-relaxed mb-6">"{isRtl ? 'الأسعار هنا أرخص من 75% من الأماكن اللي حواليه حسب بيانات الكشافة.' : 'Prices here are 75% cheaper than surrounding spots based on scout data.'}"</p>
              <button className="w-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white font-black py-5 rounded-2xl hover:bg-primary hover:text-black transition-all">
                {isRtl ? 'احجز زيارة موثقة' : 'Book Verified Visit'}
              </button>
            </div>
          </div>

          <div className="glass-panel p-8 rounded-[40px] border-white/5 overflow-hidden group">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-primary">map</span>
              <h4 className="text-lg font-black">{isRtl ? 'العنوان' : 'Location'}</h4>
            </div>
            <div className="h-48 bg-gray-100 dark:bg-white/5 rounded-3xl mb-6 relative overflow-hidden flex items-center justify-center">
               <span className="material-symbols-outlined text-primary text-5xl animate-bounce">location_on</span>
               <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 text-center">{business.location.address}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
