
import React, { useState, useEffect } from 'react';
import { Language, Ticket } from '../types';
import { TRANSLATIONS } from '../constants';
import { DB } from '../storage';

export const B2BPortal: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'AR';
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [resolvingId, setResolvingId] = useState<string | null>(null);
  const [resolutionText, setResolutionText] = useState('');

  useEffect(() => {
    setTickets(DB.getTickets());
  }, []);

  const handleResolve = (id: string) => {
    if (!resolutionText.trim()) return;
    const all = DB.getTickets();
    const updated = all.map(t => t.id === id ? { ...t, status: 'Resolved' as const, responseFromBusiness: resolutionText } : t);
    
    // Update DB
    const target = updated.find(t => t.id === id)!;
    DB.saveTicket(target);
    
    // Update Business Score
    const businesses = DB.getBusinesses();
    const biz = businesses.find(b => b.id === target.businessId);
    if (biz) {
      biz.resolutionRate = Math.min(100, biz.resolutionRate + 5);
      DB.saveBusiness(biz);
    }

    setTickets(updated);
    setResolvingId(null);
    setResolutionText('');
  };

  return (
    <div className="space-y-12 animate-fade-in py-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-5xl font-black tracking-tighter text-gray-900 dark:text-white uppercase italic">{t.businessPortal}</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-3 text-lg">
            {isRtl ? 'إدارة سمعتك والرد على العملاء لزيادة ثقتهم.' : 'Manage your reputation and close the trust loop with customers.'}
          </p>
        </div>
        <div className="glass-panel px-8 py-5 rounded-[32px] flex flex-col items-center border-primary/30 shadow-glow">
            <span className="text-4xl font-black text-primary">88%</span>
            <span className="text-[10px] uppercase font-black text-primary/60 tracking-[0.3em] mt-1">{t.resolution}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: isRtl ? 'زيارات النهاردة' : 'Visits Today', val: '142', color: 'border-l-primary', icon: 'visibility' },
          { label: isRtl ? 'تدقيقات نشطة' : 'Active Audits', val: '28', color: 'border-l-blue-500', icon: 'fact_check' },
          { label: isRtl ? 'شكاوى مفتوحة' : 'Open Tickets', val: tickets.filter(t => t.status !== 'Resolved').length.toString(), color: 'border-l-orange-500', icon: 'confirmation_number' },
        ].map((stat, i) => (
          <div key={i} className={`glass-panel p-8 rounded-[32px] border-l-4 ${stat.color} hover:bg-white/5 transition-colors group`}>
            <div className="flex justify-between items-start">
              <p className="text-[11px] uppercase font-black text-gray-500 tracking-[0.2em] mb-2">{stat.label}</p>
              <span className="material-symbols-outlined text-gray-300 group-hover:text-primary transition-colors">{stat.icon}</span>
            </div>
            <p className="text-4xl font-black text-gray-900 dark:text-white">{stat.val}</p>
          </div>
        ))}
      </div>

      <section className="space-y-8">
        <h3 className="text-2xl font-bold flex items-center gap-3">
          <span className="material-symbols-outlined text-primary">confirmation_number</span>
          {isRtl ? 'مركز حل المشكلات' : 'Resolution Center'}
        </h3>
        
        <div className="grid grid-cols-1 gap-6">
          {tickets.length === 0 ? (
            <div className="p-20 glass-panel rounded-[40px] text-center text-gray-500 font-bold">
              {isRtl ? 'مفيش شكاوى حالياً، عاش!' : 'No active complaints. Great job!'}
            </div>
          ) : tickets.map(ticket => (
            <div key={ticket.id} className="glass-panel p-10 rounded-[40px] border-white/5 hover:border-primary/20 transition-all shadow-xl group">
               <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                  <div className="flex gap-5 items-center">
                    <div className="w-14 h-14 rounded-2xl bg-gray-100 dark:bg-white/5 flex items-center justify-center font-black text-gray-400 text-xl border border-gray-200 dark:border-white/10 group-hover:border-primary transition-colors">
                      {ticket.userName[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-xl text-gray-900 dark:text-white">@{ticket.userName}</h4>
                      <p className="text-[11px] text-gray-500 uppercase tracking-widest font-black mt-1">{ticket.createdAt}</p>
                    </div>
                  </div>
                  <span className={`text-[11px] px-4 py-1.5 rounded-full font-black uppercase tracking-widest shadow-sm ${ticket.status === 'Resolved' ? 'bg-primary/20 text-primary border border-primary/30' : 'bg-orange-500/20 text-orange-500 border border-orange-500/30 animate-pulse'}`}>
                    {ticket.status}
                  </span>
               </div>
               
               <div className="bg-gray-50 dark:bg-black/20 p-6 rounded-3xl mb-8 border border-gray-100 dark:border-white/5">
                  <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed italic">"{ticket.issue}"</p>
               </div>
               
               {ticket.status !== 'Resolved' ? (
                 <div className="space-y-6">
                    {resolvingId === ticket.id ? (
                      <div className="space-y-4 animate-fade-in">
                        <textarea 
                          autoFocus
                          value={resolutionText}
                          onChange={(e) => setResolutionText(e.target.value)}
                          placeholder={isRtl ? "كتبت للعميل إيه؟ (مثلاً: تم تعويض العميل، أو تم تغيير القطعة مجاناً)" : "How did you solve this issue? (e.g. Refunded, Parts Replaced...)"}
                          className="w-full bg-white dark:bg-zinc-900 border border-gray-200 dark:border-white/10 rounded-[24px] p-6 text-lg text-gray-900 dark:text-white focus:border-primary outline-none min-h-[150px]"
                        />
                        <div className="flex gap-4">
                          <button 
                            onClick={() => handleResolve(ticket.id)}
                            className="flex-1 bg-primary text-[#050a09] font-black py-4 rounded-2xl shadow-glow text-lg transform hover:scale-[1.02] active:scale-95 transition-all"
                          >
                            {isRtl ? 'إنهاء وحل المشكلة' : 'Close Ticket & Confirm Resolution'}
                          </button>
                          <button 
                            onClick={() => setResolvingId(null)}
                            className="px-8 py-4 bg-gray-100 dark:bg-white/5 text-gray-500 rounded-2xl font-bold"
                          >
                            {isRtl ? 'إلغاء' : 'Cancel'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button 
                        onClick={() => setResolvingId(ticket.id)}
                        className="w-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white font-black py-5 rounded-[24px] flex items-center justify-center gap-3 hover:bg-primary hover:text-[#050a09] transition-all transform hover:-translate-y-1"
                      >
                        <span className="material-symbols-outlined">edit_note</span>
                        {isRtl ? 'الرد على الكشاف' : 'RESPOND TO SCOUT'}
                      </button>
                    )}
                 </div>
               ) : (
                 <div className="bg-primary/5 p-8 rounded-3xl border border-primary/10 relative overflow-hidden group">
                    <p className="font-black text-primary text-xs uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm">verified</span>
                      {isRtl ? 'رد المكان' : 'Merchant Response'}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 text-lg italic leading-relaxed">
                      {ticket.responseFromBusiness}
                    </p>
                 </div>
               )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
