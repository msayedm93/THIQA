
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Home } from './views/Home';
import { ReviewLab } from './views/ReviewLab';
import { AuditGame } from './views/AuditGame';
import { Leaderboard } from './views/Leaderboard';
import { B2BPortal } from './views/B2BPortal';
import { BusinessDetails } from './views/BusinessDetails';
import { Community } from './views/Community';
import { Profile } from './views/Profile';
import { Registration } from './views/Registration';
import { AuthModal } from './components/AuthModal';
import { Language, UserProfile, Business } from './types';
import { TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('EN');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState('home');
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Initialize Auth and Theme from LocalStorage
  useEffect(() => {
    const savedSession = localStorage.getItem('thiqa_session');
    if (savedSession) {
      setUser(JSON.parse(savedSession));
    }

    const savedTheme = localStorage.getItem('thiqa_theme') as 'dark' | 'light';
    const initialTheme = savedTheme || 'dark';
    setTheme(initialTheme);
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');
    document.documentElement.classList.toggle('light', initialTheme === 'light');
  }, []);

  const handleSetTheme = (newTheme: 'dark' | 'light') => {
    setTheme(newTheme);
    localStorage.setItem('thiqa_theme', newTheme);
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(newTheme);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('thiqa_session');
    setActiveTab('home');
  };

  const handleSelectBusiness = (biz: Business) => {
    setSelectedBusiness(biz);
    setActiveTab('details');
  };

  const handleAuthTrigger = () => {
    setShowAuthModal(true);
  };

  const renderContent = () => {
    if (activeTab === 'details' && selectedBusiness) {
      return (
        <BusinessDetails 
          business={selectedBusiness} 
          lang={lang} 
          onBack={() => setActiveTab('home')} 
        />
      );
    }

    switch (activeTab) {
      case 'home':
        return <Home lang={lang} onSelectBusiness={handleSelectBusiness} onRegisterClick={() => setActiveTab('registration')} />;
      case 'lab':
        return user ? <ReviewLab lang={lang} scout={user} /> : null;
      case 'game':
        return user ? <AuditGame lang={lang} scout={user} /> : null;
      case 'community':
        return user ? <Community lang={lang} user={user} /> : null;
      case 'profile':
        return user ? <Profile lang={lang} user={user} onLogout={handleLogout} /> : null;
      case 'ranks':
        return <Leaderboard lang={lang} />;
      case 'b2b':
        return <B2BPortal lang={lang} />;
      case 'registration':
        return <Registration lang={lang} onComplete={() => setActiveTab('b2b')} />;
      default:
        return <Home lang={lang} onSelectBusiness={handleSelectBusiness} onRegisterClick={() => setActiveTab('registration')} />;
    }
  };

  return (
    <Layout 
      lang={lang} 
      setLang={setLang} 
      scout={user} 
      activeTab={activeTab === 'details' ? 'home' : activeTab} 
      setActiveTab={setActiveTab}
      theme={theme}
      setTheme={handleSetTheme}
      onAuthTrigger={handleAuthTrigger}
    >
      {renderContent()}

      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={(profile) => setUser(profile)}
        lang={lang}
      />
    </Layout>
  );
};

export default App;
