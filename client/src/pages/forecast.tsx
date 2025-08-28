import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { DailyResponse } from '@/types/mayan';

export default function ForecastPage() {
  const [, setLocation] = useLocation();
  const [data, setData] = useState<DailyResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);

  // PDF download function
  const downloadProfilePdf = async () => {
    try {
      setDownloading(true);
      const params = new URLSearchParams({ 
        birthdate: '1990-07-12' // Fallback for demo, would use actual user data
      });
      const res = await fetch(`/api/pdf/profile?${params}`);
      if (!res.ok) throw new Error();
      const { url } = await res.json();
      const a = document.createElement('a');
      a.href = url;
      a.click();
    } catch {
      alert('PDF не найден для вашего профиля');
    } finally {
      setDownloading(false);
    }
  };

  useEffect(() => {
    // Заглушка — демо-данные согласно спецификации
    const today = new Date().toLocaleDateString('ru-RU', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
    
    setTimeout(() => {
      setData({
        date: today,
        kin: 128,
        seal: 'Жёлтая Звезда',
        tone: 'Тон 11 — Спектральный',
        wavespell: 'Волн. модуль Синей Обезьяны',
        brief: 'День освобождения от лишнего. Лёгкость и чувство меры. Время для завершения циклов.',
        focus: [
          'Простота в действиях',
          'Чистота пространства', 
          'Творчество без перфекционизма',
          'Завершение проектов'
        ],
        love: 'Доброжелательность и честность без резкости. Время для искренних разговоров и взаимопонимания.',
        work: 'Резать лишнее, доводить начатое, улучшать форму. Фокус на качестве, а не количестве.',
        mood: 'Порядок даёт спокойствие. Внутренняя гармония через упрощение.',
        practices: [
          '15 мин: чистка файлов/стола',
          'Дыхание 4-4-6 (5 циклов)',
          'Заметка «где я усложняю?»',
          'Медитация завершения дня'
        ]
      });
      setLoading(false);
    }, 300);
  }, []);

  return (
    <div 
      className="px-4 py-6 max-w-[480px] mx-auto min-h-screen"
      style={{ 
        fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, Ubuntu, Arial, sans-serif',
        color: 'var(--ez-black)',
        background: 'var(--ez-bg)'
      }}
    >
      {/* Заголовок секции */}
      <header className="mb-4 text-center">
        <h2 className="text-xl font-extrabold mb-1" style={{ color: 'var(--ez-black)' }}>Кин дня</h2>
        <p className="text-sm" style={{ color: 'var(--ez-muted)' }}>
          Ежедневный прогноз по майянскому календарю
        </p>
      </header>

      {/* Callout "Что вас сегодня ждёт?" */}
      <div 
        className="bg-white rounded-[14px] p-4 mb-4"
        style={{ 
          border: `1px solid var(--ez-border)`,
          boxShadow: '0 1px 2px rgba(17,17,17,0.06), 0 6px 24px rgba(17,17,17,0.06)'
        }}
      >
        <h3 className="font-extrabold mb-2" style={{ color: 'var(--ez-black)' }}>
          Что вас сегодня ждёт?
        </h3>
        <p className="text-sm mb-3 leading-relaxed" style={{ color: 'var(--ez-muted)' }}>
          Персональный прогноз на основе майянского календаря поможет настроиться на день и принимать верные решения.
        </p>
        <ul className="text-sm space-y-1 mb-4" style={{ color: 'var(--ez-black)' }}>
          <li>• Энергетика дня и рекомендации</li>
          <li>• Советы для отношений и работы</li>
          <li>• Практики для гармоничного настроя</li>
        </ul>
        <button 
          onClick={downloadProfilePdf}
          disabled={downloading}
          className="inline-flex items-center justify-center h-10 px-4 rounded-lg text-white font-semibold disabled:opacity-60 transition-colors hover:bg-black"
          style={{ background: 'var(--ez-black)' }}
        >
          {downloading ? 'Скачивается...' : 'Скачать PDF'}
        </button>
      </div>

      {/* Состояние загрузки */}
      {loading && (
        <div className="state">
          Загрузка…
        </div>
      )}

      {/* Состояние ошибки */}
      {error && !loading && (
        <div className="state" style={{ color: '#dc2626' }}>
          Не удалось получить данные
        </div>
      )}

      {/* Контент */}
      {data && !loading && !error && (
        <>
          {/* Карточка "Инфо" */}
          <Card>
            {/* Центр: круглый бейдж с Кином */}
            <div className="flex items-center justify-center mb-3">
              <div 
                className="inline-flex items-center justify-center w-14 h-14 rounded-full text-white font-bold"
                style={{ background: 'var(--ez-black)' }}
              >
                <span className="text-2xl">{data.kin}</span>
              </div>
            </div>
            
            {/* Сетка 3 колонки */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <InfoCell label="Печать" value={data.seal} />
              <InfoCell label="Тон" value={data.tone} />
              <InfoCell label="Волна" value={data.wavespell} />
            </div>
            
            {/* Дата */}
            <div className="mt-3 text-center text-xs" style={{ color: 'var(--ez-muted)' }}>
              {data.date}
            </div>
          </Card>

          {/* Карточка "Кратко" */}
          <Card>
            <Title>Кратко</Title>
            <p className="leading-relaxed" style={{ color: 'var(--ez-muted)' }}>
              {data.brief}
            </p>
          </Card>

          {/* Карточка "Фокус дня" — только если есть focus */}
          {data.focus && data.focus.length > 0 && (
            <Card>
              <Title>Фокус дня</Title>
              <ul className="list-disc pl-5 space-y-1" style={{ color: 'var(--ez-black)' }}>
                {data.focus.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </Card>
          )}

          {/* Карточка "Сферы" */}
          <Card>
            <Title>Сферы</Title>
            
            <Chip>Отношения</Chip>
            <p className="mb-3 leading-relaxed" style={{ color: 'var(--ez-muted)' }}>
              {data.love}
            </p>
            
            <Chip>Работа</Chip>
            <p className="mb-3 leading-relaxed" style={{ color: 'var(--ez-muted)' }}>
              {data.work}
            </p>
            
            <Chip>Настроение</Chip>
            <p className="leading-relaxed" style={{ color: 'var(--ez-muted)' }}>
              {data.mood}
            </p>
          </Card>

          {/* Карточка "Практики дня" — только если есть practices */}
          {data.practices && data.practices.length > 0 && (
            <Card>
              <div className="flex items-center justify-between mb-2">
                <Title>Практики дня</Title>
              </div>
              
              <ol className="list-decimal pl-5 space-y-1 mb-4" style={{ color: 'var(--ez-black)' }}>
                {data.practices.map((practice, i) => (
                  <li key={i}>{practice}</li>
                ))}
              </ol>
              
              <button 
                className="h-10 px-4 rounded-[10px] text-white font-semibold text-sm transition-colors hover:bg-black"
                style={{ background: 'var(--ez-black)' }}
                onClick={() => setLocation('/practices')}
              >
                Открыть практики
              </button>
            </Card>
          )}
        </>
      )}
    </div>
  );
}

// Компоненты
function Card({ children }: { children: React.ReactNode }) {
  return (
    <div 
      className="bg-white rounded-[14px] p-4 mb-4"
      style={{ 
        border: `1px solid var(--ez-border)`,
        boxShadow: '0 1px 2px rgba(17,17,17,0.06), 0 6px 24px rgba(17,17,17,0.06)'
      }}
    >
      {children}
    </div>
  );
}

function Title({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-extrabold mb-2" style={{ color: 'var(--ez-black)' }}>
      {children}
    </div>
  );
}

function InfoCell({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-wide" style={{ color: 'var(--ez-muted)' }}>
        {label}
      </p>
      <p className="font-semibold" style={{ color: 'var(--ez-black)' }}>
        {value}
      </p>
    </div>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="chip">
      {children}
    </span>
  );
}