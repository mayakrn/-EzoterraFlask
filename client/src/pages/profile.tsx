import { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { getProfile, saveProfile, isProfileComplete, UserProfile } from '@/lib/profile';
import { useToast } from '@/hooks/use-toast';

type SubStatus = {
  user_id: string;
  user_rate: string;
  sub_status: 'active' | 'canceled' | 'past_due' | 'paused' | 'expired';
  next_charge_date?: string;
  provider: 'app_store' | 'google_play' | 'stripe' | 'yookassa' | 'cloudpayments' | 'tgtaps' | 'other';
  portal_url?: string;
  support_url: string;
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>(getProfile());
  const [isEditing, setIsEditing] = useState(!isProfileComplete(profile));
  const [downloading, setDownloading] = useState(false);
  const { toast } = useToast();

  // Subscription status query
  const { data: subData, isLoading: subLoading } = useQuery<SubStatus>({
    queryKey: ['subStatus'],
    queryFn: async () => {
      const res = await fetch('/api/subscription/status?user_id=123456');
      if (!res.ok) throw new Error();
      return res.json();
    },
  });

  // Save birthdate mutation
  const setBirthdateMutation = useMutation({
    mutationFn: async (data: { user_id: string; birthdate: string }) => {
      const res = await fetch('/api/profile/set-birthdate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Сохранено",
        description: "Дата рождения успешно сохранена",
      });
    },
  });

  const handleSaveBirthdate = () => {
    if (!profile.birth_date) {
      toast({
        title: "Ошибка",
        description: "Выберите дату рождения",
        variant: "destructive",
      });
      return;
    }

    saveProfile(profile);
    setBirthdateMutation.mutate({
      user_id: "123456", // In real app, get from Telegram
      birthdate: profile.birth_date,
    });
    setIsEditing(false);
  };

  const downloadPdf = async () => {
    if (!isProfileComplete(profile)) {
      toast({
        title: "Ошибка",
        description: "Сначала укажите дату рождения",
        variant: "destructive",
      });
      return;
    }

    try {
      setDownloading(true);
      const params = new URLSearchParams({ birthdate: profile.birth_date });
      const res = await fetch(`/api/pdf/profile?${params}`);
      
      if (!res.ok) {
        const error = await res.json();
        if (error.error === 'not_found') {
          toast({
            title: "PDF не найден",
            description: "Напишите в поддержку для создания вашего профиля",
            variant: "destructive",
          });
          return;
        }
        throw new Error();
      }

      const { url } = await res.json();
      const a = document.createElement('a');
      a.href = url;
      a.download = `profile_${profile.birth_date}.pdf`;
      a.click();

      toast({
        title: "Скачивание начато",
        description: "PDF файл загружается",
      });
    } catch {
      toast({
        title: "Ошибка",
        description: "Не удалось скачать PDF",
        variant: "destructive",
      });
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section 
      className="px-4 py-6 max-w-[480px] mx-auto min-h-screen"
      style={{
        fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, Ubuntu, Arial, sans-serif',
        color: 'var(--ez-black)',
        background: 'var(--ez-bg)'
      }}
    >
      <h2 className="text-xl font-extrabold mb-6" style={{ color: 'var(--ez-black)' }}>
        Мой профиль
      </h2>

      {/* Блок даты рождения */}
      <div 
        className="bg-white rounded-[14px] p-4 mb-4"
        style={{ 
          border: `1px solid var(--ez-border)`,
          boxShadow: '0 1px 2px rgba(17,17,17,0.06), 0 6px 24px rgba(17,17,17,0.06)'
        }}
      >
        <h3 className="font-semibold mb-3" style={{ color: 'var(--ez-black)' }}>
          Дата рождения
        </h3>
        
        {isEditing ? (
          <div className="space-y-3">
            <input
              type="date"
              value={profile.birth_date}
              onChange={(e) => setProfile(prev => ({ ...prev, birth_date: e.target.value }))}
              className="w-full px-3 py-2 border rounded-lg text-sm"
              style={{ 
                borderColor: 'var(--ez-border)',
                background: 'white'
              }}
            />
            <div className="flex gap-2">
              <button
                onClick={handleSaveBirthdate}
                disabled={setBirthdateMutation.isPending}
                className="px-4 py-2 bg-black text-white text-sm font-medium rounded-lg disabled:opacity-60"
              >
                {setBirthdateMutation.isPending ? 'Сохранение...' : 'Сохранить'}
              </button>
              {isProfileComplete(getProfile()) && (
                <button
                  onClick={() => {
                    setProfile(getProfile());
                    setIsEditing(false);
                  }}
                  className="px-4 py-2 text-sm font-medium rounded-lg"
                  style={{ color: 'var(--ez-muted)' }}
                >
                  Отмена
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <span className="text-sm" style={{ color: 'var(--ez-black)' }}>
              {profile.birth_date || 'Не указана'}
            </span>
            <button
              onClick={() => setIsEditing(true)}
              className="text-sm underline"
              style={{ color: 'var(--ez-black)' }}
            >
              Изменить
            </button>
          </div>
        )}
      </div>

      {/* Кнопка скачивания PDF */}
      <div 
        className="bg-white rounded-[14px] p-4 mb-4"
        style={{ 
          border: `1px solid var(--ez-border)`,
          boxShadow: '0 1px 2px rgba(17,17,17,0.06), 0 6px 24px rgba(17,17,17,0.06)'
        }}
      >
        <h3 className="font-semibold mb-2" style={{ color: 'var(--ez-black)' }}>
          PDF профиль
        </h3>
        <p className="text-sm mb-3" style={{ color: 'var(--ez-muted)' }}>
          Скачайте персональный PDF с расчётом вашего майянского профиля
        </p>
        <button
          onClick={downloadPdf}
          disabled={downloading || !isProfileComplete(profile)}
          className="inline-flex items-center justify-center h-10 px-4 rounded-lg text-white font-semibold disabled:opacity-60 transition-colors hover:bg-black"
          style={{ background: 'var(--ez-black)' }}
        >
          {downloading ? 'Скачивается...' : 'Скачать мой PDF'}
        </button>
      </div>

      {/* Блок подписки */}
      <div 
        className="bg-white rounded-[14px] p-4 mb-4"
        style={{ 
          border: `1px solid var(--ez-border)`,
          boxShadow: '0 1px 2px rgba(17,17,17,0.06), 0 6px 24px rgba(17,17,17,0.06)'
        }}
      >
        <h3 className="font-semibold mb-3" style={{ color: 'var(--ez-black)' }}>
          Подписка
        </h3>
        
        {subLoading ? (
          <div className="text-sm" style={{ color: 'var(--ez-muted)' }}>
            Загрузка...
          </div>
        ) : subData ? (
          <>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span style={{ color: 'var(--ez-muted)' }}>Тариф:</span>
                <span style={{ color: 'var(--ez-black)' }}>{subData.user_rate}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: 'var(--ez-muted)' }}>Статус:</span>
                <span style={{ color: 'var(--ez-black)' }}>
                  {subData.sub_status === 'active' ? 'Активна' : 'Неактивна'}
                </span>
              </div>
              {subData.next_charge_date && (
                <div className="flex justify-between text-sm">
                  <span style={{ color: 'var(--ez-muted)' }}>Следующее списание:</span>
                  <span style={{ color: 'var(--ez-black)' }}>{subData.next_charge_date}</span>
                </div>
              )}
            </div>
            
            <div className="flex gap-2">
              {subData.portal_url ? (
                <a
                  href={subData.portal_url}
                  className="inline-flex items-center justify-center h-10 px-4 rounded-lg text-white font-semibold transition-colors hover:bg-black"
                  style={{ background: 'var(--ez-black)' }}
                >
                  Управлять подпиской
                </a>
              ) : (
                <a
                  href={subData.support_url}
                  className="inline-flex items-center justify-center h-10 px-4 rounded-lg text-white font-semibold transition-colors hover:bg-black"
                  style={{ background: 'var(--ez-black)' }}
                >
                  Написать в поддержку
                </a>
              )}
            </div>
          </>
        ) : (
          <div className="text-sm" style={{ color: 'var(--ez-muted)' }}>
            Не удалось загрузить информацию о подписке
          </div>
        )}
      </div>

      {/* Ссылка на поддержку */}
      <div className="text-center">
        <a 
          href="https://t.me/ezoterra_support"
          className="text-sm underline"
          style={{ color: 'var(--ez-black)' }}
        >
          Поддержка
        </a>
      </div>
    </section>
  );
}