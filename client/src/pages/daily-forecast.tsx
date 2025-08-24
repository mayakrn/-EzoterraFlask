import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Gem, Search, Calendar, Heart, Briefcase, Smile, Lightbulb } from 'lucide-react';
import { mayanApi } from '@/lib/api';
import { DailyForecast } from '@/types/mayan';

export default function DailyForecastPage() {
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const {
    data: forecast,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['/api/daily', selectedDate],
    queryFn: () => mayanApi.getDailyForecast(selectedDate),
    enabled: false, // We'll trigger manually
  });

  // Fetch forecast for today on component mount
  useEffect(() => {
    refetch();
  }, [refetch]);

  const handleGetForecast = () => {
    refetch();
  };

  const forecastAreas = [
    {
      key: 'love',
      icon: Heart,
      title: 'Любовь и отношения',
      content: forecast?.forecast.love,
    },
    {
      key: 'work',
      icon: Briefcase,
      title: 'Работа и карьера',
      content: forecast?.forecast.work,
    },
    {
      key: 'mood',
      icon: Smile,
      title: 'Настроение',
      content: forecast?.forecast.mood,
    },
    {
      key: 'tips',
      icon: Lightbulb,
      title: 'Советы дня',
      content: forecast?.forecast.tips,
    },
  ];

  return (
    <section className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-serif text-gradient mb-2 flex items-center">
          <Gem className="mr-2 w-6 h-6" />
          Ежедневный прогноз
        </h2>
        <p className="text-space-300">Откройте энергии сегодняшнего дня</p>
      </div>

      {/* Date Selector */}
      <Card className="card-gradient border border-mystic-800 mb-6">
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="flex-1 bg-space-800 border-mystic-700 text-space-100 focus:border-gold-400 focus:ring-gold-400/20"
              data-testid="input-forecast-date"
            />
            <Button
              onClick={handleGetForecast}
              disabled={isLoading}
              className="gold-gradient text-space-950 font-medium py-2 px-4 rounded-lg hover:scale-105 transition-transform"
              data-testid="button-get-forecast"
            >
              <Search className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {isLoading && (
        <Card className="card-gradient border border-mystic-800 mb-6">
          <CardContent className="p-6 text-center">
            <Gem className="w-8 h-8 text-gold-400 animate-spin mx-auto mb-2" />
            <p className="text-space-300">Получаю прогноз...</p>
          </CardContent>
        </Card>
      )}

      {/* Forecast Results */}
      {forecast && !isLoading && (
        <>
          {/* Current Day Info */}
          <Card className="card-gradient border border-gold-600/30 mystical-border mb-6">
            <CardContent className="p-6">
              <div className="text-center mb-4">
                <div className="inline-flex items-center justify-center w-16 h-16 gold-gradient rounded-full mb-3">
                  <Calendar className="w-8 h-8 text-space-950" />
                </div>
                <h3 className="text-lg font-serif text-gradient">Кин дня</h3>
                <p className="text-3xl font-bold text-gold-400" data-testid="text-forecast-kin">
                  {forecast.kin}
                </p>
              </div>
              
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="text-xs text-space-400 uppercase tracking-wide">Печать</p>
                  <p className="text-lg font-semibold text-gradient" data-testid="text-forecast-seal">
                    {forecast.seal}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-space-400 uppercase tracking-wide">Тон</p>
                  <p className="text-lg font-semibold text-gradient" data-testid="text-forecast-tone">
                    {forecast.tone}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-space-400 uppercase tracking-wide">Волна</p>
                  <p className="text-lg font-semibold text-gradient" data-testid="text-forecast-wavespell">
                    {forecast.wavespell}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Forecast Content */}
          <div className="space-y-4">
            {forecastAreas.map((area) => {
              const Icon = area.icon;
              return (
                <Card key={area.key} className="card-gradient border border-mystic-800">
                  <CardContent className="p-6">
                    <h4 className="text-lg font-serif text-gold-400 mb-3 flex items-center">
                      <Icon className="mr-2 w-5 h-5" />
                      <span>{area.title}</span>
                    </h4>
                    <p className="text-space-200 leading-relaxed" data-testid={`text-forecast-${area.key}`}>
                      {area.content || 'Информация недоступна'}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
