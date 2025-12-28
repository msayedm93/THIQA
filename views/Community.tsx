
import React, { useState, useEffect } from 'react';
import { Language, UserProfile, CommunityPost, Business } from '../types';
import { TRANSLATIONS } from '../constants';
import { DB } from '../storage';

interface CommunityProps {
  lang: Language;
  user: UserProfile;
}

export const Community: React.FC<CommunityProps> = ({ lang, user }) => {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'AR';
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [newPost, setNewPost] = useState('');
  const [businesses, setBusinesses] = useState<Business[]>([]);

  useEffect(() => {
    setPosts(DB.getPosts());
    setBusinesses(DB.getBusinesses().slice(0, 3));
  }, []);

  const handlePost = () => {
    if (!newPost.trim()) return;
    const post: CommunityPost = {
      id: `p-${Date.now()}`,
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar,
      content: newPost,
      likes: 0,
      comments: 0,
      vouchCount: 0,
      flagCount: 0,
      timestamp: isRtl ? 'الآن' : 'Just now'
    };
    DB.savePost(post);
    setPosts([post, ...posts]);
    setNewPost('');
  };

  const handleInteraction = (postId: string, type: 'like' | 'vouch' | 'flag') => {
    DB.interactPost(postId, type);
    setPosts(DB.getPosts());
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 animate-fade-in max-w-7xl mx-auto py-6">
      {/* Sidebar: Scout Stats & Leaderboard Highlights */}
      <div className="hidden lg:flex flex-col gap-6">
        <div className="glass-panel p-6 rounded-[32px] border-primary/20 bg-primary/5">
          <h3 className="text-sm font-black uppercase tracking-widest text-primary mb-4">{isRtl ? 'بروفايلك' : 'Your Stats'}</h3>
          <div className="flex items-center gap-4 mb-4">
             <img src={user.avatar} className="w-12 h-12 rounded-full border-2 border-primary" />
             <div>
               <p className="font-bold text-gray-900 dark:text-white">@{user.name}</p>
               <p className="text-[10px] font-black text-primary uppercase">{user.level}</p>
             </div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center">
             <div className="bg-white/5 p-2 rounded-xl">
               <p className="text-xl font-black">{user.xp}</p>
               <p className="text-[8px] uppercase text-gray-500">XP</p>
             </div>
             <div className="bg-white/5 p-2 rounded-xl">
               <p className="text-xl font-black">{user.verifications}</p>
               <p className="text-[8px] uppercase text-gray-500">Proofs</p>
             </div>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-[32px] border-white/5">
          <h3 className="text-sm font-black uppercase tracking-widest text-gray-500 mb-4">{isRtl ? 'كشافة الأسبوع' : 'Top Scouts'}</h3>
          <div className="space-y-4">
             {[
               { name: 'Ziad_Dev', xp: '15.8k', avatar: 'https://picsum.photos/seed/z/100' },
               { name: 'Layla_S', xp: '12.4k', avatar: 'https://picsum.photos/seed/l/100' },
               { name: 'Omar_23', xp: '10.2k', avatar: 'https://picsum.photos/seed/o/100' }
             ].map((scout, i) => (
               <div key={i} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-black text-gray-600">#{i+1}</span>
                    <img src={scout.avatar} className="w-8 h-8 rounded-full" />
                    <span className="text-xs font-bold text-gray-400 group-hover:text-primary transition-colors">{scout.name}</span>
                  </div>
                  <span className="text-[10px] font-black text-primary">{scout.xp}</span>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Main Feed */}
      <div className="lg:col-span-2 space-y-6">
        <div className="glass-panel p-6 rounded-[32px] border-primary/30 shadow-glow relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-6xl">campaign</span>
          </div>
          <textarea
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder={t.postIntel}
            className="w-full bg-transparent border-none focus:ring-0 text-lg text-gray-900 dark:text-white placeholder-gray-500 min-h-[120px] resize-none"
          />
          <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/5">
            <div className="flex gap-4">
               <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-500 hover:text-primary hover:bg-primary/10 transition-all"><span className="material-symbols-outlined text-[20px]">add_photo_alternate</span></button>
               <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-500 hover:text-primary hover:bg-primary/10 transition-all"><span className="material-symbols-outlined text-[20px]">sell</span></button>
            </div>
            <button 
              onClick={handlePost}
              className="bg-primary text-[#050a09] font-black px-8 py-2.5 rounded-full shadow-glow transform hover:scale-105 active:scale-95 transition-all uppercase text-xs tracking-widest"
            >
              Post Intel
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {posts.map(post => (
            <div key={post.id} className="glass-panel p-8 rounded-[40px] border-white/5 space-y-6 group hover:border-primary/20 transition-all shadow-xl">
              <div className="flex justify-between items-start">
                <div className="flex gap-4 items-center">
                  <img src={post.userAvatar} className="w-14 h-14 rounded-2xl border border-white/10 shadow-lg" />
                  <div>
                    <h4 className="font-black text-lg text-gray-900 dark:text-white flex items-center gap-1.5">
                      @{post.userName}
                      {post.likes > 20 && <span className="material-symbols-outlined text-blue-400 text-sm">verified</span>}
                    </h4>
                    <p className="text-[10px] text-gray-500 uppercase font-black tracking-[0.2em] mt-1">{post.timestamp}</p>
                  </div>
                </div>
                {post.tag && (
                  <span className="bg-primary/10 text-primary text-[10px] px-4 py-1.5 rounded-full font-black uppercase tracking-widest border border-primary/20">
                    {post.tag}
                  </span>
                )}
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed italic">"{post.content}"</p>
              
              {post.businessMentioned && (
                <div className="bg-white/5 p-5 rounded-3xl border border-white/5 flex items-center justify-between group cursor-pointer hover:bg-primary/5 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined">storefront</span>
                    </div>
                    <div>
                      <span className="text-sm font-black uppercase tracking-tight block">{post.businessMentioned}</span>
                      <span className="text-[9px] text-gray-500 uppercase font-bold">Consensus Check</span>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-gray-600 group-hover:text-primary group-hover:translate-x-1 transition-all">arrow_forward</span>
                </div>
              )}

              <div className="flex items-center justify-between pt-6 border-t border-white/5">
                <div className="flex gap-6">
                   <button onClick={() => handleInteraction(post.id, 'like')} className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors group/btn">
                     <span className="material-symbols-outlined text-[20px] group-hover/btn:fill-1">favorite</span>
                     <span className="text-xs font-black">{post.likes}</span>
                   </button>
                   <button onClick={() => handleInteraction(post.id, 'vouch')} className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors">
                     <span className="material-symbols-outlined text-[20px]">thumb_up</span>
                     <span className="text-xs font-black">{post.vouchCount}</span>
                   </button>
                   <button onClick={() => handleInteraction(post.id, 'flag')} className="flex items-center gap-2 text-gray-500 hover:text-orange-500 transition-colors">
                     <span className="material-symbols-outlined text-[20px]">report</span>
                     <span className="text-xs font-black">{post.flagCount}</span>
                   </button>
                </div>
                <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-500 hover:text-primary transition-all">
                   <span className="material-symbols-outlined text-[20px]">share</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sidebar: Live Intel Updates & Trending Businesses */}
      <div className="hidden lg:flex flex-col gap-8">
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gray-500 flex items-center gap-2">
            <span className="material-symbols-outlined text-sm animate-pulse text-primary">circle</span>
            {isRtl ? 'توثيقات مباشرة' : 'Live Intel'}
          </h3>
          <div className="space-y-4">
             {businesses.map((biz, i) => (
               <div key={i} className="glass-panel p-4 rounded-2xl border-white/5 hover:border-primary/20 transition-all cursor-pointer group">
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary text-xs font-black">
                       {biz.trustScore}%
                     </div>
                     <div>
                       <p className="text-xs font-bold text-gray-900 dark:text-white truncate max-w-[120px]">{isRtl ? biz.nameAr : biz.name}</p>
                       <p className="text-[9px] text-gray-500 uppercase">{isRtl ? biz.categoryAr : biz.category}</p>
                     </div>
                  </div>
               </div>
             ))}
          </div>
        </div>

        <div className="glass-panel p-6 rounded-[32px] border-white/5 bg-gradient-to-br from-blue-500/5 to-primary/5">
          <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-6">{isRtl ? 'نادي النخبة' : 'Partner Lounge'}</h3>
          <div className="space-y-6">
             <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-center">
                <p className="text-[9px] font-black text-primary uppercase mb-1 tracking-widest">Active Resolution</p>
                <p className="text-2xl font-black">94%</p>
             </div>
             <p className="text-[10px] text-gray-500 italic text-center px-2">
               {isRtl ? 'الشركاء بيلتزموا بحل مشاكل العملاء خلال ٢٤ ساعة.' : 'Partners commit to resolving issues within 24 hours.'}
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};
