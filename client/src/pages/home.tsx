import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Gem, Heart, ScrollText, User, Star } from 'lucide-react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { mayanApi } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

// Заранее известная дата рождения пользователя
const USER_PROFILE = {
  name: 'Пользователь',
  birth_date: '1990-06-15' // Можно поменять на нужную дату
};

export default function Home() {
  const { toast } = useToast();

  // Получить сегодняшний прогноз
  const {
    data: todayForecast,
    isLoading: isTodayLoading,
    refetch: getTodayForecast,
  } = useQuery({
    queryKey: ['/api/daily'],
    queryFn: () => mayanApi.getDailyForecast(),
    enabled: false,
  });

  // Генерация PDF
  const pdfMutation = useMutation({
    mutationFn: () => mayanApi.generatePdf({
      tg_name: USER_PROFILE.name,
      birth_date: USER_PROFILE.birth_date,
    }),
    onSuccess: (blob) => {
      // Скачать PDF
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `Ezoterra_Maya_passport_${USER_PROFILE.name}_${USER_PROFILE.birth_date.replace(/-/g, '')}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      toast({
        title: "Успех",
        description: "PDF-паспорт создан и скачан",
      });
    },
    onError: () => {
      toast({
        title: "Ошибка",
        description: "Не удалось создать PDF",
        variant: "destructive", 
      });
    },
  });

  const handleKinToday = () => {
    getTodayForecast();
  };

  const handleGeneratePdf = () => {
    pdfMutation.mutate();
  };

  return (
    <section className="p-4 max-w-md mx-auto">
      {/* Заголовок приложения */}
      <div className="text-center mb-4">
        <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-mystic-600 to-mystic-800 flex items-center justify-center mystical-border p-1 mb-3">
          <div className="w-full h-full rounded-full bg-space-950 flex items-center justify-center">
            <Star className="w-8 h-8 text-gold-400 floating-animation" />
          </div>
        </div>
        <h1 className="text-xl font-serif text-gradient mb-1">Ezoterra · Майя</h1>
        <p className="text-space-400 text-xs">Кин дня, Печати и Тоны. Профиль по календарю майя.</p>
      </div>

      {/* Главная кнопка Кин дня */}
      <Button
        onClick={handleKinToday}
        disabled={isTodayLoading}
        className="w-full bg-space-900 hover:bg-space-800 text-space-100 font-medium py-4 px-6 rounded-xl mb-4 transition-colors"
        data-testid="btn-kin-day"
      >
        {isTodayLoading ? 'Загружаю...' : 'Кин дня'}
      </Button>

      <p className="text-space-500 text-xs mb-4 text-center">
        Доступ: только для активных подписчиков
      </p>

      {/* Секция Сегодня */}
      {todayForecast && (
        <div className="mb-6">
          <h2 className="text-space-200 font-medium mb-2">Сегодня</h2>
          <p className="text-space-300 text-sm leading-relaxed">
            {todayForecast.forecast.intro} {todayForecast.forecast.tips}
          </p>
        </div>
      )}

      {!todayForecast && (
        <div className="mb-6">
          <h2 className="text-space-200 font-medium mb-2">Сегодня</h2>
          <p className="text-space-300 text-sm leading-relaxed">
            Краткая сводка дня по майянскому календарю. Полная интерпретация — в разделе «Кин дня».
          </p>
        </div>
      )}

      {/* 4 функциональные карточки */}
      <div className="grid grid-cols-2 gap-3">
        {/* Кин дня */}
        <Card 
          className="card-gradient border border-mystic-800 cursor-pointer hover:border-gold-600/30 transition-colors"
          onClick={handleKinToday}
          data-testid="card-kin-day"
        >
          <CardContent className="p-4">
            <h3 className="text-space-200 font-medium text-sm mb-1">Кин дня</h3>
            <p className="text-space-400 text-xs leading-tight">
              Печать, Тон, волновой модуль, рекомендации
            </p>
          </CardContent>
        </Card>

        {/* Профиль Майя */}
        <Card 
          className="card-gradient border border-mystic-800 cursor-pointer hover:border-gold-600/30 transition-colors"
          onClick={handleGeneratePdf}
          data-testid="card-profile-maya"
        >
          <CardContent className="p-4">
            <h3 className="text-space-200 font-medium text-sm mb-1">Профиль Майя</h3>
            <p className="text-space-400 text-xs leading-tight">
              Кин рождения: Печать + Тон, портал/влияния
            </p>
          </CardContent>
        </Card>

        {/* Печати и Тоны */}
        <Card 
          className="card-gradient border border-mystic-800 cursor-pointer hover:border-gold-600/30 transition-colors"
          data-testid="card-seals-tones"
        >
          <CardContent className="p-4">
            <h3 className="text-space-200 font-medium text-sm mb-1">Печати и Тоны</h3>
            <p className="text-space-400 text-xs leading-tight">
              20 Печатей и 13 Тонов — справочник
            </p>
          </CardContent>
        </Card>

        {/* Мой профиль */}
        <Card 
          className="card-gradient border border-mystic-800 cursor-pointer hover:border-gold-600/30 transition-colors"
          data-testid="card-my-profile"
        >
          <CardContent className="p-4">
            <h3 className="text-space-200 font-medium text-sm mb-1">Мой профиль</h3>
            <p className="text-space-400 text-xs leading-tight">
              Статус подписки и данные
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Показать данные о текущем дне если получили */}
      {todayForecast && (
        <Card className="card-gradient border border-gold-600/30 mystical-border mt-6">
          <CardContent className="p-4">
            <div className="text-center mb-3">
              <h3 className="text-lg font-serif text-gradient">Кин {todayForecast.kin}</h3>
              <div className="flex justify-center space-x-4 text-xs text-space-400 mt-1">
                <span>Печать {todayForecast.seal}</span>
                <span>Тон {todayForecast.tone}</span>
                <span>Волна {todayForecast.wavespell}</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <div>
                <h4 className="text-gold-400 text-sm font-medium mb-1">Любовь</h4>
                <p className="text-space-300 text-xs">{todayForecast.forecast.love}</p>
              </div>
              <div>
                <h4 className="text-gold-400 text-sm font-medium mb-1">Работа</h4>
                <p className="text-space-300 text-xs">{todayForecast.forecast.work}</p>
              </div>
              <div>
                <h4 className="text-gold-400 text-sm font-medium mb-1">Настроение</h4>
                <p className="text-space-300 text-xs">{todayForecast.forecast.mood}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Футер */}
      <div className="text-center mt-6">
        <p className="text-space-500 text-xs">Ezoterra · Майя</p>
      </div>
    </section>
  );
}
