import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowLeft, Download, AlertCircle } from 'lucide-react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Link } from 'wouter';
import { mayanApi } from '@/lib/api';
import { getProfile } from '@/lib/profile';
import { useToast } from '@/hooks/use-toast';
import { useExplainTexts, useFirstVisit } from '@/hooks/use-explain-texts';

export default function Forecast() {
  const { toast } = useToast();
  const profile = getProfile();
  const { texts } = useExplainTexts();
  const { isFirstVisit, markSeen } = useFirstVisit();

  useEffect(() => {
    if (isFirstVisit) {
      markSeen();
    }
  }, [isFirstVisit, markSeen]);

  // Краткий прогноз
  const { data: shortForecast, isLoading: isShortLoading } = useQuery({
    queryKey: ['/api/ui/forecast-field'],
    queryFn: () => mayanApi.getForecastField({}),
  });

  // Полный прогноз
  const { data: fullForecast, isLoading: isFullLoading } = useQuery({
    queryKey: ['/api/daily'],
    queryFn: () => mayanApi.getDailyForecast(),
  });

  // Генерация PDF
  const pdfMutation = useMutation({
    mutationFn: () => mayanApi.generatePdf({
      tg_name: profile.name,
      birth_date: profile.birth_date,
    }),
    onSuccess: (blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `Ezoterra_Maya_forecast_${profile.name}_${new Date().toISOString().split('T')[0]}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      toast({
        title: "Успех",
        description: "PDF прогноз скачан",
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

  return (
    <section className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 pb-20">
      <div className="px-4 pt-4 max-w-md mx-auto">
        {/* Кнопка назад */}
        <Link href="/">
          <div className="inline-flex items-center text-white/70 hover:text-white mb-4 text-sm cursor-pointer">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Назад на главную
          </div>
        </Link>

        <h1 className="text-2xl font-bold text-white mb-6 text-center">Прогноз</h1>

        {/* Краткий прогноз */}
        <Card className="card-gradient mb-4">
          <CardContent className="p-4">
            <h2 className="text-white font-medium text-lg mb-3">Краткий прогноз</h2>
            {isShortLoading ? (
              <p className="text-white/70">Загружаю прогноз...</p>
            ) : (
              <p className="text-white/80 text-sm leading-relaxed">
                {shortForecast || 'Краткий прогноз на сегодня'}
              </p>
            )}
            
            {/* Кнопка скачать PDF */}
            <Button
              onClick={() => pdfMutation.mutate()}
              disabled={pdfMutation.isPending || !profile.birth_date}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white mt-4"
              data-testid="btn-download-pdf"
            >
              <Download className="w-4 h-4 mr-2" />
              {pdfMutation.isPending ? 'Создаю PDF...' : 'Скачать PDF'}
            </Button>
            
            {!profile.birth_date && (
              <p className="text-yellow-300 text-xs mt-2 text-center">
                Укажите дату рождения в профиле для генерации PDF
              </p>
            )}
          </CardContent>
        </Card>

        {/* Полная интерпретация */}
        {fullForecast && (
          <Card className="card-gradient mb-4">
            <CardContent className="p-4">
              <h2 className="text-white font-medium text-lg mb-3">Полная интерпретация</h2>
              
              <div className="text-center mb-4">
                <h3 className="text-yellow-300 text-xl font-serif">Кин {fullForecast.kin}</h3>
                <div className="flex justify-center space-x-4 text-xs text-white/70 mt-1">
                  <span>Печать {fullForecast.seal}</span>
                  <span>Тон {fullForecast.tone}</span>
                  <span>Волна {fullForecast.wavespell}</span>
                </div>
              </div>

              <Accordion type="single" collapsible className="space-y-2">
                {fullForecast.forecast.love && (
                  <AccordionItem value="love" className="border border-white/20 rounded-lg">
                    <AccordionTrigger className="text-white hover:text-yellow-300 px-4">
                      Отношения
                    </AccordionTrigger>
                    <AccordionContent className="text-white/80 px-4 pb-4">
                      {fullForecast.forecast.love}
                    </AccordionContent>
                  </AccordionItem>
                )}

                {fullForecast.forecast.work && (
                  <AccordionItem value="work" className="border border-white/20 rounded-lg">
                    <AccordionTrigger className="text-white hover:text-yellow-300 px-4">
                      Работа
                    </AccordionTrigger>
                    <AccordionContent className="text-white/80 px-4 pb-4">
                      {fullForecast.forecast.work}
                    </AccordionContent>
                  </AccordionItem>
                )}

                {fullForecast.forecast.mood && (
                  <AccordionItem value="mood" className="border border-white/20 rounded-lg">
                    <AccordionTrigger className="text-white hover:text-yellow-300 px-4">
                      Настроение
                    </AccordionTrigger>
                    <AccordionContent className="text-white/80 px-4 pb-4">
                      {fullForecast.forecast.mood}
                    </AccordionContent>
                  </AccordionItem>
                )}

                {fullForecast.forecast.tips && (
                  <AccordionItem value="tips" className="border border-white/20 rounded-lg">
                    <AccordionTrigger className="text-white hover:text-yellow-300 px-4">
                      Советы
                    </AccordionTrigger>
                    <AccordionContent className="text-white/80 px-4 pb-4">
                      {fullForecast.forecast.tips}
                    </AccordionContent>
                  </AccordionItem>
                )}
              </Accordion>
            </CardContent>
          </Card>
        )}

        {isFullLoading && (
          <Card className="card-gradient">
            <CardContent className="p-4">
              <p className="text-white/70 text-center">Загружаю полный прогноз...</p>
            </CardContent>
          </Card>
        )}

        {/* Объяснительные блоки */}
        {texts && (
          <div className="space-y-4 mt-6">
            {/* Почему майянская система */}
            <Card className="card-gradient">
              <CardContent className="p-0">
                <Accordion type="single" collapsible defaultValue={isFirstVisit ? "why-non-classic" : undefined}>
                  <AccordionItem value="why-non-classic" className="border-none">
                    <AccordionTrigger 
                      className="text-white hover:text-yellow-300 px-4 py-4 text-left"
                      data-testid="accordion-why-trigger"
                    >
                      {texts.forecast.why.title}
                    </AccordionTrigger>
                    <AccordionContent className="text-white/80 px-4 pb-4">
                      <div dangerouslySetInnerHTML={{ __html: texts.forecast.why.body.replace(/\n/g, '<br>') }} />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            {/* Как рассчитывается прогноз */}
            <Card className="card-gradient">
              <CardContent className="p-0">
                <Accordion type="single" collapsible>
                  <AccordionItem value="how-we-calc" className="border-none">
                    <AccordionTrigger 
                      className="text-white hover:text-yellow-300 px-4 py-4 text-left"
                      data-testid="accordion-how-trigger"
                    >
                      {texts.forecast.how.title}
                    </AccordionTrigger>
                    <AccordionContent className="text-white/80 px-4 pb-4">
                      {!profile.birth_date && (
                        <Card className="bg-yellow-600/20 border-yellow-400/50 mb-4">
                          <CardContent className="p-3">
                            <div className="flex items-start space-x-3">
                              <AlertCircle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                              <div className="flex-1">
                                <p className="text-white text-sm mb-2">Укажите дату рождения в Профиле</p>
                                <Button 
                                  size="sm" 
                                  className="bg-yellow-600 hover:bg-yellow-700 text-white text-xs"
                                  data-testid="btn-open-profile-from-how"
                                  onClick={() => window.dispatchEvent(new CustomEvent('openProfile'))}
                                >
                                  Открыть профиль
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                      <div dangerouslySetInnerHTML={{ __html: texts.forecast.how.body.replace(/\n/g, '<br>') }} />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>

            {/* FAQ */}
            <Card className="card-gradient">
              <CardContent className="p-0">
                <Accordion type="single" collapsible>
                  {texts.forecast.faq.map((faq, index) => (
                    <AccordionItem key={index} value={`faq-${index}`} className="border-none">
                      <AccordionTrigger 
                        className="text-white hover:text-yellow-300 px-4 py-4 text-left"
                        data-testid={`faq-trigger-${index}`}
                      >
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-white/80 px-4 pb-4">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Кнопка вернуться на главную */}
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