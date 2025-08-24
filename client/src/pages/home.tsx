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
  const [output, setOutput] = useState('Выберите действие...');
  const { toast } = useToast();

  // Получить прогноз на сегодня
  const todayMutation = useMutation({
    mutationFn: () => mayanApi.getForecastField({}),
    onSuccess: (data) => {
      setOutput(data);
    },
    onError: () => {
      setOutput('Ошибка получения прогноза');
      toast({
        title: "Ошибка",
        description: "Не удалось получить прогноз",
        variant: "destructive",
      });
    },
  });

  // Получить практики
  const practicesMutation = useMutation({
    mutationFn: mayanApi.getPracticeField,
    onSuccess: (data) => {
      setOutput(data.replace(/\n/g, '<br>'));
    },
    onError: () => {
      setOutput('Ошибка получения практик');
      toast({
        title: "Ошибка", 
        description: "Не удалось получить практики",
        variant: "destructive",
      });
    },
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
      
      setOutput('PDF-паспорт успешно скачан!');
      toast({
        title: "Успех",
        description: "PDF-паспорт создан и скачан",
      });
    },
    onError: () => {
      setOutput('Ошибка создания PDF');
      toast({
        title: "Ошибка",
        description: "Не удалось создать PDF",
        variant: "destructive", 
      });
    },
  });

  const handleToday = () => {
    setOutput('Загружаю прогноз...');
    todayMutation.mutate();
  };

  const handlePractices = () => {
    setOutput('Загружаю практики...');
    practicesMutation.mutate();
  };

  const handlePdf = () => {
    setOutput('Генерирую PDF...');
    pdfMutation.mutate();
  };

  const handleProfile = () => {
    setOutput(`<b>Имя:</b> ${USER_PROFILE.name}<br><b>Дата рождения:</b> ${USER_PROFILE.birth_date}`);
  };

  return (
    <section className="p-6">
      <div className="text-center mb-6">
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-mystic-600 to-mystic-800 flex items-center justify-center mystical-border p-1 mb-4">
          <div className="w-full h-full rounded-full bg-space-950 flex items-center justify-center">
            <Star className="w-10 h-10 text-gold-400 floating-animation" />
          </div>
        </div>
        <h1 className="text-2xl font-serif text-gradient mb-2">Ezoterra · Майя</h1>
        <p className="text-space-300 text-sm">Персональный прогноз, практики и PDF-паспорт</p>
      </div>

      {/* 4 главные кнопки */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <Button
          onClick={handleToday}
          disabled={todayMutation.isPending}
          className="bg-mystic-700 hover:bg-mystic-600 text-space-100 font-medium py-4 px-4 rounded-xl transition-colors"
          data-testid="btn-today"
        >
          <Gem className="w-5 h-5 mb-1" />
          <span className="text-sm">Сегодня</span>
        </Button>

        <Button
          onClick={handlePractices}
          disabled={practicesMutation.isPending}
          className="bg-mystic-700 hover:bg-mystic-600 text-space-100 font-medium py-4 px-4 rounded-xl transition-colors"
          data-testid="btn-practices"
        >
          <Heart className="w-5 h-5 mb-1" />
          <span className="text-sm">Практики</span>
        </Button>

        <Button
          onClick={handlePdf}
          disabled={pdfMutation.isPending}
          className="bg-mystic-700 hover:bg-mystic-600 text-space-100 font-medium py-4 px-4 rounded-xl transition-colors"
          data-testid="btn-pdf"
        >
          <ScrollText className="w-5 h-5 mb-1" />
          <span className="text-sm">Мой PDF</span>
        </Button>

        <Button
          onClick={handleProfile}
          className="bg-mystic-700 hover:bg-mystic-600 text-space-100 font-medium py-4 px-4 rounded-xl transition-colors"
          data-testid="btn-profile"
        >
          <User className="w-5 h-5 mb-1" />
          <span className="text-sm">Профиль</span>
        </Button>
      </div>

      {/* Область вывода результатов */}
      <Card className="card-gradient border border-mystic-800">
        <CardContent className="p-4">
          <div 
            className="text-space-200 text-sm leading-relaxed min-h-16"
            dangerouslySetInnerHTML={{ __html: output }}
            data-testid="output"
          />
        </CardContent>
      </Card>
    </section>
  );
}
