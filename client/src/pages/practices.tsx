import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Play } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'wouter';
import { mayanApi } from '@/lib/api';

export default function Practices() {
  const { data: practicesText, isLoading } = useQuery({
    queryKey: ['/api/ui/practice-field'],
    queryFn: () => mayanApi.getPracticeField(),
  });

  const practicesList = practicesText 
    ? practicesText.split('\n').filter(line => line.trim()) 
    : [];

  return (
    <section className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 pb-20">
      <div className="px-4 pt-4 max-w-md mx-auto">
        <Link href="/">
          <div className="inline-flex items-center text-white/70 hover:text-white mb-4 text-sm cursor-pointer">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Назад на главную
          </div>
        </Link>

        <h1 className="text-2xl font-bold text-white mb-6 text-center">Практики</h1>

        <div className="mb-8">
          <h2 className="text-white font-medium text-lg mb-4">Практики на сегодня</h2>
          
          {isLoading ? (
            <Card className="card-gradient">
              <CardContent className="p-4">
                <p className="text-white/70 text-center">Загружаю практики...</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {practicesList.length > 0 ? (
                practicesList.map((practice, index) => {
                  const title = practice.split('.')[0] || practice.substring(0, 50);
                  
                  return (
                    <Card 
                      key={index}
                      className="card-gradient cursor-pointer hover:bg-white/20 transition-colors"
                      data-testid={`practice-${index}`}
                    >
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="text-white font-medium text-sm mb-1">
                              {title.replace(/^\d+\.\s*/, '')}
                            </h3>
                            <p className="text-white/70 text-xs leading-tight">
                              {practice.length > 100 ? practice.substring(0, 100) + '...' : practice}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            className="bg-purple-600 hover:bg-purple-700 text-white text-xs px-3 py-1 h-auto ml-3"
                            data-testid={`btn-practice-${index}`}
                          >
                            <Play className="w-3 h-3 mr-1" />
                            Начать
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              ) : (
                <div className="space-y-3">
                  <Card className="card-gradient" data-testid="daily-practice-1">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-center">
                        <div className="flex-1">
                          <h3 className="text-white font-medium text-sm">15 мин: чистка файлов/стола</h3>
                        </div>
                        <Button
                          size="sm"
                          className="bg-purple-600 hover:bg-purple-700 text-white text-xs px-3 py-1 h-auto"
                        >
                          <Play className="w-3 h-3 mr-1" />
                          Начать
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="card-gradient" data-testid="daily-practice-2">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-center">
                        <div className="flex-1">
                          <h3 className="text-white font-medium text-sm">Дыхание 4-4-6 (5 циклов)</h3>
                        </div>
                        <Button
                          size="sm"
                          className="bg-purple-600 hover:bg-purple-700 text-white text-xs px-3 py-1 h-auto"
                        >
                          <Play className="w-3 h-3 mr-1" />
                          Начать
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mb-6">
          <h2 className="text-white font-medium text-lg mb-4">Категории практик</h2>
          
          <div className="space-y-3">
            <Card className="card-gradient cursor-pointer hover:bg-white/20 transition-colors">
              <CardContent className="p-4">
                <h3 className="text-white font-medium text-sm mb-1">Медитации</h3>
                <p className="text-white/70 text-xs">Практики для внутреннего покоя и осознанности</p>
              </CardContent>
            </Card>

            <Card className="card-gradient cursor-pointer hover:bg-white/20 transition-colors">
              <CardContent className="p-4">
                <h3 className="text-white font-medium text-sm mb-1">Дыхательные техники</h3>
                <p className="text-white/70 text-xs">Упражнения для работы с энергией и состоянием</p>
              </CardContent>
            </Card>

            <Card className="card-gradient cursor-pointer hover:bg-white/20 transition-colors">
              <CardContent className="p-4">
                <h3 className="text-white font-medium text-sm mb-1">Визуализации</h3>
                <p className="text-white/70 text-xs">Техники создания желаемой реальности</p>
              </CardContent>
            </Card>

            <Card className="card-gradient cursor-pointer hover:bg-white/20 transition-colors">
              <CardContent className="p-4">
                <h3 className="text-white font-medium text-sm mb-1">Аффирмации</h3>
                <p className="text-white/70 text-xs">Позитивные утверждения для трансформации</p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="text-center mt-6">
          <Link href="/">
            <Button
              variant="outline"
              className="bg-white/10 border-white/30 text-white hover:bg-white/20"
              data-testid="btn-back-home"
            >
              Вернуться на Главную
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
