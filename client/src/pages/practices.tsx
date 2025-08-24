import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Sparkles, Leaf, Wind, PenTool, ChevronRight } from 'lucide-react';
import { mayanApi } from '@/lib/api';
import { cn } from '@/lib/utils';

interface Practice {
  title: string;
  duration: string;
  description: string;
  icon: typeof Leaf;
}

const defaultPractices: Practice[] = [
  {
    title: 'Медитация благодарности',
    duration: '15-20 минут',
    description: 'Начните день с глубокой благодарности за все дары жизни. Сядьте в тихом месте, закройте глаза и мысленно перечислите всё, за что вы благодарны. Почувствуйте тепло в сердце с каждой благодарностью.',
    icon: Leaf,
  },
  {
    title: 'Дыхательная гимнастика',
    duration: '10-15 минут',
    description: 'Практика глубокого дыхания 4-7-8: вдох на 4 счёта, задержка на 7, выдох на 8. Повторите цикл 8-10 раз. Это поможет успокоить ум и привести энергию в баланс.',
    icon: Wind,
  },
  {
    title: 'Утренняя запись мыслей',
    duration: '10-15 минут',
    description: 'Запишите от руки 3 страницы потока сознания. Пишите всё, что приходит в голову, не редактируя и не судя. Это освободит ум и поможет услышать внутреннюю мудрость.',
    icon: PenTool,
  },
];

export default function Practices() {
  const [expandedPractice, setExpandedPractice] = useState<number | null>(null);

  const {
    data: practicesText,
    refetch: getPractices,
    isLoading,
  } = useQuery({
    queryKey: ['/api/ui/practice-field'],
    queryFn: mayanApi.getPracticeField,
    enabled: false,
  });

  const handleGetPractices = () => {
    getPractices();
  };

  const togglePractice = (index: number) => {
    setExpandedPractice(expandedPractice === index ? null : index);
  };

  // Parse practices from API response or use defaults
  const practices = practicesText 
    ? practicesText.split('\n').filter(Boolean).map((title, index) => ({
        title: title.trim(),
        duration: '10-20 минут',
        description: 'Следуйте интуиции и внутренним подсказкам для выполнения этой практики.',
        icon: [Leaf, Wind, PenTool][index % 3],
      }))
    : defaultPractices;

  return (
    <section className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-serif text-gradient mb-2 flex items-center">
          <Heart className="mr-2 w-6 h-6" />
          Духовные практики
        </h2>
        <p className="text-space-300">Рекомендации для гармонии с космическими энергиями</p>
      </div>

      {/* Get Practices Button */}
      <Button
        onClick={handleGetPractices}
        disabled={isLoading}
        className="w-full bg-mystic-700 hover:bg-mystic-600 text-space-100 font-medium py-3 px-6 rounded-xl transition-colors mb-6"
        data-testid="button-get-practices"
      >
        <Sparkles className="mr-2 w-5 h-5" />
        {isLoading ? 'Получаю практики...' : 'Получить практики на сегодня'}
      </Button>

      {/* Practices List */}
      <div className="space-y-4">
        {practices.map((practice, index) => {
          const Icon = practice.icon;
          const isExpanded = expandedPractice === index;
          
          return (
            <Card
              key={index}
              className={cn(
                "card-gradient border transition-colors cursor-pointer",
                isExpanded ? "border-gold-600/30" : "border-mystic-800 hover:border-gold-600/30"
              )}
            >
              <CardContent className="p-6">
                <button
                  onClick={() => togglePractice(index)}
                  className="flex items-center justify-between w-full text-left"
                  data-testid={`practice-card-${index}`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 gold-gradient rounded-full flex items-center justify-center">
                      <Icon className="w-6 h-6 text-space-950" />
                    </div>
                    <div>
                      <h3 className="font-medium text-space-100" data-testid={`text-practice-title-${index}`}>
                        {practice.title}
                      </h3>
                      <p className="text-sm text-space-400">{practice.duration}</p>
                    </div>
                  </div>
                  <ChevronRight
                    className={cn(
                      "w-5 h-5 text-gold-400 transition-transform",
                      isExpanded && "rotate-90"
                    )}
                  />
                </button>
                
                {isExpanded && (
                  <div className="mt-4 pl-15">
                    <p className="text-space-300 text-sm leading-relaxed" data-testid={`text-practice-description-${index}`}>
                      {practice.description}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
