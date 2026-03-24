import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import SchemeDetailsModal from './components/SchemeDetailsModal';
import AuthModal from './components/AuthModal';
import { getSession, signOut } from './services/authService';
import { supabase } from './services/supabaseClient';

function App() {
  const [language, setLanguage] = useState('en');

  // Auth state
  const [user, setUser] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Search Modal State
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [currentSearchQuery, setCurrentSearchQuery] = useState('');

  // Restore session on mount and listen for auth changes
  useEffect(() => {
    getSession().then(session => {
      if (session?.user) setUser(session.user);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ta' : 'en');
  };

  const handleSearch = (query) => {
    setCurrentSearchQuery(query);
    setIsSearchModalOpen(true);
  };

  const handleLoginClick = () => {
    if (!user) {
      setIsAuthModalOpen(true);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    setUser(null);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50 text-gray-900">
      <Header
        language={language}
        toggleLanguage={toggleLanguage}
        onSearch={handleSearch}
        user={user}
        onLoginClick={handleLoginClick}
        onSignOut={handleSignOut}
      />
      <main className="flex-grow pt-16">
        <Home language={language} onApply={() => {}} onQuickView={handleSearch} />
      </main>

      {/* AI Search Results Modal */}
      <SchemeDetailsModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        query={currentSearchQuery}
        language={language}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={(u) => {
          setUser(u);
          setIsAuthModalOpen(false);
        }}
      />
    </div>
  );
}

export default App;
