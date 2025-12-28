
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
import { AdminDashboard } from './views/AdminDashboard';
import { AddBusiness } from './views/AddBusiness';
import { AuthModal } from './components/AuthModal';
import { Language, UserProfile, Business } from './types';
import { TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('AR');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState('home');
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const savedSession = localStorage.getItem('thiqa_session');
    if (savedSession) {
      setUser(JSON.parse(savedSession));
    }
    const savedTheme = localStorage.getItem('thiqa_theme') as 'dark' | 'light' || 'dark';
    setTheme(savedTheme);
    document.documentElement.className = savedTheme;
  }, []);

  const handleSetTheme = (newTheme: 'dark' | 'light') => {
    setTheme(newTheme);
    localStorage.setItem('thiqa_theme', newTheme);
    document.documentElement.className = newTheme;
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

  const handleStartVerification = (biz: Business) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    setSelectedBusiness(biz);
    setActiveTab('lab');
  };

  const renderContent = () => {
    if (activeTab === 'details' && selectedBusiness) {
      return (
        <BusinessDetails 
          business={selectedBusiness} 
          lang={lang} 
          onBack={() => setActiveTab('home')} 
          onVerifyClick={handleStartVerification}
        />
      );
    }

    switch (activeTab) {
      case 'home':
        return <Home lang={lang} onSelectBusiness={handleSelectBusiness} onRegisterClick={() => setActiveTab('add_business')} />;
      case 'lab':
        return user ? <ReviewLab lang={lang} scout={user} preSelectedBusiness={selectedBusiness} onComplete={() => setActiveTab('home')} /> : null;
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
      case 'admin':
        return user?.role === 'ADMIN' ? <AdminDashboard lang={lang} /> : <Home lang={lang} onSelectBusiness={handleSelectBusiness} onRegisterClick={() => setActiveTab('add_business')} />;
      case 'add_business':
        return user ? <AddBusiness lang={lang} onComplete={() => setActiveTab('home')} /> : null;
      case 'registration':
        return <Registration lang={lang} onComplete={() => setActiveTab('b2b')} />;
      default:
        return <Home lang={lang} onSelectBusiness={handleSelectBusiness} onRegisterClick={() => setActiveTab('add_business')} />;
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
      onAuthTrigger={() => setShowAuthModal(true)}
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
