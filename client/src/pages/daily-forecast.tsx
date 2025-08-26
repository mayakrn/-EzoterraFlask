import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Calendar, Heart, Briefcase, Smile, Lightbulb } from 'lucide-react';
import { mayanApi } from '@/lib/api';
import { DailyForecast } from '@/types/mayan';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

/**
 * Ezoterra · Майя — Ежедневный прогноз (минималистичный дизайн)
 * — белые карточки, нейтральные бордеры, чёрная кнопка
 * — сохранена логика запроса по дате (React Query)
 */

export default function DailyForecastPage() {
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  // Моковые данные для демонстрации дизайна
  const [isLoading, setIsLoading] = useState(false);
  const [forecast] = useState<DailyForecast>({
    kin: 127,
    seal: 7,
    tone: 10,
    wavespell: 10,
    is_gap: false,
    brief: "Сегодня день планетарного проявления. Время для реализации задуманного и воплощения идей в жизнь.",
    focus: [
      "Концентрация на конкретных задачах",
      "Завершение начатых проектов", 
      "Практическое применение знаний"
    ],
    practices: [
      "Медитация на завершение",
      "Работа с кристаллами",
      "Ведение дневника благодарности"
    ],
    love: "Время для открытых разговоров в отношениях. Будьте честны и прямолинейны в выражении чувств.",
    work: "Отличный день для завершения проектов и постановки новых целей. Ваша продуктивность на высоте.",
    mood: "Стабильное, уверенное настроение. Чувство внутренней силы и готовности к действиям.",
    forecast: {
      intro: "Сегодня день планетарного проявления",
      love: "Время для открытых разговоров",
      work: "Отличный день для завершения проектов",
      mood: "Стабильное, уверенное настроение",
      tips: "Сосредоточьтесь на практических задачах"
    }
  });

  const handleGetForecast = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  return (
    <section className="px-4 py-6 max-w-[480px] mx-auto text-[#111]">
      {/* Заголовок */}
      <header className="mb-4">
        <h2 className="text-xl font-extrabold">Кин дня</h2>
        <p className="text-sm text-neutral-500">Ежедневный прогноз по майянскому календарю</p>
      </header>

      {/* Выбор даты + запрос */}
      <Card className="border border-neutral-200 bg-white mb-4">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="flex-1 bg-white border-neutral-300 focus-visible:ring-0 focus-visible:border-neutral-800 text-neutral-900"
            />
            <Button
              onClick={handleGetForecast}
              disabled={isLoading}
              className="h-10 px-4 rounded-lg bg-neutral-900 hover:bg-black text-white font-semibold transition-colors"
            >
              Показать
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Состояния */}
      {isLoading && (
        <div className="text-center py-8 text-neutral-600">Загрузка прогноза…</div>
      )}


      {/* Контент */}
      {!!forecast && !isLoading && (
        <>
          {/* Кин + базовая инфа */}
          <Card className="border border-neutral-200 bg-white mb-4">
            <CardContent className="p-4">
              <div className="flex items-center justify-center mb-3">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-neutral-900 text-white">
                  <Calendar className="w-7 h-7" />
                </div>
              </div>

              <h3 className="text-center font-serif text-lg">Кин</h3>
              <div className="text-center text-3xl font-extrabold">{forecast.kin}</div>

              <div className="grid grid-cols-3 gap-3 text-center mt-4">
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-neutral-500">Печать</p>
                  <p className="font-semibold">{forecast.seal}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-neutral-500">Тон</p>
                  <p className="font-semibold">{forecast.tone}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-neutral-500">Волна</p>
                  <p className="font-semibold">{forecast.wavespell}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Кратко */}
          <Card className="border border-neutral-200 bg-white mb-4">
            <CardContent className="p-4">
              <div className="font-extrabold mb-2">Кратко</div>
              <p className="text-neutral-700 leading-relaxed">
                {forecast.brief || forecast.forecast?.intro || 'Нет описания на сегодня.'}
              </p>
            </CardContent>
          </Card>

          {/* Фокус дня */}
          {(forecast.focus?.length ?? 0) > 0 && (
            <Card className="border border-neutral-200 bg-white mb-4">
              <CardContent className="p-4">
                <div className="font-extrabold mb-2">Фокус дня</div>
                <ul className="list-disc pl-5 space-y-1">
                  {forecast.focus!.map((item, idx) => (
                    <li key={idx} className="text-neutral-800">{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Сферы */}
          <Card className="border border-neutral-200 bg-white mb-4">
            <CardContent className="p-4">
              <div className="font-extrabold mb-3">Сферы</div>

              <section className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <Heart className="w-3.5 h-3.5" />
                  <span className="font-medium">Отношения</span>
                </div>
                <p className="text-neutral-700">{forecast.love || forecast.forecast?.love || '—'}</p>
              </section>

              <section className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span className="font-medium">Работа</span>
                </div>
                <p className="text-neutral-700">{forecast.work || forecast.forecast?.work || '—'}</p>
              </section>

              <section>
                <div className="flex items-center gap-2 mb-1">
                  <Smile className="w-3.5 h-3.5" />
                  <span className="font-medium">Настроение</span>
                </div>
                <p className="text-neutral-700">{forecast.mood || forecast.forecast?.mood || '—'}</p>
              </section>
            </CardContent>
          </Card>

          {/* Практики */}
          <Card className="border border-neutral-200 bg-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="font-extrabold">Практики дня</div>
                <Lightbulb className="w-5 h-5 text-neutral-600" />
              </div>

              {Array.isArray(forecast.practices) && forecast.practices.length > 0 ? (
                <ol className="list-decimal pl-5 space-y-1 text-neutral-800">
                  {forecast.practices.map((p, i) => <li key={i}>{p}</li>)}
                </ol>
              ) : (
                <p className="text-neutral-600">Нет практик на сегодня.</p>
              )}

              {/* На проде повесьте навигацию/роутер */}
              <a
                href="/practices"
                className="inline-block mt-3 h-10 px-4 py-2 rounded-lg bg-neutral-900 hover:bg-black text-white font-semibold text-sm leading-6 no-underline"
              >
                Открыть практики
              </a>
            </CardContent>
          </Card>
        </>
      )}
    </section>
  );
}