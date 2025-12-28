
import React, { useState, useEffect } from 'react';
import { Language, Business, UserProfile } from '../types';
import { TRANSLATIONS } from '../constants';
import { DB } from '../storage';
import { discoverNewBusinesses } from '../geminiService';

export const AdminDashboard: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'AR';
  const [activeTab, setActiveTab] = useState<'queue' | 'users' | 'stats' | 'discover'>('queue');
  const [pendingBiz, setPendingBiz] = useState<Business[]>([]);
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  
  // AI Discover State
  const [discoverQuery, setDiscoverQuery] = useState('');
  const [discoverResults, setDiscoverResults] = useState<any[]>([]);
  const [isDiscovering, setIsDiscovering] = useState(false);

  useEffect(() => {
    setPendingBiz(DB.getBusinesses().filter((b: Business) => b.status === 'PENDING'));
    const usersData = JSON.parse(localStorage.getItem('thiqa_users') || '[]');
    setAllUsers(usersData.map((u: any) => u.profile));
  }, []);

  const handleApprove = (id: string) => {
    const biz = DB.getBusinesses().find(b => b.id === id);
    if (biz) {
      biz.status = 'VERIFIED';
      biz.hasVerifiedShield = true;
      if (biz.onboardingType === 'PARTNER') {
        biz.isPartner = true;
      }
      DB.saveBusiness(biz);
      setPendingBiz(prev => prev.filter(b => b.id !== id));
    }
  };

  const handleAIDiscover = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!discoverQuery) return;
    setIsDiscovering(true);
    const results = await discoverNewBusinesses(discoverQuery);
    setDiscoverResults(results);
    setIsDiscovering(false);
  };

  const handleImport = (aiBiz: any) => {
    const newBiz: Business = {
      id: `ai-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      name: aiBiz.name,
      nameAr: aiBiz.nameAr,
      category: aiBiz.category,
      categoryAr: aiBiz.category, 
      status: 'PENDING',
      onboardingType: 'SCOUT', 
      trustScore: aiBiz.trustScore,
      reliability: 0,
      resolutionRate: 0,
      scoutConfidence: 10,
      responseTime: 'N/A',
      avgPrice: 0,
      location: { lat: 30.0444, lng: 31.2357, address: aiBiz.address },
      hasVerifiedShield: false,
      recentComplaints: [],
      addedBy: 'Thiqa AI Detection'
    };
    DB.saveBusiness(newBiz);
    setDiscoverResults(prev => prev.filter(b => b.name !== aiBiz.name));
    setPendingBiz(DB.getBusinesses().filter((b: Business) => b.status === 'PENDING'));
  };

  return (
    <div className="space-y-10 animate-fade-in py-6 max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="material-symbols-outlined text-primary text-4xl">admin_panel_settings</span>
            <h2 className="text-5xl font-black text-gray-900 dark:text-white tracking-tighter uppercase italic">{t.adminDashboard}</h2>
          </div>
          <p className="text-gray-500 dark:text-gray-400">{isRtl ? 'تحكم كامل في المنصة والناس والمحلات.' : 'Master control for platform, community, and merchant partners.'}</p>
        </div>
        
        <div className="flex flex-wrap gap-2 p-1.5 bg-gray-100 dark:bg-white/5 rounded-3xl border border-gray-200 dark:border-white/10">
          {[
            { id: 'queue', label: t.pendingVerifications, icon: 'approval_delegation' },
            { id: 'discover', label: t.aiDiscover, icon: 'insights' },
            { id: 'users', label: t.userManagement, icon: 'group_work' },
            { id: 'stats', label: t.systemStats, icon: 'query_stats' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3.5 rounded-2xl font-black text-xs tracking-widest uppercase transition-all ${activeTab === tab.id ? 'bg-primary text-[#050a09] shadow-glow' : 'text-gray-500 hover:text-gray-700 dark:hover:text-white'}`}
            >
              <span className="material-symbols-outlined text-[20px]">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'discover' && (
        <div className="space-y-10 animate-fade-in">
           <div className="glass-panel p-10 rounded-[40px] border-primary/20 bg-gradient-to-br from-primary/5 via-transparent to-blue-500/5">
              <div className="mb-8">
                 <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-2">Egypt Intelligence Engine</h3>
                 <p className="text-gray-500 text-sm">Discover and map new businesses across Egypt using Gemini AI + Google Search.</p>
              </div>
              <form onSubmit={handleAIDiscover} className="flex flex-col md:flex-row gap-4">
                 <input 
                    type="text" 
                    value={discoverQuery}
                    onChange={e => setDiscoverQuery(e.target.value)}
                    placeholder="e.g. 'أفضل عيادات أسنان في الشيخ زايد' or 'ميكانيكا سيارات في مدينة نصر'"
                    className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-primary transition-all text-lg font-arabic shadow-inner"
                 />
                 <button 
                    disabled={isDiscovering}
                    className="bg-primary text-black px-12 py-5 rounded-2xl font-black flex items-center justify-center gap-3 shadow-glow disabled:opacity-50 min-w-[200px] transition-transform active:scale-95"
                 >
                    {isDiscovering ? <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin"></div> : <span className="material-symbols-outlined">rocket_launch</span>}
                    {isRtl ? 'استكشاف ذكي' : 'SCAN EGYPT'}
                 </button>
              </form>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {discoverResults.map((res, i) => (
                <div key={i} className="glass-panel p-8 rounded-[40px] border-white/5 hover:border-primary/40 transition-all flex flex-col justify-between group shadow-xl">
                   <div>
                      <div className="flex justify-between items-start mb-6">
                         <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-primary border border-white/10 group-hover:bg-primary group-hover:text-black transition-all">
                            <span className="material-symbols-outlined">home_repair_service</span>
                         </div>
                         <div className="bg-yellow-500/10 text-yellow-500 text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest border border-yellow-500/20">
                           {res.trustScore}% Score
                         </div>
                      </div>
                      <h4 className="font-black text-2xl mb-1">{res.nameAr}</h4>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">{res.name}</p>
                      <p className="text-sm text-gray-400 leading-relaxed font-arabic mb-6 opacity-80">{res.address}</p>
                   </div>
                   <button 
                    onClick={() => handleImport(res)}
                    className="w-full bg-white/5 hover:bg-primary hover:text-black py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-2 border border-white/10 group-hover:border-transparent"
                   >
                    <span className="material-symbols-outlined text-sm">add</span>
                    {t.import} to verify
                   </button>
                </div>
              ))}
           </div>
        </div>
      )}

      {activeTab === 'queue' && (
        <section className="space-y-8">
          {pendingBiz.length === 0 ? (
            <div className="glass-panel p-24 text-center rounded-[50px] border-dashed border-2 border-gray-200 dark:border-white/10">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary shadow-glow">
                <span className="material-symbols-outlined text-5xl">inventory_2</span>
              </div>
              <p className="text-gray-500 font-black uppercase tracking-widest text-lg">{isRtl ? 'كله تمام، مفيش حاجة مستنية مراجعة.' : 'All verification queues clear.'}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {pendingBiz.map(biz => (
                <div key={biz.id} className={`glass-panel p-10 rounded-[48px] border-2 transition-all group shadow-2xl ${biz.onboardingType === 'PARTNER' ? 'border-yellow-500/30 bg-yellow-500/[0.03]' : 'border-white/5'}`}>
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        {biz.onboardingType === 'PARTNER' ? (
                          <span className="bg-yellow-500 text-black text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest">OFFICIAL PARTNER APP</span>
                        ) : (
                          <span className="bg-blue-500 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest">SCOUT LEAD</span>
                        )}
                      </div>
                      <h4 className="font-black text-3xl text-gray-900 dark:text-white mb-1 tracking-tighter">{biz.nameAr || biz.name}</h4>
                      <p className="text-xs font-black text-primary uppercase tracking-[0.2em]">{biz.categoryAr}</p>
                    </div>
                    <div className="text-right">
                       <p className="text-3xl font-black text-gray-400 group-hover:text-primary transition-colors">{biz.trustScore}%</p>
                       <p className="text-[8px] font-black text-gray-500 uppercase">Initial Rating</p>
                    </div>
                  </div>
                  
                  <div className="bg-white/5 p-6 rounded-3xl mb-10 border border-white/10 space-y-4">
                     <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-widest text-gray-500">
                        <span>Source Intel</span>
                        <span className="text-white">@{biz.addedBy || 'Scout_X'}</span>
                     </div>
                     <div className="flex justify-between items-center text-[11px] font-black uppercase tracking-widest text-gray-500">
                        <span>Physical Address</span>
                        <span className="text-white text-right truncate max-w-[150px]">{biz.location.address}</span>
                     </div>
                  </div>

                  <div className="flex gap-4">
                    <button onClick={() => handleApprove(biz.id)} className={`flex-1 ${biz.onboardingType === 'PARTNER' ? 'bg-yellow-500' : 'bg-primary'} text-black font-black py-5 rounded-[24px] shadow-glow transform active:scale-95 transition-all text-sm tracking-widest uppercase`}>
                      APPROVE & DEPLOY
                    </button>
                    <button className="px-8 py-5 bg-red-500/10 text-red-500 font-black rounded-[24px] border border-red-500/20 hover:bg-red-500 hover:text-white transition-all text-xs uppercase tracking-widest">
                      REJECT
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {activeTab === 'stats' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
           {[
             { label: 'Platform Trust Index', val: '84.2', change: '+2.4%', icon: 'trending_up', color: 'text-primary' },
             { label: 'Premium Partners', val: DB.getBusinesses().filter(b => b.onboardingType === 'PARTNER').length.toString(), change: '+2', icon: 'verified', color: 'text-yellow-500' },
             { label: 'Scout Network', val: allUsers.length.toString(), change: '+8%', icon: 'hub', color: 'text-blue-500' },
             { label: 'Audit Velocity', val: '124/hr', change: '+14%', icon: 'bolt', color: 'text-orange-500' }
           ].map((s, i) => (
             <div key={i} className="glass-panel p-10 rounded-[44px] border-white/5 space-y-4 hover:bg-white/5 transition-all group">
                <div className={`w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center ${s.color} border border-white/10 group-hover:scale-110 transition-transform`}>
                  <span className="material-symbols-outlined text-3xl">{s.icon}</span>
                </div>
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">{s.label}</p>
                <div className="flex items-baseline gap-4">
                  <p className="text-5xl font-black text-gray-900 dark:text-white tracking-tighter italic">{s.val}</p>
                  <span className={`font-black text-[10px] ${s.color}`}>{s.change}</span>
                </div>
             </div>
           ))}
        </div>
      )}
    </div>
  );
};
