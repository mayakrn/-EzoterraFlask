import { Button } from '@/components/ui/button';
import { Rocket, Calendar, Star } from 'lucide-react';
import { useLocation } from 'wouter';

export default function Home() {
  const [, setLocation] = useLocation();

  const handleStartJourney = () => {
    setLocation('/profile');
  };

  const handleDailyQuick = () => {
    setLocation('/forecast');
  };

  return (
    <section className="p-6 text-center">
      <div className="relative mb-8">
        <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-mystic-600 to-mystic-800 flex items-center justify-center mystical-border p-1">
          <div className="w-full h-full rounded-full bg-space-950 flex items-center justify-center">
            <Star className="w-16 h-16 text-gold-400 floating-animation" />
          </div>
        </div>
      </div>
      
      <h1 className="text-3xl font-serif text-gradient mb-4">
        Добро пожаловать в мир Майянской мудрости
      </h1>
      
      <p className="text-space-300 mb-8 leading-relaxed">
        Откройте тайны своей души через древний календарь Майя. Получите персональный прогноз, 
        узнайте свой Кин рождения и обретите гармонию с космическими ритмами.
      </p>
      
      <div className="space-y-4">
        <Button
          onClick={handleStartJourney}
          className="w-full gold-gradient text-space-950 font-semibold py-4 px-6 rounded-xl hover:scale-105 transition-transform duration-200 pulse-gold"
          data-testid="start-journey-button"
        >
          <Rocket className="mr-2 w-4 h-4" />
          Начать путешествие
        </Button>
        
        <Button
          onClick={handleDailyQuick}
          variant="outline"
          className="w-full bg-mystic-800/50 border border-mystic-700 text-space-100 font-medium py-3 px-6 rounded-xl hover:bg-mystic-700/50 transition-colors"
          data-testid="daily-quick-button"
        >
          <Calendar className="mr-2 w-4 h-4" />
          Сегодняшний прогноз
        </Button>
      </div>
    </section>
  );
}
