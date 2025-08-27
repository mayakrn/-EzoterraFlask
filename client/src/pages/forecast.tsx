// Forecast.tsx
import { useEffect, useState } from 'react';

// ВАЖНО: оставьте ваши импорты API/типов, если они уже были.
// Ниже — без реального API, чтобы вы сразу увидели новый вид.
type Data = {
  date: string; kin: number; seal: string; tone: string; wavespell: string;
  brief: string; focus: string[]; love: string; work: string; mood: string; practices: string[];
};

export default function ForecastPage() {
  const [data, setData] = useState<Data | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Заглушка — только чтобы увидеть новый ДИЗАЙН
    const today = new Date().toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'});
    setTimeout(()=> {
      setData({
        date: today,
        kin: 128,
        seal: 'Жёлтая Звезда',
        tone: 'Тон 11 — Спектральный',
        wavespell: 'Волн. модуль Синей Обезьяны',
        brief: 'День освобождения от лишнего. Лёгкость и чувство меры.',
        focus: ['Простота в действиях','Чистота пространства','Творчество без перфекционизма'],
        love: 'Доброжелательность и честность без резкости.',
        work: 'Резать лишнее, доводить начатое, улучшать форму.',
        mood: 'Порядок даёт спокойствие.',
        practices: ['15 мин: чистка файлов/стола','Дыхание 4-4-6 (5 циклов)','Заметка «где я усложняю?»']
      });
      setLoading(false);
    }, 300);
  }, []);

  return (
    <section className="px-4 py-6 max-w-[480px] mx-auto text-[#111]">
      {/* МАРКЕР, что подключился новый макет */}
      <h1 className="text-center text-sm uppercase tracking-widest text-neutral-500 mb-1">
        EZOTERRA · МАЙЯ — НОВЫЙ МАКЕТ v1
      </h1>

      <header className="mb-4">
        <h2 className="text-xl font-extrabold">Кин дня</h2>
        <p className="text-sm text-neutral-500">Ежедневный прогноз по майянскому календарю</p>
      </header>

      {loading && <div className="state">Загрузка…</div>}

      {!loading && data && (
        <>
          {/* Инфо-карточка */}
          <Card>
            <div className="flex items-center justify-center mb-3">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-neutral-900 text-white">
                <span className="text-2xl font-bold">{data.kin}</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <InfoCell label="Печать" value={data.seal}/>
              <InfoCell label="Тон" value={data.tone}/>
              <InfoCell label="Волна" value={data.wavespell}/>
            </div>
            <div className="mt-3 text-center text-xs text-neutral-500">{data.date}</div>
          </Card>

          {/* Кратко */}
          <Card>
            <Title>Кратко</Title>
            <p className="text-neutral-700 leading-relaxed">{data.brief}</p>
          </Card>

          {/* Фокус дня */}
          <Card>
            <Title>Фокус дня</Title>
            <ul className="list-disc pl-5 space-y-1 text-neutral-800">
              {data.focus.map((x,i)=>(<li key={i}>{x}</li>))}
            </ul>
          </Card>

          {/* Сферы */}
          <Card>
            <Title>Сферы</Title>
            <Chip>Отношения</Chip>
            <p className="text-neutral-700 mb-3">{data.love}</p>
            <Chip>Работа</Chip>
            <p className="text-neutral-700 mb-3">{data.work}</p>
            <Chip>Настроение</Chip>
            <p className="text-neutral-700">{data.mood}</p>
          </Card>

          {/* Практики */}
          <Card>
            <div className="flex items-center justify-between mb-2">
              <Title>Практики дня</Title>
            </div>
            <ol className="list-decimal pl-5 space-y-1 text-neutral-800">
              {data.practices.map((p,i)=>(<li key={i}>{p}</li>))}
            </ol>
            <a href="#"
               className="inline-block mt-3 h-10 px-4 rounded-lg bg-neutral-900 hover:bg-black text-white font-semibold">
              Открыть практики
            </a>
          </Card>
        </>
      )}
    </section>
  );
}

function Card({children}:{children:any}) {
  return <div className="border border-neutral-200 bg-white rounded-[14px] p-4 mb-4">{children}</div>;
}
function Title({children}:{children:any}) {
  return <div className="font-extrabold mb-2">{children}</div>;
}
function InfoCell({label,value}:{label:string; value:string}) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-wide text-neutral-500">{label}</p>
      <p className="font-semibold">{value}</p>
    </div>
  );
}
function Chip({children}:{children:any}) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full border border-neutral-200 bg-neutral-50 text-neutral-700 text-xs mb-2">
      {children}
    </span>
  );
}