
import React, { useState } from 'react';
import { Business, Language } from '../types';
import { TRANSLATIONS, MOCK_BUSINESSES } from '../constants';
import { analyzeSearchIntent } from '../geminiService';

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
  const [filteredBusinesses, setFilteredBusinesses] = useState(MOCK_BUSINESSES);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!search.trim()) {
      setFilteredBusinesses(MOCK_BUSINESSES);
      return;
    }

    setIsSearching(true);
    try {
      const intent = await analyzeSearchIntent(search, lang);
      const filtered = MOCK_BUSINESSES.filter(b => {
        const matchesCategory = b.category.toLowerCase().includes(intent.category?.toLowerCase() || '') || 
                                b.categoryAr.includes(intent.category || '');
        return matchesCategory;
      });
      setFilteredBusinesses(filtered);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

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
            {isRtl ? 'ابحث عن شركات يمكنك ' : 'Find businesses you can '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-200">
              {isRtl ? 'الثوق بها' : 'trust'}
            </span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg md:text-xl max-w-xl mx-auto font-light leading-relaxed">
            {isRtl 
              ? 'اكتشف الميكانيكيين والعيادات والمتاجر ذات التقييم العالي بالقرب منك والمدعومة بمراجعات موثقة.'
              : 'Discover highly rated mechanics, clinics, and stores near you backed by verified reviews.'}
          </p>
        </div>

        {/* Futuristic Search Bar */}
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
              placeholder={isRtl ? "ابحث عن عيادات، ميكانيكيين، خدمات..." : "Search for clinics, mechanics, services..."}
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

      {/* Categories Grid */}
      <section>
        <div className="flex items-center justify-between mb-6 px-2">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">grid_view</span>
            {isRtl ? 'تصفح الفئات' : 'Browse Categories'}
          </h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { id: 'cat-1', icon: 'directions_car', label: isRtl ? 'ميكانيكا' : 'Mechanics' },
            { id: 'cat-2', icon: 'medical_services', label: isRtl ? 'عيادات' : 'Clinics' },
            { id: 'cat-3', icon: 'storefront', label: isRtl ? 'متاجر' : 'Stores' },
            { id: 'cat-4', icon: 'restaurant', label: isRtl ? 'مطاعم' : 'Restaurants' },
          ].map((cat) => (
            <button 
              key={cat.id}
              className="glass-panel glass-card-hover p-8 rounded-card flex flex-col items-center text-center gap-4 group transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-[#050a09] transition-all transform group-hover:-translate-y-1">
                <span className="material-symbols-outlined text-[36px] text-primary group-hover:text-inherit transition-colors">{cat.icon}</span>
              </div>
              <span className="font-bold text-lg text-gray-800 dark:text-gray-200 group-hover:text-primary transition-colors">{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Business Owner CTA */}
      <div className="relative group cursor-pointer overflow-hidden rounded-[40px] p-1 shadow-glow" onClick={onRegisterClick}>
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-emerald-400 to-blue-500 animate-gradient-x opacity-20 group-hover:opacity-40 transition-opacity"></div>
        <div className="relative bg-white dark:bg-[#050a09] rounded-[38px] p-10 flex flex-col md:flex-row items-center justify-between gap-8 border border-gray-100 dark:border-white/5 transition-all">
          <div className="space-y-3 text-center md:text-left">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">{isRtl ? 'هل أنت صاحب عمل؟' : 'Are you a Business Owner?'}</h3>
            <p className="text-gray-500 dark:text-gray-400 max-w-md">{isRtl ? 'انضم إلى شبكة الثقة، حسن سمعتك، واجذب المزيد من العملاء من خلال الشفافية.' : 'Join the trust network, improve your reputation, and attract more customers through verified transparency.'}</p>
          </div>
          <button className="bg-primary text-[#050a09] font-bold px-10 py-4 rounded-full shadow-glow whitespace-nowrap hover:scale-105 transition-transform">
            {isRtl ? 'سجل عملك الآن' : 'Register Your Business'}
          </button>
        </div>
      </div>

      {/* Trending & Trusted */}
      <section className="flex flex-col gap-6 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-2">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">trending_up</span>
            {isRtl ? 'الأكثر تداولاً وموثوقية' : 'Trending & Trusted'}
          </h3>
          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 md:pb-0">
            <button className="whitespace-nowrap px-6 py-2.5 rounded-full bg-primary text-[#050a09] font-bold text-sm shadow-glow">Top Rated</button>
            <button className="whitespace-nowrap px-6 py-2.5 rounded-full bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 border border-gray-200 dark:border-white/10 text-gray-600 dark:text-white font-medium text-sm transition-colors">Nearest</button>
            <button className="whitespace-nowrap px-6 py-2.5 rounded-full bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 border border-gray-200 dark:border-white/10 text-gray-600 dark:text-white font-medium text-sm transition-colors">Verified Only</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBusinesses.map((biz) => (
            <div 
              key={biz.id}
              onClick={() => onSelectBusiness(biz)}
              className="glass-panel rounded-[32px] p-5 group hover:border-primary/40 transition-all duration-500 cursor-pointer shadow-sm hover:shadow-glow transform hover:-translate-y-2"
            >
              <div className="relative h-56 w-full rounded-2xl overflow-hidden mb-6">
                <img 
                  src={`https://picsum.photos/seed/${biz.id}/600/400`} 
                  alt={biz.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute top-4 right-4 bg-white/80 dark:bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-gray-900 dark:text-white border border-white/20 shadow-xl">
                  {Math.floor(Math.random() * 5) + 1}.{Math.floor(Math.random() * 9)} km away
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                      {isRtl ? biz.nameAr : biz.name}
                      {biz.hasVerifiedShield && (
                        <span className="material-symbols-outlined text-blue-500 dark:text-blue-400 text-[24px]" title="Verified Business">verified</span>
                      )}
                    </h4>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{isRtl ? biz.categoryAr : biz.category} • {biz.location.address}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className={`text-3xl font-black ${biz.trustScore > 90 ? 'text-primary' : 'text-yellow-600 dark:text-yellow-400'}`}>
                      {biz.trustScore}%
                    </div>
                    <div className={`text-[10px] font-bold uppercase tracking-[0.2em] ${biz.trustScore > 90 ? 'text-primary/70' : 'text-yellow-600/70 dark:text-yellow-400/70'}`}>
                      Trust
                    </div>
                  </div>
                </div>
                
                <div className="h-px w-full bg-gray-100 dark:bg-white/10"></div>
                
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm font-medium">
                    <span className="material-symbols-outlined text-[18px] text-primary">location_on</span>
                    {biz.location.address}
                  </div>
                  <button className="text-gray-900 dark:text-white group-hover:text-primary text-sm font-black flex items-center gap-1 transition-colors uppercase tracking-widest">
                    {isRtl ? 'عرض' : 'View'}
                    <span className="material-symbols-outlined text-[20px] transform group-hover:translate-x-1 transition-transform">{isRtl ? 'arrow_backward' : 'arrow_forward'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
