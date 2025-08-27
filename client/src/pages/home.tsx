import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, User, BookOpen, GraduationCap, ChevronRight, AlertCircle } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'wouter';
import { mayanApi } from '@/lib/api';
import { getProfile, isProfileComplete } from '@/lib/profile';

export default function Home() {
  const [profile, setProfile] = useState(getProfile());

  useEffect(() => {
    const handleStorageChange = () => {
      setProfile(getProfile());
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Краткий прогноз
  const { data: shortForecast } = useQuery({
    queryKey: ['/api/ui/forecast-field'],
    queryFn: () => mayanApi.getForecastField({}),
  });

  // Профиль для персонализации
  const { data: birthProfile } = useQuery({
    queryKey: ['/api/profile/birth', profile.birth_date],
    queryFn: () => mayanApi.getBirthProfile(profile.birth_date),
    enabled: isProfileComplete(profile),
  });

  // Практики дня
  const { data: practicesText, isLoading: practicesLoading } = useQuery({
    queryKey: ['/api/ui/practice-field'],
    queryFn: () => mayanApi.getPracticeField(),
    retry: 1,
    staleTime: 5000,
  });

  // Fallback данные для практик (когда API недоступен)
  const fallbackPractices = [
    "15 мин: чистка файлов/стола",
    "Дыхание 4-4-6 (5 циклов)",
  ];

  // Формирование персональной строки
  const getPersonalForecast = () => {
    if (!isProfileComplete(profile)) {
      return null;
    }

    const kinInfo = birthProfile ? `Кин ${birthProfile.kin || 'неизвестен'}` : 'твой кин';
    const forecastText = shortForecast || 'прекрасный день для новых свершений';
    
    return `${profile.name}, ${kinInfo}. Сегодня: ${forecastText}`;
  };

  // Разбор практик для отображения 2 карточек
  const practices = practicesText 
    ? practicesText.split('\n').filter(line => line.trim()).slice(0, 2)
    : (!practicesLoading ? fallbackPractices : []);

  const coursesPreview = [
    { title: "Принятие себя", level: "Базовый" },
    { title: "Притяжение денег", level: "Продвинутый" },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 pb-20">
      <div className="px-4 pt-4 max-w-md mx-auto">
        
        {/* 1. Блок "Личный прогноз на сегодня" */}
        <div className="mb-6">
          <h2 className="text-white font-medium text-lg mb-3">Сегодня</h2>
          
          {!isProfileComplete(profile) ? (
            <Card className="card-gradient border border-yellow-500/30">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-white text-sm mb-2">Укажите дату рождения в Профиле</p>
                    <Button 
                      size="sm" 
                      className="bg-yellow-600 hover:bg-yellow-700 text-white text-xs"
                      data-testid="btn-open-profile"
                      onClick={() => window.dispatchEvent(new CustomEvent('openProfile'))}
                    >
                      Открыть профиль
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="card-gradient">
              <CardContent className="p-4">
                <p className="text-white text-sm leading-relaxed">
                  {getPersonalForecast()}
                </p>
                <Link href="/forecast">
                  <div className="inline-flex items-center text-yellow-300 hover:text-yellow-200 text-xs mt-3 cursor-pointer">
                    К полному прогнозу
                    <ChevronRight className="w-3 h-3 ml-1" />
                  </div>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>

        {/* 2. Сетка из 4 карточек */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Link href="/forecast">
            <Card className="card-gradient cursor-pointer hover:bg-white/20 transition-colors" data-testid="card-kin-day">
              <CardContent className="p-4">
                <h3 className="text-white font-medium text-sm mb-1">Кин дня</h3>
                <p className="text-white/70 text-xs leading-tight">
                  Печать, Тон, волновой модуль, рекомендации
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/forecast">
            <Card className="card-gradient cursor-pointer hover:bg-white/20 transition-colors" data-testid="card-profile-maya">
              <CardContent className="p-4">
                <h3 className="text-white font-medium text-sm mb-1">Профиль Майя</h3>
                <p className="text-white/70 text-xs leading-tight">
                  Кин рождения: Печать + Тон, портал/влияния
                </p>
              </CardContent>
            </Card>
          </Link>

          <Card className="card-gradient cursor-pointer hover:bg-white/20 transition-colors" data-testid="card-seals-tones">
            <CardContent className="p-4">
              <h3 className="text-white font-medium text-sm mb-1">Печати и Тоны</h3>
              <p className="text-white/70 text-xs leading-tight">
                20 Печатей и 13 Тонов — справочник
              </p>
            </CardContent>
          </Card>

          <Link href="/courses">
            <Card className="card-gradient cursor-pointer hover:bg-white/20 transition-colors" data-testid="card-courses">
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
          </Link>
        </div>

        {/* 3. Блок "Практики дня" */}
        <div className="mb-6">
          <h2 className="text-white font-medium text-lg mb-4">Практики дня</h2>
          
          <div className="space-y-3 mb-4">
            {practices.length > 0 ? (
              practices.map((practice, index) => {
                const title = practice.split('.')[0] || practice.substring(0, 50);
                
                return (
                  <Card 
                    key={index}
                    className="card-gradient cursor-pointer hover:bg-white/20 transition-colors"
                    data-testid={`practice-preview-${index}`}
                  >
                    <CardContent className="p-3">
                      <div className="flex justify-between items-center">
                        <div className="flex-1">
                          <h3 className="text-white font-medium text-sm">
                            {title.replace(/^\d+\.\s*/, '')}
                          </h3>
                        </div>
                        <Button
                          size="sm"
                          className="bg-purple-600 hover:bg-purple-700 text-white text-xs px-3 py-1 h-auto"
                          data-testid={`btn-practice-preview-${index}`}
                        >
                          Начать
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            ) : (
              <Card className="card-gradient">
                <CardContent className="p-4">
                  <p className="text-white/70 text-sm text-center">Практики загружаются...</p>
                </CardContent>
              </Card>
            )}
          </div>
          
          <Link href="/practices">
            <Button 
              variant="outline" 
              className="w-full bg-white/10 border-white/30 text-white hover:bg-white/20"
              data-testid="btn-all-practices"
            >
              Посмотреть все практики
            </Button>
          </Link>
        </div>

        {/* 4. Блок "Курсы саморазвития" */}
        <div className="mb-8">
          <h2 className="text-white font-medium text-lg mb-4">Курсы саморазвития</h2>
          
          <div className="space-y-3 mb-4">
            {coursesPreview.map((course, index) => (
              <Card 
                key={index}
                className="card-gradient cursor-pointer hover:bg-white/20 transition-colors"
                data-testid={`course-preview-${index}`}
              >
                <CardContent className="p-3">
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <h3 className="text-white font-medium text-sm">{course.title}</h3>
                      <span className="text-xs text-purple-300">{course.level}</span>
                    </div>
                    <Button
                      size="sm"
                      className="bg-purple-600 hover:bg-purple-700 text-white text-xs px-3 py-1 h-auto"
                      data-testid={`btn-course-preview-${index}`}
                    >
                      Начать
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <Link href="/courses">
            <Button 
              variant="outline" 
              className="w-full bg-white/10 border-white/30 text-white hover:bg-white/20"
              data-testid="btn-all-courses"
            >
              Посмотреть все курсы
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
