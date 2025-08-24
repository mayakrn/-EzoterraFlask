import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Gem, Heart, ScrollText, User, Star, Menu, GraduationCap } from 'lucide-react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { mayanApi } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

// Заранее известная дата рождения пользователя
const USER_PROFILE = {
  name: 'Пользователь',
  birth_date: '1990-06-15' // Можно поменять на нужную дату
};

const COURSES = [
  {
    title: "Принятие себя",
    description: "Путь к самопринятию и внутренней гармонии",
    duration: "7 дней",
    level: "Базовый",
  },
  {
    title: "Притяжение денег",
    description: "Настройка на поток изобилия и процветания",
    duration: "14 дней", 
    level: "Продвинутый",
  },
  {
    title: "Духовное развитие",
    description: "Углубление практики и расширение сознания",
    duration: "21 день",
    level: "Экспертный",
  },
  {
    title: "Исцеление отношений",
    description: "Гармонизация связей с близкими людьми",
    duration: "10 дней",
    level: "Базовый",
  },
];

export default function Home() {
  const [showMenu, setShowMenu] = useState(false);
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
    <section className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 relative">
      {/* Хедер с логотипом и меню */}
      <div className="flex justify-between items-center p-4 mb-6">
        <div className="text-white font-bold text-xl tracking-wide">EZOTERRA</div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowMenu(!showMenu)}
          className="text-white hover:bg-white/10"
          data-testid="menu-toggle"
        >
          <Menu className="w-5 h-5" />
        </Button>
      </div>

      {/* Выпадающее меню профиля */}
      {showMenu && (
        <div className="absolute top-16 right-4 z-50 bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
          <div className="text-white text-sm">
            <p className="font-medium mb-1">{USER_PROFILE.name}</p>
            <p className="text-white/70 text-xs mb-3">Дата рождения: {USER_PROFILE.birth_date}</p>
            <Button
              onClick={handleGeneratePdf}
              variant="outline"
              size="sm"
              className="w-full text-xs bg-white/10 border-white/30 text-white hover:bg-white/20"
              data-testid="btn-download-profile"
            >
              Скачать профиль
            </Button>
          </div>
        </div>
      )}

      <div className="px-4 max-w-md mx-auto">
        {/* Главная кнопка Кин дня */}
        <Button
          onClick={handleKinToday}
          disabled={isTodayLoading}
          className="w-full bg-black hover:bg-gray-800 text-white font-medium py-4 px-6 rounded-xl mb-4 transition-colors"
          data-testid="btn-kin-day"
        >
          {isTodayLoading ? 'Загружаю...' : 'Кин дня'}
        </Button>

        <p className="text-white/60 text-xs mb-4 text-center">
          Доступ: только для активных подписчиков
        </p>

        {/* Секция Сегодня */}
        {todayForecast && (
          <div className="mb-6">
            <h2 className="text-white font-medium mb-2">Сегодня</h2>
            <p className="text-white/80 text-sm leading-relaxed">
              {todayForecast.forecast.intro} {todayForecast.forecast.tips}
            </p>
          </div>
        )}

        {!todayForecast && (
          <div className="mb-6">
            <h2 className="text-white font-medium mb-2">Сегодня</h2>
            <p className="text-white/80 text-sm leading-relaxed">
              Краткая сводка дня по майянскому календарю. Полная интерпретация — в разделе «Кин дня».
            </p>
          </div>
        )}

        {/* 4 функциональные карточки */}
        <div className="grid grid-cols-2 gap-3">
          {/* Кин дня */}
          <Card 
            className="card-gradient cursor-pointer hover:bg-white/20 transition-colors"
            onClick={handleKinToday}
            data-testid="card-kin-day"
          >
            <CardContent className="p-4">
              <h3 className="text-white font-medium text-sm mb-1">Кин дня</h3>
              <p className="text-white/70 text-xs leading-tight">
                Печать, Тон, волновой модуль, рекомендации
              </p>
            </CardContent>
          </Card>

          {/* Профиль Майя */}
          <Card 
            className="card-gradient cursor-pointer hover:bg-white/20 transition-colors"
            onClick={handleGeneratePdf}
            data-testid="card-profile-maya"
          >
            <CardContent className="p-4">
              <h3 className="text-white font-medium text-sm mb-1">Профиль Майя</h3>
              <p className="text-white/70 text-xs leading-tight">
                Кин рождения: Печать + Тон, портал/влияния
              </p>
            </CardContent>
          </Card>

          {/* Печати и Тоны */}
          <Card 
            className="card-gradient cursor-pointer hover:bg-white/20 transition-colors"
            data-testid="card-seals-tones"
          >
            <CardContent className="p-4">
              <h3 className="text-white font-medium text-sm mb-1">Печати и Тоны</h3>
              <p className="text-white/70 text-xs leading-tight">
                20 Печатей и 13 Тонов — справочник
              </p>
            </CardContent>
          </Card>

          {/* Курсы вместо профиля */}
          <Card 
            className="card-gradient cursor-pointer hover:bg-white/20 transition-colors"
            data-testid="card-courses"
          >
            <CardContent className="p-4">
              <div className="flex items-center mb-1">
                <GraduationCap className="w-4 h-4 text-white mr-1" />
                <h3 className="text-white font-medium text-sm">Курсы</h3>
              </div>
              <p className="text-white/70 text-xs leading-tight">
                Принятие себя, притяжение денег
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Раздел курсов */}
        <div className="mt-8">
          <h2 className="text-white font-medium mb-4 text-center">Курсы саморазвития</h2>
          <div className="space-y-3">
            {COURSES.map((course, index) => (
              <Card 
                key={index}
                className="card-gradient cursor-pointer hover:bg-white/20 transition-colors"
                data-testid={`course-${index}`}
              >
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-white font-medium text-sm">{course.title}</h3>
                    <span className="text-xs bg-purple-600 text-white px-2 py-1 rounded-full">
                      {course.level}
                    </span>
                  </div>
                  <p className="text-white/70 text-xs leading-tight mb-2">
                    {course.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-white/60 text-xs">{course.duration}</span>
                    <Button
                      size="sm"
                      className="bg-purple-600 hover:bg-purple-700 text-white text-xs px-3 py-1 h-auto"
                      data-testid={`btn-course-${index}`}
                    >
                      Начать
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Показать данные о текущем дне если получили */}
        {todayForecast && (
          <Card className="bg-white/10 backdrop-blur-md border border-white/30 mt-6">
            <CardContent className="p-4">
              <div className="text-center mb-3">
                <h3 className="text-lg font-serif text-yellow-300">Кин {todayForecast.kin}</h3>
                <div className="flex justify-center space-x-4 text-xs text-white/70 mt-1">
                  <span>Печать {todayForecast.seal}</span>
                  <span>Тон {todayForecast.tone}</span>
                  <span>Волна {todayForecast.wavespell}</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div>
                  <h4 className="text-yellow-300 text-sm font-medium mb-1">Любовь</h4>
                  <p className="text-white/80 text-xs">{todayForecast.forecast.love}</p>
                </div>
                <div>
                  <h4 className="text-yellow-300 text-sm font-medium mb-1">Работа</h4>
                  <p className="text-white/80 text-xs">{todayForecast.forecast.work}</p>
                </div>
                <div>
                  <h4 className="text-yellow-300 text-sm font-medium mb-1">Настроение</h4>
                  <p className="text-white/80 text-xs">{todayForecast.forecast.mood}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Футер */}
        <div className="text-center mt-8 pb-8">
          <p className="text-white/50 text-xs">EZOTERRA</p>
        </div>
      </div>
    </section>
  );
}
