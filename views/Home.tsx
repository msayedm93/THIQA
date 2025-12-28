
import React, { useState, useEffect } from 'react';
import { Business, Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { analyzeSearchIntent } from '../geminiService';
import { DB } from '../storage';

interface HomeProps {
  lang: Language;
  onSelectBusiness: (b: Business) => void;
  onRegisterClick: () => void;
}

export const Home: React.FC<HomeProps> = ({ lang, onSelectBusiness, onRegisterClick }) => {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'AR';
  const [search, setSearch] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [businesses, setBusinesses] = useState<Business[]>([]);

  useEffect(() => {
    setBusinesses(DB.getBusinesses());
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!search.trim()) {
      setBusinesses(DB.getBusinesses());
      return;
    }

    setIsSearching(true);
    try {
      const intent = await analyzeSearchIntent(search, lang);
      const all = DB.getBusinesses();
      const filtered = all.filter(b => {
        const query = search.toLowerCase();
        const matchesQuery = b.name.toLowerCase().includes(query) || 
                             b.nameAr.includes(query) ||
                             b.category.toLowerCase().includes(query) ||
                             b.categoryAr.includes(query);
        
        const matchesIntent = intent.category && (
          b.category.toLowerCase().includes(intent.category.toLowerCase()) ||
          b.categoryAr.includes(intent.category)
        );

        return matchesQuery || matchesIntent;
      });
      setBusinesses(filtered);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  const visibleBusinesses = businesses.filter(b => b.status === 'VERIFIED');
  // Prioritize partners in sorting
  const sortedBusinesses = [...visibleBusinesses].sort((a, b) => {
    if (a.onboardingType === 'PARTNER' && b.onboardingType !== 'PARTNER') return -1;
    if (a.onboardingType !== 'PARTNER' && b.onboardingType === 'PARTNER') return 1;
    return b.trustScore - a.trustScore;
  });

  return (
    <div className="flex flex-col gap-16 animate-fade-in">
      {/* Hero Section */}
      <div className="flex flex-col items-center text-center space-y-8 max-w-3xl mx-auto pt-10">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-bold tracking-wider uppercase">
            <span className="material-symbols-outlined text-[14px]">bolt</span>
            {isRtl ? 'محرك الثقة المعتمد على الذكاء الاصطناعي' : 'AI-Powered Trust Engine'}
          </div>
          <h2 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white">
            {isRtl ? 'دور على اللي تقدر ' : 'Find spots you can '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-200">
              {isRtl ? 'تثق فيهم' : 'trust'}
            </span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg md:text-xl max-w-xl mx-auto font-light leading-relaxed">
            {isRtl 
              ? 'اكتشف أحسن الميكانيكيين والعيادات والمحلات القريبة منك بمراجعات حقيقية 100%.'
              : 'Discover top-rated mechanics, clinics, and stores near you backed by 100% verified reviews.'}
          </p>
        </div>

        {/* Search Bar */}
        <div className="w-full relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-blue-500/20 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
          <form onSubmit={handleSearch} className="relative flex items-center w-full h-16 bg-white/80 dark:bg-[#050a09]/80 backdrop-blur-md border border-gray-200 dark:border-primary/30 rounded-full shadow-lg dark:shadow-glow focus-within:shadow-xl dark:focus-within:shadow-glow-strong focus-within:border-primary transition-all overflow-hidden">
            <div className="pl-6 text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[28px]">search</span>
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full h-full bg-transparent border-none focus:ring-0 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 text-lg px-4"
            />
            <button 
              type="submit"
              className="hidden sm:flex mr-2 h-12 px-8 items-center justify-center bg-primary hover:bg-emerald-400 text-[#050a09] font-bold rounded-full transition-all transform hover:scale-105 active:scale-95"
            >
              {isSearching ? (
                <div className="w-5 h-5 border-2 border-[#050a09] border-t-transparent rounded-full animate-spin"></div>
              ) : (isRtl ? 'بحث' : 'Search')}
            </button>
          </form>
        </div>
      </div>

      {/* B2B Promo Banner */}
      <div className="relative group cursor-pointer overflow-hidden rounded-[40px] p-1 shadow-glow" onClick={onRegisterClick}>
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-emerald-400 to-blue-500 animate-gradient-x opacity-20 group-hover:opacity-40 transition-opacity"></div>
        <div className="relative bg-white dark:bg-[#050a09] rounded-[38px] p-10 flex flex-col md:flex-row items-center justify-between gap-8 border border-gray-100 dark:border-white/5 transition-all">
          <div className="space-y-3 text-center md:text-left">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{isRtl ? 'عندك محل أو عيادة؟' : 'Own a business?'}</h3>
            <p className="text-gray-500 dark:text-gray-400 max-w-md">{isRtl ? 'انضم لشبكة الشركاء الموثوقين وحسّن سمعتك ببيانات حقيقية.' : 'Join the Trusted Partner network and improve your reputation with live verification data.'}</p>
          </div>
          <button className="bg-primary text-[#050a09] font-black px-10 py-4 rounded-full shadow-glow whitespace-nowrap hover:scale-105 transition-transform uppercase text-xs tracking-widest">
            {isRtl ? 'سجل مكانك كشريك' : 'Register as Partner'}
          </button>
        </div>
      </div>

      {/* Business Feed */}
      <section className="flex flex-col gap-10 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-2">
          <h3 className="text-3xl font-black text-gray-900 dark:text-white flex items-center gap-3 uppercase italic tracking-tighter">
            <span className="material-symbols-outlined text-primary text-[40px]">explore</span>
            {isRtl ? 'أماكن تستحق الثقة' : 'Verified Discoveries'}
          </h3>
          <div className="flex gap-2">
             <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-[9px] font-black text-yellow-500 uppercase tracking-widest">
               <span className="material-symbols-outlined text-xs">workspace_premium</span> Partner
             </div>
             <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[9px] font-black text-blue-500 uppercase tracking-widest">
               <span className="material-symbols-outlined text-xs">verified</span> Scout
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {sortedBusinesses.map((biz) => {
            const isPartner = biz.onboardingType === 'PARTNER';
            return (
              <div 
                key={biz.id}
                onClick={() => onSelectBusiness(biz)}
                className={`glass-panel rounded-[40px] p-6 group hover:border-primary/40 transition-all duration-500 cursor-pointer shadow-sm hover:shadow-glow transform hover:-translate-y-2 relative border-2 ${isPartner ? 'border-yellow-500/20 bg-yellow-500/[0.02]' : 'border-white/5'}`}
              >
                {/* Visual differentiation */}
                {isPartner && (
                  <div className="absolute -top-4 -right-4 bg-yellow-500 text-black px-5 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-xl flex items-center gap-1 z-30">
                     <span className="material-symbols-outlined text-sm">stars</span>
                     {t.partnerBadge}
                  </div>
                )}
                
                <div className="relative h-60 w-full rounded-[32px] overflow-hidden mb-8 shadow-2xl">
                  <img 
                    src={`https://picsum.photos/seed/${biz.id}/800/600`} 
                    alt={biz.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    <div className="bg-white/80 dark:bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black text-gray-900 dark:text-white border border-white/20 shadow-xl uppercase tracking-widest">
                      {biz.avgPrice} EGP avg.
                    </div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-2 tracking-tight">
                        {isRtl ? biz.nameAr : biz.name}
                        {biz.hasVerifiedShield && (
                          <span className={`material-symbols-outlined ${isPartner ? 'text-yellow-500' : 'text-blue-400'} text-[28px]`} title="Verified Business">verified</span>
                        )}
                      </h4>
                      <p className="text-gray-500 dark:text-gray-400 text-sm font-bold mt-1 uppercase tracking-widest">{isRtl ? biz.categoryAr : biz.category}</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className={`text-3xl font-black italic tracking-tighter ${biz.trustScore > 90 ? 'text-primary' : 'text-yellow-600 dark:text-yellow-400'}`}>
                        {biz.trustScore}%
                      </div>
                      <span className="text-[8px] font-black text-gray-500 uppercase tracking-[0.2em]">Trust Grade</span>
                    </div>
                  </div>
                  
                  <div className="h-px w-full bg-gray-100 dark:bg-white/10"></div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-wider">
                      <span className="material-symbols-outlined text-[18px] text-primary">location_on</span>
                      {biz.location.address}
                    </div>
                    <button className="text-gray-900 dark:text-white group-hover:text-primary text-[10px] font-black flex items-center gap-1 transition-colors uppercase tracking-[0.2em]">
                      {isRtl ? 'عرض' : 'Explore'}
                      <span className="material-symbols-outlined text-[18px] transform group-hover:translate-x-1 transition-transform">{isRtl ? 'arrow_backward' : 'arrow_forward'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
