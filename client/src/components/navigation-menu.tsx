import { UserCheck, Gem, ScrollText, Heart, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface NavigationMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
  currentPath: string;
}

const navItems = [
  { path: '/profile', icon: UserCheck, label: 'Профиль души' },
  { path: '/forecast', icon: Gem, label: 'Ежедневный прогноз' },
  { path: '/passport', icon: ScrollText, label: 'PDF Паспорт' },
  { path: '/practices', icon: Heart, label: 'Практики' },
];

export function NavigationMenu({ isOpen, onClose, onNavigate, currentPath }: NavigationMenuProps) {
  return (
    <div
      className={cn(
        "fixed inset-y-0 right-0 w-64 bg-space-900/95 backdrop-blur-sm transform transition-transform duration-300 z-50 border-l border-mystic-900/30",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}
    >
      <div className="p-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="mb-6 p-2 rounded-lg bg-mystic-800/50 hover:bg-mystic-700/50 transition-colors"
          data-testid="close-menu-button"
        >
          <X className="text-gold-400 w-4 h-4" />
        </Button>
        
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                onClick={() => {
                  onNavigate(item.path);
                  onClose();
                }}
                className={cn(
                  "flex items-center space-x-3 p-3 rounded-lg w-full text-left transition-colors",
                  currentPath === item.path
                    ? "bg-mystic-800/50 text-gold-400"
                    : "hover:bg-mystic-800/30 text-space-300"
                )}
                data-testid={`nav-item-${item.path}`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
