import { useState, useEffect } from 'react';

interface ExplainTexts {
  forecast: {
    why: { title: string; body: string };
    how: { title: string; body: string };
    faq: Array<{ q: string; a: string }>;
  };
  profile: {
    what: { title: string; body: string };
    about: { title: string; body: string };
    disclaimer: { title: string; body: string };
  };
}

export function useExplainTexts() {
  const [texts, setTexts] = useState<ExplainTexts | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/texts.explain.json')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to load texts');
        }
        return response.json();
      })
      .then(data => {
        setTexts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load explain texts:', err);
        // Fallback content if file fails to load
        setTexts({
          forecast: {
            why: {
              title: "Почему мы используем майянскую систему, а не обычную астрологию?",
              body: "Это знания, которые появились задолго до классической астрологии. Они тоже учитывают планеты и ритмы, но делают это глубже и точнее. Майянский календарь показывает, как устроен сам день, и как он влияет именно на тебя — с учётом твоей даты рождения."
            },
            how: {
              title: "Как мы рассчитываем прогноз?",
              body: "Мы используем календарь Цолькин — 260-дневную систему майя.\n1. У каждого дня есть своя энергия (Печать) и ритм (Тон).\n2. По твоей дате рождения определяется твой персональный код — твоя Печать и Тон рождения.\n3. Мы сравниваем их с текущим днём и даём тебе прогноз на основе их взаимодействия."
            },
            faq: [
              {
                q: "Чем это отличается от гороскопов?",
                a: "Гороскопы часто говорят об общих влияниях планет. Здесь — твоя личная настройка + энергия конкретного дня. Это проще и точнее."
              },
              {
                q: "Это сложная система?",
                a: "Нет. Всё посчитано за тебя. Просто смотри на прогноз и рекомендации — и пробуй. Важно не понять, а почувствовать."
              },
              {
                q: "А как это работает?",
                a: "Мы берём твои личные данные и соединяем с текущим днём в системе майя. Получается понятный прогноз, который помогает ориентироваться."
              },
              {
                q: "Можно доверять?",
                a: "Это не про веру. Это про наблюдение и практику. Попробуй — почувствуешь сам."
              }
            ]
          },
          profile: {
            what: {
              title: "Что это за система?",
              body: "Это не гороскоп в привычном смысле. Мы используем календарь майя — одну из самых древних систем времени, основанную на 260-дневном цикле. Она соединяет твои личные настройки (Печать и Тон рождения) с ритмами текущего дня."
            },
            about: {
              title: "Что в твоём профиле",
              body: "🔹 Печать рождения — показывает, как ты проявляешь себя в жизни.\n🔹 Тон рождения — указывает, с каким ритмом ты живёшь и принимаешь решения.\n🔹 Кин — твой персональный код: сочетание Печати и Тона."
            },
            disclaimer: {
              title: "Честно",
              body: "Цолькин — это не гадание. Мы не даём гарантии и не вмешиваемся в выбор. Используйте рекомендации как инструмент наблюдения и настройки. Если текст не откликается — проверьте в практике и двигайтесь по ощущениям."
            }
          }
        });
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return { texts, loading, error };
}

export function useFirstVisit() {
  const [isFirstVisit, setIsFirstVisit] = useState(() => {
    return !localStorage.getItem('explain_seen');
  });

  const markSeen = () => {
    localStorage.setItem('explain_seen', 'true');
    setIsFirstVisit(false);
  };

  return { isFirstVisit, markSeen };
}