import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, Star, X, User, Settings, Info, MessageCircle } from 'lucide-react';
import { useLocation } from 'wouter';

interface HeaderProps {
  onProfileOpen?: () => void;
}

export function Header({ onProfileOpen }: HeaderProps) {
  const [showSidebar, setShowSidebar] = useState(false);
  const [, setLocation] = useLocation();

  const handleMenuItemClick = (item: string) => {
    if (item === 'profile') {
      setLocation('/profile');
    }
    setShowSidebar(false);
  };

  return (
    <>
      {/* Хедер */}
      <div className="flex justify-between items-center p-4 bg-gradient-to-r from-purple-900/50 to-indigo-900/50 backdrop-blur-sm border-b border-white/10">
        {/* Иконка-звезда слева */}
        <div className="w-10 h-10 flex items-center justify-center">
          <Star className="w-6 h-6 text-yellow-300" />
        </div>
        
        {/* Логотип по центру */}
        <div className="text-white font-bold text-xl tracking-wide">
          EZOTERRA
        </div>
        
        {/* Бургер-меню справа */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowSidebar(true)}
          className="text-white hover:bg-white/10 w-10 h-10 p-0"
          data-testid="menu-toggle"
        >
          <Menu className="w-6 h-6" />
        </Button>
      </div>

      {/* Боковое меню */}
      {showSidebar && (
        <>
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setShowSidebar(false)}
          />
          
          {/* Сайдбар */}
          <div className="fixed top-0 right-0 h-full w-80 bg-gradient-to-b from-purple-900 to-indigo-900 backdrop-blur-lg border-l border-white/20 z-50 transform translate-x-0 transition-transform">
            <div className="p-4">
              {/* Заголовок с кнопкой закрытия */}
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-white text-lg font-medium">Меню</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowSidebar(false)}
                  className="text-white hover:bg-white/10 w-8 h-8 p-0"
                  data-testid="menu-close"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Пункты меню */}
              <div className="space-y-2">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-white hover:bg-white/10 h-12"
                  onClick={() => handleMenuItemClick('profile')}
                  data-testid="menu-profile"
                >
                  <User className="w-5 h-5 mr-3" />
                  Профиль
                </Button>
                
                <Button
                  variant="ghost"
                  className="w-full justify-start text-white hover:bg-white/10 h-12"
                  onClick={() => handleMenuItemClick('settings')}
                  data-testid="menu-settings"
                >
                  <Settings className="w-5 h-5 mr-3" />
                  Настройки
                </Button>
                
                <Button
                  variant="ghost"
                  className="w-full justify-start text-white hover:bg-white/10 h-12"
                  onClick={() => handleMenuItemClick('about')}
                  data-testid="menu-about"
                >
                  <Info className="w-5 h-5 mr-3" />
                  О приложении
                </Button>
                
                <Button
                  variant="ghost"
                  className="w-full justify-start text-white hover:bg-white/10 h-12"
                  onClick={() => handleMenuItemClick('support')}
                  data-testid="menu-support"
                >
                  <MessageCircle className="w-5 h-5 mr-3" />
                  Поддержка
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
