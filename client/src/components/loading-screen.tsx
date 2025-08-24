import { Star } from 'lucide-react';

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 cosmic-gradient flex items-center justify-center z-50">
      <div className="text-center">
        <div className="relative">
          <Star className="w-16 h-16 text-gold-400 floating-animation mx-auto" />
          <div className="absolute -inset-4 mystical-border rounded-full opacity-30"></div>
        </div>
        <h1 className="text-2xl font-serif text-gradient mt-6 mb-2">Ezoterra · Майя</h1>
        <p className="text-space-300 text-sm">Инициализация...</p>
      </div>
    </div>
  );
}
