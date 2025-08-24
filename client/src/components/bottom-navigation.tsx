import { Home, UserCheck, Gem, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BottomNavigationProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const navItems = [
  { path: '/', icon: Home, label: 'Главная' },
  { path: '/profile', icon: UserCheck, label: 'Профиль' },
  { path: '/forecast', icon: Gem, label: 'Прогноз' },
  { path: '/practices', icon: Heart, label: 'Практики' },
];

export function BottomNavigation({ currentPath, onNavigate }: BottomNavigationProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-space-900/90 backdrop-blur-sm border-t border-mystic-900/30">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPath === item.path;
          
          return (
            <button
              key={item.path}
              onClick={() => onNavigate(item.path)}
              className={cn(
                "flex flex-col items-center p-3 transition-colors",
                isActive ? "text-gold-400" : "text-space-400"
              )}
              data-testid={`bottom-nav-${item.path}`}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
