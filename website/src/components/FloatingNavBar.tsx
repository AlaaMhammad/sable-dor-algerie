import { Zap, Home, Clock, User, ShoppingBag } from 'lucide-react';

interface FloatingNavBarProps {
  currentScreen: 'home' | 'test' | 'services' | 'history' | 'profile';
  onNavigate: (screen: 'home' | 'test' | 'services' | 'history' | 'profile') => void;
  isVisible: boolean;
}

export function FloatingNavBar({ currentScreen, onNavigate, isVisible }: FloatingNavBarProps) {
  const navItems = [
    { id: 'home' as const, icon: Home },
    { id: 'test' as const, icon: Zap },
    { id: 'services' as const, icon: ShoppingBag },
    { id: 'history' as const, icon: Clock },
    { id: 'profile' as const, icon: User }
  ];

  return (
    <div 
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-32 opacity-0 pointer-events-none'
      }`}
      style={{ maxWidth: '440px', width: 'calc(100% - 32px)' }}
    >
      <div className="bg-gradient-to-r from-purple-900/90 to-blue-900/90 backdrop-blur-xl border border-purple-500/30 rounded-full px-2 py-2.5 shadow-2xl shadow-purple-500/20">
        <div className="flex items-center justify-around gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`p-3 rounded-full transition-all ${
                  isActive ? 'bg-white/20 scale-110' : 'hover:bg-white/10'
                }`}
              >
                <Icon 
                  className={`w-6 h-6 transition-colors ${
                    isActive ? 'text-white' : 'text-purple-300'
                  }`}
                  strokeWidth={isActive ? 2 : 1.5}
                  fill={isActive && item.id === 'test' ? 'white' : 'none'}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}