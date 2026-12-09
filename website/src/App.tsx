import { useState } from 'react';
import { SpeedTest } from './components/SpeedTest';
import { Home } from './components/Home';
import { Services } from './components/Services';
import { History } from './components/History';
import { ProfileScreen } from './components/ProfileScreen';
import { FloatingNavBar } from './components/FloatingNavBar';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import { ForgotPassword } from './components/ForgotPassword';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsConditions } from './components/TermsConditions';
import { HelpSupport } from './components/HelpSupport';
import { EditAccount } from './components/EditAccount';
import { LandingPage } from './components/LandingPage';
import { Blog } from './components/Blog';
import { BlogArticle } from './components/BlogArticle';
import { Menu, X } from 'lucide-react';

export interface SpeedResult {
  id: string;
  download: number;
  upload: number;
  ping: number;
  date: string;
  time: string;
  provider: string;
  quality: 'excellent' | 'good' | 'fair' | 'poor';
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authScreen, setAuthScreen] = useState<'login' | 'signup' | 'forgot'>('login');
  const [currentScreen, setCurrentScreen] = useState<'landing' | 'blog' | 'article' | 'app' | 'home' | 'test' | 'services' | 'history' | 'profile' | 'privacy' | 'terms' | 'help' | 'edit'>('landing');
  const [currentArticleId, setCurrentArticleId] = useState<number>(1);
  const [isNavVisible, setIsNavVisible] = useState(true);
  
  const [results, setResults] = useState<SpeedResult[]>([
    {
      id: '1',
      download: 85.5,
      upload: 42.3,
      ping: 3,
      date: '2024-02-20',
      time: '14:30',
      provider: 'Algérie Télécom',
      quality: 'excellent'
    },
    {
      id: '2',
      download: 45.2,
      upload: 22.1,
      ping: 12,
      date: '2024-02-19',
      time: '09:15',
      provider: 'Ooredoo',
      quality: 'good'
    },
    {
      id: '3',
      download: 25.8,
      upload: 12.5,
      ping: 28,
      date: '2024-02-18',
      time: '16:45',
      provider: 'Mobilis',
      quality: 'fair'
    }
  ]);

  const addResult = (result: SpeedResult) => {
    setResults([result, ...results]);
  };

  // Auth Screens
  if (!isLoggedIn) {
    // Show Landing Page, Blog or Article even when not logged in
    if (currentScreen === 'landing') {
      return (
        <LandingPage 
          onGetStarted={() => setCurrentScreen('app')}
          onNavigateToBlog={() => setCurrentScreen('blog')}
        />
      );
    }

    if (currentScreen === 'blog') {
      return (
        <Blog 
          onBack={() => setCurrentScreen('landing')}
          onReadArticle={(id) => {
            setCurrentArticleId(id);
            setCurrentScreen('article');
          }}
        />
      );
    }

    if (currentScreen === 'article') {
      return (
        <BlogArticle 
          articleId={currentArticleId}
          onBack={() => setCurrentScreen('blog')}
        />
      );
    }

    // Login flow
    if (currentScreen === 'app' || authScreen === 'login') {
      return (
        <Login 
          onLogin={() => {
            setIsLoggedIn(true);
            setCurrentScreen('home');
          }}
          onNavigateToSignup={() => setAuthScreen('signup')}
          onNavigateToForgotPassword={() => setAuthScreen('forgot')}
          onBackToWebsite={() => setCurrentScreen('landing')}
        />
      );
    }
    
    if (authScreen === 'signup') {
      return (
        <Signup 
          onSignup={() => {
            setIsLoggedIn(true);
            setCurrentScreen('home');
          }}
          onNavigateToLogin={() => setAuthScreen('login')}
        />
      );
    }
    
    if (authScreen === 'forgot') {
      return (
        <ForgotPassword 
          onNavigateToLogin={() => setAuthScreen('login')}
        />
      );
    }
  }

  // Landing, Blog, Article when logged in
  if (currentScreen === 'landing') {
    return (
      <LandingPage 
        onGetStarted={() => setCurrentScreen('home')}
        onNavigateToBlog={() => setCurrentScreen('blog')}
      />
    );
  }

  if (currentScreen === 'blog') {
    return (
      <Blog 
        onBack={() => setCurrentScreen('landing')}
        onReadArticle={(id) => {
          setCurrentArticleId(id);
          setCurrentScreen('article');
        }}
      />
    );
  }

  if (currentScreen === 'article') {
    return (
      <BlogArticle 
        articleId={currentArticleId}
        onBack={() => setCurrentScreen('blog')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0F0B1F]">
      <div className="w-full max-w-[440px] mx-auto bg-[#0F0B1F] min-h-screen relative">
        {currentScreen === 'home' && <Home />}
        {currentScreen === 'test' && <SpeedTest onTestComplete={addResult} />}
        {currentScreen === 'services' && <Services />}
        {currentScreen === 'history' && <History results={results} />}
        {currentScreen === 'profile' && (
          <ProfileScreen 
            onNavigate={(screen) => setCurrentScreen(screen)}
            onLogout={() => {
              setIsLoggedIn(false);
              setCurrentScreen('landing');
              setAuthScreen('login');
            }}
          />
        )}
        {currentScreen === 'privacy' && (
          <PrivacyPolicy 
            onBack={() => setCurrentScreen('profile')} 
          />
        )}
        {currentScreen === 'terms' && (
          <TermsConditions 
            onBack={() => setCurrentScreen('profile')} 
          />
        )}
        {currentScreen === 'help' && (
          <HelpSupport 
            onBack={() => setCurrentScreen('profile')} 
          />
        )}
        {currentScreen === 'edit' && (
          <EditAccount 
            onBack={() => setCurrentScreen('profile')} 
          />
        )}

        {/* Floating Navigation Bar - Hide on sub-screens */}
        {!['privacy', 'terms', 'help', 'edit'].includes(currentScreen) && (
          <FloatingNavBar 
            currentScreen={currentScreen as 'home' | 'test' | 'services' | 'history' | 'profile'}
            onNavigate={(screen) => setCurrentScreen(screen)}
            isVisible={isNavVisible}
          />
        )}

        {/* Toggle Button - Hide on sub-screens */}
        {!['privacy', 'terms', 'help', 'edit'].includes(currentScreen) && (
          <button
            onClick={() => setIsNavVisible(!isNavVisible)}
            className="fixed top-6 left-6 z-50 w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full shadow-2xl shadow-purple-500/40 flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
          >
            {isNavVisible ? (
              <X className="w-5 h-5 text-white" strokeWidth={2} />
            ) : (
              <Menu className="w-5 h-5 text-white" strokeWidth={2} />
            )}
          </button>
        )}
      </div>
    </div>
  );
}