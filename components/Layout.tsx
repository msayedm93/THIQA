
import React from 'react';
import { Language, UserProfile } from '../types';
import { LanguageToggle } from './LanguageToggle';
import { TRANSLATIONS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  lang: Language;
  setLang: (lang: Language) => void;
  scout: UserProfile | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  onAuthTrigger: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  lang, 
  setLang, 
  scout, 
  activeTab, 
  setActiveTab, 
  theme, 
  setTheme,
  onAuthTrigger
}) => {
  const isRtl = lang === 'AR';
  const t = TRANSLATIONS[lang];

  const handleTabClick = (tabId: string) => {
    if (!scout && tabId !== 'home' && tabId !== 'ranks') {
      onAuthTrigger();
    } else {
      setActiveTab(tabId);
    }
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className={`min-h-screen flex flex-col font-display ${theme}`}>
      <nav className="fixed top-0 w-full z-50 border-b border-gray-200 dark:border-white/5 bg-white/80 dark:bg-[#050a09]/80 backdrop-blur-xl transition-colors">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center border border-primary/30 text-primary shadow-glow">
              <span className="material-symbols-outlined text-[24px]">verified_user</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Thiqa<span className="text-primary">.</span></h1>
          </div>

          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-500 dark:text-gray-400">
            <button onClick={() => handleTabClick('home')} className={`${activeTab === 'home' ? 'text-gray-900 dark:text-white' : 'hover:text-primary'} transition-colors`}>{t.home}</button>
            <button onClick={() => handleTabClick('community')} className={`${activeTab === 'community' ? 'text-gray-900 dark:text-white' : 'hover:text-primary'} transition-colors`}>{t.community}</button>
            <button onClick={() => handleTabClick('lab')} className={`${activeTab === 'lab' ? 'text-gray-900 dark:text-white' : 'hover:text-primary'} transition-colors`}>{t.lab}</button>
            <button onClick={() => handleTabClick('game')} className={`${activeTab === 'game' ? 'text-gray-900 dark:text-white' : 'hover:text-primary'} transition-colors`}>{t.game}</button>
            <button onClick={() => handleTabClick('ranks')} className={`${activeTab === 'ranks' ? 'text-gray-900 dark:text-white' : 'hover:text-primary'} transition-colors`}>{t.leaderboard}</button>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 transition-all"
              title={t.themeToggle}
            >
              <span className="material-symbols-outlined">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </button>
            <LanguageToggle current={lang} onToggle={setLang} />
            <div className="h-6 w-px bg-gray-200 dark:bg-white/10 hidden sm:block"></div>
            
            {scout ? (
              <button 
                onClick={() => setActiveTab('profile')}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 border border-gray-200 dark:border-white/5 transition-all group"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-primary to-blue-500 flex items-center justify-center text-[10px] font-bold text-[#050a09] overflow-hidden">
                  <img src={scout.avatar} className="w-full h-full object-cover" />
                </div>
                <span className="text-sm font-medium group-hover:text-gray-900 dark:group-hover:text-white text-gray-600 dark:text-gray-300 hidden sm:inline">{scout.name}</span>
              </button>
            ) : (
              <button 
                onClick={onAuthTrigger}
                className="bg-primary text-[#050a09] font-bold px-6 py-2 rounded-full shadow-glow text-sm hover:scale-105 active:scale-95 transition-all"
              >
                {t.login}
              </button>
            )}
          </div>
        </div>
      </nav>

      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          {children}
        </div>
      </main>

      <nav className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[95%] glass-panel rounded-pill py-3 px-6 z-50 flex justify-between items-center shadow-glow">
        {[
          { id: 'home', icon: 'home' },
          { id: 'community', icon: 'forum' },
          { id: 'lab', icon: 'biotech' },
          { id: 'game', icon: 'sports_esports' },
          { id: 'b2b', icon: 'business_center' },
          { id: 'profile', icon: 'person' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => handleTabClick(item.id)}
            className={`transition-all ${activeTab === item.id ? 'text-primary' : 'text-gray-500'}`}
          >
            <span className="material-symbols-outlined text-[24px]">{item.icon}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};
