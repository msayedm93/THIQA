
import React, { useState } from 'react';
import { Language, UserProfile, CommunityPost } from '../types';
import { TRANSLATIONS, MOCK_POSTS } from '../constants';

interface CommunityProps {
  lang: Language;
  user: UserProfile;
}

export const Community: React.FC<CommunityProps> = ({ lang, user }) => {
  const t = TRANSLATIONS[lang];
  const [posts, setPosts] = useState<CommunityPost[]>(MOCK_POSTS);
  const [newPost, setNewPost] = useState('');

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
      timestamp: 'Just now'
    };
    setPosts([post, ...posts]);
    setNewPost('');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-bold tracking-tight">{t.community}</h2>
          <p className="text-gray-400 mt-2">Interact with fellow scouts and analyze real-world business intel.</p>
        </div>
      </div>

      {/* Post Box */}
      <div className="glass-panel p-6 rounded-card border-primary/20">
        <textarea
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
          placeholder={t.postIntel}
          className="w-full bg-transparent border-none focus:ring-0 text-white placeholder-gray-600 min-h-[100px] resize-none"
        />
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/5">
          <div className="flex gap-4">
             <button className="text-gray-500 hover:text-primary"><span className="material-symbols-outlined text-[20px]">add_photo_alternate</span></button>
             <button className="text-gray-500 hover:text-primary"><span className="material-symbols-outlined text-[20px]">sell</span></button>
          </div>
          <button 
            onClick={handlePost}
            className="bg-primary text-[#050a09] font-bold px-6 py-2 rounded-full shadow-glow"
          >
            Post
          </button>
        </div>
      </div>

      {/* Feed */}
      <div className="space-y-6">
        {posts.map(post => (
          <div key={post.id} className="glass-panel p-6 rounded-card space-y-4 hover:border-primary/20 transition-colors">
            <div className="flex justify-between items-start">
              <div className="flex gap-4">
                <img src={post.userAvatar} className="w-12 h-12 rounded-full border border-white/10" />
                <div>
                  <h4 className="font-bold text-white">@{post.userName}</h4>
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">{post.timestamp}</p>
                </div>
              </div>
              {post.tag && (
                <span className="bg-primary/10 text-primary text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest">
                  {post.tag}
                </span>
              )}
            </div>
            
            <p className="text-gray-300 leading-relaxed">{post.content}</p>
            
            {post.businessMentioned && (
              <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex items-center justify-between group cursor-pointer hover:bg-primary/10 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">storefront</span>
                  <span className="text-sm font-bold">{post.businessMentioned}</span>
                </div>
                <span className="material-symbols-outlined text-gray-600 group-hover:text-primary">arrow_forward</span>
              </div>
            )}

            <div className="flex gap-8 pt-4 border-t border-white/5">
               <button className="flex items-center gap-2 text-gray-500 hover:text-primary">
                 <span className="material-symbols-outlined text-[20px]">favorite</span>
                 <span className="text-sm font-bold">{post.likes}</span>
               </button>
               <button className="flex items-center gap-2 text-gray-500 hover:text-primary">
                 <span className="material-symbols-outlined text-[20px]">chat_bubble</span>
                 <span className="text-sm font-bold">{post.comments}</span>
               </button>
               <button className="flex items-center gap-2 text-gray-500 hover:text-primary">
                 <span className="material-symbols-outlined text-[20px]">share</span>
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
