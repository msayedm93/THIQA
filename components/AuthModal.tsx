
import React, { useState } from 'react';
import { UserProfile, ScoutLevel, Language } from '../types';
import { TRANSLATIONS, MOCK_USER } from '../constants';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: UserProfile) => void;
  lang: Language;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccess, lang }) => {
  const t = TRANSLATIONS[lang];
  // Add isRtl definition derived from lang prop
  const isRtl = lang === 'AR';
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Admin Access Shortcut for the User
    if (isLogin && email === 'admin@thiqa.ai') {
        localStorage.setItem('thiqa_session', JSON.stringify(MOCK_USER));
        onSuccess(MOCK_USER);
        onClose();
        return;
    }

    if (isLogin) {
      const users = JSON.parse(localStorage.getItem('thiqa_users') || '[]');
      const user = users.find((u: any) => u.email === email && u.password === password);
      if (user) {
        localStorage.setItem('thiqa_session', JSON.stringify(user.profile));
        onSuccess(user.profile);
        onClose();
      } else {
        setError(lang === 'EN' ? 'Invalid credentials' : 'بيانات الدخول غير صحيحة');
      }
    } else {
      if (!name || !email || !password) {
        setError(lang === 'EN' ? 'All fields are required' : 'جميع الحقول مطلوبة');
        return;
      }
      const users = JSON.parse(localStorage.getItem('thiqa_users') || '[]');
      if (users.find((u: any) => u.email === email)) {
        setError(lang === 'EN' ? 'Email already registered' : 'البريد الإلكتروني مسجل بالفعل');
        return;
      }

      const newUserProfile: UserProfile = {
        id: `u-${Date.now()}`,
        name,
        email,
        avatar: `https://picsum.photos/seed/${email}/200`,
        role: 'USER',
        level: ScoutLevel.ROOKIE,
        xp: 0,
        verifications: 0,
        badges: ['New Scout'],
        bio: lang === 'EN' ? 'I am a new Thiqa Scout!' : 'أنا كشاف ثقة جديد!'
      };

      const newUser = {
        email,
        password,
        profile: newUserProfile
      };

      users.push(newUser);
      localStorage.setItem('thiqa_users', JSON.stringify(users));
      localStorage.setItem('thiqa_session', JSON.stringify(newUserProfile));
      onSuccess(newUserProfile);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-zinc-900 w-full max-w-md rounded-[32px] overflow-hidden shadow-2xl border border-white/10 relative">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-500 hover:text-gray-800 dark:hover:text-white transition-colors"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        <div className="p-10 space-y-8">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto text-primary shadow-glow mb-4">
              <span className="material-symbols-outlined text-[32px]">verified_user</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
              {isLogin ? t.login : t.signup}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              {isLogin ? (lang === 'EN' ? 'Welcome back to the trust engine' : 'مرحباً بعودتك إلى محرك الثقة') : (lang === 'EN' ? 'Join the neural scout network' : 'انضم إلى شبكة الكشافة العصبية')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-2">{t.name}</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl px-5 py-4 text-gray-900 dark:text-white focus:border-primary transition-all outline-none"
                  placeholder="John Doe"
                />
              </div>
            )}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-2">{t.email}</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl px-5 py-4 text-gray-900 dark:text-white focus:border-primary transition-all outline-none"
                placeholder="name@email.com"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-2">{t.password}</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl px-5 py-4 text-gray-900 dark:text-white focus:border-primary transition-all outline-none"
                placeholder="••••••••"
              />
            </div>

            {error && <p className="text-red-500 text-xs text-center font-bold">{error}</p>}
            
            <div className="bg-primary/10 border border-primary/20 p-3 rounded-xl text-[10px] text-primary font-bold text-center">
                {isRtl ? 'استخدم admin@thiqa.ai للدخول كأدمن' : 'Use admin@thiqa.ai for Admin Login'}
            </div>

            <button 
              type="submit"
              className="w-full bg-primary text-[#050a09] font-bold py-5 rounded-2xl shadow-glow hover:scale-[1.02] active:scale-95 transition-all mt-4"
            >
              {isLogin ? t.login : t.signup}
            </button>
          </form>

          <div className="text-center pt-4">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm font-bold text-gray-500 hover:text-primary transition-colors"
            >
              {isLogin ? t.noAccount : t.hasAccount}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
