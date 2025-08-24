import { Star, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="bg-space-900/80 backdrop-blur-sm border-b border-mystic-900/30 sticky top-0 z-40">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Star className="text-gold-400 w-5 h-5" />
            <h1 className="font-serif text-lg text-gradient">Ezoterra · Майя</h1>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onMenuClick}
            className="p-2 rounded-lg bg-mystic-800/50 hover:bg-mystic-700/50 transition-colors"
            data-testid="menu-button"
          >
            <Menu className="text-gold-400 w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
