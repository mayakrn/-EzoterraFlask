import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, GraduationCap, Star } from 'lucide-react';
import { Link } from 'wouter';

const COURSES = [
  {
    title: "Принятие себя",
    duration: "7 дней",
    level: "Базовый",
    description: "Путь к самопринятию и внутренней гармонии",
    color: "bg-purple-600",
  },
  {
    title: "Притяжение денег",
    duration: "14 дней",
    level: "Продвинутый",
    description: "Настройка на поток изобилия и процветания",
    color: "bg-green-600",
  },
  {
    title: "Духовное развитие",
    duration: "21 день",
    level: "Экспертный",
    description: "Углубление практики и расширение сознания",
    color: "bg-indigo-600",
  },
];

export default function Courses() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 pb-20">
      <div className="px-4 pt-4 max-w-md mx-auto">
        <Link href="/">
          <div className="inline-flex items-center text-white/70 hover:text-white mb-4 text-sm cursor-pointer">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Назад на главную
          </div>
        </Link>

        <h1 className="text-2xl font-bold text-white mb-6 text-center">Курсы саморазвития</h1>

        <div className="space-y-4 mb-6">
          {COURSES.map((course, index) => (
            <Card 
              key={index}
              className="card-gradient cursor-pointer hover:bg-white/20 transition-colors"
              data-testid={`course-${index}`}
            >
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center">
                    <GraduationCap className="w-5 h-5 text-yellow-300 mr-2" />
                    <h3 className="text-white font-medium text-sm">{course.title}</h3>
                  </div>
                  <span className={`text-xs text-white px-2 py-1 rounded-full ${course.color}`}>
                    {course.level}
                  </span>
                </div>
                
                <p className="text-white/70 text-xs leading-tight mb-3">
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
                
                {/* Рейтинг курса */}
                <div className="flex items-center mt-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-3 h-3 text-yellow-300 fill-current" />
                  ))}
                  <span className="text-xs text-white/50 ml-2">5.0 (120+)</span>
                </div>
              </CardContent>
            </Card>
          ))}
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